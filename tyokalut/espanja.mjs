// Espanjan sisällissodan solut: jokainen solu on lähimmän paikkakunnan ympäristö.
// node tyokalut/espanja.mjs <mapshaper> <työkansio>
import fs from 'fs';import{execFileSync as ex}from'child_process';
const[,,ms,W]=process.argv,RE='/^(ES|EH|MA-(01|02|15|16))/';
ex(ms,['data/alueet.json','-filter',RE+'.test(u)','-dissolve2','-o',W+'/esp_maski.json','format=geojson']);
const T=JSON.parse(fs.readFileSync('data/esp_paikat.json')),k0=p=>Math.cos(p[1]*Math.PI/180);
let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pts=[],B=.12,H={};const kk=(x,y)=>Math.floor(x/B)+'_'+Math.floor(y/B);
const R=8;for(let la=20.6,r=0;la<44;la+=R*.866/111.2,r++){const dl=R/(111.2*Math.cos(la*Math.PI/180));for(let lo=-18.4+(r%2)*dl/2;lo<4.6;lo+=dl){const p=[lo+(rnd()-.5)*dl*.6,la+(rnd()-.5)*R/111.2*.6];pts.push(p);(H[kk(...p)]??=[]).push(p)}}
const cell=p=>{const k=k0(p);let c=[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]];const X=Math.floor(p[0]/B),Y=Math.floor(p[1]/B);for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)for(const q of H[(X+i)+'_'+(Y+j)]||[]){const a=(q[0]-p[0])*k,b=q[1]-p[1],m=(a*a+b*b)/2;if(!m)continue;const o=[];for(let i=0;i<c.length;i++){const u=c[i],w=c[(i+1)%c.length],f=u[0]*a+u[1]*b-m,g=w[0]*a+w[1]*b-m;if(f<=0)o.push(u);if(f<0!=g<0){const t=f/(f-g);o.push([u[0]+(w[0]-u[0])*t,u[1]+(w[1]-u[1])*t])}}c=o}
 const r=c.map(q=>[+(p[0]+q[0]/k).toFixed(4),+(p[1]+q[1]).toFixed(4)]);return[...r,r[0]]};
const near=p=>{let b=0,d=1e9;T.forEach((t,i)=>{const e=Math.hypot((t.lon-p[0])*k0(p),t.lat-p[1]);if(e<d){d=e;b=i}});return b};
// kaupungin omalla paikalla on aina oma pieni solunsa
for(const t of T){const p=[t.lon,t.lat];pts.push(p);(H[kk(...p)]??=[]).push(p)}
fs.writeFileSync(W+'/esp_vor.json',JSON.stringify({type:'FeatureCollection',features:pts.map(p=>({type:'Feature',properties:{c:near(p)},geometry:{type:'Polygon',coordinates:[cell(p)]}}))}));
fs.writeFileSync(W+'/esp_n.json',JSON.stringify(T.map(t=>t.n)));
ex(ms,['-i',W+'/esp_vor.json','snap','-dissolve2','c','-clip',W+'/esp_maski.json','-filter-slivers','min-area=3km2','-clean','gap-fill-area=30km2','-each',`u="ESP",n=${JSON.stringify(T.map(t=>t.n))}[c]`,'-filter-fields','u,n','-rename-layers','c','-o','data/alueet-espanja.json','format=topojson','quantization=20000'],{stdio:'inherit'});
console.log(fs.statSync('data/alueet-espanja.json').size,JSON.parse(fs.readFileSync('data/alueet-espanja.json')).objects.c.geometries.length,'solua',T.length,'paikkaa');
