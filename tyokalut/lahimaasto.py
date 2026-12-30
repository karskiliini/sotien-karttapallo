# Järvet ja tiet mottitaistelujen alueilta OpenStreetMapista (Overpass out geom -tiedostot): python3 lahimaasto.py kansio
import json,sys,glob,math,os
def simp(P,t):
    if len(P)<3: return P
    k=math.cos(P[0][1]*math.pi/180);keep=[0]*len(P);keep[0]=keep[-1]=1;st=[(0,len(P)-1)]
    while st:
        a,b=st.pop();ax,ay=P[a][0]*k,P[a][1];dx,dy=P[b][0]*k-ax,P[b][1]-ay;q=dx*dx+dy*dy;m=0;mi=0
        for i in range(a+1,b):
            x,y=P[i][0]*k-ax,P[i][1]-ay;u=max(0,min(1,(x*dx+y*dy)/q)) if q else 0;d=math.hypot(x-u*dx,y-u*dy)
            if d>m:m,mi=d,i
        if m>t: keep[mi]=1;st+=[(a,mi),(mi,b)]
    return [p for p,z in zip(P,keep) if z]
def area(P): return abs(sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))/2)*12364*math.cos(P[0][1]*math.pi/180)
g=lambda G:[(p['lon'],p['lat']) if p else None for p in G]
def stitch(W):
    W=[w for w in W if len(w)>1];R=[];O=[]
    while W:
        r=W.pop()
        ch=True
        while ch and r[0]!=r[-1]:
            ch=False
            for i,w in enumerate(W):
                for v in (w,w[::-1]):
                    if v[0]==r[-1]: r=r+v[1:];W.pop(i);ch=True;break
                    if v[-1]==r[0]: r=v[:-1]+r;W.pop(i);ch=True;break
                if ch:break
        (R if r[0]==r[-1] else O).append(r)
    return R,O
J=[];I=[];T=[];vaj=[];seen=set()
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    for e in json.load(open(f))['elements']:
        if (e['type'],e['id']) in seen: continue
        seen.add((e['type'],e['id']));t=e.get('tags',{})
        if 'highway' in t:
            seg=[];cur=[]
            for p in g(e['geometry'])+[None]:
                if p: cur.append(p)
                else:
                    if len(cur)>1: seg.append(cur)
                    cur=[]
            T+=[(t.get('name',''),t['highway'],s) for s in seg];continue
        if t.get('water') in('river','stream','wastewater','reservoir') : pass
        if e['type']=='way':
            P=g(e['geometry'])
            if None in P: vaj.append((t.get('name'),'way'));continue
            if area(P)>.25: J.append(P)
        else:
            out=[];inn=[];bad=False
            for m in e['members']:
                if 'geometry' not in m: bad=True;continue
                P=g(m['geometry']);bad|=None in P
                cur=[]
                for p in P+[None]:
                    if p: cur.append(p)
                    else:
                        if len(cur)>1:(inn if m['role']=='inner' else out).append(cur)
                        cur=[]
            R,O=stitch(out);
            if O: vaj.append((t.get('name'),'rel',len(R),len(O)))
            J+=[r for r in R if area(r)>.25];I+=[r for r in stitch(inn)[0] if area(r)>.06]
F=lambda P,t:[round(c,4) for p in simp(P,t) for c in p]
teet=[]
for n in {(a) for a,_,_ in T}|{''}:
    for h in ('trunk','primary','secondary','tertiary','unclassified','track','residential'):
        R,O=stitch([s for a,b,s in T if a==n and b==h])
        teet+=[[n if 'Raat' in n else '',F(r,.0003)] for r in R+O if len(r)>1]
teet=[x for x in teet if max(x[1][::2])-min(x[1][::2])+max(x[1][1::2])-min(x[1][1::2])>.006]
o={'j':[F(r,.0003) for r in J],'s':[F(r,.0003) for r in I],'t':teet}
json.dump(o,open('data/lahimaasto.json','w'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in o.items()},os.path.getsize('data/lahimaasto.json'));print(vaj)
print([n for n in {a for a,_,_ in T} if 'Raat' in n])
