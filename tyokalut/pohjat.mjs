// Päiväkohtaisten aikakausien pohjakartat: maailmankartasta leikataan pois alue, jonka omat solut (d-geo, d-geo3) peittävät.
// node tyokalut/pohjat.mjs <mapshaper> <työkansio> 1100 1200 bc300 …
import fs from 'fs';import{execFileSync as ex}from'child_process';
const[,,ms,W,...V]=process.argv,o={stdio:'ignore'};
ex(ms,['-i','data/alueet.json','data/alueet-ita.json','combine-files','-merge-layers','force','-dissolve','-o',W+'/pohja_maski.json','format=geojson'],o);
// karkean pohjakartan maa ei saa jäädä mereen: Välimeren ja Euroopan suorakaiteen sisällä kaikki maa on omissa soluissa
fs.writeFileSync(W+'/pohja_ala.json',JSON.stringify({type:'Polygon',coordinates:[[[-11,28.3],[-11,70],[46.5,70],[46.5,28.3],[-11,28.3]]]}));
for(const v of V)ex(ms,['data/maailma/'+v+'.json','-erase',W+'/pohja_maski.json','-erase',W+'/pohja_ala.json','-filter-slivers','min-area=900km2','-clean','-o',`data/maailma/${v}x.json`,'format=topojson','quantization=20000'],o);
