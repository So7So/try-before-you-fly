// Which parts match the chosen filters. Choices of one kind widen the list (22 g or 23 g); different kinds narrow it (23 g and torpedo).
import{BARRELS,STEMS,POINTS,FORMS,GRIPS,SLOT}from'./parts.js';
const band=(a,b)=>v=>v<a?0:v<=b?1:2;
export const GRIPNAME={rings:'Rings',milled:'Milled, rougher',micro:'Micro, fine',pixel:'Pixel, small cuts','':'Not confirmed'};
const LISTS={barrel:BARRELS,stem:STEMS,point:POINTS,flight:[]};
const facet=(id,name,of,label,opts)=>({id,name,of,label,opts});
const cap=s=>s[0].toUpperCase()+s.slice(1),bl=band(46,51),bd=band(6.5,7.1),sl=band(25,30);
const brand=l=>facet('brand','Brand',x=>x.brand,v=>v,[...new Set(l.map(x=>x.brand))].sort((a,b)=>a.localeCompare(b)));
// shown in this order
export const FACETS={barrel:[brand(BARRELS),facet('w','Barrel weight',(x,s)=>s.w,v=>v+' g'),facet('fit','Points',x=>['fixed','unknown'].includes(x.fit)?x.fit:'screw',v=>({screw:'Screw-in',fixed:'Fixed',unknown:'Not confirmed'})[v],['screw','fixed',...(BARRELS.some(x=>x.fit==='unknown')?['unknown']:[])]),{...facet('form','Shape',x=>x.form,cap,FORMS),row:true},
 facet('grip','Grip',x=>x.grip||'',v=>GRIPNAME[v],[...GRIPS,'']),
 facet('len','Length',(x,s)=>bl(s.len),v=>['Short, under 46 mm','Medium, 46 to 51 mm','Long, over 51 mm'][v]),
 facet('dia','Thickness',(x,s)=>bd(s.dia),v=>['Thin, under 6.5 mm','Medium, 6.5 to 7.1 mm','Thick, over 7.1 mm'][v]),facet('who','Name',x=>x.player?1:0,v=>['No player\u2019s name','Player\u2019s name'][v],[0,1])],
stem:[brand(STEMS),facet('len','Length you can see',(x,s)=>sl(+(s.len-SLOT).toFixed(1)),v=>['Under 25 mm','25 to 30 mm','Over 30 mm'][v])],point:[facet('len','Length',(x,s)=>s.len,v=>v+' mm')],flight:[]};
// Shape has its own row of pictures above the list, so it isn't repeated in the filter sheet. The words describe the outlines as we draw them.
export const SHAPEWORDS={straight:'The same thickness nearly all the way along.',torpedo:'Thickest at the front, so more of the weight is there.',tapered:'Gets slimmer towards the back.',bomb:'Thickest near the middle, slimmer at both ends.',scalloped:'A dip towards the back, to guide your grip.'};
export const inSheet=part=>FACETS[part].filter(f=>!f.row);
export const sizesOf=(part,x)=>part==='barrel'?x.sizes:part==='stem'?Object.entries(x.sizes).map(([name,len])=>({name,len})):x.sizes.map(len=>({len}));
// chosen: {facet id: [values]}. A size must pass every filter itself, so "23 g and short" never matches a barrel that is short only at 21 g.
export function matches(part,chosen={},skip){const fs=FACETS[part].filter(f=>f.id!==skip&&chosen[f.id]?.length);
 return LISTS[part].map(x=>({x,sizes:sizesOf(part,x).filter(s=>fs.every(f=>chosen[f.id].includes(f.of(x,s))))})).filter(m=>m.sizes.length)}
export function options(part,f,chosen={}){const m=matches(part,chosen,f.id),all=f.opts||[...new Set(LISTS[part].flatMap(x=>sizesOf(part,x).map(s=>f.of(x,s))))].sort((a,b)=>a-b);
 return all.map(v=>({v,label:f.label(v),n:m.filter(q=>q.sizes.some(s=>f.of(q.x,s)===v)).length}))}
export const total=part=>LISTS[part].length;
