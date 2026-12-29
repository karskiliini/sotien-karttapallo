import fs from 'fs';
// vuoden 1920–40 Suomen alueet nykyrajan itäpuolella (karkeat vanhat rajalinjat; länsi-/pohjoisreuna leikkautuu RU-yksiköihin)
const P={K:[[27.0,60.2],[29.0,60.05],[29.95,60.1],[30.02,60.2],[30.2,60.3],[30.5,60.42],[30.75,60.5],[31.3,60.9],[31.9,61.15],[32.15,61.3],[32.5,61.55],[32.85,61.85],[32.75,62.05],[32.2,62.3],[31.75,62.75],[31.55,62.95],[31.2,62.9],[30,62.2],[28,61.2],[27.0,60.6]],
S:[[29.0,66.35],[29.75,66.5],[30.1,66.7],[29.95,67.1],[30.0,67.5],[29.9,67.75],[29.3,67.72],[28.6,67.4],[28.6,66.8]],
P:[[28.3,68.45],[28.75,68.55],[29.3,68.9],[30.0,69.15],[30.9,69.35],[31.7,69.5],[32.1,69.72],[32.25,69.95],[31.5,70.1],[30.4,69.9],[28.4,69.2]]};
fs.writeFileSync('fx.json',JSON.stringify({type:'FeatureCollection',features:Object.entries(P).map(([k,r])=>({type:'Feature',properties:{fx:k},geometry:{type:'Polygon',coordinates:[[...r,r[0]].reverse()]}}))}));
