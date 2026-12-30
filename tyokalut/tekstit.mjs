// Kerää kootusta sivusta kaikki näkyvät suomenkieliset tekstit: node tyokalut/tekstit.mjs ulos.json
// Tulos: [[laji, teksti], ...] ilman jo käännettyjä (data/en/*.json)
import fs from 'fs';import vm from 'vm';
const h=fs.readFileSync('sotien-karttapallo.html','utf8'),out=new Map(),dj={};
for(const m of h.matchAll(/<script type="application\/json" id="(d-[^"]+)"[^>]*>([\s\S]*?)<\/script>/g))if(!/^d-(geo|riv|lake|en)/.test(m[1]))dj[m[1]]=JSON.parse(m[2]);
const js=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(1,-1).join('\n;');
const c=vm.createContext({});vm.runInContext(js+';globalThis.X={HISTORIA:{VALLAT,TAPAHTUMAT,SODAT,KRONIKKA,PAIKAT},ALE,CAE,ROO,RIS,MS1,W2,IRAK,NYKY,KONFLIKTIT,NIMET,ARMEIJAT,PIHD}',c);const X=c.X;
const add=(l,s)=>{if(typeof s!='string')return;s=s.trim();if(!/\p{L}{2}/u.test(s)||/^https?:/.test(s))return;if(!out.has(s))out.set(s,l)};
const era=H=>{for(const v of Object.values(H.VALLAT))add('valta',v[0]);for(const s of H.SODAT)add('sota',s[2]);for(const k of H.KRONIKKA){add('otsikko',k[4]);add('kuvaus',k[5])}for(const k of H.KONFERENSSIT||[]){add('otsikko',k[4]);add('henkilot',k[5]);add('kuvaus',k[6])}for(const p of H.PAIKAT||[])add('paikka',p[0]);for(const l of H.LINJAT||[])add('otsikko',l[4]);};
[X.HISTORIA,X.ALE,X.CAE,X.ROO.PUU,X.ROO.KEI,X.RIS,X.MS1,X.W2,X.IRAK,X.NYKY,...(X.ESP?[X.ESP]:[])].forEach(era);
for(const P of[{m:X.W2.MOTIT,n:X.W2.NUOLET},...Object.values(X.PIHD)]){for(const m of P.m){add('otsikko',m.n);add('kuvaus',m.x)}for(const m of P.n){add('otsikko',m.n);add('kuvaus',m.x);for(const h of m.h)add('joukko',h.n)}}
for(const k of X.KONFLIKTIT)add('sota',k[2]);for(const n of Object.values(X.NIMET))add('valta',n);for(const a of X.ARMEIJAT)add('joukko',a[0]);
for(const P of[...dj['d-ppl'],{d:dj['d-nap'],n:'Napoleon'}]){add('henkilot',P.n);for(const r of P.d){add('paikka',r[1]);add('kuvaus',r[4])}}
for(const[k,d]of Object.entries(dj)){for(const u of d.units||[]){add('joukko',u.n)}for(const x of d.hits||[]){const s=x.n2||'';if(k=='d-ny'&&x.k){const i=s.lastIndexOf(': ');add('paikka',s.slice(0,i));add('kuvaus',s.slice(i+2))}else add('kuvaus',s)}for(const q of Object.values(d.kuvaukset||{}))add('pitka',q.t);
 if(d.shoah){for(const x of d.shoah.p)for(const f of['n','s','v'])add(f=='n'?'paikka':'kuvaus',x[f]);for(const r of d.shoah.k){add('paikka',r[4]);add('paikka',r[7]);add('kuvaus',r[9])}for(const r of d.shoah.r){add('otsikko',r[4]);add('kuvaus',r[5])}}}
for(const m of dj['d-mai']){add('paikka',m.n);add('kuvaus',m.s)}
for(const m of h.matchAll(/<script type="application\/json" id="d-geo\d?"[^>]*>([\s\S]*?)<\/script>/g))for(const g of Object.values(JSON.parse(m[1]).objects)[0].geometries)add('alue',g.properties.n);
const st=fs.readFileSync('src/sivu.html','utf8').replace(/<style>[\s\S]*?<\/style>|<template[\s\S]*?<\/template>|<script[\s\S]*?<\/script>/g,'').replace(/^[\s\S]*?<canvas/,'<canvas');
for(const m of st.matchAll(/>([^<]+)</g))add('kayttoliittyma',m[1]);for(const m of st.matchAll(/aria-label="([^"]+)"/g))add('kayttoliittyma',m[1]);
const app=fs.readFileSync('src/app.js','utf8');for(const m of app.matchAll(/(?:before|after):\[[^\]']*'([^']+)'/g))add('kayttoliittyma',m[1]);
const val=new Set();for(const f of fs.readdirSync('data/en'))for(const k in JSON.parse(fs.readFileSync('data/en/'+f)))val.add(k);
const L=[...out].filter(([s])=>!val.has(s)).map(([s,l])=>[l,s]);fs.writeFileSync(process.argv[2],JSON.stringify(L));
const t={};for(const[l,s]of L){(t[l]??=[0,0])[0]++;t[l][1]+=s.length}console.log(L.length,t);
