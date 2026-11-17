(()=>{'use strict';
const names={tropical:'Tropische Gildeninsel',northern:'Nordische Gildeninsel',sandstone:'Sandstein-Gildeninsel',winter:'Winter-Gildeninsel'};
const slots=[[244,86],[416,86],[140,162],[515,162],[86,260],[571,260],[105,368],[553,368],[169,454],[486,454]];
const coast=[[330,3],[450,12],[540,55],[620,130],[650,220],[655,340],[630,455],[570,540],[430,590],[380,575],[420,480],[470,410],[450,355],[405,315],[390,290],[275,280],[235,315],[200,365],[215,425],[265,510],[240,565],[175,590],[70,535],[10,430],[0,290],[15,195],[55,115],[150,45],[260,12]];
const islands=Object.fromEntries(Object.entries(names).map(([id,label])=>['guild-v2-'+id,{label,src:'../../assets/guild-kit-v2/guild-'+id+'.webp',width:656,height:id==='sandstone'||id==='winter'?599:600,slots,coast}]));
function point(meta,[x,y]){const fit=Math.min(370/meta.width,320/meta.height);return [256+(x-meta.width/2)*fit,264+(y-meta.height/2)*fit]}
const levels=v=>Array.from({length:10},(_,i)=>Number.isInteger(v?.[i])?Math.max(0,Math.min(5,v[i])):0);
globalThis.AbyssalGuildKit={islands,point,levels,towers:Array.from({length:5},(_,i)=>({id:'guild-tower-'+(i+1),label:'Küstenturm · Stufe '+(i+1),src:'../../assets/guild-kit-v2/tower-'+(i+1)+'.webp'}))};
})();
