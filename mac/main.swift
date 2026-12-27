import AppKit

#if CHECK_PLAYER
do {
    _ = NSApplication.shared
    NSApp.setActivationPolicy(.prohibited)
    try checkPlayer(Array(CommandLine.arguments.dropFirst()))
} catch {
    fputs("验证失败  \(error)\n", stderr)
    exit(1)
}
#else
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
do {
    guard let folder = Bundle.main.resourceURL else { throw CompanionError.invalidClip }
    let companion = try Companion(folder: folder)
    app.delegate = companion
    withExtendedLifetime(companion) { app.run() }
} catch {
    let notice = NSAlert()
    notice.messageText = "大肥鱼找不到完整的动画素材"
    notice.informativeText = "请重新解压整个应用包。"
    notice.runModal()
    exit(1)
}
#endif
