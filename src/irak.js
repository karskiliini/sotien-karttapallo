// Lähi-idän sodat 1980–2011. IRD = data/irak_*.json. Linjat ja paikkojen päivät on poimittu lähteistä, linjojen muoto on käsin arvioitu.
const IRAK=(()=>{
const VALLAT={...NYKY.VALLAT,HEI:['Muut alueet','#a3a892'],SOV:['Neuvostoliitto','#6fa36b'],DDR:['Itä-Saksa','#b5746a'],FRG:['Länsi-Saksa','#8a95a0'],TCH:['Tšekkoslovakia','#93b4b7'],REB:['Kapinalliset','#6fae6a'],YUG:['Jugoslavia','#9b8fb8'],SCG:['Serbia ja Montenegro','#9b8fb8']};
const POHJA=[...NYKY.POHJA,['SOV','RU FX UA BY MD EE LV LT GE AM AZ TM UZ TJ KG KZ'],['DDR','DE4 DE80 DED DEE DEG'],['TCH','CZ SK'],['YUG','RS HR BA SI ME MK XK']];
const L=[],S=(d,o,sel,opt)=>L.push({k:'S',d,o,sel,opt}),O=(d,e,o,sel,p,opt)=>L.push({k:'O',d,e,o,sel,p,opt}),R=(d,e,sel,p,opt)=>L.push({k:'O',d,e,o:null,sel,p,opt});
// Euroopan rajamuutokset sotien aikana
S('1990-10-03','GER','DE');S('1991-09-06','EST','EE');S('1991-09-06','LAT','LV');S('1991-09-06','LIT','LT');
S('1991-06-25','SLO','SI');S('1991-06-25','CRO','HR');S('1991-09-08','MKD','MK');S('1992-03-03','BIH','BA');S('1993-01-01','CZE','CZ');S('1993-01-01','SVK','SK');
for(const[k,o]of Object.entries({RU:'RUS',FX:'RUS',UA:'UKR',BY:'BLR',MD:'MDA',GE:'GEO',AM:'ARM',AZ:'AZE',TM:'TKM',UZ:'UZB',TJ:'TJK',KG:'KGZ',KZ:'KAZ'}))S('1991-12-26',o,k);S('1991-12-26','UKR','RU-43 RU-40');
S('2003-02-04','SCG','RS XK ME');S('2006-06-03','MNE','ME');S('2006-06-05','SRB','RS XK');S('2008-02-17','KOS','XK');

// Irakin ja Iranin sota: a = Iranin puoli
const F=(sel,a,b,K,sulku)=>L.push({k:'F',d:K[0][0],sel,a,b,L:K,opt:{sulku}}),g=s=>IRD.linjat.filter(l=>l.sota==s).map(l=>[l.d,l.p]);
const N0=[[43.4,40],[44,39.4],[44.3,38],[44.6,37.2]],N1=[[45,36.65],[45.9,35.65],[46.1,35.1]],RAJA=[...N0,...N1,[45.5,34.5],[45.6,33.9],[46.05,33.15],[47,32.45],[47.7,31.8],[47.7,31],[48.02,30.98],[48.02,30.5],[48.2,30.33],[48.6,29.9]];
F('IR IQ',['IRN','IRN'],['IRQ','IRQ'],[['1980-09-22',RAJA],...g('II').map(([d,p])=>[d,[...N0,...(p[0][1]>36?[]:p[0][1]>35.3?N1.slice(0,1):N1.slice(0,2)),...p]]),['1988-08-20',RAJA]],[['x',24],[66,24],[66,40]]);
L.push({k:'P',d:'1980-09-22',w:'1988-08-19',km:20,sel:'IR IQ',P:IRD.paikat.filter(p=>p[2][0][0]<'1981')});R('1988-08-20','1988-08-21','IR IQ',[47,33]);
// Kuwait ja Persianlahden sota: linjat lännestä itään, a = liittouma etelässä
O('1990-08-02','1990-08-04','IRQ','KW',[47.7,30.1]);F('IQ KW',['USA','KWT KSA'],['IRQ','IRQ KSA'],g('GW'),[['x',20],['f',20]]);R('1991-03-20','1991-05-07','IQ',[45,31.5],{occ:'USA'});R('1991-02-28','1991-02-28','KW',[47.9,29.3]);
const PA=f=>IRD.paikat.filter(p=>p[2].some(f)),KU=PA(t=>t[1]=='KUR'&&t[0]>='1991-10-27'||t[0]=='1991-03-10'),kap=PA(t=>t[1]=='REB'&&t[0]<'1992');
L.push({k:'P',d:'1991-03-01',w:'1991-04-30',km:55,sel:'IQ',P:kap});
// 2003
F('IQ',['USA','KWT'],['IRQ','IRQ'],[['2003-03-20',[[46.5,29.05],[47.1,30],[47.7,30.08],[48.5,29.9]]],...g('IW')],[['x',20],['f',20]]);O('2003-04-09','2003-04-18','USA','IQ',[44.4,33.3]);R('2009-06-30','2009-07-01','IQ',[44.4,33.3],{occ:'USA'});
L.push({k:'P',d:'2003-04-24',w:'2009-06-29',km:25,sel:'IQ',P:PA(t=>t[1]=='REB'&&t[0]>'2003'&&t[0]<'2010').concat(PA(t=>t[1]=='USA'&&t[0]>'2003').filter(p=>p[3]=='Ramadi'||p[3]=='Bagdad'))});
L.push({k:'P',d:'1991-03-08',w:'2011-12-31',km:75,jatka:1,sel:'IQ',P:[...KU,...PA(t=>t[1]=='KUR'&&t[0]=='2003-04-10'),...IRD.paikat.filter(p=>['Mosul','Tikrit','Baqubah','Hawija','Shirqat','Tal Afar','Sinjar','Baiji'].includes(p[3])).map(p=>[p[0],p[1],p[3]=='Hawija'||p[3]=='Shirqat'?[['1991-03-08',null],['2003-04-14','USA'],['2009-06-30',null]]:p[2]])]});
return{VALLAT,POHJA,TAPAHTUMAT:L,KRONIKKA:IRD.kr,EINIMI:['HEI'],PIILO:['Venäjä'],KOTI:{RUS:[40,56.5,900000],SOV:[40,54.5,1500000]},
SODAT:[['1980-09-22','1988-08-20','Irakin ja Iranin sota'],['1984-04-01','1988-08-20','Tankkerisota'],['1990-08-02','1991-01-16','Kuwaitin miehitys'],['1991-01-17','1991-02-28','Persianlahden sota'],['1991-03-01','1991-04-05','Irakin kansannousut'],['1998-12-16','1998-12-19','Operaatio Desert Fox'],['2003-03-20','2011-12-18','Irakin sota']],
PAIKAT:[['Bagdad',44.37,33.31,1],['Basra',47.8,30.5,1],['Mosul',43.13,36.34,2],['Kirkuk',44.39,35.47,2],['Tikrit',43.68,34.6,2],['Falludža',43.78,33.35,3],['Ramadi',43.3,33.42,3],['Nadžaf',44.33,32,2],['Karbala',44.02,32.61,3],['Nasirija',46.26,31.05,2],['Faw',48.47,29.98,3],['Khorramshahr',48.18,30.44,2],['Abadan',48.3,30.34,3],['Ahvaz',48.68,31.32,2],['Dezful',48.4,32.38,3],['Halabdža',45.98,35.18,3],['Teheran',51.42,35.7,1],['Isfahan',51.67,32.65,2],['Kuwait',47.98,29.37,1],['Khafdži',48.5,28.43,3],['Dhahran',50.1,26.3,2],['Riad',46.72,24.71,1],['Damaskos',36.29,33.51,1],['Tel Aviv',34.78,32.08,2],['Bušehr',50.84,28.97,2],['Khargin saari',50.32,29.25,3]]}})();
