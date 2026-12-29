// Saksan siirtomaiden solut (ensimmäinen maailmansota)
import fs from 'fs';import {Delaunay} from 'd3-delaunay';
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pts=[];
const grid=(km,x0,x1,y0,y1)=>{for(let la=y0,r=0;la<y1;la+=km*.866/111.2,r++){const dl=km/(111.2*Math.cos(la*Math.PI/180));for(let lo=x0+(r%2)*dl/2;lo<x1;lo+=dl)pts.push([lo+(rnd()-.5)*dl*.55,la+(rnd()-.5)*km/111.2*.5])}};
grid(75,-1,2.5,5,12);grid(95,8,19,1,14);grid(110,11,26,-30,-17);grid(80,28,41,-12,0);
const v=Delaunay.from(pts).voronoi([-5,-32,45,16]);
fs.writeFileSync('vorC.json',JSON.stringify({type:'FeatureCollection',features:pts.map((p,i)=>({type:'Feature',properties:{v:i},geometry:{type:'Polygon',coordinates:[v.cellPolygon(i).map(c=>c.map(x=>+x.toFixed(4)))]}}))}));
