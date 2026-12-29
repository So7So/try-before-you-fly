// Turns two darts and a throw into plain words.
import{props,fly,aim,rad,deg}from'./flight.js';import{model,barrel,span,SLOT,BARRELS,useBarrel,flightName,sureFlight}from'./parts.js';
// each question: title, answers, the values used, a line of help, and a few words under each answer
export const THROWS=[['How hard do you throw?',['Softly','Typical','Hard'],[5.4,6,7.2],'Think about the path your dart takes to the board.',['High arc','Gentle arc','Nearly flat']],
['Where does the point aim as you let go?',['Nearly level','Typical','Well up'],[-8,2.9,13],'Most darts leave the hand pointing slightly up.',null],
['How soon does the point tip down?',['Slowly','Typical','Quickly'],[0,-150,-412],'Left: leaving your hand. Right: a moment later.',['Stays up longer','One smooth tip','Dips, then lifts again']]];
// The turn at release, in degrees a second. 0 to -180 fits three filmed throws by a professional; -412 is the middle of the James and Potts throws, by amateurs. RESEARCH.md has the measurements.
export const hand=t=>({v:THROWS[0][2][t[0]],tilt:THROWS[1][2][t[1]],rot:THROWS[2][2][t[2]]});
// Where you hold the barrel, as a share of its length from the front. The three spots are our reading of front, middle and back.
export const HOLDS={front:.2,middle:.5,back:.8};
export const holdAt=(b,hold)=>b.len*HOLDS[hold];
// how far your hold is in front of the balance, mm. Minus = behind it.
export const ahead=(b,p,hold)=>HOLDS[hold]?p.cg-b.point-holdAt(b,hold):0;
// The dart is already turning as it leaves the hand, so its balance point sets off at a slightly different angle from the fingers.
// That is the whole effect we can work out. How the fingers push isn't in it: no study measures that, and coaching guides disagree.
export const leave=(h,b,p,hold)=>({...h,tilt:h.tilt+deg(rad(h.rot)*ahead(b,p,hold)/1000/h.v)});
const pair=(yours,next,A,B,h,hold)=>{const ha=leave(h,yours,A,hold),g=aim(A,ha);return[fly(A,ha,g),fly(B,leave(h,next,B,hold),g)]};
const clear=(a,b)=>Math.abs(a.pitch-b.pitch)>=4||Math.abs(a.tilt-b.tilt)>=5;
export function compare(yours,next,t,hold=''){const A=props(model(yours)),B=props(model(next)),h=hand(t),[a,b]=pair(yours,next,A,B,h,hold);return{A,B,a,b,clear:clear(a,b),same:JSON.stringify(model(yours))===JSON.stringify(model(next))}}
export function count(yours,next,hold=''){const A=props(model(yours)),B=props(model(next));let n=0;for(let i=0;i<27;i++){const h=hand([i%3,Math.floor(i/3)%3,Math.floor(i/9)]);if(clear(...pair(yours,next,A,B,h,hold)))n++}return n}
// Balance is always measured from the front of the barrel, because that is where you grip.
export const balance=(b,p)=>p.cg-b.point;
// What is different between two darts, and what isn't. lo and hi are the ends of the line each one is drawn on.
export function differences(yours,next,r){const total=b=>span(b,'all')[1],shape=flightName,cap=s=>s[0].toUpperCase()+s.slice(1),out=[],same=[];
 for(const[name,a,b,un,dp,lo,hi,more,less]of[['Barrel weight',yours.w,next.w,'g',1,14,34,'heavier','lighter'],['Barrel length',yours.len,next.len,'mm',1,36,62,'longer','shorter'],['Barrel thickness',yours.dia,next.dia,'mm',2,5.5,9.5,'thicker','thinner'],['Barrel shape',cap(yours.form),cap(next.form)],
  ['Stem you can see',yours.stem-SLOT,next.stem-SLOT,'mm',1,12,52,'longer','shorter'],['Point length',yours.point,next.point,'mm',1,20,45,'longer','shorter'],['Flight shape',shape(yours),shape(next)],
  ['Balance',balance(yours,r.A),balance(next,r.B),'mm',0,5,45,'further back','further forward'],['Whole dart weight',r.A.m*1000,r.B.m*1000,'g',1,14,38,'heavier','lighter'],['Whole dart length',total(yours),total(next),'mm',0,120,200,'longer','shorter']]){
  if(!un){a===b?same.push(name):out.push({name,yours:a,next:b,text:b});continue}
  const f=v=>+v.toFixed(dp)+'',d=+(+f(b)-+f(a)).toFixed(dp);if(!d){same.push(name);continue}
  const at=v=>Math.max(0,Math.min(1,(v-lo)/(hi-lo)));out.push({name,yours:f(a)+' '+un,next:f(b)+' '+un,text:`${Math.abs(d)} ${un} ${d>0?more:less}`,from:at(a),to:at(b)})}
 return{out,same}}
export function flightWords(r){if(r.same)return'These two darts are the same size and weight, so they fly the same.';
 const w=r.b.tilt-r.a.tilt,l=-r.b.pitch+r.a.pitch,big=v=>Math.abs(v)>=5?'a lot ':'a little ',p=[];
 if(Math.abs(w)>=1.5)p.push(`wobbles ${big(w)}${w>0?'more':'less'} on the way`);
 if(Math.abs(l)>=1.5){const up=-r.b.pitch;p.push(`lands ${Math.abs(l)>=4?'clearly ':'a little '}${Math.abs(up)<Math.abs(r.a.pitch)?'flatter':'steeper'}, ${Math.abs(up)<.5?'almost dead level':`with its flight end ${Math.abs(up).toFixed(0)}\u00b0 ${up>0?'up':'down'}`}`)}
 return p.length?`The new dart ${p.join(' and ')}.`:"You'd struggle to see any difference in the air."}
export function feelWords(yours,next,r){const p=[],w=(r.B.m-r.A.m)*1000,d=next.dia-yours.dia,l=next.len-yours.len;
 const c=balance(next,r.B)-balance(yours,r.A);
 if(Math.abs(w)>=.8)p.push(`${Math.abs(w).toFixed(1)} g ${w>0?'heavier':'lighter'}`);
 if(Math.abs(d)>=.25)p.push(`${Math.abs(d).toFixed(1)} mm ${d>0?'thicker':'thinner'} to hold`);
 if(Math.abs(l)>=3)p.push(`${Math.abs(l).toFixed(0)} mm ${l>0?'more':'less'} barrel to grip`);
 const t=span(next,'all')[1]-span(yours,'all')[1],cap=s=>s[0].toUpperCase()+s.slice(1);
 let s=p.length?cap(p.join(', '))+'.':'About the same weight, thickness and barrel length.';
 if(Math.abs(c)>=1.5)s+=` It balances ${Math.abs(c).toFixed(0)} mm further ${c>0?'back':'forward'} along the barrel, so it may feel ${c>0?'tail':'nose'}-heavy if you keep the same grip.`;
 if(Math.abs(t)>=3&&Math.abs(l)<3)s+=` The whole dart is ${Math.abs(t).toFixed(0)} mm ${t>0?'longer':'shorter'}.`;
 return s}
const near=v=>Math.abs(v)<1.5?'right on its balance point':`${Math.abs(v).toFixed(0)} mm ${v>0?'in front of':'behind'} its balance point`;
export const holdWords=(b,p,hold)=>HOLDS[hold]?near(ahead(b,p,hold)):'';
// what holding it there does to the new dart's flight, against holding it on its balance point
export function holdFlight(b,p,t,hold){if(!HOLDS[hold])return'';const h=hand(t),q=leave(h,b,p,hold),x=fly(p,h,aim(p,h)),y=fly(p,q,aim(p,q)),d=Math.max(Math.abs(x.pitch-y.pitch),Math.abs(x.tilt-y.tilt));
 return`You hold the new dart ${near(ahead(b,p,hold))}. On its own, that changes how it flies by ${d<1?'less than 1\u00b0, too little to see':`about ${d.toFixed(0)}\u00b0`}. If a different hold makes you throw differently, tap Change the throw.`}
export function sureWords(yours,next){const no=[];const f=[yours,next].filter(b=>!sureFlight(b)).map(flightName);
 if(f.length)no.push(`the ${[...new Set(f)].join(' and ')} flight ${new Set(f).size>1?'sizes are':'size is'} our estimate`);
 const od=[...new Set([yours,next].map(b=>b.form).filter(v=>v!=='straight'&&v!=='tapered'))];if(od.length)no.push(`${od.join(' and ')} balance is worked out from a typical outline`);
 if([yours,next].some(b=>barrel(b)&&barrel(b).seen==='listing'))no.push("a barrel's size came from a shop or maker's listing we haven't double-checked");
 return no.length?`Less sure than usual: ${no.join('; ')}.`:'Fairly sure for the flight. How it feels depends on your grip.'}
export const worth=(n,same)=>same?'':n===0?"We tried 27 kinds of throw and none showed a clear difference in the air. Don't buy it for the flight.":n<9?`A clear difference in the air for only ${n} of the 27 kinds of throw we tried.`:`A clear difference in the air for ${n} of the 27 kinds of throw we tried.`;

// A barrel sold without a player's name that is close enough to a player's: same shape, near the same size, and no clear difference in any of the 27 throws.
export function similar(b){const x=barrel(b);if(!x?.player||!x.formKnown)return null;const d=s=>Math.abs(s.w-b.w)*2+Math.abs(s.len-b.len)/2.5+Math.abs(s.dia-b.dia)/.25;
 return BARRELS.filter(q=>!q.player&&q.formKnown&&q.form===b.form).flatMap(q=>q.sizes.map((s,i)=>({x:q,s,i}))).filter(({s})=>Math.abs(s.w-b.w)<=1&&Math.abs(s.len-b.len)<=2.5&&Math.abs(s.dia-b.dia)<=.25+1e-9)
  .sort((a,c)=>d(a.s)-d(c.s)).find(({x:q,i})=>!count(b,useBarrel(b,q.id,i)))||null}
