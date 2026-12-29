import fs from 'fs';import jpeg from 'jpeg-js';
const b=fs.readFileSync('SR_50M.tif'),W=10800,H=5400,le=b[0]==0x49;const u16=o=>le?b.readUInt16LE(o):b.readUInt16BE(o),u32=o=>le?b.readUInt32LE(o):b.readUInt32BE(o);
let d=u32(4),n=u16(d),off;const tg={};for(let i=0;i<n;i++){const e=d+2+i*12;tg[u16(e)]=[u16(e+2),u32(e+4),e+8]}
console.log(Object.keys(tg).join(),'comp',u16(tg[259][2]));off=tg[273][1]==1?u32(tg[273][2]):u32(u32(tg[273][2]));
const out=(x0,y0,w,h,s,q,f)=>{const W2=Math.round(w/s),H2=Math.round(h/s),o=Buffer.alloc(W2*H2*4,255);for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){let t=0,c=0;for(let j=Math.floor(y*s);j<Math.max(Math.floor(y*s)+1,Math.floor((y+1)*s));j++)for(let i=Math.floor(x*s);i<Math.max(Math.floor(x*s)+1,Math.floor((x+1)*s));i++){t+=b[off+(y0+j)*W+x0+i];c++}const v=t/c,k=(y*W2+x)*4;o[k]=o[k+1]=o[k+2]=v}
fs.writeFileSync(f,jpeg.encode({data:o,width:W2,height:H2},q).data);console.log(f,W2,H2,fs.statSync(f).size)};
out(0,0,W,H,10800/3072,62,'rw.jpg');out(5040,540,2160,1320,1,66,'re.jpg');
