// Itärintaman 1941–45 solut: alkuperäinen aluekoodi (u) × lähin paikkakunta (n). Vain alueet, joilla on paikkakuntia.
// node tyokalut/itarintama.mjs <mapshaper> <työkansio>
import fs from 'fs';import{execFileSync as ex}from'child_process';
const[,,ms,W]=process.argv,OK=/^(RU|UA|BY|MD|LT|LV|EE|PL|RO|SK|HU|CZ|DE3|DE4|DE8|DED|DEE|DEG|AT|BG|RS)/,EI=/^RU-(KR|MUR|SAK)$/;
const T=fs.readdirSync('data').filter(f=>/^ita_paikat_.*\.json$/.test(f)).sort().flatMap(f=>JSON.parse(fs.readFileSync('data/'+f)));
const k0=p=>Math.cos(p[1]*Math.PI/180);
ex(ms,['data/alueet.json','-filter',`${OK}.test(u)&&!${EI}.test(u)`,'-dissolve','u','-o',W+'/ita_kaikki.json','format=geojson'],{stdio:'pipe'});
const G=JSON.parse(fs.readFileSync(W+'/ita_kaikki.json')).features,sis=(g,x,y)=>(g.type=='Polygon'?[g.coordinates]:g.coordinates).some(P=>P.reduce((c,r)=>{for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>y!=r[j][1]>y&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c},false));
const ulko=[],on=new Set();for(const t of T){const f=G.find(f=>sis(f.geometry,t.lon,t.lat));f?on.add(f.properties.u):ulko.push(t.n)}
// kokonaan kaupunkien ympäröimät pienet alueet mukaan, jotta väliin ei jää vanhoja soluja
const lahi=(x,y)=>Math.min(...T.map(t=>Math.hypot((t.lon-x)*k0([x,y]),t.lat-y)*111));
for(const f of G){if(on.has(f.properties.u))continue;const r=(f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).sort((a,b)=>b[0].length-a[0].length)[0][0],x=r.reduce((s,p)=>s+p[0],0)/r.length,y=r.reduce((s,p)=>s+p[1],0)/r.length;if(lahi(x,y)<45)on.add(f.properties.u)}
const M=G.filter(f=>on.has(f.properties.u));fs.writeFileSync(W+'/ita_maski.json',JSON.stringify({type:'FeatureCollection',features:M}));
let bb=[180,90,-180,-90];for(const f of M)for(const P of f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates)for(const[x,y]of P[0])bb=[Math.min(bb[0],x),Math.min(bb[1],y),Math.max(bb[2],x),Math.max(bb[3],y)];
let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pts=[],B=.2,H={},kk=(x,y)=>Math.floor(x/B)+'_'+Math.floor(y/B),add=p=>{pts.push(p);(H[kk(...p)]??=[]).push(p)};
const Th={},TB=1;T.forEach((t,i)=>(Th[Math.floor(t.lon/TB)+'_'+Math.floor(t.lat/TB)]??=[]).push(i));
const near=p=>{const k=k0(p),X=Math.floor(p[0]),Y=Math.floor(p[1]);let b=-1,d=1e9;for(let r=1;r<14;r++){for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(r>1&&Math.max(Math.abs(i),Math.abs(j))<r)continue;for(const q of Th[(X+i)+'_'+(Y+j)]||[]){const e=Math.hypot((T[q].lon-p[0])*k,T[q].lat-p[1]);if(e<d){d=e;b=q}}}if(b>=0&&d<r*k)break}return b};
const R=9;for(let la=bb[1]-.2,r=0;la<bb[3]+.2;la+=R*.866/111.2,r++){const dl=R/(111.2*Math.cos(la*Math.PI/180));for(let lo=bb[0]-.2+(r%2)*dl/2;lo<bb[2]+.2;lo+=dl)add([lo+(rnd()-.5)*dl*.6,la+(rnd()-.5)*R/111.2*.6])}
for(const t of T)add([t.lon,t.lat]);
const cell=p=>{const k=k0(p);let c=[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]];const X=Math.floor(p[0]/B),Y=Math.floor(p[1]/B);for(let i=-3;i<4;i++)for(let j=-2;j<3;j++)for(const q of H[(X+i)+'_'+(Y+j)]||[]){const a=(q[0]-p[0])*k,b=q[1]-p[1],m=(a*a+b*b)/2;if(!m)continue;const o=[];for(let i=0;i<c.length;i++){const u=c[i],w=c[(i+1)%c.length],f=u[0]*a+u[1]*b-m,g=w[0]*a+w[1]*b-m;if(f<=0)o.push(u);if(f<0!=g<0){const t=f/(f-g);o.push([u[0]+(w[0]-u[0])*t,u[1]+(w[1]-u[1])*t])}}c=o}const r=c.map(q=>[+(p[0]+q[0]/k).toFixed(4),+(p[1]+q[1]).toFixed(4)]);return[...r,r[0]]};
fs.writeFileSync(W+'/ita_vor.json',JSON.stringify({type:'FeatureCollection',features:pts.map(p=>({type:'Feature',properties:{c:near(p)},geometry:{type:'Polygon',coordinates:[cell(p)]}}))}));
ex(ms,['-i',W+'/ita_vor.json','snap','-dissolve2','c','-o',W+'/ita_vor2.json','format=geojson'],{stdio:'pipe'});
ex(ms,['-i',W+'/ita_maski.json',W+'/ita_vor2.json','combine-files','snap','-union','target=*','-filter','u!=null&&c!=null','-filter-slivers','min-area=12km2','-clean','gap-fill-area=60km2','-each',`n=${JSON.stringify(T.map(t=>t.n))}[c]`,'-filter-fields','u,n','-rename-layers','c','-o','data/alueet-itarintama.json','format=topojson','quantization=60000'],{stdio:['ignore','pipe','inherit']});
const O=JSON.parse(fs.readFileSync('data/alueet-itarintama.json')).objects.c.geometries;console.log(fs.statSync('data/alueet-itarintama.json').size,O.length,'solua',T.length,'paikkaa, alueita',on.size,'; ulkopuolella',ulko.length,ulko.slice(0,20).join(', '));
