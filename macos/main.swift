import AppKit
import WebKit

@MainActor
final class ChessApp: NSObject, NSApplicationDelegate, NSWindowDelegate, WKScriptMessageHandler, WKNavigationDelegate {
    private var window: NSWindow!
    private var web: WKWebView!
    private var root: URL { Bundle.main.resourceURL!.appendingPathComponent("Web") }
    private var index: URL { root.appendingPathComponent("index.html") }
    private let folder = URL.applicationSupportDirectory.appendingPathComponent("Chessmaxxing", isDirectory: true)
    private var progress: URL { folder.appendingPathComponent("progress.json") }
    private var english = !(Locale.preferredLanguages.first ?? "en").hasPrefix("tr")
    private var lastState: String?
    private var unsaved: String?

    func applicationDidFinishLaunching(_ notification: Notification) {
        let configuration = WKWebViewConfiguration()
        let controller = configuration.userContentController
        controller.add(self, name: "chessmaxxing")
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
        var bootstrap = ""
        if FileManager.default.fileExists(atPath: progress.path) {
            do {
                let data = try Data(contentsOf: progress)
                guard let state = try JSONSerialization.jsonObject(with: data) as? [String:Any],
                      let raw = String(data: data, encoding: .utf8) else { throw CocoaError(.fileReadCorruptFile) }
                // Retain Turkish for users upgrading from the Turkish-only build.
                english = (state["language"] as? String ?? "tr") == "en"
                lastState = raw
                let timestamp = try progress.resourceValues(forKeys:[.contentModificationDateKey]).contentModificationDate
                let encoded = String(decoding: try JSONEncoder().encode(raw), as: UTF8.self)
                bootstrap = "window.macSave = \(encoded); window.macSavedAt = \((timestamp ?? Date()).timeIntervalSince1970 * 1000);"
            } catch {
                let alert = NSAlert()
                alert.messageText = "Chessmaxxing"
                alert.informativeText = english ? "Could not read your progress. The original file is unchanged." : "İlerleme okunamadı. Mevcut dosya korundu."
                alert.runModal()
                NSApp.terminate(nil)
                return
            }
        }
        bootstrap += "window.macLanguage = '\(english ? "en":"tr")';"
        controller.addUserScript(WKUserScript(source:bootstrap,injectionTime:.atDocumentStart,forMainFrameOnly:true))
        buildMenu()
        let frame = NSScreen.main?.visibleFrame ?? NSRect(x:0,y:0,width:1440,height:900)
        window = NSWindow(contentRect:.init(x:0,y:0,width:min(1640,frame.width*0.94),height:min(970,frame.height*0.94)),
                          styleMask:[.titled,.closable,.miniaturizable,.resizable,.fullSizeContentView],
                          backing:.buffered,defer:false)
        window.minSize = .init(width:990,height:650)
        window.title = "Chessmaxxing"
        window.titleVisibility = .hidden
        window.titlebarAppearsTransparent = true
        window.appearance = NSAppearance(named:.darkAqua)
        window.backgroundColor = .black
        window.collectionBehavior = [.fullScreenPrimary]
        window.isReleasedWhenClosed = false
        window.delegate = self
        web = WKWebView(frame: window.contentView!.bounds,configuration:configuration)
        web.navigationDelegate = self
        web.underPageBackgroundColor = .black
        window.contentView = web
        window.center()
        web.loadFileURL(index,allowingReadAccessTo:root)
        window.makeFirstResponder(web)
        window.makeKeyAndOrderFront(nil)
        NSApp.activate()
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url?.standardizedFileURL == index.standardizedFileURL ? .allow : .cancel)
    }
    private func persist(_ text: String) {
        guard text != lastState else { unsaved = nil; return }
        do {
            let data = Data(text.utf8)
            guard let state = try JSONSerialization.jsonObject(with:data) as? [String:Any] else { throw CocoaError(.fileWriteUnknown) }
            try FileManager.default.createDirectory(at:folder,withIntermediateDirectories:true)
            try data.write(to:progress,options:.atomic)
            lastState = text
            unsaved = nil
            if let language = state["language"] as? String, english != (language == "en") {
                english = language == "en"
                buildMenu()
            }
        } catch {
            unsaved = text
            web.evaluateJavaScript("window.showSaveError?.()")
        }
    }
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.standardizedFileURL == index.standardizedFileURL else { return }
        if let payload = message.body as? [String:String], let value = payload["save"] {
            persist(value)
        } else if let verb = message.body as? String {
            if verb == "toggleFullscreen" { window.toggleFullScreen(nil) }
            if verb == "ready" { syncFullscreen() }
        }
    }
    func syncFullscreen() {
        web.evaluateJavaScript("window.syncFullscreen(\(window.styleMask.contains(.fullScreen)))")
    }
    func windowDidEnterFullScreen(_ note:Notification) { syncFullscreen() }
    func windowDidExitFullScreen(_ note:Notification) { syncFullscreen() }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication) -> Bool { true }
    func applicationShouldTerminate(_ sender:NSApplication) -> NSApplication.TerminateReply {
        if let text = unsaved {
            persist(text)
            if unsaved != nil {
                let alert = NSAlert()
                alert.messageText = english ? "Progress could not be saved." : "İlerleme kaydedilemedi."
                alert.addButton(withTitle:english ? "Go back" : "Geri dön")
                alert.addButton(withTitle:english ? "Quit without saving" : "Kaydetmeden çık")
                if alert.runModal() != .alertSecondButtonReturn {
                    window.makeKeyAndOrderFront(nil)
                    return .terminateCancel
                }
            }
        }
        return .terminateNow
    }
    @objc func switchLanguage() {
        web.evaluateJavaScript("document.querySelector('[data-do=language]')?.click()")
    }
    func buildMenu() {
        let bar = NSMenu()
        func section(_ label:String) -> NSMenu {
            let item = bar.addItem(withTitle:label,action:nil,keyEquivalent:"")
            let menu = NSMenu(title:label)
            item.submenu = menu
            return menu
        }
        let app = section("Chessmaxxing")
        app.addItem(withTitle: english ? "Türkçeye geç" : "Switch to English",action:#selector(switchLanguage),keyEquivalent:"l").target = self
        app.addItem(.separator())
        app.addItem(withTitle:english ? "Hide Chessmaxxing" : "Chessmaxxing’i gizle",action:#selector(NSApplication.hide(_:)),keyEquivalent:"h")
        app.addItem(withTitle:english ? "Quit Chessmaxxing" : "Chessmaxxing’den çık",action:#selector(NSApplication.terminate(_:)),keyEquivalent:"q")
        let edit = section(english ? "Edit" : "Düzen")
        for (tr,en,action,key) in [("Geri al","Undo","undo:","z"),("Yinele","Redo","redo:","Z"),("Kes","Cut","cut:","x"),("Kopyala","Copy","copy:","c"),("Yapıştır","Paste","paste:","v"),("Tümünü seç","Select All","selectAll:","a")] {
            edit.addItem(withTitle:english ? en : tr,action:NSSelectorFromString(action),keyEquivalent:key)
        }
        let menu = section(english ? "Window" : "Pencere")
        menu.addItem(withTitle:english ? "Full Screen" : "Tam ekran",action:#selector(NSWindow.toggleFullScreen(_:)),keyEquivalent:"f").keyEquivalentModifierMask = [.control,.command]
        menu.addItem(withTitle:english ? "Close" : "Kapat",action:#selector(NSWindow.performClose(_:)),keyEquivalent:"w")
        NSApp.windowsMenu = menu
        NSApp.mainMenu = bar
    }
}

let app = NSApplication.shared
let delegate = ChessApp()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
