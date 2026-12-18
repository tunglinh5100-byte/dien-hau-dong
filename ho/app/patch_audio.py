# Sửa AppDelegate.swift do Capacitor sinh ra: đặt phiên âm thanh iPhone = vừa thu vừa phát, phát ra LOA NGOÀI,
# để lúc Tường Vy nói không làm camera/micro bị ngắt và tiếng không bị chuyển sang loa nghe gọi (nhỏ như mất tiếng).
import re, sys
p = 'ios/App/App/AppDelegate.swift'; s = open(p, encoding='utf-8').read()
if 'AVFoundation' not in s: s = s.replace('import UIKit', 'import UIKit\nimport AVFoundation', 1)
HAM = '''
    // 18/12 Tường Vy: phiên âm thanh cho game camera + micro + giọng nói
    func caiAmThanh() {
        let ss = AVAudioSession.sharedInstance()
        try? ss.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker, .mixWithOthers, .allowBluetoothA2DP])
        try? ss.setActive(true)
        if ss.currentRoute.outputs.contains(where: { $0.portType == .builtInReceiver }) { try? ss.overrideOutputAudioPort(.speaker) }
    }
'''
m = re.search(r'func application\(_ application: UIApplication, didFinishLaunchingWithOptions[^{]*\{', s)
if not m: sys.exit('không thấy didFinishLaunching')
goi = '''
        caiAmThanh()
        NotificationCenter.default.addObserver(forName: AVAudioSession.routeChangeNotification, object: nil, queue: .main) { [weak self] _ in self?.caiAmThanh() }
        NotificationCenter.default.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] _ in self?.caiAmThanh() }
'''
s = s[:m.end()] + goi + s[m.end():]
i = s.rfind('\n}'); s = s[:i] + HAM + s[i:]
open(p, 'w', encoding='utf-8').write(s); print('AppDelegate đã sửa')
