import fs from 'fs';import {Delaunay} from 'd3-delaunay';
const [,,mode]=process.argv;let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const pts=[];
const fine=(x,y)=>x>20&&x<37&&y>59.6&&y<70.6||ua(x,y)||lb(x,y);const lb=(x,y)=>x>1.3&&x<7.3&&y>49.2&&y<53.7;const ua=(x,y)=>x>27.5&&x<40.6&&y>44.2&&y<52.6;
const grid=(km,x0,x1,y0,y1,ok)=>{for(let la=y0,r=0;la<y1;la+=km*.866/111.2,r++){const dl=km/(111.2*Math.cos(la*Math.PI/180));for(let lo=x0+(r%2)*dl/2;lo<x1;lo+=dl){const p=[lo+(rnd()-.5)*dl*.55,la+(rnd()-.5)*km/111.2*.5];if(ok(...p))pts.push(p)}}};
let B;if(mode=='eu'){grid(62,-11,67,22,72,(x,y)=>!fine(x,y));grid(34,19.5,37.5,59.3,71,(x,y)=>fine(x,y)&&!ua(x,y)&&!lb(x,y));grid(27,27,41,44,53,ua);grid(7,1.75,3.0,50.72,51.25,lb);grid(21,1.2,7.4,49.1,53.8,lb);B=[-12,21,68,73]}else{grid(115,-18,179,-13,56,()=>1);B=[-19,-14,180,57]}
const v=Delaunay.from(pts).voronoi(B);
fs.writeFileSync('vor.json',JSON.stringify({type:'FeatureCollection',features:pts.map((p,i)=>({type:'Feature',properties:{v:i},geometry:{type:'Polygon',coordinates:[v.cellPolygon(i).map(c=>c.map(x=>+x.toFixed(4)))]}}))}));
