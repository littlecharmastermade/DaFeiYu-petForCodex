import AppKit

final class Companion: NSObject, NSApplicationDelegate, NSMenuDelegate {
    private let book: Catalog
    private let player: Playback
    private let view: CompanionView
    private let panel: NSPanel
    private var item: NSStatusItem?

    init(folder: URL) throws {
        let data = try Catalog.read(at: folder)
        let pictures = Pictures(data, folder: folder)
        let movie = Playback(data, reduced: NSWorkspace.shared.accessibilityDisplayShouldReduceMotion)
        _ = try pictures.crop(movie.pose)
        book = data
        player = movie
        view = CompanionView(player: movie, pictures: pictures)
        panel = NSPanel(contentRect: view.bounds, styleMask: [.borderless, .nonactivatingPanel],
                        backing: .buffered, defer: false)
        super.init()
        panel.title = "大肥鱼"
        panel.contentView = view
        panel.isReleasedWhenClosed = false
        panel.hidesOnDeactivate = false
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.level = .floating
        panel.acceptsMouseMovedEvents = true
        panel.collectionBehavior = [.canJoinAllSpaces, .ignoresCycle]
        panel.animationBehavior = .none
        view.showMenu = { [weak self] event in
            guard let self else { return }
            let menu = NSMenu()
            self.populate(menu)
            NSMenu.popUpContextMenu(menu, with: event, for: self.view)
        }
    }

    private func home() {
        guard let area = (NSScreen.main ?? NSScreen.screens.first)?.visibleFrame else { return }
        panel.setFrameOrigin(NSPoint(x: area.maxX - panel.frame.width - 24, y: area.minY + 14))
        view.keepOnScreen()
        panel.orderFrontRegardless()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        item = status
        status.button?.image = NSImage(systemSymbolName: "fork.knife.circle", accessibilityDescription: "大肥鱼")
        if status.button?.image == nil { status.button?.title = "鱼" }
        status.button?.toolTip = "大肥鱼 · 点这里开饭、暂停或退出"
        let menu = NSMenu()
        menu.delegate = self
        status.menu = menu

        let nc = NotificationCenter.default
        nc.addObserver(self, selector: #selector(visibilityChanged),
                       name: NSWindow.didChangeOcclusionStateNotification, object: panel)
        nc.addObserver(self, selector: #selector(screensChanged),
                       name: NSApplication.didChangeScreenParametersNotification, object: nil)
        let wn = NSWorkspace.shared.notificationCenter
        for change in [NSWorkspace.screensDidSleepNotification, NSWorkspace.willSleepNotification] {
            wn.addObserver(self, selector: #selector(sleep), name: change, object: nil)
        }
        for change in [NSWorkspace.screensDidWakeNotification, NSWorkspace.didWakeNotification] {
            wn.addObserver(self, selector: #selector(wake), name: change, object: nil)
        }
        wn.addObserver(self, selector: #selector(motionChanged),
                       name: NSWorkspace.accessibilityDisplayOptionsDidChangeNotification, object: nil)
        home()
        view.refresh()
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        home()
        view.refresh()
        return true
    }

    @objc private func visibilityChanged() {
        if !panel.occlusionState.contains(.visible) { view.clearGesture() }
        view.refresh()
    }

    @objc private func screensChanged() {
        view.clearGesture()
        view.keepOnScreen()
        view.refresh()
    }

    @objc private func sleep() {
        view.sleeping = true
        view.clearGesture()
        view.freeze()
        view.art.invalidate()
    }

    @objc private func wake() {
        view.sleeping = false
        screensChanged()
    }

    @objc private func motionChanged() {
        let reduced = NSWorkspace.shared.accessibilityDisplayShouldReduceMotion
        guard reduced != player.reducedMotion else { return }
        player.reducedMotion = reduced
        if reduced {
            player.playOnIdle = false
            player.paused = true
            player.stopLooking()
        }
        view.refresh()
    }

    func applicationWillTerminate(_ notification: Notification) {
        view.freeze()
        NotificationCenter.default.removeObserver(self)
        NSWorkspace.shared.notificationCenter.removeObserver(self)
        if let item { NSStatusBar.system.removeStatusItem(item) }
    }

    func menuNeedsUpdate(_ menu: NSMenu) { populate(menu) }

    private func populate(_ menu: NSMenu) {
        menu.removeAllItems()
        func action(_ title: String, _ command: String, into target: NSMenu, checked: Bool = false) {
            let entry = NSMenuItem(title: title, action: #selector(performMenu(_:)), keyEquivalent: "")
            entry.target = self
            entry.representedObject = command
            entry.state = checked ? .on : .off
            target.addItem(entry)
        }
        func submenu(_ title: String) -> NSMenu {
            let child = NSMenu(title: title)
            let entry = NSMenuItem(title: title, action: nil, keyEquivalent: "")
            menu.addItem(entry)
            menu.setSubmenu(child, for: entry)
            return child
        }
        let title = "大肥鱼   ·   " + (player.paused ? "休息中" : player.clip.title)
        menu.addItem(withTitle: title, action: nil, keyEquivalent: "")
        if let cue = player.cue, !player.paused { action(cue, "tap", into: menu) }
        action(player.paused ? "继续播放" : "暂停", "pause", into: menu)
        action("一直吃白饭", "continuous", into: menu, checked: player.continuous)
        action("开饭四连", "group.0", into: menu)
        action("喂一勺白饭", "play.rice", into: menu)
        action("哦鲸鲸……", "play.greeting", into: menu)
        action("抱鲸晚安", "play.night", into: menu)
        action("回到待机", "idle", into: menu)

        menu.addItem(.separator())
        let sets = submenu("分组连播")
        for (i, group) in book.groups.enumerated() {
            action(group.title, "group.\(i)", into: sets)
        }
        for pet in [true, false] {
            let list = submenu(pet ? "桌宠动作" : "独立彩蛋")
            for key in book.order {
                let clip = book.clips[key]!
                if clip.pet == pet { action(clip.title, "play." + key, into: list, checked: key == player.name) }
            }
        }
        menu.addItem(.separator())
        action("空闲时自己玩", "auto", into: menu, checked: player.playOnIdle)
        action("窗口置顶", "float", into: menu, checked: panel.level == .floating)
        let sizes = submenu("大小")
        for (size, title) in [(104,"迷你"), (156,"标准"), (208,"大号"), (260,"特大")] {
            action("\(title)   \(size) pt", "size.\(size)", into: sizes, checked: Int(panel.frame.height) == size)
        }
        action("回到主屏幕", "home", into: menu)
        action(panel.isVisible ? "暂时隐藏" : "显示大肥鱼", "hide", into: menu)
        menu.addItem(.separator())
        action("退出大肥鱼", "quit", into: menu)
    }

    @objc private func performMenu(_ entry: NSMenuItem) {
        guard let raw = entry.representedObject as? String else { return }
        execute(raw)
    }

    private func execute(_ raw: String) {
        let parts = raw.split(separator: ".", maxSplits: 1)
        guard let command = parts.first else { return }
        let detail = parts.count > 1 ? String(parts[1]) : ""
        view.clearGesture()
        switch command {
        case "tap": player.tap()
        case "pause": player.pauseOrResume()
        case "idle": player.rest()
        case "continuous":
            if player.continuous { player.rest() }
            else { player.choose("gulp", keepEating: true) }
        case "play": player.choose(detail)
        case "group":
            if let index = Int(detail), book.groups.indices.contains(index) {
                player.start(book.groups[index].items)
            }
        case "auto":
            player.playOnIdle.toggle()
            if player.playOnIdle { player.paused = false }
        case "float": panel.level = panel.level == .floating ? .normal : .floating
        case "home": home()
        case "hide":
            if panel.isVisible { panel.orderOut(nil) }
            else { panel.orderFrontRegardless() }
        case "size":
            if let height = Int(detail), let bounds = (panel.screen ?? NSScreen.main)?.visibleFrame {
                let frame = Placement.resized(panel.frame, height: CGFloat(height), area: bounds)
                panel.setFrame(frame, display: true)
            }
        case "quit": NSApp.terminate(nil); return
        default: return
        }
        #if !CHECK_PLAYER
        if !panel.isVisible && ["play", "tap", "group", "continuous", "idle"].contains(command) {
            panel.orderFrontRegardless()
        }
        #endif
        view.refresh()
    }

    #if CHECK_PLAYER
    // Exercise the actual menu handlers without presenting a panel.
    func checkHiddenWindow() {
        precondition(!panel.isVisible && !panel.isOpaque && !panel.hasShadow && panel.level == .floating)
        let menu = NSMenu()
        populate(menu)
        let items = menu.items + menu.items.flatMap { $0.submenu?.items ?? [] }
        let ops = items.compactMap { $0.representedObject as? String }
        precondition(book.order.allSatisfy { ops.contains("play." + $0) })
        precondition(ops.contains("quit") && ops.contains("hide"))
        for key in book.order {
            execute("play." + key)
            precondition(player.name == key && player.index == 0)
        }
        execute("continuous")
        precondition(player.continuous && player.name == "gulp")
        execute("pause")
        precondition(player.delay == nil)
        execute("pause")
        execute("continuous")
        precondition(!player.continuous && player.name == "idle")
        execute("group.0")
        precondition(player.name == "drum")
        execute("float")
        precondition(panel.level == .normal)
        execute("float")
        precondition(panel.level == .floating)
        if NSScreen.main != nil {
            for size in [104, 156, 208, 260] {
                execute("size." + String(size))
                precondition(Int(view.bounds.height) == size)
            }
        }
        sleep()
        precondition(view.sleeping)
        wake()
        precondition(!view.sleeping && !panel.isVisible)
        view.freeze()
    }
    #endif
}
