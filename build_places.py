# GeoNames dumps -> two compact csv files. Usage: python3 -I build_places.py IN.txt cities1000.txt outdir
import sys,re,csv,unicodedata,collections
IN,WO,OUT=sys.argv[1:]
asc=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s) if ord(c)<128).replace('"','').replace(',',' ').replace('|',' ').strip()
rows=lambda f:(l.rstrip('\n').split('\t') for l in open(f,encoding='utf-8'))
TE=re.compile(r'^[\u0c00-\u0c7f\u200c\u200d ()]+$')
BAD={'PPLQ','PPLH','PPLW','PPLCH'}
dist={};adm={};P=[]
FIX={'YSR':'YSR Kadapa','Jangoan':'Jangaon','Jagitial':'Jagtial','Warangal Rural':'Warangal'}
for r in rows(IN):
    if r[7]=='ADM1': adm[r[10]]=re.sub(r'^(State|Union Territory|National Capital Territory) of ','',asc(r[1]))
    if r[7]=='ADM2': dist[r[10],r[11]]=re.sub(r' [Dd]istrict$','',asc(r[1]))
    if r[6]=='P' and r[7] not in BAD: P.append(r)
# everyday spellings that the source lacks
ALSO={1:{}, 'Ramagundam/682':'godavarikhani|godavari khani','Koratla/681':'korutla','Mahbubabad/688':'mahabubabad','Nagar Karnul/694':'nagarkurnool|nagar kurnool','Palmaner/554':'palamaner','Pulivendla/551':'pulivendula','Tadpatri/553':'tadipatri','Chilakalurupet/751':'chilakaluripet','Amudalavalasa/542':'amadalavalasa','Kagaznagar/699':'sirpur kagaznagar','Devarkonda/539':'devarakonda','Zangareddigudem/748':'jangareddygudem|jangareddigudem','Chinnur/684':'chennur','Mancherial/684':'mancheriyal|manchiryal'}
def alts(r):
    o=ALSO.get(asc(r[1])+'/'+r[11],'');b=base(r);return '|'.join(x for x in (o,b) if x) if r[8]=='IN' and r[10] in('02','40') else b
def base(r):
    n=asc(r[1]).lower();o=[]
    if int(r[14] or 0)<3000 and not r[3].strip(): return ''
    for a in r[3].split(','):
        if re.fullmatch(r"[A-Za-z][A-Za-z .'-]{2,24}",a) and a.lower()!=n and a.lower() not in o and not(a.isupper() and len(a)<5): o.append(a.lower())
    return '|'.join(o[:12])
w=csv.writer(open(OUT+'/places-telugu.csv','w',newline='',encoding='utf-8'),lineterminator='\n');w.writerow('name,telugu,district,state,lat,lon,pop,also'.split(','))
seen=set();k=0
for r in sorted((r for r in P if r[10] in('02','40')),key=lambda r:-int(r[14] or 0)):
    d=dist.get((r[10],r[11]),'');d=FIX.get(d,d);key=(asc(r[1]).lower(),d,round(float(r[4]),1),round(float(r[5]),1))
    if key in seen or not asc(r[1]): continue
    seen.add(key);k+=1
    te=next((a.strip() for a in r[3].split(',') if TE.match(a) and 'జిల్ల' not in a and 'నగరం' not in a),'')
    w.writerow([asc(r[1]),te,d,'TS' if r[10]=='40' else 'AP',round(float(r[4]),4),round(float(r[5]),4),r[14] or 0,alts(r)])
w2=csv.writer(open(OUT+'/places-world.csv','w',newline='',encoding='utf-8'),lineterminator='\n');w2.writerow('name,region,country,lat,lon,pop,zone,also'.split(','))
m=0
for r in sorted(rows(WO),key=lambda r:-int(r[14] or 0)):
    p=int(r[14] or 0);i=r[8]=='IN'
    if (i and r[10] in('02','40')) or r[7] in BAD or p<(3000 if i else 10000) or not asc(r[1]) or not r[17]: continue
    m+=1;w2.writerow([asc(r[1]),adm.get(r[10],'') if i else (r[10] if r[8] in('US','AU') and r[10].isalpha() else ''),r[8],round(float(r[4]),3),round(float(r[5]),3),p,r[17],alts(r) if p>200000 else ''])
print(k,m)
