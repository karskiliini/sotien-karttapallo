// Ensimmäinen maailmansota 28.6.1914–28.6.1919. M1D = data/ms1_*.json. Merkinnät kuten toinen.js.
const MS1=(()=>{
const VALLAT={GER:['Saksa','#68737f'],AUT:['Itävalta-Unkari','#d9c27a'],OTT:['Osmanien valtakunta','#a9744f'],BUL:['Bulgaria','#8f6a4a'],FRA:['Ranska','#3f6fc0'],GBR:['Britannia','#cf4b4f'],RUS:['Venäjä','#6fa36b'],ITA:['Italia','#93b85c'],USA:['Yhdysvallat','#8a78d0'],BEL:['Belgia','#e3c777'],SER:['Serbia','#8c7fc4'],MON:['Montenegro','#b7a4dd'],ROM:['Romania','#e0a03c'],GRE:['Kreikka','#9fc3e8'],POR:['Portugali','#9a6fb8'],JPN:['Japani','#d0606e'],
NED:['Alankomaat','#e98a4b'],LUX:['Luxemburg','#c7a0c9'],SWI:['Sveitsi','#c96f5a'],SPA:['Espanja','#e8a93c'],DEN:['Tanska','#dd8fa4'],NOR:['Norja','#e0a0a0'],SWE:['Ruotsi','#58b3b0'],ALB:['Albania','#c7605a'],IRN:['Persia','#c79a4a'],AFG:['Afganistan','#b8a98a'],NEJ:['Nejd ja Arabian heimot','#cfc09a'],HEJ:['Arabikapina (Hidžaz)','#5f9a5a'],
FIN:['Suomi','#b9d8ee'],RED:['Punainen Suomi','#d9544f'],SOV:['Neuvosto-Venäjä','#c0504a'],UKR:['Ukraina','#f0d060'],EST:['Viro','#7fb8d8'],LAT:['Latvia','#b86a7c'],LIT:['Liettua','#dcc35e'],POL:['Puola','#d77fb0'],CZE:['Tšekkoslovakia','#8fc0c4'],YUG:['Serbien, kroaattien ja sloveenien kuningaskunta','#7f9fd0'],HUN:['Unkari','#c98f6a'],OAU:['Saksan-Itävalta','#ecdca0'],WUK:['Länsi-Ukraina','#c9b45a'],GEO:['Georgia','#b5838d'],ARM:['Armenia','#d08a4a'],AZE:['Azerbaidžan','#7aa7a0'],TRC:['Transkaukasia','#a8a06a'],BLR:['Valko-Venäjä','#a5b98a'],RSA:['Etelä-Afrikka','#d98a6a'],AUS:['Australia','#c98a9a'],NZL:['Uusi-Seelanti','#9a8ac0'],WHI:['Venäjän valkoiset','#c9ced2']};
const POHJA=[['GER','DE FRF1 FRF33 PL42 PL43 PL51 PL52 PL62 PL63 PL411 PL415 PL417 PL418 PL613 PL616 PL617 PL227 PL228 PL229 PL22A PL22C PL618 RU-KGD LT023 TG KM SW GA PG-SAN PG-ESW PG-MPM PG-MPL PG-NSB PG-WBK PG-EBR PG-NIK PG-MRL WS MH FM PW MP NR QD'],
['AUT','AT HU CZ SK SI HR BA RS12 RO11 RO12 RO42 UA-77 UA-21 UA-46 UA-26 UA-61 PL21 PL82 PL225 ITH1 ITH2 ITH43 ITH44'],
['RUS','RU UA BY MD EE LV LT PL7 PL8 PL9 PL224 PL22B PL414 PL416 PL619 FI FX GE AM AZ KZ UZ TM TJ KG TRA22 TRA24 -RU-KGD -LT023 -PL82 -UA-77 -UA-21 -UA-46 -UA-26 -UA-61'],
['ROM','RO21 RO22 RO3 RO41 BG332 BG325'],['BUL','BG EL51 -BG332 -BG325 -EL514 -EL515'],['SER','RS MK XK -RS12'],['MON','ME'],['ALB','AL'],['GRE','EL -EL51 -EL421'],['GRE','EL514 EL515'],['ITA','IT EL421 LY SM -ITH1 -ITH2 -ITH43 -ITH44'],
['OTT','TR SY LB IL PS JO IQ SA-02 SA-03 SA-07 SA-14 SA-11 -TRA22 -TRA24'],['GBR','UK IE CY MT EG KW BH QA AE PK IN'],['NEJ','SA -SA-02 -SA-03 -SA-07 -SA-14 -SA-11'],['IRN','IR'],['AFG','AF'],['FRA','FR MC TN DZ MA -FRF1 -FRF33'],
['SPA','ES AD'],['POR','PT'],['NED','NL'],['BEL','BE'],['LUX','LU'],['SWI','CH LI'],['DEN','DK'],['NOR','NO'],['SWE','SE']];
const L=[],S=(d,o,sel,opt)=>L.push({k:'S',d,o,sel,opt}),O=(d,e,o,sel,p,opt)=>L.push({k:'O',d,e,o,sel,p,opt}),R=(d,e,sel,p,opt)=>O(d,e,null,sel,p,opt),F=(sel,a,b,K,opt)=>L.push({k:'F',d:K[0][0],sel,a,b,L:K,opt});
const A0='1914-06-01';
S(A0,'GER','DK',{poly:[[8,54.7],[8,55.25],[8.7,55.42],[9.6,55.45],[10.2,54.8]]});S(A0,'GER','BE33',{e:6.02});S(A0,'AUT','RO21',{n:47.45,e:25.05,poly:[[24.9,47.3],[26.35,47.3],[26.4,48.4],[24.9,48.4]]});S(A0,'RUS','UA-61',{n:49.98});S(A0,'ROM','BG33',{});S(A0,'BUL','BG33');S(A0,'ROM','BG332 BG325');S(A0,'BUL','MK',{poly:[[22.55,41.25],[23.2,41.25],[23.2,41.75],[22.55,41.75]]});
S(A0,'RUS','TR90',{poly:[[41.35,40.9],[42.6,41],[42.6,41.7],[41.35,41.7]]});S(A0,'RUS','TRA21 TRA23',{n:39.85,e:43.2});S(A0,'SPA','MA',{n:34.75});S(A0,'SPA','MA-14 MA-15 MA-16',{s:27.7});S(A0,'RUS','UA-77',{e:26.4,n:48.3});
// ---- Rintamat: linjat M1D.linjat, päivätyt kaupungit M1D.paikat
const LJ=(a,lo,hi)=>M1D.linjat.filter(l=>l.alue==a&&(!lo||l.d>=lo)&&(!hi||l.d<=hi)).map(l=>[l.d,l.p]),PS=(d,w,sel,km,ok,opt,vaih={})=>L.push({k:'P',sis:1,d,w,km,jatka:1,sel,P:M1D.paikat.filter(ok).map(p=>[p.lon,p.lat,p.t.map(t=>[t[0],vaih[t[1]]||t[1]]),/^(Verdun|Péronne|Gorizia|Lille|Skopje|Bitola)/.test(p.n)]),...opt});
{// Länsi: a = ympärysvallat
const W=LJ('LANSI');W[0]=[W[0][0],W[0][1].map(p=>p[1]>49.3?[p[0]+.4,p[1]]:p)];
F('FR BE LU DE',['FRA','FRA BEL'],['GER','GER'],W,{sulku:[['x',42],[-8,42],[-8,52.5],['f',52.5]],ohita:[[3.97,50.28,9,'1914-08-26','1914-09-07','b']]});
PS('1914-08-04','1918-11-11','FR BE LU DEF1 FRF',9,p=>p.lat<51.6&&p.lon<8.2&&p.lon>1.2&&p.lat>47.3);
R('1918-11-12','1918-11-24','FR BE LU -FRF1 -FRF33',[3.4,50.3]);
// Itä: a = keskusvallat, pohjoinen Saksalle ja etelä Itävalta-Unkarille
const I=LJ('ITA').map(([d,l],i)=>[d,i?l:l.map(p=>[p[0]-.7,p[1]-.3]),d<'1915-05-07'?[['x',44],[9,44],[9,55.95],['f',55.95]]:d<'1917-10-20'?[['x',44],[9,44],[9,57.78],['f',57.78]]:d<'1918-02-20'?[['x',44],[9,44],[9,59.3],[23.35,59.3],[23.35,57.78],['f',57.78]]:[['x',44],[9,44],[9,60],['f',60]]]),
 AU='PL72 PL81 PL82 PL21 PL225 PL224 UA-46 UA-26 UA-61 UA-77 UA-07 UA-68 UA-05 UA-51 UA-48 UA-65 UA-12 RO215 RO21 HU SK UA-21 RO11',PO='PL LT LV EE BY RU UA '+AU.split(' ').map(x=>'-'+x).join(' ');
F(PO,['GER','GER AUT'],['RUS','RUS'],I,{vain:'RUS GER AUT'});
F(AU,['AUT','AUT GER'],['RUS','RUS'],I,{vain:'RUS GER AUT',ohita:[[22.78,49.78,16,'1914-09-16','1914-10-10','b'],[22.78,49.78,16,'1914-11-09','1915-03-22','b']].map(q=>[...q.slice(0,5),'a','AUT'])});
PS('1914-08-01','1918-11-10','PL LT LV EE BY RU-PSK RU-SMO RU-ROS RU-43 RU-40 RU-KGD UA RO21 MD',17,p=>p.lat>45.3&&p.lat<59.9&&(p.lon<24||p.lat>47.7||p.lon>28.3)&&!(p.lat<47&&p.lon<29)&&p.lon>18&&!(p.lon>28.6&&p.lat<52.2&&p.lon<41),{vain:'RUS GER AUT'});
// Romania: a = Romania
const Q=LJ('ROMANIA'),RS=[[31,45],[31,48.4],[26.3,48.4],['f',48.4]];
F('RO11 RO12',['ROM','ROM'],['AUT','AUT'],Q,{sulku:RS});F('RO21 RO22 RO3 RO4 -RO223 -RO225',['ROM','ROM AUT'],['GER','AUT'],Q,{sulku:RS,alku:1});F('RO223 RO225 BG332 BG325',['ROM','ROM'],['BUL','BUL'],Q,{sulku:RS,alku:1});
PS('1916-08-27','1918-11-09','RO BG332 BG325',22,p=>p.lat<47&&p.lon>22&&p.lon<29&&p.t.some(t=>/^191[67]/.test(t[0])&&/GER|BUL|ROM/.test(t[1]))&&p.lat>43.7);
R('1918-11-08','1918-11-28','RO2 RO3 RO4 BG332 BG325',[26.5,46.6]);
// Italia
F('ITH ITC4 SI043 SI044 HR036 SI042',['ITA','ITA'],['AUT','AUT'],LJ('ITALIA'),{sulku:[['x',44.5],[6,44.5],[6,47],['f',47]]});
PS('1915-05-23','1918-11-05','ITH SI043 SI044 HR036',13,p=>p.lat>45&&p.lat<46.8&&p.lon>10&&p.lon<14);
// Balkan 1914–15 ja Salonikin rintama
const B=LJ('BALKAN'),SA=LJ('SALONIKI'),BS=[[23.4,44.2],[23.4,40.8],[19,40.8],[18.3,42.4],[18.3,43.4]];B[0]=['1914-08-11',B[0][1].map(p=>[p[0]-.15,p[1]+.1])];
F('RS11 RS21 XK RS227 RS222',['SER','SER'],['AUT','AUT'],B,{sulku:BS});F('RS22 MK -RS227 -RS222',['SER','SER'],['BUL','BUL AUT'],B,{sulku:BS,vain:'SER'});
const SU=[['x',39],[19,39],['f',40.4]];
F('RS11 RS21 XK RS227 RS222 ME AL',['SER','SER MON ALB'],['AUT','AUT ALB'],SA.filter(l=>l[0]>'1918-09-10'),{sulku:SU});F('RS22 MK EL52 EL53 -RS227 -RS222',['SER','SER GRE'],['BUL','BUL'],SA,{sulku:SU,vain:'SER GRE'});
PS('1914-08-12','1918-11-04','RS11 RS21 RS22 XK MK EL53',26,p=>p.lon>19&&p.lon<22.95&&p.lat>40.75&&p.lat<45&&!['Korçë','Shkodër','Tirana','Durrës','Saloniki'].includes(p.n),{vain:'SER GRE'},{FRA:'SER',GBR:'SER'});
O('1916-01-08','1916-01-25','AUT','ME',[18.7,42.4]);R('1918-10-20','1918-11-04','ME',[20.2,42.8]);
O('1914-10-27','1914-10-27','GRE','AL',[20.2,40.1],{s:40.7});O('1914-12-25','1914-12-25','ITA','AL',[19.5,40.45],{r:[19.5,40.45,30]});O('1916-01-20','1916-02-27','AUT','AL',[19.6,42.2],{n:40.75});O('1916-08-01','1916-10-20','ITA','AL',[19.5,40.4],{occ:'GRE'});R('1918-10-01','1918-10-31','AL',[20,40.8],{occ:'AUT'});
O('1916-08-18','1916-09-12','BUL','EL51 EL526',[23.4,41.3],{sovnot:'BUL'});R('1918-10-01','1918-10-12','EL51 EL526',[23.4,41.1],{occ:'BUL'});S('1919-11-27','GRE','EL51',{});L.pop();
// Kaukasia
const TK=[['x',36.5],[36,36.5],[36,42.3],['f',42.3]];
F('TR7 TR8 TR9 TRA TRB TRC GE AM AZ',['OTT','OTT'],['RUS','RUS'],LJ('KAUKASUS'),{sulku:TK});
PS('1914-11-02','1918-10-30','TR9 TRA TRB GE',30,p=>p.lon>38&&p.lon<44&&p.lat>38.2&&p.lat<42);
R('1918-11-11','1918-12-31','GE AM AZ',[49.8,40.4],{occ:'OTT'});O('1918-11-17','1918-11-17','GBR','AZ',[49.8,40.4],{r:[49.8,40.4,70]});
O('1915-01-08','1915-01-14','OTT','IR',[45,38.2],{poly:[[44,36.6],[46.5,36.6],[46.6,38.4],[44,39.6]]});O('1915-01-30','1915-08-01','RUS','IR',[46.3,38.1],{poly:[[43.8,36.6],[50.4,36.2],[50.4,38.6],[48.6,39.4],[43.8,40]]});R('1917-12-20','1918-03-10','IR',[50,36.5],{occ:'RUS'});O('1918-06-01','1918-08-30','OTT','IR',[44.5,38.2],{poly:[[43.8,36.8],[46.9,36.8],[47.2,39],[44,40]]});R('1918-11-01','1918-11-25','IR',[47,38],{occ:'OTT'});
// Mesopotamia ja Palestiina
const ME=LJ('MESOPOTAMIA');
F('IQ',['GBR','GBR'],['OTT','OTT'],[['1914-11-05',[[48.9,29.6],[48.7,29.6],[48.5,29.5]]],...ME,['1918-11-15',[[45.6,37.6],[44,37.6],[42.3,37.4],[41,36]]]],{sulku:[['x',28.5],[50,28.5],[50,30.5]],ohita:[[45.82,32.51,14,'1915-12-07','1916-04-29','b']]});
PS('1914-11-06','1918-11-14','IQ',16,p=>p.lon>42.5&&p.lon<49&&p.lat>29.5&&p.lat<36.6);
const PA=LJ('PALESTIINA');
F('EG IL PS SY LB',['GBR','GBR'],['OTT','OTT'],[['1914-11-20',[[34.25,31.32],[34.4,30.9],[34.6,30.3],[34.95,29.5]]],...PA],{sulku:[['x',27.5],[31,27.5],[31,33]]});
PS('1914-11-20','1918-10-30','IL PS SY LB EG-SIN',20,p=>p.lon>33&&p.lon<37.6&&p.lat>30.9&&p.lat<36.6&&!['Amman','Tafila','Maan'].includes(p.n));
O('1916-06-10','1916-09-22','HEJ','SA-02',[39.8,21.4]);O('1916-07-27','1917-01-24','HEJ','SA-03',[38,24.1],{e:0});O('1917-01-24','1917-07-06','HEJ','SA-07',[36.5,26.2]);O('1917-07-06','1918-09-27','HEJ','JO',[35,29.5]);
S('1916-09-30','OTT','SA-03',{});L[L.length-1]={k:'O',d:'1917-01-25',e:'1917-01-25',o:null,sel:'SA-03',p:[39.6,24.47],opt:{r:[39.6,24.47,55]}};O('1919-01-10','1919-01-10','HEJ','SA-03',[39.6,24.47],{r:[39.6,24.47,55]});R('1918-11-11','1919-01-31','SA-14 SA-11',[42.5,18]);
O('1918-11-13','1918-11-13','GBR','TR100',[29,41]);}
// ---- Saksan ja Itävallan vetäytyminen, punaisten eteneminen (karkeasti)
R('1918-11-15','1919-01-25','BY RU-PSK RU-SMO RU-43 RU-40 RU-ROS RU-BRY RU-KRS RU-BEL UA EE LV LT',[33,55],{occ:'GER'});R('1918-11-03','1918-11-30','UA',[35,48],{occ:'AUT'});
S('1919-01-01','SOV','BY',{keep:2});O('1918-12-05','1919-04-08','SOV','UA -UA-77 -UA-21 -UA-46 -UA-26 -UA-61',[34.5,52],{sovnot:'ROM'});
O('1918-11-28','1919-01-03','SOV','EE LV',[28.3,57.8],{e:25.2});O('1918-12-28','1919-01-05','SOV','LV',[27,56.5],{n:56.2,e:22.4});R('1919-01-07','1919-02-04','EE',[24.8,59.2]);O('1919-03-03','1919-05-22','GER','LV',[21.6,56.7],{s:57.2,occ:'SOV'});R('1919-05-22','1919-06-10','LV',[24.5,57.5],{n:57,occ:'SOV'});
O('1919-01-02','1919-01-15','SOV','LT',[27,55],{e:23.7});O('1919-04-19','1919-04-21','POL','LT011',[25.3,54.7]);O('1919-02-14','1919-06-28','POL','BY-HR BY-BR',[23.7,52.5]);
O('1918-05-26','1918-08-25','WHI','RU-CHE RU-ORE RU-BA RU-SAM RU-PER RU-UD KZ',[61,55],{sov:'SOV'});R('1919-04-28','1919-07-01','RU-SAM RU-BA RU-ORE RU-UD',[50,53],{occ:'WHI'});
O('1918-06-23','1919-02-01','WHI','RU-KDA RU-AD RU-KC RU-KB RU-STA RU-SE RU-IN RU-CE RU-ROS',[40.5,46.5],{s:48.2,sov:'SOV',occnot:'GER'});O('1919-05-20','1919-06-28','WHI','UA-14 UA-09 UA-63 UA-12 RU-VGG',[39.5,48],{occ:'SOV'});O('1919-06-15','1919-06-28','WHI','RU-43 RU-40',[36.3,45.3]);O('1918-08-02','1918-10-01','GBR','RU-MUR',[33,69],{sov:'SOV'});
O('1918-12-18','1918-12-18','FRA','UA-51',[30.7,46.5],{r:[30.7,46.5,45]});O('1919-04-08','1919-04-08','SOV','UA-51',[30.7,46.5],{r:[30.7,46.5,45]});
// ---- Siirtomaat: päivät yleistiedosta, eteneminen laskettu
O('1914-08-07','1914-08-26','GBR','TG',[1.2,6.1],{e:-9});O('1914-08-15','1914-08-26','FRA','TG',[1.7,6.3],{e:1.05});S('1914-08-29','NZL','WS',{});L[L.length-1]={k:'O',d:'1914-08-29',e:'1914-08-29',o:'NZL',sel:'WS',p:[-172,-13.8]};
O('1914-09-11','1914-09-21','AUS','PG',[152.2,-4.2]);O('1914-11-06','1914-11-06','AUS','NR',[166.9,-.5]);O('1914-09-29','1914-10-21','JPN','MH FM PW MP',[169.6,5.9]);O('1914-11-07','1914-11-07','JPN','QD',[120.3,36.1]);
const SM=(sel,x0,x1,y0,y1,d,w,yli=[])=>L.push({k:'P',d,w,km:900,jatka:1,sel,P:[...M1D.paikat.filter(p=>p.lon>x0&&p.lon<x1&&p.lat>y0&&p.lat<y1&&!['Taveta','Abercorn','Nairobi','Kasama','Ngomano','Namacurra'].includes(p.n)).map(p=>[p.lon,p.lat,p.t]),...yli]});
SM('KM',8,17,1,13,'1914-08-06','1916-03-31',[[16,3],[15,4.6],[14.6,6.3],[13.2,2.4]].map((q,i)=>[...q,[['1914-08-06','GER'],[['1914-10-01','1915-07-22','1915-09-20','1915-12-28'][i],'FRA']]]));O('1916-04-01','1916-04-01','FRA','KM',[13,5],{occ:'GBR',e:9.55});
SM('SW',11,26,-30,-17,'1914-08-08','1915-12-31');SM('GA',28,41,-12,0,'1914-08-08','1918-11-25');
// ---- Vallankumous ja uudet valtiot
S('1917-11-07','SOV','RU UA BY MD EE LV LT PL7 PL8 PL9 PL224 PL22B PL414 PL416 PL619 FI FX GE AM AZ KZ UZ TM TJ KG TRA22 TRA24 TR905 TRA21 TRA23',{keep:2,sov:'RUS'});
S('1917-12-06','FIN','FI FX -FX-P',{keep:2});
const FS=[[20.5,61.9],[21.8,61.75],[22.9,61.95],[24.1,62.05],[25.2,61.8],[26.3,61.4],[27.2,61.35],[28.2,61.1],[29,60.95],[30,60.6],[30.3,60.4]];
F('FI FX -FX-P',['FIN','FIN'],['RED','RED'],[['1918-01-27',[[20,59.2],[22,59.2],[25,59.2],[27,59.2],[30.6,59.3]]],['1918-01-29',FS],['1918-03-15',FS],['1918-03-26',[[20.5,61.7],[22.2,61.4],[22.9,61.3],[23.8,61.3],[25,61.45],[26.3,61.35],[27.2,61.3],[28.2,61.1],[29,60.95],[30,60.6],[30.3,60.4]]],['1918-04-06',[[20.5,60.9],[22.4,60.95],[23.4,61.2],[24,61.35],[25,61.3],[26.3,61.3],[27.2,61.3],[28.2,61.1],[29,60.95],[29.9,60.5],[30.2,60.3]]],['1918-04-14',[[21,59.5],[22.8,60.55],[23.7,60.65],[24.2,60.95],[25,61.2],[26.3,61.25],[27.2,61.3],[28.2,61.05],[28.9,60.85],[29.4,60.5],[29.7,60.1]]],['1918-04-26',[[23.7,59.5],[24.3,60.75],[24.6,60.85],[25.2,61.0],[26,60.9],[26.8,61],[27.6,60.95],[28.4,60.8],[28.7,60.65],[28.8,60.45],[28.8,60]]],['1918-05-05',[[20,59.2],[22,59.2],[25,59.2],[27,59.2],[30.6,59.3]]]],{sulku:[[36,60.2],[36,71],[15,71],[15,61]],ohita:[[24.94,60.17,45,'1918-04-13','1918-05-05','b','FIN']]});
L.push({k:'P',d:'1918-01-28',w:'1918-05-16',km:28,sis:1,jatka:1,sel:'FI FX',P:M1D.paikat.filter(p=>p.lat>59.6&&p.lon>20&&p.lon<31&&p.t.some(t=>t[0]>='1918-01-28'&&/RED|FIN/.test(t[1]))).map(p=>[p.lon,p.lat,p.t.map(t=>[t[0],t[1]=='GER'?'FIN':t[1]])])});
S('1917-11-20','UKR','UA RU-43 -UA-77 -UA-21 -UA-46 -UA-26 -UA-61',{keep:2,sovnot:'AUT'});L.push({k:'P',sis:1,d:'1917-12-20',w:'1918-05-12',km:900,jatka:1,vain:'UKR',sel:'UA RU-43 -UA-77 -UA-21 -UA-46 -UA-26 -UA-61 -UA-07 -UA-56 -UA-68',opt:{e:28.3},P:M1D.paikat.filter(p=>p.lon>28&&p.lon<41&&p.lat>44&&p.lat<52.2&&p.t.some(t=>t[1]=='SOV')).map(p=>[p.lon,p.lat,p.t.map(t=>[t[0],t[1]=='UKR'&&t[0]>'1918-02-20'?'GER':t[1]])])});O('1918-01-20','1918-03-05','ROM','MD',[27.8,47.2]);S('1918-02-16','LIT','LT -LT023',{keep:2});S('1918-02-24','EST','EE',{keep:2});S('1918-03-25','BLR','BY',{keep:1});
S('1918-04-09','ROM','MD',{});S('1918-04-09','ROM','UA-51',{poly:[[28,45],[30.4,46],[30,46.6],[28.8,46.6]]});
S('1918-04-22','TRC','GE AM AZ',{keep:2});S('1918-03-03','OTT','TRA22 TRA24 TR905 TRA21 TRA23',{keep:2});S('1918-05-26','GEO','GE',{keep:2});S('1918-05-28','ARM','AM',{keep:2});S('1918-05-28','AZE','AZ',{keep:2});
S('1918-10-28','CZE','CZ SK',{});S('1918-10-29','YUG','SI HR BA RS12 -SI043 -SI044 -HR036',{});S('1918-11-01','WUK','UA-46 UA-26 UA-61',{n:48.2});S('1918-11-11','POL','PL7 PL8 PL9 PL21 PL224 PL225 PL22B PL414 PL416 PL619',{});S('1918-11-12','OAU','AT',{});S('1918-11-16','HUN','HU RO11 RO42 UA-21',{});S('1918-11-16','HUN','RO12',{});S('1918-11-18','LAT','LV',{keep:2});
S('1918-12-01','YUG','RS MK XK ME',{keep:2});S('1918-12-01','ROM','RO12 RO11 RO42',{});S('1918-11-28','ROM','RO21 UA-77',{});
O('1918-11-03','1918-11-14','ITA','ITH1 ITH2 ITH43 ITH44 SI043 SI044 HR036',[11.5,45.8]);O('1918-11-04','1918-11-20','ITA','HR034 HR035 HR037',[15.2,44.1],{e:9});
S('1918-12-27','POL','PL41 PL617 PL613',{poly:[[15.9,51.6],[18.6,51.6],[18.6,52.95],[17,53.0],[16,52.6]]});O('1918-11-21','1919-07-01','POL','UA-46 UA-26 UA-61',[23.5,49.8]);S('1919-05-15','GRE','TR310',{});L[L.length-1]={k:'O',d:'1919-05-15',e:'1919-06-20',o:'GRE',sel:'TR310',p:[27.1,38.4]};
// Reininmaan miehitys
O('1918-12-01','1918-12-13','GBR','DEA2',[6.1,50.5]);O('1918-12-01','1918-12-13','BEL','DEA1 DEA23 DEA2D DEA29',[6.1,50.9],{s:51.9,poly:[[5.8,50.7],[6.6,50.75],[6.7,51.3],[6.8,51.9],[5.8,51.9]]});O('1918-12-01','1918-12-13','USA','DEB1 DEB2',[6.5,49.7]);O('1918-12-01','1918-12-13','FRA','DEB3 DEC',[6.8,49.2]);S('1918-11-17','FRA','FRF1 FRF33',{});

return{VALLAT,POHJA,TAPAHTUMAT:L,KRONIKKA:M1D.kr,KONFERENSSIT:M1D.konf,EINIMI:['NEJ'],KOTI:{RUS:[42,56,1500000],GBR:[-1.5,52.6,230000],GER:[11,51.5,540000],FRA:[2.4,46.7,530000],OTT:[33.5,39,780000],ITA:[12.6,42.8,300000]},PIILO:['Venäjä','Osmanien valtakunta'],
SODAT:[['1914-07-28','1918-11-11','Ensimmäinen maailmansota'],['1914-08-04','1918-11-11','Länsirintama'],['1914-08-17','1918-03-03','Itärintama'],['1914-08-12','1918-11-03','Balkanin rintama'],['1914-11-01','1918-10-30','Osmanien rintamat'],['1915-05-23','1918-11-04','Italian rintama'],['1915-04-25','1916-01-09','Gallipoli'],['1916-06-10','1919-01-10','Arabikapina'],['1914-08-06','1918-11-25','Siirtomaasota'],['1917-11-07','1919-06-28','Venäjän sisällissota'],['1918-01-27','1918-05-15','Suomen sisällissota']],PAIKAT:M1D.paikat.filter(p=>/^(Lviv|Przemyśl|Verdun|Ypres|Amiens|Reims|Lille|Gorizia|Brest-Litovsk|Erzurum|Trabzon|Kut|Basra|Bagdad|Medina|Akaba|Gaza|Jerusalem|Damaskos|Tsingtao|Dar es Salaam|Windhuk|Duala|Saloniki|Kovno|Kaunas|Vilna|Riika|Luck|Kiova|Helsinki|Tampere|Viipuri|Vaasa|Mosul|Aleppo|Compiègne|Arras|Trieste|Belgrad|Bukarest|Tabora|Rabaul|Lomé)$/.test(p.n)).map(p=>[p.n,p.lon,p.lat,2]),LINJAT:[...M1D.linjat.map(l=>[l.d,l.p,l.alue]),['1916-01-14',M1D.linjat.filter(l=>l.alue=='BALKAN').pop().p,'BALKAN'],['1915-04-26',[[26.16,40.06],[26.19,40.055],[26.22,40.05]],'HELLES'],['1915-05-08',[[26.19,40.085],[26.225,40.08],[26.245,40.06]],'HELLES'],['1916-01-08',[[26.19,40.085],[26.225,40.08],[26.245,40.06]],'HELLES'],['1915-04-25',[[26.285,40.255],[26.31,40.245],[26.3,40.215],[26.28,40.21]],'ANZAC'],['1915-08-10',[[26.25,40.37],[26.31,40.33],[26.33,40.28],[26.31,40.24],[26.28,40.21]],'ANZAC'],['1915-12-20',[[26.25,40.37],[26.31,40.33],[26.33,40.28],[26.31,40.24],[26.28,40.21]],'ANZAC']]}})();
