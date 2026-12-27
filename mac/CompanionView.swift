import AppKit

final class CompanionView: NSView {
    let player: Playback
    let art: Pictures
    private var timer: Timer?
    private var track: NSTrackingArea?
    private var press: NSPoint?
    private var origin = NSPoint.zero
    private var isDragging = false
    private var lastX: CGFloat = 0
    private var lastChange: TimeInterval = 0
    private var stride = 0
    private var direction = "right"
    private var runningPose: Pose?
    var sleeping = false
    var showMenu: ((NSEvent) -> Void)?
    private var lastPose: Pose?
    private var currentImage: CGImage?

    init(player: Playback, pictures: Pictures) {
        self.player = player
        art = pictures
        super.init(frame: NSRect(x: 0, y: 0, width: 144, height: 156))
        setAccessibilityElement(true)
        setAccessibilityRole(.button)
        setAccessibilityHelp("点头发可以摸摸头，点尾巴可以抓尾巴。拖动移动，右键打开菜单。")
    }

    required init?(coder: NSCoder) { nil }

    override func accessibilityPerformPress() -> Bool {
        player.tap()
        refresh()
        return true
    }

    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let old = track { removeTrackingArea(old) }
        let fresh = NSTrackingArea(rect: .zero, options: [.activeAlways, .inVisibleRect, .mouseMoved,
                                     .mouseEnteredAndExited], owner: self)
        addTrackingArea(fresh)
        track = fresh
    }

    override func draw(_ dirtyRect: NSRect) {
        guard let context = NSGraphicsContext.current?.cgContext else { return }
        context.clear(bounds)
        if let image = currentImage {
            context.interpolationQuality = .high
            context.draw(image, in: bounds)
        }
        if runningPose == nil && player.name == "button" && (3...4).contains(player.index) {
            let label = NSAttributedString(string: " −1M Token ", attributes: [
                .foregroundColor: NSColor.white,
                .backgroundColor: NSColor.systemRed,
                .font: NSFont.boldSystemFont(ofSize: max(10, bounds.height * 0.068))
            ])
            label.draw(at: NSPoint(x: (bounds.width - label.size().width)/2, y: bounds.maxY - label.size().height))
        }
    }

    private func paint() {
        let pose = runningPose ?? player.pose
        guard pose != lastPose else { return }
        do {
            currentImage = try art.crop(pose)
            lastPose = pose
            needsDisplay = true
            let label = isDragging ? "小短腿跑步" : (player.cue ?? player.clip.title)
            setAccessibilityLabel("大肥鱼，" + label)
        } catch {
            // Keep the last good image if the local bundle was moved or damaged.
            player.paused = true
            NSLog("无法读取大肥鱼画面 %@", String(describing: error))
        }
    }

    func refresh() {
        freeze()
        guard !sleeping else { return }
        paint()
        guard press == nil, !isDragging, window?.occlusionState.contains(.visible) == true,
              let delay = player.delay else { return }
        let tick = Timer(timeInterval: Double(delay) / 1000, repeats: false) { [weak self] _ in
            guard let self = self else { return }
            self.player.advance()
            self.refresh()
        }
        tick.tolerance = min(0.04, tick.timeInterval * 0.04)
        // The default mode intentionally suspends movement while a menu is open.
        RunLoop.main.add(tick, forMode: .default)
        timer = tick
    }

    func freeze() {
        timer?.invalidate()
        timer = nil
    }

    func clearGesture() {
        isDragging = false
        runningPose = nil
        press = nil
        player.stopLooking()
    }

    override func mouseMoved(with event: NSEvent) {
        guard press == nil, player.name == "idle", !player.paused, !player.reducedMotion else { return }
        let p = convert(event.locationInWindow, from: nil)
        let wasLooking = player.looking != nil
        player.look(x: p.x/bounds.width - 0.5, y: (bounds.height * 0.56 - p.y)/bounds.width)
        if wasLooking || player.looking != nil { refresh() }
    }

    override func mouseExited(with event: NSEvent) {
        if player.looking != nil {
            player.stopLooking()
            refresh()
        }
    }

    override func mouseDown(with event: NSEvent) {
        if event.modifierFlags.contains(.control) { rightMouseDown(with: event); return }
        guard let window else { return }
        freeze()
        press = window.convertPoint(toScreen: event.locationInWindow)
        origin = window.frame.origin
        lastX = origin.x
        lastChange = 0
        stride = 0
    }

    override func mouseDragged(with event: NSEvent) {
        guard let window, let press else { return }
        let cursor = window.convertPoint(toScreen: event.locationInWindow)
        let dx = cursor.x - press.x, dy = cursor.y - press.y
        guard isDragging || hypot(dx, dy) > 3 else { return }
        let location = NSPoint(x: origin.x + dx, y: origin.y + dy)
        let facing = location.x < lastX ? "left" : location.x > lastX ? "right" : direction
        window.setFrameOrigin(location)
        if !isDragging || facing != direction || event.timestamp - lastChange >= 0.095 {
            direction = facing
            let poses = player.book.clips[facing]!.frames
            let still = player.paused || player.reducedMotion
            runningPose = still ? nil : poses[stride % poses.count]
            lastChange = event.timestamp
            stride += 1
            isDragging = true
            paint()
        }
        lastX = location.x
    }

    func keepOnScreen() {
        guard let window, let area = Placement.screen(for: window.frame, within: NSScreen.screens.map({ $0.visibleFrame })) else { return }
        window.setFrameOrigin(Placement.clamped(window.frame, to: area).origin)
    }

    override func mouseUp(with event: NSEvent) {
        guard press != nil else { return }
        if isDragging {
            keepOnScreen()
        } else {
            let p = convert(event.locationInWindow, from: nil)
            if bounds.contains(p) {
                player.tap(tail: p.x > 0.61 * bounds.width && p.y < 0.5 * bounds.height)
            }
        }
        clearGesture()
        refresh()
    }

    override func rightMouseDown(with event: NSEvent) {
        clearGesture()
        freeze()
        showMenu?(event)
        refresh()
    }

    deinit { timer?.invalidate() }
}
