#!/usr/bin/env python3
"""Xem lượt tải app (Analytics Reports API + Sales report nếu có VENDOR). Chỉ đọc."""
import os, sys, time, json, gzip, io, urllib.request, urllib.error, jwt, csv
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read()
APPS = {'6847933497': 'Ho Nam Muoi', '6847449784': 'Ew Thing'}
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
def api(p, m='GET', b=None, raw=False):
    r = urllib.request.Request(p if p.startswith('http') else 'https://api.appstoreconnect.apple.com' + p, method=m, data=json.dumps(b).encode() if b else None, headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t = f.read(); return t if raw else (json.loads(t) if t else {})
    except urllib.error.HTTPError as e: print('LOI', m, p[:120], e.code, e.read().decode()[:800]); return None
for app, ten in APPS.items():
    print('=====', ten)
    rq = api(f'/v1/apps/{app}/analyticsReportRequests')
    if rq is None: continue
    if not rq['data']:
        x = api('/v1/analyticsReportRequests', 'POST', {'data': {'type': 'analyticsReportRequests', 'attributes': {'accessType': 'ONGOING'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': app}}}}})
        print('da tao yeu cau bao cao (Apple can 1-2 ngay de co du lieu)', bool(x)); continue
    for r in rq['data']:
        reps = api(f"/v1/analyticsReportRequests/{r['id']}/reports?filter[category]=APP_STORE_ENGAGEMENT,COMMERCE,APP_USAGE&limit=50") or {'data': []}
        for rep in reps['data']:
            nm = rep['attributes']['name']
            if not any(k in nm for k in ('Downloads', 'Installation', 'Discovery', 'Sessions', 'Engagement')): continue
            ins = api(f"/v1/analyticsReports/{rep['id']}/instances?filter[granularity]=DAILY&limit=10") or {'data': []}
            print('--', nm, 'instances', len(ins['data']))
            for i in ins['data'][:7]:
                segs = api(f"/v1/analyticsReportInstances/{i['id']}/segments") or {'data': []}
                for sg in segs['data']:
                    d = urllib.request.urlopen(sg['attributes']['url']).read()
                    try: d = gzip.decompress(d)
                    except Exception: pass
                    rows = list(csv.DictReader(io.StringIO(d.decode()), delimiter='\t'))
                    keys = [k for k in (rows[0].keys() if rows else []) if k in ('Date', 'Event', 'Download Type', 'Counts', 'Unique Devices', 'Sessions', 'Territory', 'Source Type')]
                    tot = {}
                    for rw in rows:
                        k = (rw.get('Date'), rw.get('Event') or rw.get('Download Type') or '')
                        try: tot[k] = tot.get(k, 0) + int(float(rw.get('Counts') or rw.get('Unique Devices') or rw.get('Sessions') or 0))
                        except Exception: pass
                    for k, v in sorted(tot.items()): print('   ', i['attributes'].get('processingDate'), k, v)
