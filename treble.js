// Three darts in the treble 20, and how much of it is left for the next one. Plain geometry in mm: x across, y up from the bull, z out from the board.
// Board: WDF specification, treble 8 mm high with its outer edge 107.4 mm from the centre. Bull 1.73 m up, throw line 2.37 m away.
import{SHAPES}from'./flight.js';import{span,shape}from'./parts.js';
export const BED={in:99.4,out:107.4,half:Math.PI/20},DEEP=8,EYE=[0,0,2300]; // our assumptions: points go 8 mm in, and your eyes are level with the bull, 2.3 m from the board
export const GROUPS=[['tight','Tight'],['loose','Spread out']];
// where the three points land. The same spots for both darts, wide enough apart for the thicker one.
export function spots(group,dia){const s=Math.max(8.5,dia+.5);return group==='loose'?[[-13,112],[1,103],[12,90]]:[[-s,102.5],[0,104],[s,102.5]]}
export const inBed=([x,y])=>{const r=Math.hypot(x,y);return r>=BED.in&&r<=BED.out&&Math.abs(Math.atan2(x,y))<=BED.half};
const GRID=(()=>{const l=[];for(let y=97;y<107.4;y+=1)for(let x=-17;x<=17;x+=1)if(inBed([x,y]))l.push([x,y]);return l})();
const toSeg=([x,y],[a,b],[c,d])=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,y-b-t*v)};
const inside=([x,y],p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
// the outline of one landed dart, cast onto the board by flat(): rods for point, barrel and stem, and four wings. up = flight end above level, radians
export function cast(b,[x,y],up,flat,roll=0){const at=(mm,side=0,over=0)=>{const d=mm-DEEP;return flat([x+side,y+d*Math.sin(up)+over*Math.cos(up),d*Math.cos(up)-over*Math.sin(up)])},s1=span(b,'stem')[1];
 return{rods:[['point',1.15],['barrel',b.dia/2],['stem',2.2]].map(([part,r])=>{const[a,z]=span(b,part);return{part,a:at(Math.max(a,DEEP)),z:at(z),r}}),
  wings:[1,3,5,7].map(k=>{const a=k*Math.PI/4+roll;return SHAPES[shape(b)].map(([d,h])=>at(s1+d,h*Math.cos(a),h*Math.sin(a)))})}}
export const seenFrom=([x,y,z])=>{const k=EYE[2]/(EYE[2]-z);return[EYE[0]+(x-EYE[0])*k,EYE[1]+(y-EYE[1])*k]};
// pad: make it wider by half the thickness of the dart trying to get past
function shadow(b,at,up,flat,pad,roll){const{rods,wings}=cast(b,at,up,flat,roll),own=pad?b.dia/2:0;
 return p=>rods.some(q=>toSeg(p,q.a,q.z)<q.r+(pad?q.part==='point'?1.15:own:0))||wings.some(w=>inside(p,w)||(own&&w.some((q,i)=>i&&toSeg(p,w[i-1],q)<own)))}
// Darts never land in exactly the same place or turned the same way, so each answer is the average of 24 groups: points up to 2 mm out, flights turned any way.
const TRIES=24,luck=(i,k)=>{const v=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const open=(b,at,up,flat,pad)=>{let n=0;for(let i=0;i<TRIES;i++){const l=at.map(([x,y],j)=>shadow(b,[x+(luck(i,j*3)-.5)*4,y+(luck(i,j*3+1)-.5)*4],up,flat,pad,luck(i,j*3+2)*Math.PI/2));n+=GRID.filter(p=>!l.some(f=>f(p))).length}return n/GRID.length/TRIES};
// f = this dart's flight from flight.js. see = share of the treble you can still see. way = share the next dart can reach without touching one already there.
export function room(b,f,at){const up=-f.pitch*Math.PI/180,n=f.path.length,p=f.path[n-1],q=f.path[n-12],drop=(q[1]-p[1])/(p[0]-q[0]);
 return{see:open(b,at,up,seenFrom,false),way:open(b,at,up,([x,y,z])=>[x,y-z*drop],true),gap:b.point-DEEP}}
export const ROLLS=[.15,.95,.5]; // how the three flights are turned in the picture
const pc=v=>`about ${Math.round(v*20)*5}%`;
export function roomWords(a,b,same,who='yours'){if(same)return'These two darts are the same size and weight, so they leave the same room.';const d=b.way-a.way;
 return Math.abs(d)<.08?`Both leave about the same room for your next dart: a clear way into ${pc(b.way)} of the treble.`:`The new dart leaves ${Math.abs(d)>=.2?'a lot ':''}${d>0?'more':'less'} room for your next one: a clear way into ${pc(b.way)} of the treble, against ${pc(a.way)} with ${who}.`}
