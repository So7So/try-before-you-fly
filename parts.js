// The parts. Sizes in mm, weights in grams. Every real part names where its size came from.
// seen: 'page' = we read the page itself. 'listing' = read from a search listing of that page, so check it before launch.
import{SHAPES}from'./flight.js';
const B=(id,brand,name,form,fit,sizes,src,seen,formKnown=true)=>({id,brand,name,form,fit,formKnown,src,seen,sizes:sizes.map(([w,len,dia])=>({w,len,dia}))});
const ALL=[
B('foxfire','Winmau','Foxfire','straight','unknown',[[21,48.3,6.35],[23,50.8,6.35]],'https://premierdarts.co.uk/products/winmau-foxfire-80-tungsten-alloy-darts','page'),
B('foxfiretorp','Winmau','Foxfire Torpedo','torpedo','unknown',[[22,38.2,7.5],[24,40.7,8],[26,43.3,8],[28,45.7,8]],'https://premierdarts.co.uk/products/winmau-foxfire-type-b-80-tungsten-steel-tip-darts','page'),
B('littler','Target','Luke Littler G1','straight','swiss',[[22,50,6.5],[23,52,6.5],[24,52,6.65]],'https://www.targetdarts.com/luke-littler-90-sp','page'),
B('power','Target','Phil Taylor Power Series','straight','swiss',[[23,54,6.6],[24,54,6.7]],'https://www.targetdarts.com/us/the-power-series-silver-sp','page'),
B('humphries','Red Dragon','Luke Humphries TX1','torpedo','unknown',[[22,43.2,7.05],[23,43.2,7.3],[24,43.2,7.5],[25,43.2,7.6]],'https://premierdarts.co.uk/products/red-dragon-luke-humphries-tx1-90-tungsten-steel-tip-darts','page'),
B('mvgexact','Winmau','Michael van Gerwen Exact','straight','unknown',[[23,53,6.25],[24,53,6.4],[25,53,6.6]],'https://winmau.com/products/winmau-mvg-exact-darts','page'),
B('mvgauth','Winmau','Michael van Gerwen Authentic','straight','unknown',[[22,50.8,6.4],[23,50.8,6.5],[24,50.8,6.6],[26,50.8,6.8]],'https://www.reddragondarts.com/products/winmau-mvg-authentic-darts','page'),
B('mvgassault','Winmau','Michael van Gerwen Assault','straight','unknown',[[22,50.8,6.35],[23,50.8,6.6],[26,50.8,7.15]],'https://www.reddragondarts.com/products/winmau-mvg-assault-darts','page'),
B('phase3','Unicorn','Gary Anderson Phase 3','straight','unknown',[[21,52.32,6.1],[23,52.32,6.35],[25,52.32,6.63],[27,52.32,6.88]],'https://premierdarts.co.uk/products/unicorn-gary-anderson-phase-3-90-tungsten-world-champion-steel-tip-darts','page'),
B('phase6','Unicorn','Gary Anderson Phase 6','torpedo','unknown',[[21,46.3,7.2],[22,48.5,7.2],[23,50.7,7.2],[24,50.7,7.3],[25,50.7,7.5]],'https://www.dartscorner.co.uk/products/unicorn-gary-anderson-darts-steel-tip-world-champion-phase-6','page',false),
B('mamba','Red Dragon','Peter Wright Mamba','straight','unknown',[[22,54.6,6.2],[24,54.6,6.4]],'https://horizondarts.com/products/red-dragon-peter-wright-mamba-steel-tip-dart','page'),
B('venom','Red Dragon','Peter Wright Supa-Venom','straight','unknown',[[21,54.6,6],[22,54.6,6.1],[23,54.6,6.25],[24,54.6,6.35]],'https://www.reddragondarts.com/products/peter-wright-supa-venom-darts','page'),
B('gurney','Winmau','Daryl Gurney SC 1.0','straight','unknown',[[23,54.6,6.35]],'https://winmau.com/products/daryl-gurney-sc-1-0-series-23g','page'),
B('beaton','Winmau','Steve Beaton','torpedo','unknown',[[22,43.2,7],[24,43.2,7.3],[26,43.2,7.7]],'https://winmau.com/products/winmau-steve-beaton-darts-1','page',false),
B('dedecker','Mission','Mike de Decker Black Gold','straight','unknown',[[22,58,5.9]],'https://www.dartscorner.co.uk/products/mission-mike-de-decker-darts-steel-tip-95-tungsten-black-gold-pvd','page'),
B('astraeus','Red Dragon','Astraeus Q4X Torpedo','torpedo','unknown',[[21,40.6,7.9],[23,40.6,8.25]],'https://premierdarts.co.uk/products/red-dragon-astraeus-q4x-torpedo-90-tungsten-steel-tip-darts','page'),
B('recon','Red Dragon','Recon Torpedo','torpedo','unknown',[[23,45.72,7.65],[25,45.72,7.85]],'https://premierdarts.co.uk/products/red-dragon-recon-torpedo-sp-90-tungsten-steel-tip-darts','page'),
B('sable','Red Dragon','Sable Torpedo','torpedo','switch',[[23,50.8,7.17],[24,50.8,7.28],[25,50.8,7.37]],'https://premierdarts.co.uk/products/red-dragon-sable-ice-torpedo-sp-90-tungsten-steel-tip-darts','page'),
B('supergrip','Harrows','Supergrip Torpedo','torpedo','quick',[[22,50,7.1],[23,50,7.25],[24,50,7.4]],'https://premierdarts.co.uk/products/harrows-supergrip-qp-torpedo-90-tungsten-steel-tip-darts','page'),
B('wolfram','Harrows','Wolfram 97','tapered','fixed',[[21,50,6],[22,50,6.4],[23,50,6.4],[24,50,6.7],[25,50,6.8],[26,50,6.9]],'https://www.harrowsdarts.com/products/wolfram-97-21gr','page'),
B('kaleidos','Mission','Kaleidos 95','straight','unknown',[[21,50,6],[23,50,6.2],[25,50,6.5]],'https://www.dartscorner.co.uk/products/mission-kaleidos-darts-steel-tip-95-tungsten','page'),
B('kinsuji','Mission','Kinsuji 95','straight','unknown',[[22,55,6],[24,55,6.2],[26,55,6.45]],'https://www.dartscorner.co.uk/products/mission-kinsuji-darts-steel-tip-95-tungsten','page'),
B('feather','Loxley','Featherweight Black','straight','unknown',[[16,42.8,6.35],[18,42.8,6.35]],'https://loxleydarts.com/products/loxley-darts-featherweight-black-16g','page'),
B('prodigy','Unicorn','Prodigy S1','straight','unknown',[[22,43.1,6.4]],'https://mydartfinder.com/articles/beginners/best-darts-for-small-hands','page'),
B('jocky','Datadart','Jocky Wilson 95','straight','unknown',[[20,48.6,5.9],[22,48.6,6.2],[24,48.6,6.5],[26,48.6,6.7],[28,48.6,6.9]],'https://www.dartscorner.co.uk/products/datadart-jocky-wilson-darts-steel-tip-legend-95','page'),
B('bellmont',"Bull's",'Stefan Bellmont','straight','unknown',[[19,47,6.2],[21,47,6.25],[23,47,6.5]],'https://premierdarts.co.uk/products/bulls-nl-stefan-bellmont-90-tungsten-steel-tip-darts','page'),
B('rosssmith','Unicorn','Ross Smith Two Tone','straight','unknown',[[22,48.3,6.4]],'https://www.darts-shop.eu/p/9865/unicorn-steeltip-darts-ross-smith-two-tone-22g','page'),
B('wade','Unicorn','James Wade Maestro Premier','straight','unknown',[[20,52.8,6.4]],'https://www.darts-shop.eu/p/9824/unicorn-steeltip-darts-premier-james-wade-2022-20g','page'),
B('aspinall','Target','Nathan Aspinall G1','torpedo','swiss',[[22,50,7.15],[24,51,7.35],[26,52,7.55]],'https://www.targetdarts.com/nathan-aspinall-g1-sp','page'),
B('nijman','Mission','Wessel Nijman Natural','straight','unknown',[[23,50.9,6.3]],'https://www.darts-shop.eu/p/7971/mission-steeltip-darts-wessel-nijman-natural-23g','page'),
B('rock','Target','Josh Rock G1','straight','swiss',[[22,52.8,6.4],[23,52.8,6.5],[24,52.8,6.6],[25,52.8,6.7]],'https://www.targetdarts.com/josh-rock-g1-sp','page'),
B('searle','Harrows','Ryan Searle Series 3','torpedo','quick',[[32,51,8.1]],'https://www.darts-shop.eu/p/9494/harrows-steeltip-darts-ryan-searle-s3-quick-point-32g','page'),
B('woodhouse','Harrows','Luke Woodhouse Geo','straight','quick',[[22,51,6.45],[23,51,6.6],[24,51,6.7],[25,51,6.85]],'https://premierdarts.co.uk/blogs/news/harrows-december-2026-launch-built-to-perform-designed-to-stand-out','page'),
B('dobey','Target','Chris Dobey G1','straight','swiss',[[22,50.1,6.35],[23,50.1,6.45],[24,50.1,6.55]],'https://www.targetdarts.com/chris-dobey-g1-sp','page'),
B('dedeckertwo','Mission','Mike de Decker V2','straight','unknown',[[22,60,5.85]],'https://www.darts-shop.eu/p/10360/mission-steeltip-darts-mike-de-decker-v2-r25-22g','page'),
B('amptorp','Red Dragon','AMP Torpedo','torpedo','fixed',[[24,45.72,7.5]],'https://www.darts-shop.eu/p/10122/red-dragon-steeltip-darts-amp-torpedo-24g','page'),
B('amptaper','Red Dragon','AMP Tapered','tapered','fixed',[[23,50.8,6.6]],'https://www.darts-shop.eu/p/10124/red-dragon-steeltip-darts-amp-tapered-23g','page'),
B('lunaris','Winmau','Lunaris Tapered','tapered','switch',[[24,50.8,6.85]],'https://www.darts-shop.eu/p/10075/winmau-steeltip-darts-lunaris-tapered-sp-24g','page'),
B('kickoff','Goat','Kick Off','straight','fixed',[[21,50.8,6.4]],'https://www.darts-shop.eu/p/10022/goat-steeltip-darts-kick-off-21g','page'),
B('hydro','Target','Hydro 01','straight','swiss',[[22,50,6.45],[23,50,6.55],[24,50,6.65]],'https://arrowheadz.co.uk/products/target-hydro-01-90-tungsten-darts-sp','page'),
B('sync','Target','Sync 01','straight','fixed',[[23,50,6.8]],'https://www.darts-shop.eu/p/7355/target-steeltip-darts-sync-01-steel-23g','page',false),
B('vintago',"Bull's",'Vintago Bomb','bomb','cp',[[22,44.5,7.45]],'https://www.darts-shop.eu/p/10406/bulls-nl-steeltip-darts-vintago-bomb-cp-22g','page'),
B('quarter','Goat','Quarterback V2','bomb','fixed',[[26,45,7.65]],'https://www.darts-shop.eu/p/10009/goat-steeltip-darts-quarterback-v2-26g','page'),
B('bomber','Harrows','Bomber','bomb','unknown',[[21,36,8.5],[23,36,8.5],[25,41,8.5],[27,41,8.5]],'https://www.harrowsdarts.com/products/bomber-85-21gr','page'),
B('poison','Bullet','Poison','scalloped','fixed',[[26,50.8,7.9]],'https://www.darts-shop.eu/p/10013/bullet-steeltip-darts-poison-26g','page'),
B('scorpula','Shot','AI Scorpula','scalloped','unknown',[[23,48,7.1],[24,49,7.1],[25,50,7.2],[27,51,7.4]],'https://www.dartscorner.co.uk/products/shot-ai-darts-steel-tip-90-tungsten-scorpula','page')];
// Sizes no trusted source has confirmed yet. Old links still open them, but they aren't offered. The trusted list is in RESEARCH.md.
const HOLD=['prodigy'];
const PLAYER=['littler','power','humphries','mvgexact','mvgauth','mvgassault','phase3','phase6','mamba','venom','gurney','beaton','dedecker','jocky','bellmont','rosssmith','wade','aspinall','nijman','rock','searle','dobey','dedeckertwo','woodhouse'];
// How each barrel takes its point. POINTS.md has the evidence.
// swiss, switch, quick, rapid = that screw-in system. fixed = a source says so. unknown = no source mentions a screw-in system, so we treat it as fixed.
const FIT={fixed:['nijman','venom','wade','rosssmith','mvgassault','foxfire','foxfiretorp','mvgexact','mvgauth','gurney','beaton','phase3','phase6','mamba','astraeus','dedecker','kaleidos','kinsuji','feather','jocky','bellmont','bomber','scorpula'],switch:['recon','humphries'],rapid:['dedeckertwo']};
for(const[k,l]of Object.entries(FIT))for(const x of ALL)if(l.includes(x.id))x.fit=k;
for(const x of ALL)x.player=PLAYER.includes(x.id);
// How each barrel is cut, and the 1 to 5 grip level where one is stated. No entry = we found nothing, and the app says so.
const GRIP={rings:{woodhouse:3,foxfire:3,foxfiretorp:3,power:0,aspinall:0,dobey:0,nijman:0,rosssmith:0,wade:0,searle:0,dedeckertwo:0,mvgexact:0,mvgauth:0,mvgassault:0,phase3:0,phase6:0,supergrip:5,hydro:3,sync:0,vintago:3.5,scorpula:0},milled:{amptorp:5,amptaper:5,lunaris:4,mamba:4,venom:0,rock:0,kickoff:0,poison:0},micro:{quarter:0},pixel:{littler:0}};
for(const[g,l]of Object.entries(GRIP))for(const x of ALL)if(x.id in l){x.grip=g;if(l[x.id])x.level=l[x.id]}
export const GRIPS=['rings','milled','micro','pixel'];
export const BARRELS=ALL.filter(x=>!HOLD.includes(x.id));
const ARROW='https://arrowheadz.co.uk/blogs/news/dart-shafts-explained';
const S=(id,brand,name,sizes,src=ARROW)=>({id,brand,name,sizes,src});
export const STEMS=[S('prism','Winmau','Prism Force',{Short:35,Intermediate:41,Medium:46}),S('progrip','Target','Pro Grip',{Short:34,Intermediate:41,Medium:48}),
S('evo','Target','Pro Grip Evo',{Short:37.7,Intermediate:42.7,Medium:47.7},'https://www.doubletopdartshop.com/products/target-pro-grip-evo-dart-stems-shafts'),
S('nitro','Red Dragon','Nitrotech',{Short:36,Intermediate:39,Medium:42}),{...S('trx','Red Dragon','TRX',{'Extra short':27,Short:35,Intermediate:41,Medium:48},'https://www.amazon.co.uk/RED-DRAGON-TRX-Medium-Stems/dp/B09NQF3RGW'),seen:'listing'},S('sgrip','Harrows','Supergrip',{Short:33,Intermediate:40,Medium:47}),
S('sabre','Mission','Sabre',{Small:36,Tweenie:40,'Tweenie Plus':44.5,Medium:49},'https://premierdarts.co.uk/products/mission-sabre-shafts-black-top'),S('eagle','Shot','Eagle Claw',{Short:35,Intermediate:41,Medium:45})];
// One-piece stems and flights. Sizes are stored like the others, with SLOT added to the part you can see. one = the flights it comes with.
const ONE=(id,brand,name,seen,one,src)=>({id,brand,name,one,src,sizes:Object.fromEntries(Object.entries(seen).map(([k,v])=>[k,v+13]))});
STEMS.push(ONE('kflex','Target','K-Flex',{Short:19,Intermediate:26,Medium:33},[0,1],'https://arrowheadz.co.uk/products/target-k-flex-black-no-6-2026'),
ONE('fusion','Winmau','Fusion',{Short:22,Intermediate:28,Medium:34},[0,1],'https://winmau.com/products/fusion-integrated-flight-shaft-black'),
ONE('solo','Harrows','Solo',{Short:19,Midi:26,Medium:33},[0,1],'https://arrowheadz.co.uk/products/harrows-solo-no6'));
const PTS='https://arrowheadz.co.uk/blogs/news/dart-points-explained';
export const POINTS=[{id:'swiss',brand:'Target',name:'Swiss Point',sizes:[26,30,35,40],src:PTS},{id:'switch',brand:'Winmau',name:'Switch Point',sizes:[26,30,35,40,45],src:'https://winmau.com/products/switch-points-smooth-gold'},
{id:'quick',brand:'Harrows',name:'Quick Point',sizes:[26,30,35,40],src:PTS},{id:'cp',brand:"Bull's",name:'CP Point',sizes:[32,36,44],src:PTS},
{id:'rapid',brand:'Mission',name:'Rapid Point',sizes:[30,35],src:'https://www.darts-shop.eu/p/10360/mission-steeltip-darts-mike-de-decker-v2-r25-22g'},
{id:'std',brand:'Harrows',name:'Fixed point',sizes:[32,35,38,41,44],src:'https://www.harrowsdarts.com/collections/steeltip-points'}];
// Only Standard is measured (James & Potts 2018). The others are our estimates: makers rarely publish flight sizes.
export const FLIGHTS=['Standard','No. 6','Kite','Pear','Slim'].map((name,i)=>({id:'f'+i,name,known:i===0}));
export const COLOURS=['#ffbe78','#f4f1ea','#1d1526','#2f7de1','#12925f'];
export const FORMS=['straight','tapered','torpedo','bomb','scalloped'];
export const LIMITS={w:[14,34],len:[26,65],dia:[5.5,9.5],stem:[25,65],point:[20,45]};
export const SLOT=13;      // mm of stem hidden in the flight. Estimated from a photo of a real dart.
export const STDPOINT=30;  // advertised weight is taken to include a point this long
export const onePiece=b=>STEMS.find(x=>x.id===b.stemId&&x.one);
// which flight outline a dart has: a one-piece flight is smaller than a separate one of the same name
export const shape=b=>onePiece(b)?`One-piece ${FLIGHTS[b.flight].name}`:FLIGHTS[b.flight].name;
export const flightName=b=>{const o=onePiece(b);return o?`${o.name} ${FLIGHTS[b.flight].name}`:FLIGHTS[b.flight].name};
export const sureFlight=b=>onePiece(b)?b.stemId==='kflex':FLIGHTS[b.flight].known;
// changing the stem or flight, keeping a one-piece system in one piece
export function useStem(b,id,stem){const x=STEMS.find(q=>q.id===id);return{...b,stemId:id,stem,flight:x?.one&&!x.one.includes(b.flight)?x.one[0]:b.flight}}
export function useFlight(b,i){return onePiece(b)?{...b,flight:i,stemId:TYPICAL.stemId,stem:TYPICAL.stem}:{...b,flight:i}}
export function useOne(b,id,i){const x=STEMS.find(q=>q.id===id),v=Object.values(x.sizes);return{...b,stemId:id,flight:i,stem:onePiece(b)||v.includes(b.stem)?v.reduce((a,c)=>Math.abs(c-b.stem)<Math.abs(a-b.stem)?c:a):v[1]}}
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
// radius along the barrel, t = 0 at the point end, 1 at the stem end. An illustration of the shape, not a measured outline.
export function radius(form,dia,t){const R=dia/2;if(form==='torpedo'){const rear=Math.max(.7,2.8/R);return t<.24?R*lerp(.55,1,Math.sin(t/.24*Math.PI/2)):R*lerp(1,rear,ease((t-.24)/.76))}
 if(form==='tapered')return t<.1?R*lerp(.6,1,ease(t/.1)):R*lerp(1,.86,Math.max(0,(t-.45)/.55));
 if(form==='bomb')return t<.38?R*lerp(.5,1,Math.sin(t/.38*Math.PI/2)):t<.55?R:R*lerp(1,.62,ease((t-.55)/.45));
 if(form==='scalloped'&&t>.52&&t<.84)return R*(1-.17*Math.sin((t-.52)/.32*Math.PI)**2);
 return t<.06?R*lerp(.65,1,ease(t/.06)):t>.95?R*lerp(1,.88,(t-.95)/.05):R}
// how far the barrel's own balance sits from its middle, mm, minus = towards the point
export function shift(form,len,dia){let m=0,x=0;for(let i=0;i<200;i++){const t=(i+.5)/200,a=radius(form,dia,t)**2;m+=a;x+=a*t}return(x/m-.5)*len}
// where each part starts and ends, mm from the tip. The stem is the part you can see.
export function span(b,part){const s0=b.point+b.len,s1=s0+b.stem-SLOT,e=s1+Math.max(...SHAPES[shape(b)].map(v=>v[0]));return{point:[0,b.point],barrel:[b.point,s0],stem:[s0,s1],flight:[s1,e],all:[0,e]}[part]}
export const barrel=b=>ALL.find(x=>x.id===b.barrel);
// K-Flex weights in grams from Target's size chart: flight, then the stem you can see
const KFLEXG=[{19:1.39,26:1.44,33:1.53},{19:1.3,26:1.38,33:1.48}];
export const model=b=>({shape:shape(b),tail:b.stemId==='kflex'?KFLEXG[b.flight]?.[b.stem-SLOT]:undefined,weight:b.w+(b.point-STDPOINT)*1.4/24.5,len:b.len,dia:b.dia,stem:b.stem-SLOT,point:b.point,bal:shift(b.form,b.len,b.dia)});
// The starting dart: Foxfire 23 g (from an order, 28 December 2026). Stem and point lengths are still estimates from photos.
export const TYPICAL={barrel:'foxfire',w:23,len:50.8,dia:6.35,form:'straight',stemId:'prism',stem:46,pointId:'own',point:29.5,flight:0,col:0};
// A stand-in for someone who isn't sure: straight, the usual length, and as thick as that weight needs in the same metal.
export const typical=(w=23)=>({...TYPICAL,barrel:'own',w,dia:Math.round(6.35*Math.sqrt(w/23)*20)/20});
export function useBarrel(b,id,i=0){const x=ALL.find(q=>q.id===id),s=x.sizes[Math.min(i,x.sizes.length-1)];return{...b,barrel:id,form:x.form,...s}}
// Which points go in which barrels. '' = made for it; a name = who says it fits. Anything missing isn't offered.
const TAKES={swiss:{swiss:'',switch:'Winmau',quick:'Harrows'},switch:{switch:'',quick:'Harrows'},quick:{quick:'',switch:'Harrows',swiss:'Harrows'},rapid:{rapid:''},cp:{cp:''},fixed:{std:''},unknown:{std:''}};
const pointOf=b=>POINTS.find(q=>q.id===b.pointId);
export const takes=(b,id)=>barrel(b)?TAKES[barrel(b).fit][id]:'';
// a point that can't go in this barrel becomes an unnamed one of the same length
export const keepPoint=b=>pointOf(b)&&takes(b,b.pointId)===undefined?{...b,pointId:'own'}:b;
export function fits(b){const x=barrel(b),p=pointOf(b);if(!p)return null;if(!x)return`Check your barrel takes ${p.brand} ${p.name}s before you buy.`;
 const t=takes(b,p.id);if(t==='')return null;if(t)return`${t} says a ${p.name} fits this barrel. It isn\u2019t the barrel maker\u2019s own system, so check before you buy.`;
 return x.fit==='fixed'?`The ${x.name} has a fixed point, so a ${p.name} won\u2019t go in.`:x.fit==='unknown'?`We found nothing to say the ${x.name} takes a ${p.name}. Check before you buy.`:`Don\u2019t count on a ${p.name} fitting the ${x.name}. Pick another point.`}
export const POINTFIT={swiss:'Target Swiss Points',switch:'Winmau Switch Points',quick:'Harrows Quick Points',rapid:'Mission Rapid Points',cp:'Bull\u2019s CP Points'};
// share code: letters, numbers and hyphens only
const n=v=>Math.round(v*100).toString(36),un=(s,[a,z])=>{const v=parseInt(s,36)/100;if(!(v>=a&&v<=z))throw 0;return v};
const one=b=>[b.barrel,n(b.w),n(b.len),n(b.dia),FORMS.indexOf(b.form),b.stemId,n(b.stem),b.pointId,n(b.point),b.flight,b.col];
export const encode=(yours,next,t)=>['v1',...one(yours),...one(next),...t].join('-');
export function decode(code){try{const p=code.split('-');if(p[0]!=='v1'||p.length!==26)return null;const idx=(s,k)=>{const v=+s;if(!(Number.isInteger(v)&&v>=0&&v<k))throw 0;return v},known=(s,l)=>{if(s!=='own'&&!l.some(x=>x.id===s))throw 0;return s};
 const read=o=>{const b={barrel:known(p[o],ALL),w:un(p[o+1],LIMITS.w),len:un(p[o+2],LIMITS.len),dia:un(p[o+3],LIMITS.dia),form:FORMS[idx(p[o+4],FORMS.length)],stemId:known(p[o+5],STEMS),stem:un(p[o+6],LIMITS.stem),pointId:known(p[o+7],POINTS),point:un(p[o+8],LIMITS.point),flight:idx(p[o+9],5),col:idx(p[o+10],5)};
  const x=barrel(b);if(x&&!x.sizes.some(s=>s.w===b.w&&s.len===b.len&&s.dia===b.dia)){const c=x.sizes.find(s=>s.w===b.w&&Math.abs(s.len-b.len)<=.6&&Math.abs(s.dia-b.dia)<=.1);if(c)Object.assign(b,c);else b.barrel='own'} // a size we've since corrected is updated
  const op=onePiece(b);if(op&&!op.one.includes(b.flight))throw 0;return b};
 return{yours:read(1),next:read(12),throw:[idx(p[23],3),idx(p[24],3),idx(p[25],3)]}}catch{return null}}

// Players' whole setups. Two trusted sources for the barrel and at least one other part; the newest wins a conflict. seen = newest source, internal only.
// gap = what no trusted source gives. Those parts are typical ones, and the app says so.
const DC=['Darts Corner','https://www.dartscorner.co.uk/blogs/darts-fun/what-darts-do-the-pros-use'],DT=k=>['Double Top',`https://www.doubletopdartshop.com/blogs/news/what-darts-does-${k}-use-full-setup-explained`];
const plain={...TYPICAL,stemId:'own'},SP=(id,player,seen,barrel,i,more,parts,gap,note,src)=>{const dart={...useBarrel(plain,barrel,i),...more},x=ALL.find(q=>q.id===barrel);return{id,player,seen,dart,parts:`${x.brand}, ${dart.w} g. ${parts}`,gap,note,src:[...src,[/target/.test(x.src)?'Target':/arrowheadz/.test(x.src)?'ArrowHeadz':/dartscorner/.test(x.src)?'Darts Corner':'Darts-Shop.eu',x.src]]}};
const KF={stemId:'kflex',stem:39};
export const SETUPS=[
SP('littler','Luke Littler','2026-11-20','littler',1,{...KF,flight:1,point:45,col:2},'K-Flex No. 6, 45 mm points','','The 45 mm points are reported to be made for Littler and not sold. The longest Swiss Point in our list is 40 mm.',[['Sky Sports','https://www.skysports.com/darts/news/12288/13567352/luke-littler-target-darts-explain-the-science-behind-world-no-1s-phenomenal-success'],DT('luke-littler')]),
SP('anderson','Gary Anderson','2026-07-24','phase6',2,{},'Unicorn Forge flights','point, stem and flight sizes','Anderson uses one-piece Unicorn Forge flights, which we don\u2019t have yet.',[DC]),
SP('aspinall','Nathan Aspinall','2026-07-24','aspinall',2,{...KF,flight:1},'K-Flex','point, stem length and flight shape','',[DC]),
SP('dedecker','Mike de Decker','2026-07-24','dedeckertwo',0,{},'L-Style L1 flights','point, stem and flight sizes','',[DC]),
SP('dobey','Chris Dobey','2026-10-06','dobey',1,{pointId:'swiss',point:35,stemId:'progrip',stem:48},'Pro Grip medium stem, No. 2 flights, 35 mm points','','',[DT('chris-dobey'),DC]),
SP('nijman','Wessel Nijman','2026-07-24','nijman',0,{},'Cosmo Fit flights','point, stem and flight sizes','',[DC]),
SP('rock','Josh Rock','2026-07-24','rock',2,{...KF},'K-Flex, Swiss Points','point length, stem length and flight shape','',[DC]),
SP('searle','Ryan Searle','2026-09-30','searle',0,{pointId:'quick',point:40},'40 mm Quick Points, L-Style stem and flights','stem and flight sizes','',[DT('ryan-searle')]),
SP('smith','Ross Smith','2026-07-24','rosssmith',0,{},'Unicorn Forge flights','point, stem and flight sizes','Smith uses one-piece Unicorn Forge flights, which we don\u2019t have yet.',[DC]),
SP('wade','James Wade','2026-07-24','wade',0,{},'Unicorn stem and flights','point, stem and flight sizes','',[DC])];
export const isOld=(s,now=new Date())=>now-new Date(s.seen)>365*864e5;
export const setupOf=b=>SETUPS.find(s=>Object.keys(s.dart).every(k=>k==='col'||s.dart[k]===b[k]));
