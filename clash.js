// Throwing three darts at the treble 20: small differences at the hand, darts hitting darts, wires and bounce-outs. mm, seconds and radians.
// The flight part uses flight.js. The collisions are ordinary impact sums with guesses for the bits nobody has measured: see METERS.md.
import{props,fly,aim,rad,SHAPES}from'./flight.js';import{model,span,shape}from'./parts.js';import{hand,leave}from'./compare.js';import{DEEP,BED,cast}from'./treble.js';
export const luck=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const bell=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
// how much each throw differs from the last, one standard deviation: metres a second, degrees up or down, degrees sideways, turn in degrees a second
export const SHAKE={tight:{v:.016,up:.11,side:.13,rot:25},loose:{v:.045,up:.32,side:.4,rot:60}};
// our guesses: how springy a hit is, how much the dart in the board gives way, and how head-on a hit must be to bounce out
const AIM=[0,103.4],BOUNCE=.35,GIVE=1,OUT=.6,FAR=210,STEP=4;
// The board we work from is a Target Tor, sold as having wire about 60% thinner than usual, so a dart has to meet a wire almost dead centre to bounce off it. Our guess, mm.
const WIRE=.006,TOUCH=130,PAST=50; // a dart turns aside between these two distances out, so it is clear before its flight draws level with the others, mm
export const SPAN=900,FLY=.26,GAP=.62; // the picture: the last 90 cm, how long it takes at rate 1, and the wait between darts
export const releases=(group,seed)=>{const r=luck(seed),s=SHAKE[group];return[0,1,2].map(()=>({v:bell(r)*s.v,up:bell(r)*s.up,side:bell(r)*s.side,rot:bell(r)*s.rot,lean:bell(r)*2,roll:r()*Math.PI/2,dice:r()*1e9}))};
// a dart ready to throw: where it goes, and how much each small difference moves it
export function ready(b,t,hold=''){const p=props(model(b)),h=leave(hand(t),b,p,hold),g=aim(p,h),f=fly(p,h,g),n=f.path.length,e=f.path[n-1],q=f.path[n-12],dt=11*f.dt,vx=(e[0]-q[0])/dt,vy=(e[1]-q[1])/dt;
 const d=(k,a,s)=>{const x=fly(p,{...h,...k},g+a);return[(x.y-f.y)*1000/s,(x.pitch-f.pitch)/s]};
 return{b,p,up:-rad(f.pitch),drop:-vy/vx,speed:Math.hypot(vx,vy)*1000,dv:d({v:h.v+.05},0,.05),da:d({},rad(.3),.3),dr:d({rot:h.rot+40},0,40),reach:2070,
  rods:[['point',1.1],['barrel',b.dia/2],['stem',2.2]].map(([k,r])=>{const[a,z]=span(b,k);return[k==='barrel'?a+r:a,z,r]})}}
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export const tail=(up,side)=>[Math.sin(side),Math.sin(up)*Math.cos(side),Math.cos(up)*Math.cos(side)];
// nearest points on two rods
function near(p1,q1,p2,q2){const d1=add(q1,p1,-1),d2=add(q2,p2,-1),r=add(p1,p2,-1),a=dot(d1,d1),e=dot(d2,d2),f=dot(d2,r),c=dot(d1,r),b=dot(d1,d2),D=a*e-b*b;let s=D>1e-9?cl((b*f-c*e)/D,0,1):0,t=(b*s+f)/e;if(t<0){t=0;s=cl(-c/a,0,1)}else if(t>1){t=1;s=cl((b-c)/a,0,1)}
 const x=add(p1,d1,s),y=add(p2,d2,t),n=add(x,y,-1);return{x,y,n,d:Math.hypot(...n)}}
const line=(dart,pose,s,out)=>{const t=tail(pose.up,pose.side),tip=add([pose.x+out[0]*s,pose.y+out[1]*s,out[2]*s],t,-DEEP);return{t,tip}};
// the first place an arriving dart touches one in the board, coming in from FAR away
function touch(dart,pose,old,out,from=FAR){for(let s=from;s>=0;s-=STEP){const L=line(dart,pose,s,out);let best=null;for(const[k,o]of old.entries()){if(!o||o.out)continue;const M=line(o.dart,o,0,out);
   for(const[a,z,r]of dart.rods)for(const[c,w,q]of o.dart.rods){const lo=Math.max(c,DEEP),h=near(add(L.tip,L.t,a),add(L.tip,L.t,z),add(M.tip,M.t,lo),add(M.tip,M.t,w)),deep=r+q-h.d;if(deep>0&&(!best||deep>best.deep))best={...h,deep,k,s,along:dot(add(h.x,L.tip,-1),L.t)}}}
  if(best)return best}return null}
const inside=([x,y],p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
// how far a landing spot is from the nearest wire, and which way is off it
function wire([x,y]){const r=Math.hypot(x,y),a=Math.atan2(x,y),l=[];if(r>16&&r<171){for(const q of[99.3,107.4,162,170])l.push([r-q,[x/r,y/r]]);const k=Math.PI/10,m=(Math.floor(a/k)+.5)*k;l.push([r*Math.sin(a-m),[Math.cos(m),-Math.sin(m)]])}for(const q of[6.4,16])l.push([r-q,[x/r,y/r]]);return l.sort((p,q)=>Math.abs(p[0])-Math.abs(q[0]))[0]}
export function score([x,y]){const r=Math.hypot(x,y),N=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],n=N[(Math.round(Math.atan2(x,y)/(Math.PI/10))+20)%20];return r<6.4?[50,'bull']:r<16?[25,'25']:r>170?[0,'miss']:r>=BED.in&&r<=BED.out?[n*3,`treble ${n}`]:r>=162?[n*2,`double ${n}`]:[n,`${n}`]}
// ---- flights are solid too: they turn and lean until none passes through another ----
const T3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// one dart's flight and stem in space, turned exactly as scene.js draws it
export function solid(b,q){const t=tail(q.up,q.side),su=Math.sin(q.up),cu=Math.cos(q.up),ss=Math.sin(q.side),cs=Math.cos(q.side),z=q.z||0,tip=add([q.x,q.y,z],t,-DEEP),S=span(b,'flight')[0],root=add(tip,t,S),pts=SHAPES[shape(b)],L=pts.at(-1)[0],on=(d,w,h)=>add(add(root,t,d),w,h);
 const wings=[1,3,5,7].map(k=>{const a=k*Math.PI/4+q.roll,c=Math.cos(a),s=Math.sin(a),w=[s*cs,c*cu-s*ss*su,-s*ss*cu-c*su];return{w,n:T3(t,w)}}),segs=[];
 for(const{w}of wings){for(let i=1;i<pts.length;i++)segs.push([on(...[pts[i-1][0],w,pts[i-1][1]]),on(pts[i][0],w,pts[i][1])]);segs.push([on(-(span(b,'stem')[1]-span(b,'stem')[0]),w,2.2),on(L,w,1)])}
 return{t,root,pts,L,wings,segs,mid:on(L*.55,t,0)}}
const high=(pts,d)=>{for(let i=1;i<pts.length;i++)if(d<=pts[i][0]){const[a,b]=[pts[i-1],pts[i]];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0]||1)}return 0};
const cuts=(A,B)=>{for(const{w,n}of B.wings)for(const[p,q]of A.segs){const a=dot(add(p,B.root,-1),n),b=dot(add(q,B.root,-1),n);if(a*b>=0)continue;const c=add(add(p,add(q,p,-1),a/(a-b)),B.root,-1),d=dot(c,B.t),h=dot(c,w);if(d>=0&&d<=B.L&&h>=0&&h<=high(B.pts,d))return true}return false};
// what three darts scored, in plain words. a and b had exactly the same three throws.
export function scoreWords(a,b,who,solo=false){const list=l=>l.map(p=>p.score[1]).join(', '),sum=l=>l.reduce((n,p)=>n+p.score[0],0),A=list(a),B=list(b);return solo?`The new dart scored ${sum(b)}: ${B}.`:A===B?`Both darts scored ${sum(a)}: ${A}.`:`${who} scored ${sum(a)}: ${A}. The new dart scored ${sum(b)}: ${B}. Both had the same three throws, but one set can be luck.`}
export const crossing=(A,B)=>Math.hypot(...add(A.mid,B.mid,-1))<70&&(cuts(A,B)||cuts(B,A));
const TURNS=[0];for(let i=1;i<=9;i++)TURNS.push(i*Math.PI/36,-i*Math.PI/36);
// The last of these has just arrived. It turns to the nearest gap; if there isn't one, the flight ends are pushed apart a little and it tries again. Points stay put.
export function settle(ps,old=[]){const q=ps.at(-1),was=ps.map(p=>[p.up,p.side]),r0=q.roll;let moved=false;const body=p=>solid(p.dart.b,p);
 for(let i=0;i<70;i++){const S=ps.map(body),me=S.length-1;let best=null;for(const a of TURNS){const m=body({...q,roll:r0+a}),n=S.reduce((c,o,j)=>c+(j!==me&&crossing(m,o)),0);if(!best||n<best.n)best={n,a,m};if(!n)break}
  q.roll=r0+best.a;S[me]=best.m;let clear=true;for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++)if(crossing(S[a],S[b])){clear=false;let d=add(S[b].mid,S[a].mid,-1),l=Math.hypot(d[0],d[1]);if(l<.5){d=[1,0];l=1}const g=.008/l;ps[a].side=cl(ps[a].side-d[0]*g,-.5,.5);ps[a].up=cl(ps[a].up-d[1]*g,-.5,.75);ps[b].side=cl(ps[b].side+d[0]*g,-.5,.5);ps[b].up=cl(ps[b].up+d[1]*g,-.5,.75)}
  if(clear)break;moved=true}
 if(moved||q.roll!==r0){q.met=true;if(q.hits&&!q.hits.some(h=>h.kind==='dart'||h.kind==='flight'))q.hits.push({kind:'flight',s:TOUCH,hard:.05});
  ps.slice(0,-1).forEach((o,j)=>{const up=o.up-was[j][0],side=o.side-was[j][1];if(up||side)q.nudged?.push({k:old.indexOf(o),s:TOUCH,side,up,flight:true})})}return ps}
// Where dart k of a group is, t seconds after the first was thrown. null = not in sight. up0 and side0 are how it sat before later darts moved it.
// pace: the wait between darts in seconds, and how fast everything moves
// 2.5 seconds a throw is a normal tempo. The new dart follows yours by APART, so you hear both.
// Slow motion is 6 times slower than real life, like a TV replay (see METERS.md).
export const TEMPO=2.5,APART=.4,SLOWER=6,paces=dart=>{const rate=FLY*dart.speed/SPAN;return{real:{gap:TEMPO,rate},slow:{gap:TEMPO,rate:rate/SLOWER}}};
export function moment(l,k,t,{gap,rate}={gap:GAP,rate:1}){const since=j=>(t-j*gap)*rate,q=l[k],lt=since(k);if(lt<0)return null;const s=SPAN*(1-lt/FLY),first=q.hits.find(h=>h.kind==='dart'),hs=Math.max(first?first.s:0,q.met&&!q.out?TOUCH:0),shake=(a,b)=>b<0?0:a*Math.sin(b*75)*Math.exp(-b*11),c=Math.max(0,s);
 let{x,y,up,side,roll}=q.from;if(s>hs)return{x:x+q.path[0]*s,y:y+q.path[1]*s,z:q.path[2]*s,up,side,roll};
 if(q.out){const e=lt-FLY*(1-hs/SPAN);return e>.9?null:{x:x+q.path[0]*hs+q.fall[0]*e,y:y+q.path[1]*hs+q.fall[1]*e-4900*e*e,z:q.path[2]*hs+q.fall[2]*e,up:up+e*4,side:side+e*3,roll:roll+e*5}}
 const end=q.met?Math.min(PAST,hs/2):0,m=s>end&&hs?(hs-s)/(hs-end):1;x+=(q.x-x)*m;y+=(q.y-y)*m;up+=(q.up0-up)*m;side+=(q.side0-side)*m;roll+=(q.roll-roll)*m;
 // darts resting against each other sway together
 l.forEach((p,j)=>{if(p.out)return;if(j===k||(j>k&&p.close))up+=shake(.05,since(j)-FLY);if(j>k)for(const n of p.nudged)if(n.k===k){const e=since(j)-FLY*(1-n.s/SPAN);if(e>0){const g=1-Math.exp(-e*160);side+=n.side*g+(p.close?0:shake(n.side*.8,e));up+=n.up*g+(p.close?0:shake(n.up*.8,e))}}});
 return{x:x+q.path[0]*c,y:y+q.path[1]*c,z:q.path[2]*c,up,side,roll}}
// one dart arriving, with the others already there. Gives where it ends up and everything it touched on the way.
function arrive(dart,rel,old){const r=luck(rel.dice),pitch=rel.v*dart.dv[1]+rel.up*dart.da[1]+rel.rot*dart.dr[1];
 const pose={dart,x:AIM[0]+Math.tan(rad(rel.side))*dart.reach,y:AIM[1]+rel.v*dart.dv[0]+rel.up*dart.da[0]+rel.rot*dart.dr[0],up:dart.up-rad(pitch),side:rad(rel.lean),roll:rel.roll,out:false,hits:[],nudged:[]};
 const L=Math.hypot(dart.drop,1),out=[0,dart.drop/L,1/L],first=[pose.x,pose.y],V=out.map(v=>-v*dart.speed),m=dart.p.m,I=dart.p.I*1e6,cg=dart.p.cg;pose.path=out;pose.from={x:pose.x,y:pose.y,up:pose.up,side:pose.side,roll:pose.roll};
 let from=FAR;for(let n=0;n<3;n++){const h=touch(dart,pose,old,out,from);if(!h)break;let N=h.d>1e-6?h.n.map(v=>v/h.d):[1,0,0];const Vn=dot(V,N),hard=Math.max(0,-Vn)/dart.speed,arm=cg-h.along,K=1/(1+GIVE+arm*arm*m/I),kick=Math.max(0,-Vn)*(1+BOUNCE)*K,left=h.s/dart.speed;
  pose.hits.push({kind:'dart',s:h.s,hard,k:h.k});
  if(hard>OUT){pose.out=true;pose.fall=[N[0]*kick*.4+(r()-.5)*300,200*r(),dart.speed*.12+300*r()];break}
  // pushed off line, and turned about its balance point
  const w=kick*m*arm/I*left/K*K,dx=N[0]*kick*left,dy=N[1]*kick*left,tx=cl(N[0]*w,-.2,.2),ty=cl(N[1]*w,-.2,.2);
  pose.x+=dx+tx*cg;pose.y+=dy+ty*cg;pose.side=cl(pose.side-tx,-.3,.3);pose.up=cl(pose.up-ty,-.35,.6);
  const flat=Math.hypot(N[0],N[1])||1,o=old[h.k],g=cl(hard*.25+.004,0,.1);pose.nudged.push({k:h.k,s:h.s,side:-N[0]/flat*g,up:-N[1]/flat*g});o.side=cl(o.side-N[0]/flat*g,-.35,.35);o.up=cl(o.up-N[1]/flat*g,-.35,.6);
  for(let i=0;i<12;i++){const q=touch(dart,pose,old,out,0);if(!q)break;const z=Math.hypot(q.n[0],q.n[1]);const u=z>1e-6?[q.n[0]/z,q.n[1]/z]:[1,0];pose.x+=u[0]*(q.deep+.1);pose.y+=u[1]*(q.deep+.1)}
  from=Math.max(0,h.s-STEP*2);if(!from)break}
 if(!pose.out){for(const[k,o]of old.entries()){if(o.out)continue;const c=cast(o.dart.b,[o.x,o.y],o.up,([x,y,z])=>[x,y-z*dart.drop],o.roll),w=c.wings.find(q=>inside([pose.x,pose.y],q));if(w){const push=(r()-.5)*4;pose.hits.push({kind:'flight',s:span(o.dart.b,'flight')[0],hard:.05,k});pose.x+=push;pose.y+=(r()-.5)*2}}
  const[d,n]=wire([pose.x,pose.y]);if(Math.abs(d)<.6){pose.hits.push({kind:'wire',s:0,hard:.3});if(Math.abs(d)<WIRE){pose.out=true;pose.fall=[(r()-.5)*400,150*r(),dart.speed*.1+200*r()]}else{const g=(d>0?1:-1)*(.7-Math.abs(d));pose.x+=n[0]*g;pose.y+=n[1]*g}}}
 if(!pose.out){const all=[...old.filter(o=>!o.out),pose];settle(all,old);const S=all.map(p=>solid(p.dart.b,p)),me=S.pop();pose.close=S.some(o=>Math.hypot(...add(o.mid,me.mid,-1))<60)}
 pose.hits.sort((a,b)=>b.s-a.s);pose.moved=Math.hypot(pose.x-first[0],pose.y-first[1]);pose.score=pose.out?[0,'bounced out']:score([pose.x,pose.y]);return pose}
export function three(dart,rels){const old=[];for(const q of rels)old.push(arrive(dart,q,old));
 old.forEach((q,k)=>{q.up0=q.up;q.side0=q.side;for(const p of old.slice(k+1))for(const n of p.nudged)if(n.k===k){q.up0-=n.up;q.side0-=n.side}});return old}
// many groups of three with the same hands for both darts. Share of second and third darts that hit another, were knocked more than 5 mm, or bounced out.
export function tally(dart,group,n=150){let hit=0,off=0,out=0;for(let i=0;i<n;i++)three(dart,releases(group,i*7919+11)).forEach((d,k)=>{if(!k)return;const c=d.hits.some(h=>h.kind==='dart');if(c)hit++;if(c&&!d.out&&d.moved>5)off++;if(c&&d.out)out++});const t=n*2;return{hit:hit/t,off:off/t,out:out/t}}
