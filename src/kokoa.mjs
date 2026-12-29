// Kokoaa yhden itsenäisen HTML-tiedoston: node src/kokoa.mjs
import fs from 'fs';const G='data/',r=f=>fs.readFileSync(f,'utf8');
const js=(id,s,x='')=>`<script type="application/json" id="${id}"${x}>${s.replace(/</g,'\\u003c')}</script>`;
const nap=['1792_1802','1803_1809','1810_1821'].flatMap(y=>JSON.parse(r(G+'nap_'+y+'.json')));
for(const x of nap)if(x[1]=='Paris')x[1]='Pariisi';
const J=f=>fs.existsSync(G+f)?JSON.parse(r(G+f)):null;
// toinen maailmansota
const HLO=[['hitler','Hitler','H','#4d5762','1945-04-30'],['mussolini','Mussolini','M','#6d9238','1945-04-28'],['churchill','Churchill','C','#b8333a'],['roosevelt','Roosevelt','R','#6a57b8','1945-04-12'],['stalin','Stalin','S','#3f7f3c'],['eisenhower','Eisenhower','E','#8f7fd6'],['degaulle','de Gaulle','dG','#2f5fb5'],['mannerheim','Mannerheim','Mh','#4f93c4'],['chiang','Tšiang Kai-šek','TK','#b8912a'],['mao','Mao Zedong','Ma','#d33c26'],['wang','Wang Jingwei','WJ','#a07a5a','1944-11-10'],['tojo','Tojo','T','#b0394b'],['yamamoto','Yamamoto','Y','#7d2f3d','1943-04-18']];
const ppl=HLO.map(([id,n,s,c,end])=>{const d=J(id+'.json');for(const x of d)x[4]=(x[4]||'').trim();return{id,n,s,c,v:700,end:end||'1945-12-31',d}});
const units=['suomi','ita','lansi','aasia'].flatMap(f=>J('joukot_'+f+'.json')).concat(J('laivat.json')||[]);for(const u of units)u.p=u.p.map(q=>[q[0],+(+q[1]).toFixed(2),+(+q[2]).toFixed(2)]);
const hitsW=(J('ilmaiskut.json')||[]).map(h=>({d:h.d,a:h.a,b:h.b,n2:h.t}));
// nykysodat
const ny=J('nyky.json')||{kronikka:[],iskut:[],sodat:[]},linja=J('ukr_linja.json')||[],ukr=J('ukr_kronikka.json')||[];
const NYD={linja:linja.filter(l=>l.d!='2022-02-27'),paikat:(J('ukr_paikat.json')||[]).slice().sort((a,b)=>a[0]<b[0]?-1:1),sodat:[['2014-02-20','2022-02-23','Donbassin sota'],['2022-02-24','2026-12-31','Venäjän hyökkäyssota Ukrainassa'],...ny.sodat.map(s=>[s[0],s[1]||'2026-12-31',s[2]])],kr:[...ukr.map(k=>[k[0],k[1],k[2],k[3],k[4],k[5],k[6]]),...ny.kronikka.map(k=>[k[0],k[1],k[2],k[3],k[4],k[5],k[6],null,k[7]])]};
const hitsN=ny.iskut.map(h=>({d:h.d,a:h.a,b:h.b,n2:h.t}));
const D=[js('d-geo2',r(G+'alueet-aasia.json')),js('d-ppl',JSON.stringify(ppl)),js('d-w2',JSON.stringify({units,hits:hitsW})),js('d-ny',JSON.stringify({units:[],hits:hitsN})),js('d-geo',r(G+'alueet.json')),js('d-riv',r(G+'joet.json')),js('d-lake',r(G+'jarvet.json')),js('d-nap','[\n'+nap.map(x=>JSON.stringify(x)).join(',\n')+'\n]')];
for(const f of fs.readdirSync(G+'maailma')){const m=f.match(/^(bc)?(\d+)(x?)\.json$/);D.push(js('s-'+m[0].slice(0,-5),r(G+'maailma/'+f),` data-snap="${m[1]?-m[2]:m[2]}"${m[3]?' data-ex="1"':''}`))}
const img=f=>'data:image/jpeg;base64,'+fs.readFileSync(G+f).toString('base64');
const V={RW:img('maasto-maailma.jpg'),RE:img('maasto-eurooppa.jpg'),DATA:D.join('\n'),EARCUT:r(G+'earcut.min.js'),HISTORIA:r('src/historia.js'),TOINEN:r('src/toinen.js'),NYKY:'const NYD='+JSON.stringify(NYD).replace(/</g,'\\u003c')+';\n'+r('src/nyky.js'),MAAILMA:r('src/maailma.js'),APP:r('src/app.js')};
fs.writeFileSync('sotien-karttapallo.html',r('src/sivu.html').replace(/@@([A-Z]+)/g,(_,k)=>V[k]));console.log((fs.statSync('sotien-karttapallo.html').size/1e6).toFixed(2)+' Mt',nap.length);
