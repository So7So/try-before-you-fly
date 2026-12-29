// The list for one part: every part in every size on its own line, closest to your dart first, each saying how it differs.
import{STEMS,POINTS,FLIGHTS,SLOT,barrel,typical,onePiece,shape,flightName,useBarrel,useStem,useFlight,useOne,takes,keepPoint}from'./parts.js';
import{SHAPES}from'./flight.js';import{matches}from'./filter.js';
export const fmt=n=>+n.toFixed(2)+'';
const same=(a,b,ks)=>ks.every(k=>a[k]===b[k]),wide=b=>2*Math.max(...SHAPES[shape(b)].map(v=>v[1])),long=b=>Math.max(...SHAPES[shape(b)].map(v=>v[0]));
export const seenLen=(x,v)=>x?.one?v-SLOT:v;
export const barrelName=b=>barrel(b)?.name||(same(b,typical(b.w),['w','len','dia','form'])?`Typical ${fmt(b.w)} g`:'Custom barrel');
export const partOf=(part,b)=>part==='barrel'?barrel(b):part==='stem'?STEMS.find(q=>q.id===b.stemId):part==='point'?POINTS.find(q=>q.id===b.pointId):onePiece(b);
// the name of a part with its size, as one line
export function label(part,b){const x=partOf(part,b);
 if(part==='flight')return flightName(b);
 if(part==='barrel')return x?`${x.name}, ${fmt(b.w)} g`:barrelName(b).startsWith('Typical')?barrelName(b):`Your own size, ${fmt(b.w)} g`;
 if(part==='point')return`${x?x.name:'Any point'}, ${fmt(b.point)} mm`;
 return`${stemName(b)}, ${fmt(b.stem-SLOT)} mm`}
// stems are measured by the part you can see, so one-piece and separate ones compare fairly
export const stemName=b=>{const x=partOf('stem',b),k=x&&Object.entries(x.sizes).find(([,v])=>v===b.stem)?.[0];return(x?x.name:'Any stem')+(k?' '+k.toLowerCase():'')};
export const soldAs=b=>onePiece(b)?'':`${partOf('stem',b)?'sold as':'whole stem'} ${fmt(b.stem)} mm`;
export const size=(part,b)=>part==='barrel'?`${fmt(b.len)} mm long, ${fmt(b.dia)} mm thick`:part==='flight'?`${wide(b).toFixed(0)} mm across, ${long(b).toFixed(0)} mm long`:'';
export const isSame=(part,a,b)=>part==='barrel'?same(a,b,['barrel','w','len','dia','form']):part==='stem'?same(a,b,['stemId','stem']):part==='point'?same(a,b,['pointId','point']):shape(a)===shape(b)&&onePiece(a)===onePiece(b);
// how a part differs in size from the one on another dart
export function differs(part,b,ref,whose='yours'){if(isSame(part,b,ref))return`Same as ${whose}`;
 const d=(a,c,un,more,less,p=1)=>{const v=+(a-c).toFixed(p);return v?`${Math.abs(v)} ${un} ${v>0?more:less}`:''};
 const l=(part==='barrel'?[d(b.w,ref.w,'g','heavier','lighter'),d(b.len,ref.len,'mm','longer','shorter'),d(b.dia,ref.dia,'mm','thicker','thinner',2)]:part==='flight'?[d(wide(b),wide(ref),'mm','wider','narrower',0),d(long(b),long(ref),'mm','longer','shorter',0)]:[d(b[part],ref[part],'mm','longer','shorter')]).filter(Boolean);
 return l.length?l.join(', '):part==='barrel'&&b.form!==ref.form?'Same size, different shape':part==='flight'?'About the same size':part==='barrel'?'Same size':'Same length'}
const far=(part,a,b)=>part==='barrel'?Math.abs(a.w-b.w)*2+Math.abs(a.len-b.len)/2.5+Math.abs(a.dia-b.dia)/.25+(a.form===b.form?0:1.5):part==='flight'?0:Math.abs(a[part]-b[part]);
const FIELDS={barrel:['barrel','w','len','dia','form','pointId','point'],stem:['stemId','stem','flight'],point:['pointId','point'],flight:['flight','stemId','stem']};
const take=(part,from,ks=FIELDS[part])=>b=>({...b,...Object.fromEntries(ks.map(k=>[k,from[k]]))});
// now: the dart being changed, whose part stays first. ref: the dart to measure against.
export function choices(part,now,ref,chosen={}){const on=Object.values(chosen).some(a=>a.length);
 const all=part==='flight'?[...FLIGHTS.map((_,i)=>b=>useFlight(b,i)),...STEMS.filter(x=>x.one).flatMap(x=>x.one.map(i=>b=>useOne(b,x.id,i)))]
  :matches(part,chosen).filter(({x})=>part!=='point'||takes(now,x.id)!==undefined).flatMap(({x,sizes})=>sizes.map(s=>part==='barrel'?b=>keepPoint(useBarrel(b,x.id,x.sizes.indexOf(s))):part==='stem'?b=>useStem(b,x.id,s.len):b=>({...b,pointId:x.id,point:s.len})));
 const l=all.map(pick=>({pick,dart:pick(now)}));
 if(!on&&!l.some(q=>isSame(part,q.dart,ref))&&!isSame(part,now,ref)&&(part!=='point'||ref.pointId==='own')){const f=take(part,ref,part==='barrel'?FIELDS.barrel.slice(0,5):undefined),pick=b=>part==='barrel'?keepPoint(f(b)):f(b);l.push({pick,dart:pick(now)})}
 const rest=l.filter(q=>!isSame(part,q.dart,now)),first={pick:take(part,now),dart:now};
 if(byLength(part))return[first,...rest].sort((a,b)=>a.dart[part]-b.dart[part]);
 return[first,...rest.sort((a,b)=>far(part,a.dart,ref)-far(part,b.dart,ref))]}
export const byLength=part=>part==='stem'||part==='point';
// the heading above each line of the list
export const heading=(part,dart,ref,i,whose='yours')=>byLength(part)?(d=>d<0?`Shorter than ${whose}`:d>0?`Longer than ${whose}`:'Same length')(+(dart[part]-ref[part]).toFixed(1)):part==='barrel'?i?`Most like ${whose} first`:'You started with':'';
// barrels grouped by make, makes and models both in A to Z order
export const makes=all=>{const az=(a,b)=>a.localeCompare(b),m={};for(const x of all)(m[x.brand]??=[]).push(x);return Object.keys(m).sort(az).map(k=>[k,m[k].sort((a,b)=>az(a.name,b.name))])};
