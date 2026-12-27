import AppKit
import ImageIO

extension Pose {
    var file: String { "\(sheet)-\(row)-\(column).png" }
}

// The packager extracts each used cell once. A six-frame loop should not
// retain or repeatedly decompress a multi-megapixel sprite sheet.
final class Pictures {
    private let base: URL
    private let cache = NSCache<NSString, CGImage>()

    init(_ catalog: Catalog, folder: URL) {
        base = folder.appendingPathComponent("frames", isDirectory: true)
        cache.countLimit = 24
        // 24 RGBA frames at 384 × 416 need 14.625 MiB. Keep an entire
        // group resident so replaying it doesn't evict the next frame.
        cache.totalCostLimit = 16 * 1024 * 1024
    }

    func invalidate() { cache.removeAllObjects() }

    func crop(_ pose: Pose) throws -> CGImage {
        let key = pose.file as NSString
        if let image = cache.object(forKey: key) { return image }
        let url = base.appendingPathComponent(pose.file)
        guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let image = CGImageSourceCreateImageAtIndex(source, 0,
                [kCGImageSourceShouldCacheImmediately: true] as CFDictionary) else {
            throw CompanionError.missingImage(pose.file)
        }
        cache.setObject(image, forKey: key, cost: image.bytesPerRow * image.height)
        return image
    }
}

struct Placement {
    static func clamped(_ frame: NSRect, to area: NSRect) -> NSRect {
        let x = max(area.minX, min(frame.origin.x, area.maxX - frame.width))
        let y = max(area.minY, min(frame.origin.y, area.maxY - frame.height))
        return NSRect(origin: NSPoint(x: x.rounded(), y: y.rounded()), size: frame.size)
    }

    // Preserve the center of her shoes while changing size.
    static func resized(_ frame: NSRect, height: CGFloat, area: NSRect) -> NSRect {
        let size = NSSize(width: height * 12 / 13, height: height)
        return clamped(NSRect(x: frame.midX - size.width/2, y: frame.minY,
                              width: size.width, height: size.height), to: area)
    }

    static func screen(for frame: NSRect, within screens: [NSRect]) -> NSRect? {
        func score(_ area: NSRect) -> CGFloat {
            let intersection = area.intersection(frame)
            return intersection.isNull ? 0 : intersection.width * intersection.height
        }
        return screens.max(by: { score($0) < score($1) })
    }
}
