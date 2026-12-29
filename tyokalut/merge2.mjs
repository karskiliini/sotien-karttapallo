import fs from 'fs';const TH=g=>process.argv[2]=='as'?4200:/^(FI|FX|RU-(KR|LEN|MUR|43|40|KRS|BEL)|UA)/.test(g.properties.id)?330:/^(BE25|FRE1)/.test(g.properties.id)?26:/^(BE|NL|FRE)/.test(g.properties.id)?150:900;
const t=JSON.parse(fs.readFileSync('c1.json'));const o=t.objects[Object.keys(t.objects)[0]].geometries;
const T=t.transform;const len=t.arcs.map(a=>{let x=0,y=0,L=0;a.forEach(([dx,dy],i)=>{x+=dx;y+=dy;if(i)L+=Math.hypot(dx*T.scale[0]*.65,dy*T.scale[1])});return L});
const use={};o.forEach((g,i)=>{const w=a=>typeof a=='number'?(use[a<0?~a:a]??=[]).push(i):a.forEach(w);w(g.arcs||[])});
const par=o.map((_,i)=>i),find=i=>par[i]==i?i:par[i]=find(par[i]);const area=o.map(g=>g.properties.k);
const nb=o.map(()=>({}));for(const a in use){const[p,q]=use[a];if(q!=null&&p!=q){nb[p][q]=(nb[p][q]||0)+len[a];nb[q][p]=(nb[q][p]||0)+len[a]}}
for(const i of o.map((_,i)=>i).sort((a,b)=>area[a]-area[b])){if(!o[i].properties.c.includes('~'))continue;const r=find(i);if(area[r]>TH(o[i]))continue;
 let b=-1,L=0;for(const j in nb[i]){const f=find(+j);if(f!=r&&o[j].properties.id==o[i].properties.id&&nb[i][j]>L){L=nb[i][j];b=f}}
 if(b>=0){par[r]=b;area[b]+=area[r]}}
const big={};o.forEach((g,i)=>{const r=find(i);const id=g.properties.id;if(!big[id]||area[r]>area[big[id]])big[id]=r});
const num={},cnt={};o.forEach((g,i)=>{let r=find(i);const id=g.properties.id;if(!g.properties.c.includes('~')||area[r]<TH(g))r=big[id];if(num[r]==null){cnt[id]=(cnt[id]||0)+1;num[r]=cnt[id]}
 g.properties={c:id+'~'+num[r],n:g.properties.n}});
fs.writeFileSync('c2.json',JSON.stringify(t));
