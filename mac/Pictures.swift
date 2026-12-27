import AppKit
import ImageIO

// Crop the original WebP/PNG atlas at draw time. No temporary frames on disk.
// A small bounded cache keeps idle redraws off the image decoder.
final class Pictures {
    let book: Catalog
    private let base: URL
    private let cache = NSCache<NSNumber, CGImage>()

    init(_ catalog: Catalog, folder: URL) {
        book = catalog
        base = folder
        cache.countLimit = 4
        cache.totalCostLimit = 64 * 1024 * 1024
    }

    func invalidate() { cache.removeAllObjects() }

    private func sheet(_ id: Int) throws -> CGImage {
        let key = NSNumber(value: id)
        if let image = cache.object(forKey: key) { return image }
        guard book.files.indices.contains(id) else { throw CompanionError.invalidClip }
        let path = book.files[id]
        let url = base.appendingPathComponent(path)
        guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let image = CGImageSourceCreateImageAtIndex(source, 0,
                [kCGImageSourceShouldCacheImmediately: true] as CFDictionary) else {
            throw CompanionError.missingImage(path)
        }
        cache.setObject(image, forKey: key, cost: image.bytesPerRow * image.height)
        return image
    }

    func crop(_ pose: Pose) throws -> CGImage {
        let hd = pose.sheet == 0 ? book.hd[String(pose.row)].flatMap { pose.column < $0[2] ? $0 : nil } : nil
        let id = hd?[0] ?? pose.sheet
        let row = hd?[1] ?? pose.row
        let atlas = try sheet(id)
        let w = 192 * book.scales[id], h = 208 * book.scales[id]
        let rect = CGRect(x: pose.column * w, y: row * h, width: w, height: h)
        guard rect.maxX <= CGFloat(atlas.width), rect.maxY <= CGFloat(atlas.height),
              let result = atlas.cropping(to: rect) else { throw CompanionError.invalidClip }
        return result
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
