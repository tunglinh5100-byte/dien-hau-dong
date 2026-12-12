import json, re, unicodedata, openpyxl, collections, sys
SRC='/home/claude/qd/ds.xlsx'; BANK='/home/claude/dien-hau-dong/36/questions_bank.json'
def nv(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn').replace('đ','d')
    return re.sub(r'\s+',' ',re.sub(r'[^a-z0-9 ]',' ',s)).strip()
def up(s): return s.upper()
def pattern(ans):  # "B _ _   H _"
    return '   '.join(' '.join([w[0]]+['_']*(len(w)-1)) for w in ans.split())
def clean(s): return re.sub(r'\s+',' ',(s or '').replace('\n',' ')).strip()
FIX={'Bẩy':'Bảy','bẩy':'bảy','Hoà':'Hòa','hoà':'hòa','Thuỵ':'Thụy','Thuỷ':'Thủy','Toà':'Tòa','toà':'tòa','Hoá':'Hóa'}
def fix(s):
    for a,b in FIX.items(): s=s.replace(a,b)
    return s
def theme(text):
    t=nv(text)
    if any(k in t for k in ['thoai','song','co bo','tuan tranh','de tam','de nhat','thuy','ghenh','dam']): return 'thoai_phu'
    if any(k in t for k in ['thuong ngan','chua','rung','son','nhac','thac','chau']): return 'nhac_phu'
    if any(k in t for k in ['hoang','dia']): return 'dia_phu'
    return 'thien_phu'
wb=openpyxl.load_workbook(SRC,read_only=True); rows=list(wb.active.iter_rows(values_only=True))[1:]
bank=json.load(open(BANK))
existing=set(nv(q['answer']) for q in bank['questions'] if not q['qid'].startswith('qd'))
existing_core=set(x.replace('den ','',1) for x in existing)
bank['questions']=[q for q in bank['questions'] if not q['qid'].startswith('qd')]
names=collections.Counter(nv(re.sub(r'\(.*?\)','',clean(r[2]))) for r in rows)
out=[]; n=0
deity_count=collections.Counter()
for r in rows:
    stt,prov,name,deity,addr,phone,tiec,page=r
    prov=fix(clean(prov)); name=fix(clean(name)); deity=fix(clean(deity)); addr=fix(clean(addr)); tiec=clean(tiec or '')
    base=re.sub(r'\s*\(.*?\)','',name).strip(); paren=re.findall(r'\((.*?)\)',name)
    addr=addr[:1].lower()+addr[1:] if addr.split(' ')[0] in ('Xã','Thôn','Phường','Tổ','Khu','Thị','Làng','Xóm','Quần','Rừng','Km14,','Ngã','Sông','Quận','Cầu') else addr
    where=f"{addr}" if prov.lower() in addr.lower() else f"{addr}, {prov}"
    src=f" (Theo sách, trang {page}; địa danh ghi theo tên cũ.)"
    tiec_txt=f"; tiệc chính ngày {tiec} âm lịch" if tiec and 'âm' not in tiec else (f"; tiệc chính {tiec}" if tiec else '')
    fact=f"{name} ở {where}, thờ {deity}{tiec_txt}.{src}"
    # A) đoán tên đền
    key=nv(base)
    GEN={'den','phu','dong','co','chua','mau','be','cau','ba','quan','ong','lon','hoang','thanh','duc','de','nhi','nhat','tam','tu','thuong','ngan','cung','va','chau'}
    core_tok=set(nv(re.sub(r'^(Đền|Phủ|Động|Lăng|Quần thể di tích đền)\s+','',base)).split())
    overlap=(core_tok & set(nv(deity).split())) - GEN
    m=re.match(r'^(Đền|Phủ|Động|Lăng|Quần thể di tích đền)\s+(.*)$',base)
    if m and names[key]==1 and key not in existing and nv(m.group(2)) not in existing_core:
        prefix,core=m.group(1),m.group(2)
        if prefix=='Quần thể di tích đền': prefix='Đền'
        coreN=nv(core)
        dupe = any(e.startswith(coreN) or coreN.startswith(e) for e in existing_core if e)
        generic = dupe or coreN.startswith('tho ') or coreN in ('co','thuong','ha','chua then','co doi') or len(coreN.replace(' ',''))<3
        if not generic and not overlap:
            short=len(coreN.replace(' ',''))<4
            ans=up(f"{prefix} {core}") if short else up(core)
            aliases=[nv(f"{prefix} {core}")]+([] if short else [coreN])+[nv(p) for p in paren]
            blanks=' '.join('___' for _ in ans.split())
            n+=1
            out.append({'qid':f'qd{n:03d}','type':'verse','topic':f'⛩️ Điểm 1 · Đố tên đền phủ · {prov}',
              'answer':ans,'aliases':sorted(set(aliases)),
              'verseLines':[f"Ngôi {prefix.lower()} ở {where},", f"thờ {deity}{(', tiệc ' + tiec) if tiec and len(tiec)<14 else ''}.", (f"Đó là {blanks}?" if short else f"Đó là {prefix} {blanks}?")],
              'hint1':f"Tiếng đầu bắt đầu bằng chữ {ans[0]}", 'hint2':f"Gồm {len(ans.split())} tiếng: {pattern(ans)}",
              'fact':fact,'musicTheme':theme(deity+' '+name),'source':f'sách trang {page}'})
    # B) đoán vị được thờ
    dN=nv(deity)
    bad = (',' in deity) or (' và ' in deity) or dN in ('mau','mau thuong','cong dong','tam toa','co be','chua then') or len(deity.split())>5 or 'vua nha' in dN
    if not bad and not overlap and deity_count[dN] < (2 if 'lieu hanh' in dN or 'thanh tran' in dN or 'hoang muoi' in dN else 1):
        deity_count[dN]+=1
        ans=up(deity); aliases={dN}
        for a,b in [('quan hoang','ong hoang'),('ong hoang','quan hoang'),('duc thanh tran','tran hung dao'),('mau lieu hanh','lieu hanh')]:
            if dN.startswith(a): aliases.add(dN.replace(a,b,1))
        if dN.startswith(('quan hoang','ong hoang')): aliases.add(dN.split(' ',1)[1])
        if dN.startswith('quan lon '): aliases.add(dN.replace('quan lon ','quan ',1))
        n+=1
        out.append({'qid':f'qd{n:03d}','type':'verse','topic':f'🙏 Điểm 1 · Đền này thờ ai? · {prov}',
          'answer':ans,'aliases':sorted(aliases),
          'verseLines':[f"{name}", f"ở {where}", f"thờ {' '.join('___' for _ in ans.split())}"],
          'hint1':f"Tên vị Thánh gồm {len(ans.split())} tiếng", 'hint2':pattern(ans),
          'fact':fact,'musicTheme':theme(deity),'source':f'sách trang {page}'})
    # C) đoán số: ngày tiệc
    mm=re.fullmatch(r'0?(\d{1,2})\s*[/-]\s*0?(\d{1,2})(\s*âm lịch)?',tiec)
    if mm and m is not None:
        d,mo=mm.group(1),mm.group(2)
        if 1<=int(d)<=30 and 1<=int(mo)<=12:
            n+=1
            out.append({'qid':f'qd{n:03d}','type':'verse','numeric':True,'topic':f'🔢 Điểm 1 · Đoán số · Ngày tiệc đền',
              'answer':d,'aliases':[],
              'verseLines':[f"{name} ({prov})", f"thờ {deity},", f"mở tiệc ngày ___ tháng {mo} âm lịch."],
              'hint1':f"Một con số từ 1 đến 30" + (" · ngày rằm" if d=='15' else ''), 'hint2':f"Con số có {len(d)} chữ số" + (f", bắt đầu bằng {d[0]}" if len(d)==2 else ''),
              'fact':fact,'musicTheme':theme(deity),'source':f'sách trang {page}'})
bank['questions']+=out
for i,q in enumerate(bank['questions']): q['id']=i+1
json.dump(bank,open(BANK,'w'),ensure_ascii=False,indent=2)
c=collections.Counter(('so' if q.get('numeric') else q['type'])+(':ten' if 'Đố tên' in q['topic'] else ':tho' if 'thờ ai' in q['topic'] else '') for q in out)
print(len(out),'câu mới', dict(c), '| tổng kho', len(bank['questions']))
for q in out[:6]+out[-3:]: print(json.dumps({k:q[k] for k in ('qid','answer','aliases','verseLines','hint2')},ensure_ascii=False))
