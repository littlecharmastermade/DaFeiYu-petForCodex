#if CHECK_PLAYER
import AppKit
import ImageIO

func png(_ frame: CGImage, to path: URL) throws {
    guard let sink = CGImageDestinationCreateWithURL(path as CFURL, "public.png" as CFString, 1, nil)
    else { throw CompanionError.invalidClip }
    CGImageDestinationAddImage(sink, frame, nil)
    guard CGImageDestinationFinalize(sink) else { throw CompanionError.invalidClip }
}

func bitmap(_ width: Int, _ height: Int) -> CGContext {
    CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
              space: CGColorSpace(name: CGColorSpace.sRGB)!,
              bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
}

func makeIcons(_ source: CGImage, at folder: URL) throws {
    for base in [16, 32, 128, 256, 512] {
        for factor in [1, 2] {
            let side = base * factor
            let ctx = bitmap(side, side)
            let size = CGFloat(side)
            ctx.interpolationQuality = .high
            ctx.draw(source, in: CGRect(x: size/26, y: 0, width: size * 12/13, height: size))
            let file = "icon_\(base)x\(base)" + (factor == 1 ? "" : "@2x") + ".png"
            try png(ctx.makeImage()!, to: folder.appendingPathComponent(file))
        }
    }
}

func checkTimeline(_ book: Catalog) {
    let p = Playback(book)
    p.playOnIdle = false
    for (n, group) in book.groups.enumerated() {
        p.start(group.items)
        for name in group.items {
            for (i, f) in book.clips[name]!.frames.enumerated() {
                precondition(p.name == name && p.index == i && p.pose == f)
                precondition(p.cue == nil && p.delay == f.milliseconds)
                p.advance()
            }
        }
        precondition(p.name == "idle", "group \(n)")
    }

    p.choose("drum")
    for _ in 0..<5 { p.advance() }
    precondition(p.cue == "给她添饭")
    p.tap()
    precondition(p.name == "refill")
    p.tap()
    precondition(p.name == "gulp")
    p.tap()
    precondition(p.name == "tummy")
    p.tap()
    precondition(p.name == "idle")

    for (id, signal) in Playback.cues {
        p.choose(id)
        p.tap()
        precondition(p.cue == signal.label && p.index == signal.index)
        p.tap()
        precondition(p.cue == nil)
        for _ in 0..<35 { p.advance() }
        precondition(p.name == "idle")
    }
    p.choose("share")
    for _ in 0..<4 { p.advance() }
    precondition(p.index == 2 && p.delay == 240)
    for _ in 0..<3 { p.advance() }
    precondition(p.name == "idle")

    p.choose("night")
    for _ in 0..<100 { p.advance() }
    precondition(p.name == "night" && p.index == 4)
    p.tap()
    p.advance()
    precondition(p.name == "idle")
    p.tap(tail: true)
    precondition(p.name == "review")
    p.choose("gulp", keepEating: true)
    for i in 0..<36000 {
        precondition(p.name == "gulp" && p.index == i % 6)
        p.advance()
    }
    p.pauseOrResume()
    let here = p.pose
    p.advance()
    precondition(p.paused && p.pose == here && p.delay == nil)
    p.tap()
    p.tap()
    precondition(p.name == "idle")

    for i in 0..<16 {
        let angle = CGFloat(i) * .pi / 8
        p.look(x: sin(angle), y: -cos(angle))
        precondition(p.looking == i && p.delay == 1500)
        p.advance()
        precondition(p.looking == nil && p.index == 0)
    }
    p.look(x: 0, y: 0)
    precondition(p.looking == nil)
    let quiet = Playback(book, reduced: true)
    precondition(quiet.delay == nil && !quiet.playOnIdle)
    quiet.choose("night")
    for _ in 0..<4 { quiet.advance() }
    precondition(quiet.delay == nil)
    quiet.tap()
    quiet.advance()
    precondition(quiet.paused && quiet.name == "idle")
    let screen = NSRect(x: -1680, y: 100, width: 1680, height: 1020)
    let main = NSRect(x: 0, y: 42, width: 1440, height: 860)
    let off = NSRect(x: -2000, y: -400, width: 144, height: 156)
    precondition(Placement.clamped(off, to: screen).origin == screen.origin)
    let split = NSRect(x: -110, y: 500, width: 144, height: 156)
    precondition(Placement.screen(for: split, within: [main, screen]) == screen)
    let moved = Placement.resized(split, height: 260, area: main)
    precondition(main.contains(moved) && moved.height == 260 && moved.width == 240)
}

// Use the same view drawing path as the app, with no visible window.
func renderFrame(_ view: CompanionView) -> CGImage {
    let ctx = bitmap(384, 416)
    ctx.scaleBy(x: 384 / view.bounds.width, y: 416 / view.bounds.height)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
    view.draw(view.bounds)
    NSGraphicsContext.restoreGraphicsState()
    return ctx.makeImage()!
}

// Keep the exact alpha of each native cell. Use the original 1x neutral
// pose for the three transition frames omitted by the 2x expression sheet.
func packImages(root: URL, folder: URL) throws {
    let book = try Catalog.read(at: folder)
    let frames = folder.appendingPathComponent("frames", isDirectory: true)
    try FileManager.default.createDirectory(at: frames, withIntermediateDirectories: true)
    var requests: [Int: [String: CGRect]] = [:]
    for pose in book.order.flatMap({ book.clips[$0]!.frames }) {
        let hd = pose.sheet == 0 ? book.hd[String(pose.row)].flatMap { pose.column < $0[2] ? $0 : nil } : nil
        let id = hd?[0] ?? pose.sheet
        guard book.files.indices.contains(id) else { throw CompanionError.invalidClip }
        let w = 192 * book.scales[id], h = 208 * book.scales[id]
        let rect = CGRect(x: pose.column * w, y: (hd?[1] ?? pose.row) * h, width: w, height: h)
        requests[id, default: [:]][pose.file] = rect
    }
    for (sheet, cells) in requests {
        try autoreleasepool {
            let path = root.appendingPathComponent(book.files[sheet])
            guard let source = CGImageSourceCreateWithURL(path as CFURL, nil),
                  let decoded = CGImageSourceCreateImageAtIndex(source, 0, nil) else {
                throw CompanionError.missingImage(path.lastPathComponent)
            }
            let ctx = bitmap(decoded.width, decoded.height)
            ctx.draw(decoded, in: CGRect(x: 0, y: 0, width: decoded.width, height: decoded.height))
            guard let atlas = ctx.makeImage() else { throw CompanionError.invalidClip }
            for (name, rect) in cells {
                guard rect.maxX <= CGFloat(atlas.width), rect.maxY <= CGFloat(atlas.height),
                      let crop = atlas.cropping(to: rect) else { throw CompanionError.invalidClip }
                try png(crop, to: frames.appendingPathComponent(name))
            }
        }
    }
}

func checkPlayer(_ arguments: [String]) throws {
    if arguments.count == 3 && arguments[0] == "--pack" {
        try packImages(root: URL(fileURLWithPath: arguments[1], isDirectory: true),
                       folder: URL(fileURLWithPath: arguments[2], isDirectory: true))
        return
    }
    guard arguments.count >= 2 else { throw CompanionError.invalidClip }
    let folder = URL(fileURLWithPath: arguments[0], isDirectory: true)
    let icons = URL(fileURLWithPath: arguments[1], isDirectory: true)
    let book = try Catalog.read(at: folder)
    checkTimeline(book)
    let application = try Companion(folder: folder)
    application.checkHiddenWindow()
    let pictures = Pictures(book, folder: folder)
    let player = Playback(book)
    let view = CompanionView(player: player, pictures: pictures)
    let iconPose = book.clips["spin"]!.frames[4]
    try makeIcons(pictures.crop(iconPose), at: icons)
    var count = 0
    for key in book.order {
        player.start([key])
        let poses = player.clip.frames
        for (index, pose) in poses.enumerated() {
            try autoreleasepool {
                precondition(player.name == key && player.index == index)
                _ = try pictures.crop(pose)
                view.refresh()
                let result = renderFrame(view)
                let bytes = result.dataProvider!.data!
                let pixels = CFDataGetBytePtr(bytes)!
                var opaque = 0
                for offset in stride(from: 3, to: CFDataGetLength(bytes), by: 4) {
                    if pixels[offset] > 127 { opaque += 1 }
                }
                precondition(opaque > 1300 && opaque < 153000, "empty or opaque \(key) \(index)")
                if arguments.count >= 3 {
                    let path = URL(fileURLWithPath: arguments[2], isDirectory: true)
                    try png(result, to: path.appendingPathComponent("\(key)-\(index).png"))
                }
            }
            count += 1
            player.advance()
        }
        precondition(player.name == "idle")
    }
    print("验证通过，\(book.order.count) 个动作、\(count) 帧、16 个方向和 6,000 轮连续开饭，面板全程隐藏。")
}
#endif
