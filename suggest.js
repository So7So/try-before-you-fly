// "Help me choose": a few questions, then three barrels to try. GRIP.md says where the advice comes from.
import{BARRELS,FLIGHTS,useBarrel,useFlight,keepPoint}from'./parts.js';import{fmt}from'./choices.js';
export const QUESTIONS=[
{id:'hold',title:'Where do you hold the barrel?',help:'Pick up a dart the way you throw it. Look where your thumb sits.',opts:[['front','Front','Near the point'],['middle','Middle','In the centre'],['back','Back','Near the stem'],['','Not sure','We\u2019ll suggest straight barrels, which suit any grip']]},
{id:'slip',title:'How does it feel as you let go?',help:'This helps us pick how much grip the barrel has.',opts:[['slips','It slips','You\u2019d like more to hold on to'],['','It feels fine','Keep the grip as it comes'],['sticks','It sticks to my fingers','You\u2019d like a cleaner release']]},
{id:'weight',title:'What weight would you like?',help:'',opts:[['lighter','A bit lighter','1 to 3 g less'],['','About the same','Within 1 g'],['heavier','A bit heavier','1 to 3 g more']]},
{id:'fly',title:'What matters more in the air?',help:'The flight decides this, not the barrel.',opts:[['steady','A steadier dart','A big Standard flight'],['room','More room on the board','A narrow Slim flight, which wobbles more'],['','Neither','Keep the flight on your new dart']]}];
// which shapes makers and shops link with each place to hold it, best match first
const SHAPE={front:['torpedo','bomb'],middle:['straight'],back:['tapered','straight'],'':['straight']};
// a few words for a barrel in the list. Straight ones feel the same all along, so they aren't tied to one hold.
export const suits=(x,hold)=>!x?.formKnown||!hold?'':x.form==='straight'?hold==='middle'?'suits any hold':'':SHAPE[hold].includes(x.form)?`often suits a ${hold} hold`:'';
export const strong=x=>x.level?x.level>=4:['milled','pixel','micro'].includes(x.grip);
const gentle=x=>x.grip==='rings'&&!(x.level>=4)||x.grip==='smooth';
const WHY={torpedo:'fatter near the front, where you hold it',bomb:'short and fat, with its bulk near your fingers',tapered:'slims down towards the back, where your thumb sits',straight:'feels the same wherever you hold it'};
export function suggest(a,yours,now){const want=yours.w+({lighter:-2,heavier:2}[a.weight]||0),room=a.weight?1:1.01,shapes=SHAPE[a.hold||''],l=[];
 for(const x of BARRELS){const k=shapes.indexOf(x.form);if(k<0||!x.formKnown||x.id===yours.barrel)continue;
  const s=x.sizes.map((q,i)=>({i,d:Math.abs(q.w-want),w:q.w})).sort((p,q)=>p.d-q.d)[0];if(s.d>room)continue;
  const g=a.slip==='slips'?(strong(x)?0:x.grip?4:3):a.slip==='sticks'?(gentle(x)?0:x.grip?4:2):0;
  l.push({x,i:s.i,score:k*1.5+s.d+g+(x.player?.8:0)+Math.abs(x.sizes[s.i].len-yours.len)/10})}
 return l.sort((p,q)=>p.score-q.score).slice(0,3).map(({x,i})=>{let dart=keepPoint(useBarrel(now,x.id,i));if(a.fly)dart=useFlight(dart,a.fly==='steady'?0:4);
  const why=[`${x.form[0].toUpperCase()+x.form.slice(1)}: ${WHY[x.form]}.`];
  if(a.slip)why.push(a.slip==='slips'?strong(x)?'Plenty of grip.':x.grip?'Not the grippiest.':'We don\u2019t know how grippy it is.':gentle(x)?'Rings, not a rough grip.':x.grip?'Grippier than you asked for.':'We don\u2019t know how grippy it is.');
  if(a.fly)why.push(`With a ${FLIGHTS[dart.flight].name} flight.`);
  return{x,dart,title:`${x.name}, ${fmt(dart.w)} g`,why:why.join(' ')}})}
