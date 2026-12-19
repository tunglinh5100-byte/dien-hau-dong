# Sửa AppDelegate.swift do Capacitor sinh ra: phiên âm thanh iPhone = vừa thu vừa phát, phát ra LOA NGOÀI,
# để lúc Tường Vy nói không ngắt camera/micro và tiếng không bị đẩy sang loa nghe gọi.
# 19/12: bản trước gọi lại setCategory trong lúc đổi đường tiếng → vòng lặp, app trắng màn. Giờ chỉ đặt 1 lần lúc mở app
# và chỉ chỉnh loa khi tiếng đang ra loa nghe gọi; bỏ qua thông báo do chính mình gây ra.
import re, sys
p = 'ios/App/App/AppDelegate.swift'; s = open(p, encoding='utf-8').read()
if 'AVFoundation' not in s: s = s.replace('import UIKit', 'import UIKit\nimport AVFoundation', 1)
HAM = '''
    // Tường Vy: phiên âm thanh cho game camera + micro + giọng nói
    func caiAmThanh() {
        let ss = AVAudioSession.sharedInstance()
        if ss.category != .playAndRecord || !ss.categoryOptions.contains(.defaultToSpeaker) {
            try? ss.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker, .mixWithOthers, .allowBluetoothA2DP])
        }
        try? ss.setActive(true)
    }
    func raLoaNgoai() {
        let ss = AVAudioSession.sharedInstance()
        if ss.currentRoute.outputs.contains(where: { $0.portType == .builtInReceiver }) { try? ss.overrideOutputAudioPort(.speaker) }
    }
'''
m = re.search(r'func application\(_ application: UIApplication, didFinishLaunchingWithOptions[^{]*\{', s)
if not m: sys.exit('không thấy didFinishLaunching')
goi = '''
        caiAmThanh()
        NotificationCenter.default.addObserver(forName: AVAudioSession.routeChangeNotification, object: nil, queue: .main) { [weak self] n in
            let ly = (n.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt).flatMap { AVAudioSession.RouteChangeReason(rawValue: $0) }
            if ly == .override || ly == .categoryChange { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) { self?.raLoaNgoai() }
        }
'''
s = s[:m.end()] + goi + s[m.end():]
i = s.rfind('\n}'); s = s[:i] + HAM + s[i:]
open(p, 'w', encoding='utf-8').write(s); print('AppDelegate đã sửa')
