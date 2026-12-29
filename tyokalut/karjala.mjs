// Tihentää luovutetun Karjalan, Sallan ja Petsamon solut (FX-*). node karjala.mjs vor | node karjala.mjs yhdista
import fs from 'fs';
const mode=process.argv[2];
if(mode=='vor'){let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pts=[];
 const grid=(km,x0,x1,y0,y1)=>{for(let la=y0,r=0;la<y1;la+=km*.866/111.2,r++){const dl=km/(111.2*Math.cos(la*Math.PI/180));for(let lo=x0+(r%2)*dl/2;lo<x1;lo+=dl)pts.push([lo+(rnd()-.5)*dl*.5,la+(rnd()-.5)*km/111.2*.45])}};
 grid(9,26.4,33.5,59.7,63.3);grid(14,28,31,66,68.2);grid(14,28,33,68.3,70.3);
 // Voronoi-solu: laatikko leikataan lähinaapurien keskinormaaleilla (x kutistettu leveysasteen mukaan)
 const cell=p=>{const k=Math.cos(p[1]*Math.PI/180);let c=[[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]];for(const q of pts){const a=(q[0]-p[0])*k,b=q[1]-p[1],m=(a*a+b*b)/2;if(!m||m>.5)continue;const o=[];for(let i=0;i<c.length;i++){const u=c[i],w=c[(i+1)%c.length],f=u[0]*a+u[1]*b-m,g=w[0]*a+w[1]*b-m;if(f<=0)o.push(u);if(f<0!=g<0){const t=f/(f-g);o.push([u[0]+(w[0]-u[0])*t,u[1]+(w[1]-u[1])*t])}}c=o}
  const r=c.map(q=>[+(p[0]+q[0]/k).toFixed(3),+(p[1]+q[1]).toFixed(3)]);return[...r,r[0]]};
 fs.writeFileSync('vorK.json',JSON.stringify({type:'FeatureCollection',features:pts.map((p,i)=>({type:'Feature',properties:{v:i},geometry:{type:'Polygon',coordinates:[cell(p)]}}))}))}
else{const t=JSON.parse(fs.readFileSync('k1.json')),o=t.objects[Object.keys(t.objects)[0]].geometries,T=t.transform;
 const len=t.arcs.map(a=>{let L=0;a.forEach(([dx,dy],i)=>{if(i)L+=Math.hypot(dx*T.scale[0]*.48,dy*T.scale[1])});return L}),use={};
 o.forEach((g,i)=>{const w=a=>typeof a=='number'?(use[a<0?~a:a]??=[]).push(i):a.forEach(w);w(g.arcs||[])});
 const par=o.map((_,i)=>i),find=i=>par[i]==i?i:par[i]=find(par[i]),area=o.map(g=>g.properties.k),nb=o.map(()=>({}));
 for(const a in use){const[p,q]=use[a];if(q!=null&&p!=q){nb[p][q]=(nb[p][q]||0)+len[a];nb[q][p]=(nb[q][p]||0)+len[a]}}
 for(const i of o.map((_,i)=>i).filter(i=>o[i].properties.u.startsWith('FX')).sort((a,b)=>area[a]-area[b])){const r=find(i);if(area[r]>40)continue;let b=-1,L=0;for(const j in nb[i]){const f=find(+j);if(f!=r&&o[j].properties.u==o[i].properties.u&&nb[i][j]>L){L=nb[i][j];b=f}}if(b>=0){par[r]=b;area[b]+=area[r]}}
 o.forEach((g,i)=>{g.properties={c:find(i),u:g.properties.u,n:g.properties.n}});fs.writeFileSync('k2.json',JSON.stringify(t))}
