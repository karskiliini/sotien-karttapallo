import fs from 'fs';import {Delaunay} from 'd3-delaunay';
let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pts=[];
const A=(x,y)=>x>38.7&&x<50.4&&y>28.4&&y<37.6,B=(x,y)=>!A(x,y)&&x>43&&x<79&&y>23&&y<44,N=(x,y)=>x<26&&y>28;
const grid=(km,x0,x1,y0,y1,ok)=>{for(let la=y0,r=0;la<y1;la+=km*.866/111.2,r++){const dl=km/(111.2*Math.cos(la*Math.PI/180));for(let lo=x0+(r%2)*dl/2;lo<x1;lo+=dl){const p=[lo+(rnd()-.5)*dl*.55,la+(rnd()-.5)*km/111.2*.5];if(ok(...p))pts.push(p)}}};
grid(28,38,51,28,38,A);grid(64,43,79,23,44,B);grid(72,-18,26,28,38,N);grid(150,-18,90,14,57,(x,y)=>!A(x,y)&&!B(x,y)&&!N(x,y));
const v=Delaunay.from(pts).voronoi([-19,13,91,58]);
fs.writeFileSync('vor3.json',JSON.stringify({type:'FeatureCollection',features:pts.map((p,i)=>({type:'Feature',properties:{v:i},geometry:{type:'Polygon',coordinates:[v.cellPolygon(i).map(c=>c.map(x=>+x.toFixed(4)))]}}))}));
