# Giọng nam (người chơi hô) cho video giới thiệu App Store — Google Cloud TTS, khoá GCP_TTS_KEY.
import json, os, base64, urllib.request
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'giong_nam'); os.makedirs(D, exist_ok=True)
CAU = {'nam': 'Năm!', 'muoi': 'Mười!', 'khong': 'Không!'}
for ten in ('vi-VN-Chirp3-HD-Charon', 'vi-VN-Chirp3-HD-Puck'):
    for ma, t in CAU.items():
        b = json.dumps({'input': {'text': t}, 'voice': {'languageCode': 'vi-VN', 'name': ten}, 'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}}).encode()
        r = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + os.environ['GCP_TTS_KEY'], data=b, headers={'Content-Type': 'application/json'})
        open(os.path.join(D, f"{ten.split('-')[-1].lower()}_{ma}.mp3"), 'wb').write(base64.b64decode(json.load(urllib.request.urlopen(r, timeout=30))['audioContent'])); print('ok', ten, t)
