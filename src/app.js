{
const $=i=>document.getElementById(i), DAY=864e5, RAD=Math.PI/180;
const day=(y,m=1,d=1)=>{const x=new Date(0);x.setUTCFullYear(y,m-1,d);return x.getTime()/DAY};
const D=s=>{const m=s.match(/^(-?\d+)-(\d+)-(\d+)$/);return day(m[1]<0?+m[1]+1:+m[1],+m[2],+m[3])};
const YR=y=>day(y<0?y+1:y), dateOf=t=>new Date(Math.floor(t)*DAY);
let LANG='fi';{const q=/[?&](?:lang|kieli)=(en|fi)/.exec(location.search);try{LANG=q?.[1]||localStorage.getItem('kieli')||'fi'}catch{LANG=q?.[1]||'fi'}}
// käännös: sanakirja d-en (suomi → englanti) luetaan vasta tarvittaessa; puuttuva teksti jää suomeksi
let EN=null;const tr=s=>{if(LANG=='fi'||!s)return s;EN??=new Map(Object.entries(data('d-en')));let r=EN.get(s);if(r==null){const i=s.lastIndexOf(': '),a=i>0&&EN.get(s.slice(i+2));r=EN.get(s.trim())??(a?(EN.get(s.slice(0,i))??s.slice(0,i))+': '+a:s);EN.set(s,r)}return r},L2=(fi,en)=>LANG=='en'?en:fi,NUM=n=>n.toLocaleString(LANG=='en'?'en-GB':'fi');
const KKE=['January','February','March','April','May','June','July','August','September','October','November','December'];
const KK=['tammi','helmi','maalis','huhti','touko','kesä','heinä','elo','syys','loka','marras','joulu'];
const yTxt=y=>y<=0?(1-y)+L2(' eaa.',' BC'):''+y, dTxt=t=>{const d=dateOf(t);if(LANG=='en')return d.getUTCDate()+' '+KKE[d.getUTCMonth()]+' '+yTxt(d.getUTCFullYear());return d.getUTCDate()+'. '+KK[d.getUTCMonth()]+'kuuta '+yTxt(d.getUTCFullYear())}, dShort=t=>{const d=dateOf(t);if(LANG=='en')return d.getUTCDate()+' '+KKE[d.getUTCMonth()].slice(0,3)+' '+yTxt(d.getUTCFullYear());return d.getUTCDate()+'.'+(d.getUTCMonth()+1)+'.'+yTxt(d.getUTCFullYear())};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)), data=i=>JSON.parse($(i).textContent);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T0=YR(-500),T1=day(2027);

// ---------- WebGL ----------
const cv=$('gl'),ov=$('ov'),cx=ov.getContext('2d');
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:false});
if(!gl){$('err').hidden=false;throw new Error('WebGL2 puuttuu')}
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const CAM='uniform mat3 R;uniform vec2 V;uniform vec2 C;uniform float S;vec4 proj(vec3 q){return vec4((C+q.xy*S)/V*2.-1.,0,1);}';
const ST='uniform sampler2D T;const int W=128;vec4 st(float id,int k){int i=int(id+.5),h=textureSize(T,0).y/3;return texelFetch(T,ivec2(i%W,i/W+k*h),0);}';
const pFill=prog(CAM+ST+'layout(location=0)in vec3 a;layout(location=1)in float id;out float z;flat out vec4 c0,c1;void main(){vec3 q=R*a;z=q.z;c0=st(id,0);c1=st(id,1);gl_Position=proj(q);}',
 'in float z;flat in vec4 c0,c1;uniform float A,dpr;out vec4 o;void main(){if(z<0.)discard;vec3 c=c0.rgb;float s=fract((gl_FragCoord.x+gl_FragCoord.y)/(9.*dpr));float w=smoothstep(.0,.12,s)*(1.-smoothstep(.34,.46,s));c=mix(c,c1.rgb,w*c1.a*.62);c+=c0.a*vec3(.16,.1,.04);o=vec4(c,A);}');
const pEdge=prog(CAM+ST+`layout(location=0)in vec2 k;layout(location=1)in vec3 a;layout(location=2)in vec3 b;layout(location=3)in vec2 ids;
 uniform int mode;uniform float wd;out float f;out vec4 c;out float z;const vec4 OFF=vec4(2,2,2,1);
 void main(){vec3 p=R*a,q=R*b;z=mix(p.z,q.z,k.x);gl_Position=OFF;c=vec4(0);f=k.y;
 bool n0=ids.x<-.5,n1=ids.y<-.5;vec4 i0=n0?vec4(0):st(ids.x,2),i1=n1?vec4(0):st(ids.y,2);
 bool coast=n0||n1,ctl=coast||i0.g!=i1.g||i0.b!=i1.b,sov=coast||i0.r!=i1.r||i0.b!=i1.b;if(p.z<0.||q.z<0.)return;
 vec2 A=C+p.xy*S,B=C+q.xy*S,d=B-A;float L=length(d);if(L<.25)return;d/=L;vec2 n=vec2(-d.y,d.x);
 if(mode<2){if(!ctl)return;float me=mode==0?ids.x:ids.y;if(me<-.5)return;vec4 m=st(me,0);float side=mode==0?1.:-1.;vec2 P=mix(A,B,k.x)+n*side*k.y*wd;c=vec4(m.rgb,1);gl_Position=vec4(P/V*2.-1.,0,1);}
 else{if(!ctl&&!sov)return;float heat=max(n0?0.:st(ids.x,0).a,n1?0.:st(ids.y,0).a);float w=coast?wd*.55:ctl?wd*(1.+heat*1.6):wd*.6;vec2 P=mix(A-d*w*.3,B+d*w*.3,k.x)+n*(k.y*2.-1.)*w;
 vec3 dark=coast?vec3(.07,.17,.19):vec3(.13,.1,.1);c=vec4(mix(dark,vec3(1.,.36,.16),(ctl&&!coast)?heat:0.),coast?.6:ctl?.8:.35);gl_Position=vec4(P/V*2.-1.,0,1);}}`,
 'in float f,z;in vec4 c;uniform int mode;uniform float A;out vec4 o;void main(){if(z<0.)discard;if(mode<2){float t=pow(1.-f,1.6);o=vec4(mix(c.rgb,c.rgb*c.rgb*.8,t*.6),1);}else o=vec4(c.rgb,c.a*A);}');
const pLine=prog(CAM+'layout(location=0)in vec2 k;layout(location=1)in vec3 a;layout(location=2)in vec3 b;layout(location=3)in vec2 ids;uniform float wd;out float z;void main(){vec3 p=R*a,q=R*b;z=min(p.z,q.z);vec2 A=C+p.xy*S,B=C+q.xy*S,d=B-A;float L=max(length(d),1e-4);d/=L;vec2 P=mix(A,B,k.x)+vec2(-d.y,d.x)*(k.y*2.-1.)*wd*(1.6-ids.x*.2);gl_Position=vec4(P/V*2.-1.,0,1);}',
 'in float z;uniform vec4 col;out vec4 o;void main(){if(z<0.)discard;o=col;}');
const FS='layout(location=0)in vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const pSea=prog(FS,`uniform vec2 C;uniform float S,dpr;uniform mat3 I;out vec4 o;void main(){vec2 d=(gl_FragCoord.xy-C)/S;float r=length(d);vec3 sp=vec3(.043,.098,.114);
 if(r>1.){float h=exp(-(r-1.)*S/(dpr*26.));o=vec4(mix(sp,vec3(.36,.62,.6),h*.55),1);return;}
 float z=sqrt(1.-r*r);vec3 q=I*vec3(d,z);float la=asin(clamp(q.z,-1.,1.))*57.29578,lo=atan(q.y,q.x)*57.29578;
 vec3 c=mix(vec3(.085,.215,.235),vec3(.155,.35,.365),pow(z,.7));vec2 g=abs(fract(vec2(lo,la)/10.+.5)-.5)*10.;float px=57.29578/S*dpr;float k=max(cos(la/57.29578),.05);
 float ln=max(1.-smoothstep(0.,px*1.1,g.x*k),1.-smoothstep(0.,px*1.1,g.y));c+=ln*.045*step(abs(la),80.);o=vec4(c,1);}`);
const pRel=prog(FS,`uniform vec2 C;uniform float S,amp;uniform mat3 I;uniform sampler2D rw,re;out vec4 o;void main(){vec2 d=(gl_FragCoord.xy-C)/S;float r=length(d);if(r>1.)discard;float z=sqrt(1.-r*r);vec3 q=I*vec3(d,z);
 float la=asin(clamp(q.z,-1.,1.))*57.29578,lo=atan(q.y,q.x)*57.29578;vec2 e=vec2((lo+12.)/72.,(72.-la)/44.);
 float v=textureLod(rw,vec2((lo+180.)/360.,(90.-la)/180.),0.).r;vec2 m=min(e,1.-e);if(min(m.x,m.y)>0.)v=mix(v,textureLod(re,e,0.).r,smoothstep(0.,.03,min(m.x,m.y)));
 float s=1.+(v-NEUT)*amp;s=clamp(s,.35,1.12);o=vec4(vec3(s*mix(.55,1.,pow(z,.45))),1);}`.replace('NEUT','.81'));
const quad=gl.createVertexArray();gl.bindVertexArray(quad);{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
const strip=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,strip);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
const imgTex=(src,unit)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([207,207,207,255]));
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);dirty=true};im.src=src;return t};

// ---------- geometria ----------
const sph=(lo,la)=>{const c=Math.cos(la*RAD);return[c*Math.cos(lo*RAD),c*Math.sin(lo*RAD),Math.sin(la*RAD)]};
const arcsOf=t=>t.arcs.map(a=>{let x=0,y=0;const o=[];const{scale:s,translate:r}=t.transform;for(const[p,q]of a){x+=p;y+=q;const X=x*s[0]+r[0],Y=y*s[1]+r[1],l=o[o.length-1];if(l){const n=Math.ceil(Math.max(Math.abs(X-l[0]),Math.abs(Y-l[1]))/2.5);for(let i=1;i<n;i++)o.push([l[0]+(X-l[0])*i/n,l[1]+(Y-l[1])*i/n])}o.push([X,Y])}return o});
const sArea=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
function mesh(topo){
 const arcs=arcsOf(topo),gs=Object.values(topo.objects)[0].geometries,pos=[],ids=[],idx=[],side=arcs.map(()=>[-1,-1]),feats=[];
 gs.forEach((g,f)=>{const polys=g.type=='Polygon'?[g.arcs]:g.type=='MultiPolygon'?g.arcs:[];let A=0,X=0,Y=0,Z=0,best=0,bp=null;const rs=[];let bb=[999,999,-999,-999];
  for(const P of polys){const flat=[],holes=[];let ext;P.forEach((ring,h)=>{const r=[];for(const a of ring){const p=a<0?arcs[~a].slice().reverse():arcs[a];for(let i=r.length?1:0;i<p.length;i++)r.push(p[i])}r.pop();const s=sArea(r);const left=(s>0)==(h==0);
    for(const a of ring){const k=a<0?~a:a,fw=a>=0;side[k][left==fw?0:1]=f}
    if(h)holes.push(flat.length/2);else ext=r;for(const p of r)flat.push(p[0],p[1])});
   rs.push(P.map((_,h)=>flat.slice(h?holes[h-1]*2:0,h<holes.length?holes[h]*2:undefined)));
   const tri=earcut(flat,holes),base=pos.length/3;for(let i=0;i<flat.length;i+=2){pos.push(...sph(flat[i],flat[i+1]));ids.push(f);bb=[Math.min(bb[0],flat[i]),Math.min(bb[1],flat[i+1]),Math.max(bb[2],flat[i]),Math.max(bb[3],flat[i+1])]}
   const LL=flat.slice(),mid={};const add=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(mid[k]==null){const x=(LL[a*2]+LL[b*2])/2,y=(LL[a*2+1]+LL[b*2+1])/2;mid[k]=LL.length/2;LL.push(x,y);pos.push(...sph(x,y));ids.push(f)}return mid[k]};
   const st=[];for(let i=0;i<tri.length;i+=3)st.push([tri[i],tri[i+1],tri[i+2],0]);
   while(st.length){const[a,b,c,n]=st.pop();const L=(p,q)=>Math.hypot((LL[p*2]-LL[q*2]),LL[p*2+1]-LL[q*2+1]);const l=[L(a,b),L(b,c),L(c,a)],m=Math.max(...l);if(m>8&&n<9){const i=l.indexOf(m),v=[a,b,c],p=v[i],q=v[(i+1)%3],r=v[(i+2)%3],k=add(p,q);st.push([p,k,r,n+1],[k,q,r,n+1])}else idx.push(a+base,b+base,c+base)}
   const la=ext.reduce((s,p)=>s+p[1],0)/ext.length,ar=Math.abs(sArea(ext))*12364*Math.cos(la*RAD);let sx=0,sy=0,sa=0;for(let i=0,j=ext.length-1;i<ext.length;j=i++){const w=ext[j][0]*ext[i][1]-ext[i][0]*ext[j][1];sx+=(ext[i][0]+ext[j][0])*w;sy+=(ext[i][1]+ext[j][1])*w;sa+=w}
   const c=sa?[sx/sa/3,sy/sa/3]:ext[0],v=sph(...c);A+=ar;X+=v[0]*ar;Y+=v[1]*ar;Z+=v[2]*ar;if(ar>best){best=ar;bp=c}}
  feats.push({...g.properties,a:A,c:bp||[0,0],v:[X,Y,Z],r:rs,bb,best})});
 const seg=[];arcs.forEach((a,k)=>{const[l,r]=side[k];if(l<0&&r<0)return;for(let i=1;i<a.length;i++){const p=a[i-1],q=a[i];if((Math.abs(p[0])>179.98&&Math.abs(q[0])>179.98)||(p[1]<-89&&q[1]<-89))continue;seg.push(...sph(...p),...sph(...q),l,r)}});
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const buf=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 buf(new Float32Array(pos));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);buf(new Float32Array(ids));gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.FLOAT,false,0,0);buf(new Uint32Array(idx),gl.ELEMENT_ARRAY_BUFFER);
 const n=feats.length,h=Math.ceil(n/128),tx=gl.createTexture(),px=new Uint8Array(128*h*3*4);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,128,h*3,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 return{vao,n:idx.length,line:lineVao(seg),segs:seg.length/8,feats,tx,px,h}}
function lineVao(seg){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,strip);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(seg),gl.STATIC_DRAW);
 for(const[l,s,o]of[[1,3,0],[2,3,12],[3,2,24]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,32,o);gl.vertexAttribDivisor(l,1)}return v}
const put=m=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,m.tx);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,128,m.h*3,gl.RGBA,gl.UNSIGNED_BYTE,m.px)};
const setPx=(m,i,k,a,b,c,d)=>{const o=((Math.floor(i/128)+k*m.h)*128+i%128)*4;m.px[o]=a;m.px[o+1]=b;m.px[o+2]=c;m.px[o+3]=d};

// ---------- päivätarkat aikakaudet: solut ja niiden aikajanat ----------
const HIST={VALLAT,POHJA,TAPAHTUMAT,SODAT,KRONIKKA,PAIKAT};
{const L={ALE:[ALE],CAE:[CAE],ROO:[ROO.PUU,ROO.KEI],RIS:[RIS],HIST:[HIST],MS1:[MS1],IRAK:[IRAK],NYKY:[NYKY]};for(const k in L)for(const H of L[k]){H.MOTIT=PIHD[k].m;H.NUOLET=PIHD[k].n}}
const ERAS=[
 {id:'ale',a:D('-336-10-01'),b:D('-322-01-01'),H:ALE,geo:['d-geo','d-geo3'],dflt:'HEI',base:()=>'-323',before:[0,''],after:[D('-323-06-11'),'Aleksanterin perillisten aika'],laaja:1,vanha:1},
 {id:'puu',a:D('-322-01-01'),b:D('-58-01-01'),H:ROO.PUU,geo:['d-geo','d-geo3'],dflt:'HEI',base:t=>t<D('-250-01-01')?'-300':t<D('-150-01-01')?'-200':'-100',before:[0,''],after:[D('-62-12-15'),'Ensimmäisen triumviraatin aika'],laaja:1,vanha:1},
 {id:'cae',a:D('-58-01-01'),b:D('-29-01-01'),H:CAE,geo:['d-geo','d-geo3'],dflt:'HEI',base:()=>'-100',before:[D('-58-03-28'),'Ennen Gallian sotaa'],after:[D('-30-08-01'),'Octavianuksen yksinvalta'],laaja:1,vanha:1},
 {id:'kei',a:D('-29-01-01'),b:D('0118-01-01'),H:ROO.KEI,geo:['d-geo','d-geo3'],dflt:'HEI',base:t=>t<D('0050-01-01')?'-1':'100',before:[0,''],after:[D('0117-08-08'),'Rooman valtakunta laajimmillaan'],laaja:1,vanha:1},
 {id:'ris',a:D('1095-11-27'),b:D('1292-01-01'),H:RIS,geo:['d-geo!SY|LB|IL|PS|JO|TR62|TR63|TRC|TRB1|EG-SIN|EG-JS','d-geo3','d-geo5'],dflt:'HEI',base:t=>t<day(1200)?'1100':t<day(1279)?'1200':'1279',before:[D('1096-08-15'),'Paavi kutsuu ristiretkelle'],after:[D('1291-08-14'),'Ristiretkivaltiot ovat kukistuneet'],laaja:1,vanha:1},
 {id:'nap',a:day(1792),b:day(1816),H:HIST,geo:['d-geo'],dflt:'HRE',base:t=>t<day(1800)?'1783':'1800',before:[D('1792-04-20'),'Ennen vallankumoussotia'],after:[D('1815-07-08'),'Wienin kongressin Eurooppa']},
 {id:'m1',a:D('1914-06-28'),b:D('1919-06-29'),H:MS1,geo:['d-geo','d-geo3','d-geo4'],dflt:'NEJ',base:()=>'1914',before:[D('1914-07-28'),'Sarajevosta sotaan'],after:[D('1918-11-11'),'Aselevon jälkeen'],laaja:1},
 {id:'w2',a:ESPD.valmis?D('1936-07-17'):day(1937,7),b:day(1946),H:W2,geo:['d-geo!'+['ES','EH','MA-01','MA-15','MA-16',...(ITD.koodit?ITD.koodit.split('|'):[])].join('|'),'d-geo2','d-geo6','d-geo7'],dflt:'GBR',base:()=>'1938',before:[D('1937-07-07'),'Ennen sotaa'],after:[D('1945-09-02'),'Sodan jälkeen']},
 {id:'irak',a:day(1980,9,1),b:day(2012),H:IRAK,geo:['d-geo','d-geo3'],dflt:'HEI',base:t=>t<day(2003)?'1994':'2010',before:[D('1980-09-22'),'Ennen Irakin ja Iranin sotaa'],after:[D('2011-12-18'),'Yhdysvallat on vetäytynyt Irakista'],laaja:1},
 {id:'ny',laaja:1,a:day(2014,2,20),b:day(2027),H:NYKY,geo:['d-geo','d-geo3'],dflt:'RUS',base:()=>'2010',before:[0,''],after:[1e9,'']}];
const eraAt=t=>ERAS.find(e=>t>=e.a&&t<e.b)||null, inEra=t=>!!eraAt(t);
const km=(a,b)=>{const d=(a[0]-b[0]+540)%360-180;return Math.hypot(d*Math.cos((a[1]+b[1])/2*RAD),a[1]-b[1])*111.2};
const MESH={},meshOf=id=>MESH[id]??=(()=>{const[d,pois]=id.split('!'),T=data(d),ob=Object.values(T.objects)[0],re=pois&&new RegExp('^('+pois+')'),m=mesh(re?{...T,objects:{c:{geometries:ob.geometries.filter(g=>!re.test(g.properties.u))}}}:T),byU={};m.feats.forEach(f=>(byU[f.u]??=[]).push(f));return Object.assign(m,{byU})})();
const at=(f,t)=>{let r=f.log[0];for(const l of f.log)if(l[0]<=t)r=l;return r};
const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>y!=P[j][1]>y&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const lineKm=(L,x,y)=>{const k=Math.cos(y*RAD);let m=1e9;for(let i=1;i<L.length;i++){const ax=(L[i-1][0]-x)*k,ay=L[i-1][1]-y,bx=(L[i][0]-x)*k,by=L[i][1]-y,dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy,u=q?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/q)):0;m=Math.min(m,Math.hypot(ax+dx*u,ay+dy*u))}return m*111.2};
function build(E){if(E.F)return E;const H=E.H;E.M=E.geo.map(meshOf);E.OW=Object.keys(H.VALLAT);E.OI=Object.fromEntries(E.OW.map((k,i)=>[k,i+1]));E.COL=E.OW.map(k=>hex(H.VALLAT[k][1]));
 const byU={},F=E.F=[];E.M.forEach((m,mi)=>m.feats.forEach((f,i)=>{const c={f,m,i,u:f.u,n:f.n,c:f.c,a:f.a,v:f.v,log:[],sov:null};(byU[f.u]??=[]).push(F.length);F.push(c)}));E.cell=new Map(F.map(c=>[c.f,c]));
 const codes=Object.keys(byU),cache={},sel=s=>cache[s]??=(()=>{const k=s.split(/\s+/).filter(Boolean),neg=k.filter(x=>x[0]=='-').map(x=>x.slice(1)),p=k.filter(x=>x[0]!='-');return codes.filter(c=>p.some(x=>x=='*'||c.startsWith(x))&&!neg.some(x=>c.startsWith(x))).flatMap(c=>byU[c])})();
 for(const[o,s]of H.POHJA)for(const i of sel(s))F[i].sov=o;for(const f of F){f.sov??=E.dflt;f.log.push([-1e9,f.sov,null])}
 const push=(f,t,s,c)=>{f.log=f.log.filter(l=>l[0]!=t);f.log.push([t,s,c]);f.log.sort((a,b)=>a[0]-b[0])};
 for(const e of H.TAPAHTUMAT.map((e,i)=>({...e,t:D(e.d),i})).sort((a,b)=>(a.om&&a.k=='P')-(b.om&&b.k=='P')||a.t-b.t||a.i-b.i)){const o=e.opt||{},not=o.not?new Set(sel(o.not)):null,has=(l,x)=>l.split(' ').includes(x);
  let ring=null;if(o.ring){const own=new Set(sel('CZ SK'));ring=F.filter((f,i)=>/^(DE|AT|PL)/.test(f.u)&&!own.has(i))}
  const L=sel(e.sel).filter(i=>{const f=F[i],s=at(f,e.t),c=f.c;if(not?.has(i))return false;if(o.sov&&s[1]!=o.sov||o.sovis&&!has(o.sovis,s[1])||o.sovnot&&s[1]==o.sovnot||o.occis&&!has(o.occis,s[2]||'-')||o.occnot&&s[2]==o.occnot)return false;if(o.s!=null&&c[1]>=o.s||o.n!=null&&c[1]<o.n||o.e!=null&&c[0]<o.e)return false;if(o.r&&km(c,o.r)>o.r[2]||o.poly&&!inPoly(o.poly,...c))return false;if(ring&&!ring.some(g=>km(g.c,c)<(ITD.koodit?41:58)))return false;return true});
  if(e.k=='S'){for(const i of L){const f=F[i];if(o.keep){const cur=at(f,e.t),own=l=>{const c=l[2]||(o.keep==2?e.o:l[1]);return[l[0],e.o,c==e.o?null:c]};const later=f.log.filter(l=>l[0]>e.t).map(own);f.log=[...f.log.filter(l=>l[0]<e.t),own([e.t,cur[1],cur[2]]),...later]}else{f.log=f.log.filter(l=>l[0]<e.t);push(f,e.t,e.o,null)}}continue}
  const flip=(i,t)=>{const s=at(F[i],t);if(e.om){if(s[1]!=e.o||s[2]){F[i].log=F[i].log.filter(l=>l[0]<=t);push(F[i],t,e.o,null)}return}if(o.occ&&s[2]!=o.occ)return;const c=e.o==s[1]?null:e.o;if(s[2]!==c)push(F[i],t,s[1],c)};
  // Ukraina: valvontamonikulmiot (e.L) pohjana, päivätyt paikkakunnat (e.P) tarkentavat lähimmän 13 km:n solut
  if(e.k=='U'){const K=e.L.map(k=>({t:D(k.d),P:[k.v,k.v2,k.v3].filter(Boolean)})),PL=e.P.map(p=>({t:D(p[0]),c:[p[2],p[1]],n:p[3],o:p[4]=='RUS'})),V=e.P2.map(D);for(const p of PL)p.late=PL.some(q=>q.n==p.n&&q.t>D('2022-06-01'));
   for(const i of L){const f=F[i],[x,y]=f.c,ru=f.sov=='RUS',crim=/^RU-4/.test(f.u);if(crim)continue;let ev=[];if(!ru){const sd=K.map(k=>k.P.some(p=>inPoly(p,x,y)));if(sd[0]&&x>37)ev.push([Math.round(V[0]+(V[1]-V[0])*Math.min(1,km(f.c,[38.6,48.2])/140)),true]);else if(sd[0])ev.push([K[0].t,true]);const dist=k=>Math.min(...k.P.map(p=>lineKm([...p,p[0]],x,y)));for(let k=1;k<K.length;k++)if(sd[k]!=sd[k-1]){const a=dist(K[k-1]),b=dist(K[k]);ev.push([Math.round(K[k-1].t+(K[k].t-K[k-1].t)*Math.max(.05,Math.min(1,a/(a+b||1)))),sd[k]])}}
    let best=null,bd=13.5;for(const p of PL){const d=km(p.c,f.c)+(p.late?0:4);if(d<bd){bd=d;best=p.n}}if(best){const own=PL.filter(p=>p.n==best),a=own[0],z=own[own.length-1];ev=[...ev.filter(v=>v[0]<a.t&&!a.o||v[0]>z.t&&!z.o),...own.map(p=>[p.t,p.o])]}ev.sort((a,b)=>a[0]-b[0]);
    for(const[t,r]of ev){const s=at(f,t),c=r==ru?null:r?'RUS':'UKR';if(s[2]!==c)push(f,t,s[1],c)}}continue}
  // päivätyt paikkakunnat: solu seuraa lähintä paikkaa ikkunan w aikana. e.P = [[lon,lat,[[pvm,haltija|null],...]],...]
  if(e.k=='P'){const w0=e.t,w1=D(e.w),P=e.P.map(p=>({c:[p[0],p[1]],x:p[3],l:(q=>{const b=q.filter(x=>x[0]<w0).pop(),l=q.filter(x=>x[0]>=w0&&x[0]<=w1);return b&&l[0]?.[0]!==w0?[[w0,b[1]],...l]:l})(p[2].map(x=>[D(x[0]),x[1]]))})).filter(p=>p.l.length);for(const i of L){const f=F[i];if(e.vain&&!has(e.vain,at(f,w0)[1]))continue;let b=null,bd=e.km;for(const p of P){let d=km(p.c,f.c);if(e.sis&&d<120&&f.f.r.some(q=>{const r=q[0];let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if(r[i+1]>p.c[1]!=r[j+1]>p.c[1]&&p.c[0]<(r[j]-r[i])*(p.c[1]-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c}))d-=p.x?2000:1000;if(d<bd){bd=d;b=p}}if(!b)continue;const end=at(f,w1),st=at(f,w0-1);f.log=f.log.filter(l=>l[0]<w0||l[0]>w1);if(e.om){for(const[t,h]of b.l)push(f,t,h,null);continue}let last=st[2];for(const[t,h]of b.l){const s=at(f,t),c=!h||h==s[1]?null:h;if(c!==last)push(f,t,s[1],c);last=c}if(!e.jatka&&end[2]!==last)push(f,w1,end[1],end[2])}continue}
  if(e.k=='O'){const t1=D(e.e),d=L.map(i=>km(F[i].c,e.p)),mx=Math.max(1,...d),mn=Math.min(...d);L.forEach((i,j)=>flip(i,Math.round(e.t+(t1-e.t)*(mx>mn?(d[j]-mn)/(mx-mn):0))))}
  else if(e.k=='F'){const K=e.L.map(([d,l,z])=>{const f=l[0],g=l[l.length-1];return{t:D(d),l,p:[...l,...(z||o.sulku).map(([x,y])=>[x=='x'?g[0]:x=='f'?f[0]:x,y])]}}),PK=(o.ohita||[]).map(p=>({p,a:D(p[3]),b:D(p[4]),s:p[5]=='b'})),MT=o.motti?.map(([d,p])=>({t:D(d),p})).sort((a,b)=>a.t-b.t);
   for(const i of L){const f=F[i],[x,y]=f.c;if(o.vain&&!has(o.vain,at(f,e.t)[1]))continue;const sd=K.map(k=>[inPoly(k.p,x,y),0]);let ev=[];if(o.alku&&sd[0][0])ev.push([K[0].t,true]);for(let k=1;k<K.length;k++)if(sd[k][0]!=sd[k-1][0]){const d0=lineKm(K[k-1].l,x,y),d1=lineKm(K[k].l,x,y);ev.push([Math.round(K[k-1].t+(K[k].t-K[k-1].t)*Math.max(.02,Math.min(1,d0/(d0+d1||1)))),sd[k][0]])}
    for(const q of PK)if(km(f.c,q.p)<=q.p[2]){const side=t=>{let r=sd[0][0];for(const v of ev)if(v[0]<=t)r=v[1];return r},a0=side(q.a),b0=side(q.b);ev=ev.filter(v=>v[0]<q.a||v[0]>q.b);ev.push([q.a,q.s,q.p[6]]);ev.push([q.b,b0]);ev.sort((a,b)=>a[0]-b[0])}
    // päivittäinen suljettu motti o.motti=[[pvm,monikulmio],...]: sisällä oleva solu kuuluu puolelle b
    if(MT){const side=t=>{let r=sd[0][0];for(const v of ev)if(v[0]<=t)r=v[1];return r},m0=MT[0].t,m1=MT[MT.length-1].t,out=ev.filter(v=>v[0]<m0||v[0]>m1);const eka=inPoly(MT[0].p,x,y),kk=o.keski&&km(f.c,o.keski)<o.keski[2];if(eka){for(let j=out.length-1;j>=0;j--)if(out[j][0]>=m0-1&&out[j][0]<=m1)out.splice(j,1)}let last=eka?false:side(m0-1);for(const m of MT){const r=inPoly(m.p,x,y)||kk&&m.t<m1?false:side(m.t);if(r!==last)out.push([m.t,r]);last=r}ev=out.sort((a,b)=>a[0]-b[0])}
    for(const[t,a,h]of ev){const S=a?e.a:e.b,s=at(f,t),c=h?(h==s[1]?null:h):has(S[1],s[1])?null:S[0]==s[1]?null:S[0];if(s[2]!==c)push(f,t,s[1],c)}}}
  else{const P=e.pts.map(p=>[D(p[0]),p[1],p[2]]),S=[];for(let k=0;k<P.length;k++){const a=P[k],b=P[k+1]||a;for(let t=a[0];t<b[0]||t==a[0];t++){const u=b[0]>a[0]?(t-a[0])/(b[0]-a[0]):0;S.push([t,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u])}}
   for(const i of L)for(const s of S)if(km(F[i].c,[s[1],s[2]])<=e.km){flip(i,s[0]);break}}}
 for(const f of F){const o=[];for(const l of f.log){const p=o[o.length-1];if(!p||p[1]!=l[1]||p[2]!=l[2])o.push(l)}f.log=o}
 E.labels=[];return E}
let labels=[],lastLabel=null;
function paintU(E,t){const cnt={},{F,OI,COL}=E,V=E.H.VALLAT;if(E!=paintU.e){paintU.e=E;labels=E.labels;lastLabel=null}
 for(const f of F){const L=f.log,U=f.m,i=f.i;let k=0;while(k+1<L.length&&L[k+1][0]<=t+1)k++;const cur=L[k],pr=L[k-1]||cur;let u=Math.min(1,Math.max(0,t+1-cur[0]));if(k==0)u=1;
  const c1=COL[OI[cur[2]||cur[1]]-1],c0=COL[OI[pr[2]||pr[1]]-1],s=COL[OI[cur[1]]-1];const live=u>=.5?cur:pr;const age=t-cur[0];const heat=k&&age<14&&(cur[2]||pr[2])?Math.exp(-Math.max(0,age)/4)*u:0;
  setPx(U,i,0,c0[0]+(c1[0]-c0[0])*u,c0[1]+(c1[1]-c0[1])*u,c0[2]+(c1[2]-c0[2])*u,heat*255);setPx(U,i,1,s[0],s[1],s[2],cur[2]?255*u:0);setPx(U,i,2,OI[live[1]],OI[live[2]||live[1]],0,0);
  f.now=live;const q=cnt[live[1]]??={a:0,v:[0,0,0]};q.a+=f.a;for(let j=0;j<3;j++)q.v[j]+=f.v[j]}
 E.M.forEach(put);
 const key=Object.entries(cnt).map(([k,q])=>k+Math.round(q.a)).join();if(key!=lastLabel){lastLabel=key;const nl=[];for(const k in cnt){const q=cnt[k];if(q.a<1500||E.H.EINIMI?.includes(k)||k=='HRE'&&q.a<9000)continue;const home=E.H.KOTI?.[k];const n=Math.hypot(...q.v),v=q.v.map(x=>x/n),c=home||[Math.atan2(v[1],v[0])/RAD,Math.asin(v[2])/RAD];let b=null,bd=1e9;for(const f of F)if(f.now[1]==k){const d=km(f.c,c)-Math.sqrt(f.a)*.4;if(d<bd){bd=d;b=f.c}}
   const to=home||bd<60?c.slice(0,2):b,old=labels.find(l=>l.k==k);nl.push({k,n:V[k][0],a:home?home[2]:q.a,to,at:old?old.at:to.slice()})}labels=E.labels=nl}}
// ---------- maailmankartat ----------
const SN=[...document.querySelectorAll('script[data-snap]')].map(s=>({y:+s.dataset.snap,el:s,ex:s.dataset.ex})),SNAPS=SN.filter(s=>!s.ex).sort((a,b)=>a.y-b.y),EX=Object.fromEntries(SN.filter(s=>s.ex).map(s=>[s.y,s]));
const hsh=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))};return[f(0),f(8),f(4)]};
const wcol=o=>{for(const[r,c]of MVARIT)if(r.test(o))return hex(c);const h=hsh(o);return!o||KANSAT.test(o)?hsl(80+h%40,.08,.5+h%5*.012):hsl(h%360,.3+h%4*.03,.62+(h>>5)%5*.02)};
function snap(s){if(s.m)return s.m;const m=mesh(JSON.parse(s.el.textContent));const ix={};let n=0;const L={};m.feats.forEach((f,i)=>{const o=f.o||f.n||'',c=wcol(o),tribal=!o||KANSAT.test(o),id=ix[tribal?'~':o]??=++n;setPx(m,i,0,...c,0);setPx(m,i,1,...c,0);setPx(m,i,2,id%256,id%256,id>>8,0);const nm=f.n||f.o;if(nm&&!tribal&&!/^\d/.test(nm)){const l=L[nm]??={n:NIMET[nm]||nm,a:0,b:0,to:f.c};l.a+=f.a;if(f.best>l.b){l.b=f.best;l.to=f.c}}});
 put(m);m.labels=Object.values(L).filter(l=>l.a>6000).map(l=>({...l,at:l.to}));return s.m=m}
const snapAt=t=>{const y=dateOf(t).getUTCFullYear();let r=SNAPS[0];for(const s of SNAPS)if((s.y<0?s.y+1:s.y)<=y)r=s;return r};
// ---------- vesistöt ----------
const linesOf=(topo)=>{const A=arcsOf(topo),s=[];for(const g of Object.values(topo.objects)[0].geometries){const w=(a)=>{if(typeof a=='number'){const p=A[a<0?~a:a];for(let i=1;i<p.length;i++)s.push(...sph(...p[i-1]),...sph(...p[i]),g.properties?.r||0,0)}else a.forEach(w)};if(g.arcs)w(g.arcs)}return{v:lineVao(s),n:s.length/8}};
const RIV=linesOf(data('d-riv')),LAKE=mesh(data('d-lake'));LAKE.feats.forEach((f,i)=>{setPx(LAKE,i,0,37,84,88,0);setPx(LAKE,i,2,1,1,0,0)});put(LAKE);
// ---------- maiseman muutokset: uudet saaret, kuivatut ja täytetyt vedet, muinaiset rannat ----------
const MAI=data('d-mai').map(x=>{const y={...x,a:x.a?D(x.a):-1e9,b:x.b?D(x.b):1e9};if(x.t=='saari'){const k=Math.cos(x.c[1]*RAD),r=x.km/222.4;y.p=[Array.from({length:19},(_,i)=>{const a=i%18*Math.PI/9,q=r*(1+.13*Math.sin(i%18*2.4));return[x.c[0]+Math.cos(a)*q/k,x.c[1]+Math.sin(a)*q]})]}return y});
const MT={};let MK=null;const maiMesh=t=>{const on=[];MAI.forEach((x,i)=>{if(x.t!='kanava'&&t>=x.a&&t<x.b)on.push(i)});const key=on.join();if(MK?.key==key)return MK;if(MT[key])return MK=MT[key];const arcs=[],gs=[],Q=1e4;for(const i of on)for(const r of MAI[i].p){let X=0,Y=0;arcs.push(r.map(([x,y])=>{const a=Math.round(x*Q),b=Math.round(y*Q),d=[a-X,b-Y];X=a;Y=b;return d}));gs.push({type:'Polygon',arcs:[[arcs.length-1]],properties:{i,vesi:MAI[i].t=='vesi',ring:r}})}
 const m=mesh({arcs,transform:{scale:[1/Q,1/Q],translate:[0,0]},objects:{m:{geometries:gs}}});m.key=key;m.feats.forEach((f,i)=>{setPx(m,i,0,37,84,88,0);setPx(m,i,2,255,255,255,0)});put(m);return MK=MT[key]=m};
// kuivan maan väri tulee viereiseltä alueelta
const maiPaint=(m,ms,key)=>{if(m.base!=key){m.base=key;m.src=m.feats.map(f=>{if(f.vesi)return null;const c=f.c;for(const k of[1,1.15,1.4,2,4])for(let i=0;i<f.ring.length;i+=Math.max(1,f.ring.length>>4)){const p=f.ring[i],x=c[0]+(p[0]-c[0])*k,y=c[1]+(p[1]-c[1])*k;for(const w of ms.slice().reverse()){const h=hit(w,x,y);if(h)return[w,w.feats.indexOf(h)]}}return null})}
 let ch=false;m.src.forEach((q,i)=>{if(!q)return;const[w,j]=q,o=((Math.floor(j/128))*128+j%128)*4,n=((Math.floor(i/128))*128+i%128)*4;for(let k=0;k<3;k++)if(m.px[n+k]!=w.px[o+k]){m.px[n+k]=w.px[o+k];ch=true}});if(ch)put(m)};
let dirty=true;const tRW=imgTex($('rw').src,1),tRE=imgTex($('re').src,2);

// ---------- kamera ----------
let Wd=1,Hd=1,dpr=1;const cam={lon:13,lat:49,z:1},view={cy:.5};let fly=null;
const base=()=>Math.min(Wd,Hd*1.1)*.46, Rpx=()=>base()*cam.z, cX=()=>Wd/2+(Wd>1000?0:0), cY=()=>Hd*view.cy;
let M=[];const rot=()=>{const a=cam.lon*RAD,b=cam.lat*RAD,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);M=[[-sa,ca,0],[-sb*ca,-sb*sa,cb],[cb*ca,cb*sa,sb]]};
const pr=(lo,la)=>{const v=sph(lo,la),r=Rpx(),x=M[0][0]*v[0]+M[0][1]*v[1],y=M[1][0]*v[0]+M[1][1]*v[1]+M[1][2]*v[2],z=M[2][0]*v[0]+M[2][1]*v[1]+M[2][2]*v[2];return[cX()+x*r,cY()-y*r,z]};
const inv=(px,py)=>{const r=Rpx(),x=(px-cX())/r,y=(cY()-py)/r,h=x*x+y*y;if(h>1)return null;const z=Math.sqrt(1-h),q=[0,1,2].map(i=>M[0][i]*x+M[1][i]*y+M[2][i]*z);return[Math.atan2(q[1],q[0])/RAD,Math.asin(Math.max(-1,Math.min(1,q[2])))/RAD]};
const clampCam=()=>{cam.lat=Math.max(-84,Math.min(84,cam.lat));cam.lon=(cam.lon+540)%360-180;cam.z=Math.max(.75,Math.min(1000,cam.z))};
const flyTo=(lon,lat,z,ms=1100)=>{if(calm)ms=1;const dl=(lon-cam.lon+540)%360-180;fly={t0:performance.now(),ms,a:{...cam},dl,db:lat-cam.lat,z:z||cam.z};dirty=true};
const size=()=>{Wd=innerWidth;Hd=innerHeight;dpr=Math.min(2,devicePixelRatio||1);for(const c of[cv,ov]){c.width=Wd*dpr;c.height=Hd*dpr}const top=$('head').getBoundingClientRect().bottom,bot=$('dock').getBoundingClientRect().top;view.cy=Wd<760?((top*.55+bot)/2)/Hd:bot/2/Hd+.02;tl();dirty=true};

function draw3d(){
 gl.viewport(0,0,cv.width,cv.height);const r=Rpx()*dpr,C=[cX()*dpr,(Hd-cY())*dpr];const R=new Float32Array([M[0][0],M[1][0],M[2][0],M[0][1],M[1][1],M[2][1],M[0][2],M[1][2],M[2][2]]),I=new Float32Array([...M[0],...M[1],...M[2]]);
 const use=(P)=>{gl.useProgram(P.p);const u=P.u;if(u.R)gl.uniformMatrix3fv(u.R,false,R);if(u.I)gl.uniformMatrix3fv(u.I,false,I);if(u.V)gl.uniform2f(u.V,cv.width,cv.height);gl.uniform2f(u.C,...C);gl.uniform1f(u.S,r);if(u.dpr)gl.uniform1f(u.dpr,dpr);if(u.T)gl.uniform1i(u.T,0);return u};
 gl.disable(gl.BLEND);use(pSea);gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3);
 const zf=Math.min(1.7,Math.max(.32,Math.sqrt(Rpx()/1700)));
 const land=(m,A,ohut)=>{if(A<=.01)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,m.tx);let u=use(pFill);gl.uniform1f(u.A,A);if(A<1){gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}else gl.disable(gl.BLEND);gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0);
  u=use(pEdge);gl.bindVertexArray(m.line);gl.uniform1f(u.A,A);gl.enable(gl.BLEND);if(A>=1&&!ohut){gl.blendEquation(gl.MIN);gl.uniform1f(u.wd,9*dpr*zf);for(const k of[0,1]){gl.uniform1i(u.mode,k);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,m.segs)}}
  gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(u.mode,2);gl.uniform1f(u.wd,(ohut?.6:.95)*dpr*zf);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,m.segs)};
 for(const l of layers)land(l.m,l.A);
 if(cam.z>1){const u=use(pLine);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(u.col,.12,.3,.33,Math.min(.62,(cam.z-1)*.6));gl.uniform1f(u.wd,.55*dpr*zf);gl.bindVertexArray(RIV.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,RIV.n)}
 {gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,LAKE.tx);const u=use(pFill);gl.uniform1f(u.A,1);gl.disable(gl.BLEND);gl.bindVertexArray(LAKE.vao);gl.drawElements(gl.TRIANGLES,LAKE.n,gl.UNSIGNED_INT,0)}
 if(MK?.n)land(MK,1,1);gl.blendEquation(gl.FUNC_ADD);
 {gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.DST_COLOR,gl.ZERO);const u=use(pRel);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tRW);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tRE);gl.uniform1i(u.rw,1);gl.uniform1i(u.re,2);gl.uniform1f(u.amp,on('l-relief')?1.5:0);gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3)}}
const on=i=>$(i).checked;

// ---------- tila ----------
let T=D('1939-11-30'),playing=false,speed=7,layers=[],prevBase=null,fade=1,curKey='';
const setT=(t,user)=>{T=Math.max(T0,Math.min(T1-1,t));if(user)T=Math.floor(T);dirty=true;stale=true};let stale=true;
function sync(){ // valitse kerrokset
 const E=eraAt(T);let key,mk;if(E){const y=E.base(T);key=E.id+y;mk=()=>[snap(EX[y]),...build(E).M]}else{const s=snapAt(T);key='s'+s.y;mk=()=>[snap(s)]}
 if(key!=curKey){const nx=mk();prevBase=curKey&&!calm?layers.filter(l=>l.A>=1).map(l=>l.m):null;curKey=key;fade=prevBase?0:1;layers=nx.map(m=>({m,A:1}));sync.now=nx}
 if(fade<1){fade=Math.min(1,fade+.07);layers=[...prevBase.map(m=>({m,A:1})),...sync.now.map(m=>({m,A:fade}))];if(fade>=1)layers=sync.now.map(m=>({m,A:1}));dirty=true}
 if(E)paintU(E,T);const m=maiMesh(T);if(m.n)maiPaint(m,sync.now,curKey+m.key)}
// Henkilöiden reitit: pysyvät paikassa, kunnes seuraavaan paikkaan on lähdettävä
const lerp=(a,b,u)=>[((a[0]+((b[0]-a[0]+540)%360-180)*u)+540)%360-180,a[1]+(b[1]-a[1])*u];
const PPL=[{id:'nap',n:'Napoleon',s:'N',c:'#24449a',v:110,end:null,d:data('d-nap')},...data('d-ppl')].map(P=>{const L=P.L=P.d.map(a=>({t:D(a[0]),n:a[1],p:[a[3],a[2]],x:a[4],s:a[5]=='s'}));
 L.forEach((a,i)=>{const b=L[i+1];a.go=b?(/^Merellä/.test(a.n)||/^Merellä/.test(b.n)?a.t:Math.max(a.t,b.t-Math.max(P.v>200?.6:1,km(a.p,b.p)/P.v))):1e9});P.a=L[0].t;P.b=P.end?D(P.end)+1:L[L.length-1].t+1;P.at=P.a;return P});
const perAt=(P,t)=>{const L=P.L;if(t<P.a||t>P.b)return null;let lo=0,hi=L.length-1;while(lo<hi){const m=(lo+hi+1)>>1;L[m].t<=t?lo=m:hi=m-1}const a=L[lo],b=L[lo+1],u=b&&t>a.go?Math.min(1,(t-a.go)/Math.max(.01,b.t-a.go)):0;return{i:lo,a,b,u,p:b?lerp(a.p,b.p,u):a.p}};
const act=t=>PPL.filter(P=>t>=P.a&&t<=P.b);
const armAt=(a,t)=>{const p=a.p;if(t<p[0][0]||t>p[p.length-1][0]+3)return null;let i=0;while(i+1<p.length&&p[i+1][0]<=t)i++;const q=p[i],r=p[i+1];return{q,p:r?lerp([q[1],q[2]],[r[1],r[2]],(t-q[0])/(r[0]-q[0]||1)):[q[1],q[2]]}};
const LV={armeija:0,armeijakunta:1,divisioona:2,prikaati:3,osasto:3,laivasto:4,lentotukialus:5,taistelulaiva:5};
function info(E){if(E.KR)return E;const H=E.H,d=E.id=='nap'?null:data('d-'+E.id);
 E.KR=[...H.KRONIKKA.map(k=>({key:k[0]+'|'+k[4],t:D(k[0]),b:k[1]=='t',p:[k[2],k[3]],n:k[4],x:k[5],w:k[6],v:k[7],u:k[8],ly:k[9]})),...(H.KONFERENSSIT||[]).map(k=>({key:k[0]+'|'+k[4],t:D(k[0]),e:D(k[1]),k:1,p:[k[2],k[3]],n:k[4],who:k[5],x:k[6],w:3}))].sort((a,b)=>a.t-b.t);
 E.WARS=H.SODAT.map(s=>({a:D(s[0]),b:D(s[1]),n:s[2]}));
 E.ARM=d?(d.units||[]).map(a=>({n:a.n,o:a.o,l:LV[a.l]??1,p:a.p.map(q=>[D(q[0]),q[2],q[1],q[3],q[4]])})):ARMEIJAT.map(([n,o,p])=>({n,o,l:0,p:p.map(q=>[D(q[0]),q[1],q[2]])}));
 E.HIT=d?(d.hits||[]).map(h=>({...h,t:D(h.d),a:h.a&&[h.a[1],h.a[0]],b:[h.b[1],h.b[0]]})).sort((a,b)=>a.t-b.t):[];if(d?.shoah){const s=d.shoah;E.SH={p:s.p.map(x=>({...x,A:x.a?D(x.a):-1e9,B:x.b?D(x.b):D(x.a||'1945-05-08')})),k:s.k.map(r=>({t:D(r[0]),e:(j=>j?D(`${j[3]}-${j[2].padStart(2,0)}-${j[1].padStart(2,0)}`):r[1]?Math.max(D(r[1]),D(r[0])+.6):D(r[0])+2)(/^Jakso .*–(\d+)\.(\d+)\.(\d{4})/.exec(r[9]||'')),a:[r[3],r[2]],b:[r[6],r[5]],n:r[4],l:r[7],m:r[8],x:r[9],u:r[10]})).sort((a,b)=>a.t-b.t)};E.KR=[...E.KR,...s.r.map(k=>({key:k[0]+'|'+k[4],t:D(k[0]),b:false,p:[k[2],k[3]],n:k[4],x:k[5],w:k[6],u:k[7],sh:1}))].sort((a,b)=>a.t-b.t)}
 E.PV=d?.paivat?new Map(d.paivat.map(p=>[D(p[0]),p])):null;const KU=d?.kuvaukset;if(KU)for(const k of E.KR)k.L=KU[k.key];return E}
ERAS.forEach(info);
// motit ja saarrostukset: päivätyt ääriviivat, välipäivät lasketaan kun pisteitä on yhtä monta
for(const E of ERAS)E.MOT=(E.H.MOTIT||[]).map(m=>({...m,A:D(m.a),B:D(m.b),K:m.t.map(([d,p])=>({t:D(d),p}))})).sort((a,b)=>b.B-b.A-a.B+a.A);
for(const E of ERAS)E.NUO=(E.H.NUOLET||[]).map(m=>({...m,A:D(m.a),B:D(m.b),H:m.h.map(h=>({n:h.n,p:h.p.map(q=>[D(q[0]),q[1],q[2]])}))}));
// nuolen haara hetkellä t: kuljetut pisteet ja kärki
const haara=(p,t)=>{const o=[];let i=0;while(i<p.length&&p[i][0]<=t)o.push([p[i][1],p[i][2]]),i++;if(i&&i<p.length&&p[i][0]>p[i-1][0])o.push(lerp([p[i-1][1],p[i-1][2]],[p[i][1],p[i][2]],(t-p[i-1][0])/(p[i][0]-p[i-1][0])));return o};
const motAt=(m,t)=>{let i=0;while(i+1<m.K.length&&m.K[i+1].t<=t)i++;const a=m.K[i],b=m.K[i+1];return b&&b.p.length==a.p.length?a.p.map((p,j)=>lerp(p,b.p[j],(t-a.t)/(b.t-a.t))):a.p};
const LM=data('d-lahi');for(const k of['j','s'])LM[k]=LM[k].map(f=>({f,b:[Math.min(...f.filter((_,i)=>i%2==0)),Math.min(...f.filter((_,i)=>i%2)),Math.max(...f.filter((_,i)=>i%2==0)),Math.max(...f.filter((_,i)=>i%2))]}));

// ---------- 2D-kerros ----------
const SER='"Bodoni Moda",Didot,"Bodoni 72",Georgia,serif',SAN='"Instrument Sans",system-ui,sans-serif';
{const m=cx.measureText.bind(cx);cx.measureText=s=>m(tr(s))}
const txt=(s,x,y,f,fill,halo,w=3)=>{s=tr(s);cx.font=f;cx.lineJoin='round';if(halo){cx.strokeStyle=halo;cx.lineWidth=w;cx.strokeText(s,x,y)}cx.fillStyle=fill;cx.fillText(s,x,y)};
let boxes=[],UIB=[];const uib=()=>UIB=['date','phase','nap','news','tools'].map(i=>$(i)).filter(e=>!e.hidden).map(e=>{const b=e.getBoundingClientRect();return[b.left-4,b.top-2,Math.min(b.right,b.left+(e.id=='date'||e.id=='phase'||e.id=='nap'?330:9999)),b.bottom+2]});const free=(x,y,w,h)=>{const b=[x-w/2,y-h/2,x+w/2,y+h/2];if(boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]))return false;boxes.push(b);return true};
function hat(x,y,s){cx.save();cx.translate(x,y);cx.scale(s,s);cx.beginPath();cx.arc(0,0,15,0,7);cx.fillStyle='#fbf7ec';cx.shadowColor='#0009';cx.shadowBlur=8;cx.fill();cx.shadowBlur=0;cx.lineWidth=2.4;cx.strokeStyle='#24449a';cx.stroke();
 cx.beginPath();cx.moveTo(-12,4.6);cx.bezierCurveTo(-9.5,3.6,-8.5,-1,-6,-4.6);cx.bezierCurveTo(-3,-8.6,3,-8.6,6,-4.6);cx.bezierCurveTo(8.5,-1,9.5,3.6,12,4.6);cx.bezierCurveTo(8,7.4,4,5,0,5);cx.bezierCurveTo(-4,5,-8,7.4,-12,4.6);cx.fillStyle='#17181d';cx.fill();
 for(const[r,c]of[[2.7,'#d23b3b'],[1.8,'#fff'],[.9,'#2f56b8']]){cx.beginPath();cx.arc(3.6,-1.4,r,0,7);cx.fillStyle=c;cx.fill()}cx.restore()}
function disc(x,y,P,sel){if(P.id=='nap')return hat(x,y,1.15);cx.beginPath();cx.arc(x,y,sel?15:12.5,0,7);cx.fillStyle='#fbf7ec';cx.shadowColor='#0009';cx.shadowBlur=7;cx.fill();cx.shadowBlur=0;cx.lineWidth=3;cx.strokeStyle=P.c;cx.stroke();txt(P.s,x,y+.5,'600 '+(P.s.length>1?11:13.5)+'px '+SAN,'#17181d')}
function draw2d(now){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,Wd,Hd);boxes=UIB.slice();cx.textAlign='center';cx.textBaseline='middle';const era=eraAt(T),R=Rpx(),V=era?.H.VALLAT;
 // henkilöt: samassa paikassa olevat levitetään vierekkäin
 const pp=on('l-ppl')?act(T).map(P=>{const n=perAt(P,T),q=pr(...n.p);return{P,n,x:q[0],y:q[1],z:q[2]}}).filter(q=>q.z>0):[];{const g=[];for(const q of pp){const h=g.find(h=>Math.hypot(h[0].x-q.x,h[0].y-q.y)<20);h?h.push(q):g.push([q])}for(const h of g){const{x,y}=h[0];h.forEach((q,i)=>{q.X=x+(i-(h.length-1)/2)*27;q.Y=y;q.m=h.length>1;boxes.push([q.X-15,q.Y-15,q.X+15,q.Y+15])})}}
 // jäljet
 if(on('l-route'))for(const P of act(T)){if(P.id!='nap'&&foll!=P.id)continue;const nap=perAt(P,T),L=P.L,span=P.id=='nap'?150:120,pts=[];for(let i=Math.max(0,nap.i-400);i<=nap.i;i++)if(L[i].t>T-span)pts.push([L[i].p,L[i].t]);if(!pts.length)pts.push([L[nap.i].p,T]);pts.push([nap.p,T]);
  for(const[w,c]of[[5,'#fbf7ec'],[2.4,P.c]])for(let i=1;i<pts.length;i++){const n=Math.ceil(km(pts[i-1][0],pts[i][0])/300)||1;cx.globalAlpha=Math.max(.08,1-(T-pts[i][1])/span)*.9;cx.lineWidth=w;cx.lineCap='round';cx.strokeStyle=c;for(let j=0;j<n;j++){const a=pr(...lerp(pts[i-1][0],pts[i][0],j/n)),b=pr(...lerp(pts[i-1][0],pts[i][0],(j+1)/n));if(a[2]<0||b[2]<0)continue;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke()}}cx.globalAlpha=1}
 // iskut: kaari lähtöpaikasta kohteeseen
 if(era&&on('l-hit'))for(const h of era.HIT){const LEN=h.k?1.7:4,age=T-h.t;if(age<0)break;if(age>LEN)continue;const f=1-age/LEN,q=pr(...h.b);if(h.a){const A=sph(...h.a),B=sph(...h.b),w=Math.acos(Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2]))||1e-6,g=u=>{const a=Math.sin((1-u)*w)/Math.sin(w),b=Math.sin(u*w)/Math.sin(w),v=[0,1,2].map(i=>A[i]*a+B[i]*b);const p=pr(Math.atan2(v[1],v[0])/RAD,Math.asin(Math.max(-1,Math.min(1,v[2])))/RAD);p[1]-=Math.sin(u*Math.PI)*w*R*.16;return p};const e=playing&&!calm?Math.min(1,.15+age*1.6):1;cx.strokeStyle='#ffd9a8';cx.lineWidth=2;cx.globalAlpha=f;cx.beginPath();let up=1,l;for(let k=0;k<=24;k++){const p=g(e*k/24);if(p[2]<0){up=1;continue}up?cx.moveTo(p[0],p[1]):cx.lineTo(p[0],p[1]);up=0;l=p}cx.stroke();if(l&&e<1){cx.beginPath();cx.arc(l[0],l[1],3,0,7);cx.fillStyle='#fff';cx.fill()}}
  if(q[2]>.05){cx.globalAlpha=f;cx.beginPath();for(let k=0;k<16;k++){const r=(k%2?4:10)*(h.k?.62:1),a=k*Math.PI/8;cx.lineTo(q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r)}cx.closePath();cx.fillStyle=h.o=='UKR'?'#ffe65c':h.k&&/ohjus|ballis|yhdis/.test(h.k)?'#ff6a3d':'#ffb347';cx.fill();cx.strokeStyle='#7a2408';cx.lineWidth=1.2;cx.stroke();if(R>(h.k?2600:500)){cx.font='500 12.5px '+SAN;const w=cx.measureText(h.n2).width;for(const dy of[-17,17,-31,31])if(free(q[0],q[1]+dy,w+6,15)){txt(h.n2,q[0],q[1]+dy,'500 12.5px '+SAN,'#ffe3bd','#17262ae6',3.5);break}}}cx.globalAlpha=1}

// lähimaasto: järvet ja tiet mottialueilta
 if(R>7000&&cam.lon>27&&cam.lon<34&&cam.lat>59.5&&cam.lat<66){const near=[inv(0,0),inv(Wd,0),inv(0,Hd),inv(Wd,Hd)].filter(Boolean);if(near.length==4){const bb=[Math.min(...near.map(q=>q[0])),Math.min(...near.map(q=>q[1])),Math.max(...near.map(q=>q[0])),Math.max(...near.map(q=>q[1]))],path=f=>{for(let i=0;i<f.length;i+=2){const p=pr(f[i],f[i+1]);i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])}};
  cx.globalAlpha=Math.min(1,(R-7000)/5000);cx.beginPath();for(const k of['j','s'])for(const{f,b}of LM[k])if(b[0]<bb[2]&&b[2]>bb[0]&&b[1]<bb[3]&&b[3]>bb[1]&&(b[2]-b[0])*R>220){path(f);cx.closePath()}cx.fillStyle='#25545a';cx.fill('evenodd');cx.lineJoin='round';
  for(const[w,c]of[[R>40000?4:2.6,'#3a332a99'],[R>40000?2:1.1,'#efe3c4']])for(const[n,f]of LM.t){if(!n&&R<14000)continue;cx.lineWidth=n?w*1.4:w;cx.strokeStyle=c;cx.beginPath();path(f);cx.stroke()}cx.globalAlpha=1}}
 // päivän rintamaviiva (tarkempi kuin aluesolut)
 if(era?.H.LINJAT&&R>1500){era.LN??=era.H.LINJAT.map(([d,p,m,e,n])=>({t:D(d),p,al:m,e:e?D(e):0,n:n||(m=='DUNKERQUE'?'Dunkerquen motti':''),m:!!n||m=='DUNKERQUE'}));const t=Math.floor(T);for(const l of era.LN){if(l.t>t)continue;const nx=era.LN.find(k=>k.t>l.t&&k.al==l.al);if(nx?nx.t<=t:t>(l.e||l.t))continue;for(const[w,c]of l.m?[[6,'#0c1416'],[3,'#ffe65c']]:[[5,'#0c1416'],[2.2,'#ffffff']]){cx.lineWidth=w;cx.strokeStyle=c;cx.lineJoin='round';cx.beginPath();let up=1;for(const q of l.p){const p=pr(q[0],q[1]);if(p[2]<.05){up=1;continue}up?cx.moveTo(p[0],p[1]):cx.lineTo(p[0],p[1]);up=0}cx.stroke()}
  if(l.m&&R>4000){const n=l.p.length,x=l.p.reduce((s,q)=>s+q[0],0)/n,y=l.p.reduce((s,q)=>s+q[1],0)/n,p=pr(x,y);if(free(p[0],p[1],130,16))txt(l.n,p[0],p[1],'600 13px '+SAN,'#ffe65c','#0c1416e0',4)}}}
 // motit: täyttö saarretun värillä, kehä ja hampaat saartajan värillä
 const mlab=[],MR=[],MT=[];if(era){era.MV=[];if(on('l-motti'))for(const m of era.MOT){if(T<m.A||T>m.B+4)continue;const P=motAt(m,Math.min(T,m.B)).map(q=>pr(...q));if(P[0][2]<.05)continue;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,X=0,Y=0,s=0;P.forEach((p,i)=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);const q=P[(i+1)%P.length],w=p[0]*q[1]-q[0]*p[1];s+=w;X+=(p[0]+q[0])*w;Y+=(p[1]+q[1])*w});if(x1<0||y1<0||x0>Wd||y0>Hd)continue;
   const sz=Math.max(x1-x0,y1-y0),c=Math.abs(s)>1?[X/3/s,Y/3/s]:[(x0+x1)/2,(y0+y1)/2],small=sz<15;if(small&&(R<1300||era.MV.some(q=>Math.hypot(q.c[0]-c[0],q.c[1]-c[1])<(q.small?25:q.sz/2))))continue;const f=T>m.B+1?Math.max(0,1-(T-m.B-1)/3):1,ci=V[m.v]?.[1]||'#fff',co=V[m.o]?.[1]||'#ccc';era.MV.push({m,c,P,small,sz});cx.lineJoin='round';
   const shape=()=>{cx.beginPath();if(small)cx.arc(c[0],c[1],12,0,7);else{P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()}};shape();cx.globalAlpha=f*(small?.95:.72);cx.fillStyle=co;cx.fill();cx.globalAlpha=f;cx.lineWidth=small?5:6.5;cx.strokeStyle='#0c1416';cx.stroke();cx.lineWidth=small?2.4:3.4;cx.strokeStyle=ci;cx.stroke();MR.push(()=>{shape();cx.globalAlpha=f;cx.lineWidth=small?8:9;cx.strokeStyle='#ffe65cd0';cx.stroke();cx.lineWidth=small?4.6:5.4;cx.strokeStyle='#0c1416';cx.stroke();cx.lineWidth=small?2.4:3;cx.strokeStyle=ci;cx.stroke();cx.globalAlpha=1});
   if(sz>34){const sg=s>0?1:-1,L=Math.min(9,sz*.09);cx.beginPath();P.forEach((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=Math.floor(l/13);if(n>200)return;for(let k=1;k<=n;k++){const u=(k-.5)/n,x=p[0]+dx*u,y=p[1]+dy*u;cx.moveTo(x,y);cx.lineTo(x-dy/l*L*sg,y+dx/l*L*sg)}});cx.lineWidth=4;cx.strokeStyle='#0c1416';cx.stroke();cx.lineWidth=2.2;cx.strokeStyle=ci;cx.stroke()}
   cx.globalAlpha=1;if(R>(small?2600:sz>40?0:1300))mlab.push([m,c,small?12:Math.min(sz,y1-y0)/2,f])}}
  for(const[m,c,h,f]of mlab){cx.font='600 13px '+SAN;const w=cx.measureText(m.n).width;for(const[dx,dy]of[[0,-h-13],[0,h+13],[w/2+h+10,0],[-w/2-h-10,0],[0,-h-30],[0,h+30]])if(free(c[0]+dx,c[1]+dy,w+6,16)){MT.push([m.n,c[0]+dx,c[1]+dy,f,w/2]);break}}
 // pihtiliikkeet ja saarrostusliikkeet: hyökkäyssuunnat kasvavat päivittäin
 if(era){const nl=[];if(on('l-nuoli'))for(const m of era.NUO){const jd=Math.min(12,Math.max(3,(m.B-m.A)*.35));if(T<m.A||T>m.B+1+jd)continue;const f=T>m.B+1?1-(T-m.B-1)/jd:1,co=V[m.v]?.[1]||'#fff';for(const h of m.H){const g=haara(h.p,m.A==m.B||h.p[0][0]==h.p[h.p.length-1][0]?T+1:T+.999);if(g.length<2)continue;const P=[];for(let i=0;i<g.length;i++){if(i){const n=Math.min(12,Math.ceil(km(g[i-1],g[i])/150));for(let j=1;j<n;j++)P.push(pr(...lerp(g[i-1],g[i],j/n)))}P.push(pr(...g[i]))}if(P.some(p=>p[2]<.05))continue;let L=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;P.forEach((p,i)=>{if(i)L+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});if(L<16||x1<0||y1<0||x0>Wd||y0>Hd)continue;
   // pehmennetty viiva ja kärki
   const w=Math.max(4,Math.min(10,L*.05)),e=P[P.length-1];let k=P.length-2;while(k>0&&Math.hypot(e[0]-P[k][0],e[1]-P[k][1])<w*2.6)k--;const b=P[k],l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,dx=(e[0]-b[0])/l,dy=(e[1]-b[1])/l,hx=e[0]-dx*w*2.3,hy=e[1]-dy*w*2.3;
   const line=()=>{cx.beginPath();cx.moveTo(P[0][0],P[0][1]);for(let i=1;i<=k;i++){const q=i<k?P[i+1]:[hx,hy];cx.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}cx.lineTo(hx,hy)},head=()=>{cx.beginPath();cx.moveTo(e[0],e[1]);cx.lineTo(hx-dy*w*1.45,hy+dx*w*1.45);cx.lineTo(hx+dy*w*1.45,hy-dx*w*1.45);cx.closePath()};
   const piirra=()=>{cx.globalAlpha=f*.95;cx.lineCap='butt';cx.lineJoin='round';line();cx.lineWidth=w+6.5;cx.strokeStyle='#fff6dc';cx.stroke();head();cx.lineWidth=7;cx.stroke();line();cx.lineWidth=w+3;cx.strokeStyle='#0c1416';cx.stroke();head();cx.lineWidth=3.4;cx.stroke();cx.fillStyle=co;cx.fill();line();cx.lineWidth=w;cx.strokeStyle=co;cx.stroke();head();cx.fill();cx.globalAlpha=1};MR.push(piirra);if(h.n&&L>70)nl.push([h.n,(P[0][0]+P[Math.min(k,P.length>>1)][0])/2,(P[0][1]+P[Math.min(k,P.length>>1)][1])/2,f])}}
  for(const[n,x,y,f]of nl){cx.font='600 12px '+SAN;const w=cx.measureText(n).width;for(const dy of[-13,14])if(free(x,y+dy,w+6,15)){MT.push([n,x,y+dy,f,w/2,1]);break}}}
 // holokausti: leirit, ghetot, surmapaikat ja kuljetukset
 if(era?.SH&&on('l-shoah')){cx.setLineDash([5,4]);for(const h of era.SH.k){if(h.t>T)break;const age=T-h.e;if(age>3)continue;const f=age>0?1-age/3:1,u=Math.min(1,(T-h.t+.02)/(h.e-h.t)),n=Math.max(2,Math.ceil(km(h.a,h.b)/200));cx.globalAlpha=f*.85;for(const[w,c]of[[3.6,'#0c1416'],[1.6,'#f2efe6']]){cx.lineWidth=w;cx.strokeStyle=c;cx.beginPath();let up=1;for(let j=0;j<=n;j++){const p=pr(...lerp(h.a,h.b,j/n));if(p[2]<.05){up=1;continue}up?cx.moveTo(p[0],p[1]):cx.lineTo(p[0],p[1]);up=0}cx.stroke()}
   const p=pr(...lerp(h.a,h.b,u));if(p[2]>.05){cx.fillStyle='#f2efe6';cx.strokeStyle='#0c1416';cx.lineWidth=1.5;cx.setLineDash([]);cx.beginPath();cx.rect(p[0]-5,p[1]-3,10,6);cx.fill();cx.stroke();cx.setLineDash([5,4]);if(R>1500&&h.m){const s=NUM(h.m)+L2(' ihmistä',' people'),w=s.length*6.6;if(free(p[0],p[1]-12,w,14))txt(s,p[0],p[1]-12,'500 12px '+SAN,'#f2efe6','#0c1416e0',3.5)}}}cx.setLineDash([]);cx.globalAlpha=1;
  era.SHV=[];for(const x of era.SH.p){const jm=x.t=='joukkomurha',tu=x.t=='tuhoamisleiri';if(T<x.A||T>x.B+(jm?45:0)||R<(tu?500:x.t=='ghetto'?1500:jm?800:1100))continue;const p=pr(x.lon,x.lat);if(p[2]<.05||p[0]<0||p[1]<0||p[0]>Wd||p[1]>Hd)continue;era.SHV.push([p[0],p[1],x]);const r=tu?6:4.5;cx.lineWidth=1.8;cx.strokeStyle='#f2efe6';cx.fillStyle=x.t=='ghetto'||x.t=='kauttakulkuleiri'?'#5a5f60':'#0c1416';cx.beginPath();jm?cx.arc(p[0],p[1],4.5,0,7):cx.rect(p[0]-r,p[1]-r,2*r,2*r);cx.fill();cx.stroke();boxes.push([p[0]-7,p[1]-7,p[0]+7,p[1]+7]);if(R>(tu?900:x.t=='ghetto'?6500:2600)){cx.font='500 12px '+SAN;const w=cx.measureText(x.n).width;for(const[dx,dy]of[[w/2+11,0],[0,15],[-w/2-11,0],[0,-15]])if(free(p[0]+dx,p[1]+dy,w,14)){txt(x.n,p[0]+dx,p[1]+dy,cx.font,'#f2efe6','#0c1416e0',3.5);break}}}}else if(era)era.SHV=[];
 // taistelut
 if(era&&on('l-battle'))for(const k of era.KR){if(k.sh&&!on('l-shoah'))continue;const len=k.k?k.e-k.t+6:k.ly?(/^Operaatio Dynamo:/.test(k.n)?1.6:4):era.id=='ny'?(k.w==3?12:7):k.w==3?26:16,age=T-k.t;if(age<0||age>len)continue;const p=pr(...k.p);if(p[2]<.05)continue;const f=k.k&&T<=k.e+1?1:1-age/len;cx.globalAlpha=Math.min(1,f*1.8);
   if(k.b){const s=4+k.w*1.6;if(age<3&&!calm){cx.beginPath();cx.arc(p[0],p[1],s+age*13,0,7);cx.strokeStyle='#ff6a3d';cx.lineWidth=2.5*(1-age/3);cx.stroke()}cx.beginPath();cx.arc(p[0],p[1],s+4,0,7);cx.fillStyle='#e8481f';cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.lineCap='round';cx.beginPath();const q=s*.62;cx.moveTo(p[0]-q,p[1]-q);cx.lineTo(p[0]+q,p[1]+q);cx.moveTo(p[0]+q,p[1]-q);cx.lineTo(p[0]-q,p[1]+q);cx.stroke()}
   else if(k.k){cx.save();cx.translate(p[0],p[1]);cx.rotate(Math.PI/4);cx.fillStyle='#f0c66b';cx.strokeStyle='#17262a';cx.lineWidth=1.8;cx.beginPath();cx.rect(-7,-7,14,14);cx.fill();cx.stroke();cx.restore()}
   else{cx.beginPath();cx.arc(p[0],p[1],4.5,0,7);cx.fillStyle='#fbf7ec';cx.fill();cx.strokeStyle='#17262a';cx.lineWidth=1.5;cx.stroke()}
   cx.font='600 13px '+SAN;const w=cx.measureText(k.n).width;for(const[dx,dy]of[[0,-20],[0,21],[w/2+18,0],[-w/2-18,0],[0,-36],[0,37]])if(free(p[0]+dx,p[1]+dy,w+8,17)){txt(k.n,p[0]+dx,p[1]+dy,'600 13px '+SAN,'#fff','#17262ae6',4);break}cx.globalAlpha=1}
 // joukot ja laivastot: tarkemmat tasot näkyvät lähempää
 if(era){const LIM=[era.id=='nap'?0:520,1300,2800,3400,0,560],SW=['l-army','l-corps','l-div','l-div','l-navy','l-navy'],XX=['XXXX','XXX','XX','X'];const vis=[];for(const a of era.ARM){if(R<LIM[a.l]*(a.o=='FIN'&&a.l>1?.75:1)||!on(SW[a.l]))continue;const s=armAt(a,T);if(!s)continue;const p=pr(...s.p);if(p[2]<.05||p[0]<-20||p[1]<-20||p[0]>Wd+20||p[1]>Hd+20)continue;vis.push({a,p})}
  const used=[],lab=[];for(const{a,p}of vis){let x=p[0],y=p[1];for(let k=0;k<11&&(used.some(u=>Math.abs(u[0]-x)<19&&Math.abs(u[1]-y)<14)||MT.some(u=>Math.abs(u[1]-x)<u[4]+12&&Math.abs(u[2]-y)<17));k++){const an=k*1.05+.5;x=p[0]+Math.cos(an)*(k<7?24:42);y=p[1]+Math.sin(an)*(k<7?19:36)}used.push([x,y]);cx.lineWidth=1.6;cx.strokeStyle='#17262a';cx.fillStyle=V[a.o]?.[1]||'#ccc';cx.lineCap='butt';
   if(a.l>=4){cx.beginPath();cx.moveTo(x-12,y-2);cx.lineTo(x+12,y-2);cx.lineTo(x+8,y+5);cx.lineTo(x-9,y+5);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.rect(x-3,y-7,6,5);cx.fill();cx.stroke()}
   else{const w=[10,9,8,6.5][a.l],h=[7,6.3,5.6,4.6][a.l];cx.beginPath();cx.roundRect(x-w,y-h,2*w,2*h,2);cx.fill();cx.stroke();cx.lineWidth=1.1;cx.beginPath();cx.moveTo(x-w,y-h);cx.lineTo(x+w,y+h);cx.moveTo(x+w,y-h);cx.lineTo(x-w,y+h);cx.stroke();if(era.id!='nap'&&R>1500)txt(XX[a.l],x,y-h-4,'600 7.5px '+SAN,'#17191c','#ffffffb0',2)}
   boxes.push([x-12,y-9,x+12,y+8]);lab.push([a,x,y])}
  MR.forEach(f=>f());
  for(const[a,x,y]of lab){cx.font='500 '+(a.l>1&&a.l<4?11.5:12.5)+'px '+SAN;const w=cx.measureText(a.n).width;for(const[dx,dy]of[[0,17],[w/2+16,0],[-w/2-16,0],[0,-19],[0,31]])if(free(x+dx,y+dy,w,14)){txt(a.n,x+dx,y+dy,cx.font,'#fff','#17262acc',3.5);break}}}
 for(const[n,x,y,f,,v]of MT){cx.globalAlpha=f;txt(n,x,y,(v?'600 12px ':'600 13px ')+SAN,v?'#fff':'#ffe65c','#0c1416e6',4);cx.globalAlpha=1}
 for(const q of pp){disc(q.X,q.Y,q.P,foll==q.P.id);if(q.P.id!='nap'){cx.font='600 12.5px '+SAN;const w=cx.measureText(q.P.n).width;for(const[dx,dy]of q.m?[[0,24],[0,-24],[0,38],[0,-38],[0,52]]:[[w/2+20,0],[0,24],[0,-24],[-w/2-20,0]])if(free(q.X+dx,q.Y+dy,w+4,15)){txt(q.P.n,q.X+dx,q.Y+dy,'600 12.5px '+SAN,'#fff','#17262ae6',4);break}}}
 if(R>900)for(const x of MAI){if(T<x.a||T>=x.b)continue;if(x.t=='kanava'){for(const[w,c]of[[3.4,'#17262a88'],[2,'#7fc3cc']]){cx.lineWidth=w;cx.strokeStyle=c;cx.beginPath();let u=1;for(const q of x.l){const p=pr(...q);if(p[2]<.05){u=1;continue}u?cx.moveTo(p[0],p[1]):cx.lineTo(p[0],p[1]);u=0}cx.stroke()}}const uusi=x.t=='saari'&&T-x.a<1500;if(x.t=='saari'||x.t=='kanava'){const c=x.c||x.l[x.l.length>>1],p=pr(...c);if(p[2]>.1&&(R>2600||uusi)){if(uusi){cx.beginPath();cx.arc(p[0],p[1],6,0,7);cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.stroke()}const w=x.n.length*6.5;if(free(p[0],p[1]-13,w,14))txt(x.n,p[0],p[1]-13,'500 12px '+SAN,'#e9f4f2','#17262acc',3)}}}
 // maiden nimet
 if(on('l-names')){const L=(era?[...labels,...(sync.now?.[0]?.labels||[]).filter(l=>!(l.at[0]>-25&&l.at[0]<(era.laaja?80:60)&&l.at[1]>(era.laaja?18:22))&&!(era.H.PIILO||[]).includes(l.n))]:sync.now?.[0]?.labels||[]).slice().sort((a,b)=>b.a-a.a);
  for(const l of L){if(l.k){l.at[0]+=(l.to[0]-l.at[0])*.12;l.at[1]+=(l.to[1]-l.at[1])*.12;if(Math.abs(l.to[0]-l.at[0])+Math.abs(l.to[1]-l.at[1])>.01)dirty=true}
   const p=pr(...l.at);if(p[2]<.25)continue;const px=Math.sqrt(l.a)/6371*R;const s=Math.min(30,px*.17);if(s<9.5)continue;const f='500 '+s.toFixed(1)+'px '+SER;cx.font=f;const ln=tr(l.n),words=ln.length>14&&/\s/.test(ln)?(()=>{const w=ln.split(' '),h=Math.ceil(w.length/2);return[w.slice(0,h).join(' '),w.slice(h).join(' ')]})():[ln];const w=Math.max(...words.map(x=>cx.measureText(x).width));if(w>px*1.9)continue;if(!free(p[0],p[1],w+4,s*1.15*words.length))continue;
   cx.globalAlpha=.92;words.forEach((x,i)=>txt(x,p[0],p[1]+(i-(words.length-1)/2)*s*1.1,f,'#17191c','#ffffff40',2.5));cx.globalAlpha=1}
  if(T>day(1500)||era?.vanha)for(const[n,lo,la,k]of E_PL(era)){if(R<(k==1?430:k==2?1000:k==4?7000:1900))continue;const p=pr(lo,la);if(p[2]<.2||p[0]<0||p[0]>Wd||p[1]<0||p[1]>Hd)continue;cx.font='500 12.5px '+SAN;const w=cx.measureText(n).width;if(!free(p[0]+w/2+7,p[1],w+4,13))continue;cx.beginPath();cx.arc(p[0],p[1],2.4,0,7);cx.fillStyle='#17191c';cx.fill();cx.textAlign='left';txt(n,p[0]+6,p[1]+.5,'500 12.5px '+SAN,'#17191c','#ffffff66',2.5);cx.textAlign='center'}}
}

const E_PL=e=>e?.vanha?e.H.PAIKAT:e&&e.id!='nap'?e.PL??=[...PAIKAT.map(p=>p[0]=='Konstantinopoli'&&e.id!='m1'?['Istanbul',...p.slice(1)]:/Christiania/.test(p[0])&&e.id!='m1'?['Oslo',...p.slice(1)]:p[0]=='Pietari'&&e.id=='w2'?['Leningrad',...p.slice(1)]:p[0]=='Pietari'&&e.id=='irak'?['Leningrad',...p.slice(1)]:p).filter(p=>!e.H.PAIKAT.some(q=>q[0]==p[0]||km([q[1],q[2]],[p[1],p[2]])<15)),...e.H.PAIKAT].sort((a,b)=>a[3]-b[3]):PAIKAT;
// ---------- paneelit ----------
const pvIskut=(E,t)=>{const p=E.PV?.get(t),n=E.PV?E.HIT.filter(h=>h.t==t&&h.k):[];if(!p&&!n.length)return'';const o=[];if(p){if(p[1])o.push(p[1]+L2(' ohjusta',' missiles')+(p[2]!=null?L2(' (torjuttu ',' (shot down ')+p[2]+')':''));if(p[3])o.push(p[3]+L2(' droonia',' drones')+(p[4]!=null?L2(' (torjuttu ',' (shot down ')+p[4]+')':''))}const u=n.filter(h=>h.o=='UKR').length,r=n.length-u,k=[];if(r)k.push(L2('Venäjän iskuja '+r+' paikkaan','Russian strikes on '+r+' places'));if(u)k.push(L2('Ukrainan iskuja '+u+' paikkaan','Ukrainian strikes on '+u+' places'));return`<li class="isk"><span>${L2('Päivän iskut','Strikes of the day')}</span>${o.length?`<b>${o.join(', ')}</b>`:''}<i>${k.join(', ')||L2('Kohteet eivät tiedossa','Targets not known')}${o.length?L2('. Määrät: Ukrainan ilmavoimat','. Figures: Ukrainian Air Force'):''}.</i>`};
const pvKulj=(E,t)=>{const n=E.SH&&on('l-shoah')?E.SH.k.filter(h=>h.t==t):[];if(!n.length)return'';const m=n.reduce((s,h)=>s+(h.m||0),0);return`<li class="isk kul"><span>${L2('Lähteneet kuljetukset','Transports departed')}</span>${n.slice(0,5).map(h=>`<b>${esc(h.n)} → ${esc(h.l)}${h.m?', '+NUM(h.m)+L2(' ihmistä',' people'):''}</b>${h.x?`<i>${esc(h.x)}</i>`:''}`).join('')}${n.length>5?`<i>${L2(`ja ${n.length-5} muuta, yhteensä ${NUM(m)} ihmistä`,`and ${n.length-5} more, ${NUM(m)} people in all`)}</i>`:''}</li>`};
let uiKey='';const esc=s=>tr(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function ui(){const k=Math.floor(T);if(k==uiKey)return;uiKey=k;const era=eraAt(T);$('date').textContent=era?dTxt(T):yTxt(dateOf(T).getUTCFullYear());
 if(era){const w=era.WARS.filter(w=>T>=w.a&&T<w.b+1).sort((a,b)=>b.a-a.a).map(w=>tr(w.n));$('phase').textContent=w.length?w.slice(0,3).join(' · ')+(w.length>3?L2(' ja '+(w.length-3)+' muuta',' and '+(w.length-3)+' more'):''):T<era.before[0]?tr(era.before[1]):T>era.after[0]?tr(era.after[1]):L2('Rauhan aika','A time of peace')}
 else{const s=snapAt(T),i=SNAPS.indexOf(s),y=T/365.2425+1970,c=KONFLIKTIT.filter(c=>y>=c[0]&&y<c[1]+1).map(c=>tr(c[2])),yy=yTxt(s.y<0?s.y+1:s.y);$('phase').textContent=(c.length?c.join(' · ')+'. ':'')+L2('Rajat vuoden '+yy+' kartasta','Borders from the '+yy+' map')+(SNAPS[i+1]?L2(', seuraava ',', next ')+yTxt(SNAPS[i+1].y<0?SNAPS[i+1].y+1:SNAPS[i+1].y):'')+'.'}
 const A=act(T);$('nap').hidden=!A.length||!on('l-ppl');$('nap').classList.toggle('many',A.length>1);
 $('nap').innerHTML=A.map(P=>{const n=perAt(P,T),mv=n.u>.02&&n.b,dd=Math.floor(T-n.a.t)+1,w=mv?(n.a.n==n.b.n?tr(n.b.n):tr(n.a.n)+' → '+tr(n.b.n)):tr(n.a.n),x=(mv?L2('Matkalla','Travelling'):A.length>1?'':dd>1?L2(dd+'. päivä','day '+dd):L2('Saapuu','Arrives'))+(n.a.x&&!mv?(A.length>1?'':' · ')+tr(n.a.x):''),q=n.a.s?'':L2('arvio','estimate');
  return`<button data-p="${P.id}" aria-pressed="${foll==P.id}" title="${L2('Seuraa kartalla','Follow on the map')}">${P.id=='nap'?HATSVG:`<i style="border-color:${P.c}">${P.s}</i>`}<span><b>${tr(P.n)}: <u>${esc(w)}</u></b><small>${esc([x,q].filter(Boolean).join(' · '))}</small></span></button>`}).join('');
 {const k=A.map(P=>P.id).join();if(ui.k!=k){ui.k=k;$('foll').innerHTML=`<option value="">${L2('Seuraa…','Follow…')}</option>`+A.map(P=>`<option value="${P.id}">${tr(P.n)}</option>`).join('');$('foll').value=foll&&A.some(P=>P.id==foll)?foll:'';$('foll').disabled=!A.length}}
 for(const e of document.querySelectorAll('#m-lay label[data-e]'))e.hidden=!era||!e.dataset.e.includes(era.id);
 $('news').hidden=!era;if(era){const KR=on('l-shoah')?era.KR:era.KR.filter(k=>!k.sh),p=KR.filter(k=>k.t<=T).slice(Wd<1150?-2:-5).reverse(),x=KR.find(k=>k.t>T);$('list').innerHTML=pvIskut(era,k)+pvKulj(era,k)+(x?`<li class="nx"><button data-i="${KR.indexOf(x)}"><span>${L2('Seuraavaksi','Next')} ${dShort(x.t)}</span><b>${esc(x.n)}</b></button>`:'')+p.map((k,i)=>`<li class="${i?'':'cur'}"><button data-i="${KR.indexOf(k)}"><span>${dShort(k.t)}${k.k?(k.e>k.t?'–'+dShort(k.e):'')+L2(' · konferenssi',' · conference'):k.b?L2(' · taistelu',' · battle')+(k.v?L2(', voittaja ',', won by ')+tr(era.H.VALLAT[k.v][0]):''):''}</span><b>${esc(k.n)}</b>${k.who?`<i>${L2('Paikalla','Present')}: ${esc(k.who)}</i>`:''}<i>${esc(k.x)}</i></button>${k.u&&/^https?:/.test(k.u)?`<a href="${esc(k.u).replace(/"/g,'%22')}" target="_blank" rel="noopener">${L2('Lähde','Source')}</a>`:''}${k.L&&!i?`<details class="lue"><summary>${L2('Lue lisää','Read more')}</summary><p>${esc(k.L.t)}</p>${k.L.u.map((u,j)=>`<a href="${esc(u).replace(/"/g,'%22')}" target="_blank" rel="noopener">${L2('Lähde','Source')} ${j+1}</a>`).join(' ')}</details>`:''}`).join('')}
 uib();$('slider').setAttribute('aria-valuenow',k);$('slider').setAttribute('aria-valuetext',$('date').textContent)}
const HATSVG=$('hat').innerHTML;$('nap').onclick=e=>{const b=e.target.closest('button');if(b)follow(foll==b.dataset.p?'':b.dataset.p)};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const E=eraAt(T),k=(on('l-shoah')?E.KR:E.KR.filter(k=>!k.sh))[+b.dataset.i];stop();follow('');setT(k.t,1);
 // motin tapahtuma: lähennä niin, että motti näkyy
 let z=Math.max(cam.z,2.6);for(const m of E.MOT){if(k.t<m.A-3||k.t>m.B+3)continue;const p=motAt(m,Math.max(m.A,Math.min(k.t,m.B))),xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),c=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2],r=km([Math.min(...xs),Math.min(...ys)],[Math.max(...xs),Math.max(...ys)])/2;if(km(c,k.p)<r+12)z=Math.max(z,Math.min(900,6371*Math.min(Wd,Hd)*.16/Math.max(r,1)/base()))}flyTo(k.p[0],k.p[1],z)};

// ---------- aikajana ----------
const ts=$('tl'),tc=ts.getContext('2d'),win={a:day(1937,3),b:day(1946,3)};
const X0=14,oX=t=>X0+(t-T0)/(T1-T0)*(Wd-2*X0);
// yleisjana: vuodet 1700– saavat enemmän tilaa
const WARP=[[YR(-500),0],[day(1),.17],[day(1000),.36],[day(1700),.58],[day(1900),.82],[T1,1]];
const wp=t=>{for(let i=1;i<WARP.length;i++)if(t<=WARP[i][0]){const[a,p]=WARP[i-1],[b,q]=WARP[i];return p+(q-p)*(t-a)/(b-a)}return 1},iw=u=>{for(let i=1;i<WARP.length;i++)if(u<=WARP[i][1]){const[a,p]=WARP[i-1],[b,q]=WARP[i];return a+(b-a)*(u-p)/(q-p)}return T1};
const DH=66,OY=80,OH=26;let TLW=600;const dX=t=>X0+(t-win.a)/(win.b-win.a)*(TLW-2*X0),dT=x=>win.a+(x-X0)/(TLW-2*X0)*(win.b-win.a),ox=t=>X0+wp(t)*(TLW-2*X0),ot=x=>iw(Math.max(0,Math.min(1,(x-X0)/(TLW-2*X0))));
function tl(){TLW=ts.clientWidth||600;ts.width=TLW*dpr;ts.height=112*dpr;tc.setTransform(dpr,0,0,dpr,0,0);tc.clearRect(0,0,TLW,112);tc.textBaseline='middle';const span=win.b-win.a;
 // tarkka jana
 tc.fillStyle='#ffffff14';tc.fillRect(X0,20,TLW-2*X0,DH-28);tc.save();tc.beginPath();tc.rect(X0,0,TLW-2*X0,DH+8);tc.clip();
 const bars=span<366*140?[...ERAS.flatMap(e=>e.WARS).map(w=>[w.a,w.b,w.n,1]),...KONFLIKTIT.filter(k=>!k[7]).map(k=>[YR(k[0]),YR(k[1]===-1?-1:k[1])+365,k[2],k[6]])]:KONFLIKTIT.map(k=>[YR(k[0]),YR(k[1])+365,k[2],k[6]]);const rows=[];
 {const m=tc.measureText.bind(tc);if(!tc.tr){tc.tr=1;tc.measureText=s=>m(tr(s))}}for(const[a,b,n]of bars.sort((x,y)=>x[0]-y[0])){if(b<win.a||a>win.b)continue;const x=dX(a),x2=Math.max(x+2,dX(b));let r=0;while(r<3&&rows[r]>x)r++;rows[r]=x2+1;const y=20.5+r*9.6,act=T>=a&&T<=b+1;tc.fillStyle=act?'#e8481f':'#6d9b98';tc.fillRect(x,y,x2-x,8.9);tc.font='600 8.8px '+SAN;tc.textAlign='left';const xs=Math.max(x,X0)+4;if(tc.measureText(n).width<x2-xs-4){tc.fillStyle=act?'#fff':'#0d2024';tc.fillText(tr(n),xs,y+4.9)}}
 if(span<366*40)for(const e of ERAS)if(e.b>win.a&&e.a<win.b)for(const k of e.KR)if(k.t>win.a&&k.t<win.b){const x=dX(k.t);tc.fillStyle=k.b?'#ff8a63':'#ffffff80';tc.fillRect(x-.6,k.w==3?10:14,1.3,k.w==3?10:6)}
 const steps=[1,5,10,30.44,91.3,182.6,365.25,730.5,1826.25,3652.5,9131,18262,36525,91312],st=steps.find(s=>s/span*(TLW-2*X0)>(s<31?52:46))||182625;tc.font='500 12px '+SAN;tc.textAlign='center';tc.fillStyle='#d9e6e4';
 const mark=(t,s)=>{const x=dX(t);if(x<X0-4||x>TLW-X0+4)return;tc.fillRect(x-.5,DH-8,1,4);tc.fillText(s,Math.max(X0+16,Math.min(TLW-X0-16,x)),DH+3)};
 if(st>=365){const n=Math.max(1,Math.round(st/365.25));for(let y=Math.ceil(dateOf(win.a).getUTCFullYear()/n)*n;day(y)<win.b;y+=n)mark(day(y),yTxt(y))}
 else if(st>30){const n=Math.round(st/30.44),d=dateOf(win.a);let y=d.getUTCFullYear(),m=Math.floor(d.getUTCMonth()/n)*n;for(let i=0;i<200;i++){const t=day(y,m+1);if(t>win.b)break;mark(t,m==0?yTxt(y):LANG=='en'?KKE[m].slice(0,3):KK[m]);m+=n;if(m>11){m-=12;y++}}}
 else for(let t=Math.ceil(win.a/st)*st;t<win.b;t+=st)mark(t,LANG=='en'?dateOf(t).getUTCDate()+' '+KKE[dateOf(t).getUTCMonth()].slice(0,3):dateOf(t).getUTCDate()+'.'+(dateOf(t).getUTCMonth()+1)+'.');
 tc.restore();
 // yleisjana
 tc.fillStyle='#ffffff10';tc.fillRect(X0,OY,TLW-2*X0,OH-8);for(const k of KONFLIKTIT){const x=ox(YR(k[0])),x2=ox(YR(k[1])+365);tc.fillStyle=k[7]?'#e8481f':k[6]?'#f0c66b':'#5f8d8b';const h=k[6]?18:9;tc.fillRect(x,OY+18-h,Math.max(2.5,x2-x-.5),h)}
 tc.strokeStyle='#fff';tc.lineWidth=1.5;const a=ox(Math.max(T0,win.a)),b=ox(Math.min(T1,win.b));tc.strokeRect(a,OY-2,Math.max(5,b-a),22);
 tc.fillStyle='#b9cbc9';tc.font='500 11.5px '+SAN;for(const y of TLW<560?[-500,1,1000,1700,1900]:[-500,1,500,1000,1350,1700,1800,1900,2000]){tc.textAlign=y==-500?'left':'center';tc.fillText(y<0?-y+L2(' eaa.',' BC'):''+y,ox(YR(y)),OY+OH+1)}
 // osoitin
 tc.fillStyle='#fff';const x=ox(T);tc.fillRect(x-1,OY-5,2,26);const px=dX(T);if(px>=X0-1&&px<=TLW-X0+1){tc.fillRect(px-1,8,2,DH-14);tc.beginPath();tc.arc(px,8,7,0,7);tc.fill();tc.beginPath();tc.arc(px,8,3.2,0,7);tc.fillStyle='#e8481f';tc.fill()}}
const keep=()=>{const s=win.b-win.a;if(T<win.a){win.a=T-s*.1;win.b=win.a+s}else if(T>win.b-s*.02){win.a=T-s*.2;win.b=win.a+s}if(win.b>T1+s*.03){win.b=T1+s*.03;win.a=win.b-s}};
{let mode=0;const go=e=>{const r=ts.getBoundingClientRect(),x=e.clientX-r.left;if(mode==1)setT(Math.max(win.a,Math.min(win.b-1,dT(x))),1);else{const t=ot(x);setT(t,1);const y=dateOf(t).getUTCFullYear(),k=KONFLIKTIT.find(k=>{const a=ox(YR(k[0])),b=Math.max(a+3,ox(YR(k[1])+365));return k[6]&&x>=a-2&&x<=b+2})||KONFLIKTIT.find(k=>y>=k[0]&&y<=k[1]);const h=k?Math.max(8,(k[1]-k[0])*.7)*365:60*365;const c=k?(YR(k[0])+YR(k[1])+365)/2:t;win.a=Math.max(T0,Math.min(t-h*.05,c-h));win.b=Math.min(T1,Math.max(t+h*.05,c+h))}};
 ts.onpointerdown=e=>{const r=ts.getBoundingClientRect();mode=e.clientY-r.top<DH+9?1:2;ts.setPointerCapture(e.pointerId);stop();go(e)};ts.onpointermove=e=>{if(mode)go(e)};ts.onpointerup=ts.onpointercancel=()=>mode=0;
 ts.addEventListener('wheel',e=>{e.preventDefault();const r=ts.getBoundingClientRect(),x=e.clientX-r.left,t=dT(x),s=win.b-win.a;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){const d=e.deltaX/TLW*s;win.a+=d;win.b+=d}else{const k=Math.exp(e.deltaY*.003),n=Math.max(40,Math.min(T1-T0,s*k));win.a=t-(t-win.a)*n/s;win.b=win.a+n}if(win.a<T0){win.b+=T0-win.a;win.a=T0}if(win.b>T1){win.a=Math.max(T0,win.a-(win.b-T1));win.b=T1}dirty=true},{passive:false})}
// ---------- toisto ----------
const stop=()=>{playing=false;$('b-play').setAttribute('aria-pressed','false');$('b-play').setAttribute('aria-label',L2('Toista','Play'));T=Math.floor(T);dirty=true};
const play=()=>{playing=true;$('b-play').setAttribute('aria-pressed','true');$('b-play').setAttribute('aria-label',L2('Pysäytä','Pause'));dirty=true};
let foll='';const fP=()=>PPL.find(P=>P.id==foll);const follow=v=>{foll=v;uiKey='';$('foll').value=v;dirty=true;const n=v&&perAt(fP(),T);if(n)flyTo(n.p[0],n.p[1],Math.max(cam.z,2.8),700)};
$('b-play').onclick=()=>playing?stop():play();const step=n=>{stop();setT(T+(inEra(T+n)?n:n*365),1);keep()};$('b-prev').onclick=()=>step(-1);$('b-next').onclick=()=>step(1);$('foll').onchange=e=>follow(e.target.value);$('speed').onchange=e=>speed=+e.target.value;speed=+$('speed').value;
document.querySelectorAll('#m-lay input').forEach(i=>i.onchange=()=>{uiKey='';dirty=true});
const warList=()=>$('wars').innerHTML=KONFLIKTIT.map((k,i)=>`<button data-i="${i}" class="${k[7]?'rdy':k[6]?'own':''}"><b>${esc(k[2])}</b><span>${k[0]<0?(k[1]>0?-k[0]+L2(' eaa.–',' BC–')+L2(k[1]+' jaa.','AD '+k[1]):-k[0]+'–'+(-k[1])+L2(' eaa.',' BC')):k[0]+'–'+k[1]}${k[7]?L2(' · päivä päivältä',' · day by day'):''}</span></button>`).join('');
// sivun kiinteät tekstit: alkuperäinen suomi talteen, vaihto ilman uudelleenlatausta
const TN=[];{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)||n.parentNode.closest('#wars,#list,#nap,#date,#phase,#foll,#b-lang')||!n.data.trim()?2:1});while(w.nextNode())TN.push([w.currentNode,w.currentNode.data]);
 for(const e of document.querySelectorAll('[aria-label]'))if(e.id!='b-lang'&&e.id!='b-play')TN.push([e,e.getAttribute('aria-label')])}const TTL=document.title;
function kieli(l,talleta){LANG=l;document.documentElement.lang=l;document.title=tr(TTL);for(const[n,s]of TN){const t=s.trim(),v=s.replace(t,()=>tr(t));n.nodeType==3?n.data=v:n.setAttribute('aria-label',v)}$('b-lang').textContent=l=='en'?'Suomi':'English';$('b-lang').lang=l=='en'?'fi':'en';if(talleta)try{localStorage.setItem('kieli',l)}catch{}warList();ui.k=null;uiKey='';$('b-play').setAttribute('aria-label',playing?L2('Pysäytä','Pause'):L2('Toista','Play'));$('tip').hidden=true;dirty=true}
$('b-lang').onclick=()=>{kieli(LANG=='en'?'fi':'en',1);size()};
$('wars').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=KONFLIKTIT[+b.dataset.i],h=Math.max(6,(k[1]-k[0])*.15)*365;stop();follow('');win.a=Math.max(T0,YR(k[0])-h);win.b=Math.min(T1,YR(k[1])+365+h);setT(k[8]?D(k[8]):YR(k[0]),1);flyTo(k[3],k[4],k[5]);$('m-wars').open=false};
addEventListener('keydown',e=>{if(/SELECT|INPUT/.test(e.target.tagName)||e.metaKey||e.ctrlKey)return;const k=e.key;if(k==' '&&e.target.tagName!='BUTTON'&&e.target.tagName!='SUMMARY'){e.preventDefault();playing?stop():play()}else if(k=='ArrowRight'||k=='ArrowLeft'){e.preventDefault();step((k=='ArrowRight'?1:-1)*(e.shiftKey?30:1))}else if(k=='Escape')document.querySelectorAll('details[open]').forEach(d=>d.open=false)});
addEventListener('pointerdown',e=>document.querySelectorAll('#tools details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false}));
// ---------- kartan ohjaus ----------
{const P=new Map();let moved=0,pd=0;const zoomAt=(x,y,f)=>{const g=inv(x,y);cam.z*=f;clampCam();rot();if(g){const h=inv(x,y);if(h){cam.lon+=(g[0]-h[0]+540)%360-180;cam.lat+=g[1]-h[1];clampCam();rot()}}fly=null;dirty=true};
 ov.onpointerdown=e=>{ov.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pd=0;fly=null};
 ov.onpointermove=e=>{const o=P.get(e.pointerId);if(!o){if(e.pointerType=='mouse')tip(e.clientX,e.clientY);return}const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size==1){if(moved>4){follow('');const r=Rpx();cam.lon-=dx/r/RAD/Math.max(.25,Math.cos(cam.lat*RAD));cam.lat+=dy/r/RAD;clampCam();$('tip').hidden=true;dirty=true}}else{const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pd);pd=d}};
 ov.onpointerup=ov.onpointercancel=e=>{P.delete(e.pointerId);pd=0;if(moved<5&&e.type=='pointerup')tip(e.clientX,e.clientY)};ov.onpointerleave=()=>$('tip').hidden=true;
 ov.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0022)))},{passive:false});
 $('z-in').onclick=()=>flyTo(cam.lon,cam.lat,Math.min(1000,cam.z*1.7),300);$('z-out').onclick=()=>flyTo(cam.lon,cam.lat,Math.max(.75,cam.z/1.7),300);$('z-eu').onclick=()=>{follow('');flyTo(13,49,START())}}
const START=()=>Wd<760?2.7:2.75;
const inR=(r,x,y)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if(r[i+1]>y!=r[j+1]>y&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
const hit=(m,x,y)=>m.feats.find(f=>x>=f.bb[0]&&x<=f.bb[2]&&y>=f.bb[1]&&y<=f.bb[3]&&f.r.some(p=>inR(p[0],x,y)&&!p.slice(1).some(h=>inR(h,x,y))));
function tip(x,y){const g=inv(x,y),el=$('tip');let h='';const mo=eraAt(T)?.MV?.filter(q=>q.small?Math.hypot(q.c[0]-x,q.c[1]-y)<10:inPoly(q.P,x,y)).pop()?.m;const sh=eraAt(T)?.SHV?.find(q=>Math.hypot(q[0]-x,q[1]-y)<11)?.[2];if(sh){h=`<b>${esc(sh.n)}</b><span>${({tuhoamisleiri:L2('Tuhoamisleiri','Extermination camp'),keskitysleiri:L2('Keskitysleiri','Concentration camp'),kauttakulkuleiri:L2('Kauttakulkuleiri','Transit camp'),ghetto:'Ghetto',joukkomurha:L2('Joukkomurhan paikka','Site of a mass killing')})[sh.t]}${sh.da?', '+sh.da+(sh.db&&sh.db!=sh.da?'–'+sh.db:''):''}</span>${sh.v?`<span>${esc(sh.v)}</span>`:''}<span>${esc(sh.s||'')}</span>`}else if(mo){const V=eraAt(T).H.VALLAT;h=`<b>${esc(mo.n)}</b><span>${dShort(mo.A)}–${dShort(mo.B)}</span><em>${L2('Saarrettuna','Surrounded')}: ${tr(V[mo.o][0])}</em><span>${esc(mo.x||'')}</span>`}else if(g){const w=MK?.n&&hit(MK,...g),E=eraAt(T);if(w){const x=MAI[w.i];h=`<b>${esc(x.n)}</b><span>${esc(x.s||'')}</span>${x.q=='arvio'?`<em>${L2('Muoto on arvio','Shape is an estimate')}</em>`:''}`}else if(E){let f;for(const m of E.M)if(f=hit(m,...g))break;f=f&&E.cell.get(f);if(f){const VALLAT=E.H.VALLAT;const l=f.log.filter(l=>l[0]<=T).pop();h=`<b>${esc(f.n)}</b><span>${tr(VALLAT[l[1]][0])}${l[0]>-1e8?', '+L2('tilanne alkaen ','since ')+dShort(l[0]):''}</span>${l[2]?`<em>${L2('Hallussa','Held by')}: ${tr(VALLAT[l[2]][0])}</em>`:''}`}}
  if(!h){const f=hit(sync.now[0],...g);if(f&&(f.n||f.o)){const a=NIMET[f.n]||f.n,b=NIMET[f.o]||f.o;h=`<b>${esc(a||b)}</b>${b&&b!=a?`<span>${esc(b)}</span>`:''}`}}}
 el.hidden=!h;if(h){el.innerHTML=h;el.style.left=Math.min(Wd-250,x+16)+'px';el.style.top=Math.max(8,Math.min(Hd-90,y+14))+'px'}}
// ---------- silmukka ----------
let last=performance.now();function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;
 if(playing){const s=inEra(T)?speed:Math.max(speed,3652);let n=T+s*dt;const nx=!inEra(T)&&ERAS.find(e=>T<e.a&&n>=e.a);if(nx)n=nx.a;if(n>=T1-1){n=T1-1;stop()}T=n;keep();dirty=true}
 if(fly){const u=Math.min(1,(now-fly.t0)/fly.ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;cam.lon=fly.a.lon+fly.dl*e;cam.lat=fly.a.lat+fly.db*e;cam.z=fly.a.z*Math.pow(fly.z/fly.a.z,e);clampCam();if(u>=1)fly=null;dirty=true}
 else if(foll){const n=perAt(fP(),T);if(n){const dl=(n.p[0]-cam.lon+540)%360-180,db=n.p[1]-cam.lat;if(Math.abs(dl)+Math.abs(db)>.02){const k=1-Math.exp(-dt*2.5);cam.lon+=dl*k;cam.lat+=db*k;clampCam();dirty=true}}}
 if(dirty){dirty=false;rot();sync();draw3d();draw2d(now);ui();tl()}
 requestAnimationFrame(frame)}
{const m=location.hash.match(/^#(-?\d{1,4}-\d{2}-\d{2})$/);if(m)T=D(m[1])}
kieli(LANG);rot();size();cam.z=START();new ResizeObserver(size).observe(document.documentElement);document.fonts?.ready.then(()=>dirty=true);$('load').remove();requestAnimationFrame(frame);
window.kartta={kieli,tr,setT:s=>{setT(D(s),1);keep()},cam,flyTo,ERAS,build,PPL,perAt,at,play,stop,get T(){return T},redraw:()=>dirty=true,mittaa:n=>{const a=performance.now();for(let i=0;i<n;i++){T+=.1;rot();sync();draw3d();draw2d(a);ui();tl()}gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));return(performance.now()-a)/n},labels:()=>labels};
}
