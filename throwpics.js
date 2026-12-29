// Small pictures for the three throw questions. Every curve and angle comes from the flight model, using the thrower's other answers.
import{props,fly,aim,deg}from'./flight.js';import{model,TYPICAL}from'./parts.js';import{hand}from'./compare.js';
const P=props(model(TYPICAL)),n=v=>v.toFixed(1),memo=new Map;
const run=t=>{const k=t.join();if(!memo.has(k)){const h=hand(t),g=aim(P,h);memo.set(k,{...fly(P,h,g),up:deg(g)+h.tilt})}return memo.get(k)};
const swap=(t,q,i)=>t.map((v,j)=>j===q?i:v);
// how far up the point aims at release, in whole degrees
export const pointUp=t=>Math.round(run(t).up);
// a dart pointing right, with its balance at 0,0
const dart=(x,y,a,k=1,o=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(-a)}) scale(${k})" opacity="${o}"><path d="M-66 0L-82 -21H-104L-114 0L-104 21H-82Z" fill="#ffbe78"/><path d="M-114 0H-66" stroke="#a85f22" stroke-width="2"/><path d="M-78 0H-24" stroke="#f0a5ae" stroke-width="5"/><rect x="-26" y="-5" width="51" height="10" rx="4" fill="#f4f1ea"/><path d="M-14 -5V5M-6 -5V5M2 -5V5M10 -5V5" stroke="#8c7a80" stroke-width="2"/><path d="M24 -2.2L54 0L24 2.2Z" fill="#f4f1ea" stroke="#f4f1ea" stroke-width="1.5"/></g>`;
// Our own drawing of a throwing grip, seen from the thumb side (see GRIP.md for the photos studied). The thumb pad meets the dart at 0,0; forearm below, point to the right.
const SKIN='#dda588',LIGHT='#ecc0a6',SHADE='#c4846b',DEEP='#935746',EDGE='#5c2430',place=(s,a,k)=>`<g transform="rotate(${n(-a)}) scale(${k})" stroke="${EDGE}" stroke-width="5">${s}</g>`;
const fill=(c,d)=>`<path d="${d}" fill="${c}" stroke="none"/>`,line=(d,w=5)=>`<path d="${d}" fill="none" stroke-width="${w}"/>`,both=(c,d)=>`<path d="${d}" fill="${c}"/>`;
// behind the dart, furthest first: little, ring and middle fingertips, the hollow of the palm, the first finger curling over, then the hand and forearm
const HAND='C-134 168 -130 206 -112 230C-82 262 -22 286 4 334C28 384 36 460 46 560L70 900H300C296 740 284 580 264 450C256 392 246 330 214 268C186 218 138 172 96 116',
BACK=both(SHADE,'M70 190C92 160 104 132 108 106C112 84 144 84 147 108C150 138 134 176 108 206Z')
 +both(SHADE,'M56 150C78 112 92 76 97 40C101 14 138 14 142 42C146 82 128 128 98 168Z')+fill(SKIN,'M106 42C108 24 132 24 134 44C136 62 132 78 126 92C116 80 108 62 106 42Z')
 +both(SKIN,'M10 40C22 2 52 -34 88 -52C112 -64 138 -48 135 -24C132 -2 110 6 98 24C84 48 80 84 74 122L20 130Z')+fill(SHADE,'M34 60C50 24 78 0 128 -8C118 4 106 10 98 24C84 48 80 84 74 122L30 126Z')+line('M66 -38C74 -30 78 -20 78 -10',3.5)
 +fill(DEEP,'M-60 10L20 -30L60 20L50 150L-20 170L-90 150Z')
 +fill(SKIN,'M-124 130C-130 72 -102 12 -58 -26C-36 -46 -10 -62 10 -58C30 -54 30 -32 14 -24C-12 -10 -34 16 -40 54C-44 84 -40 110 -34 190L-116 190Z')
 +fill(SHADE,'M14 -24C-12 -10 -34 16 -40 54C-44 84 -40 110 -34 150L-64 150C-72 108 -68 62 -48 26C-34 2 -12 -18 14 -24Z')
 +line('M-124 130C-130 72 -102 12 -58 -26C-36 -46 -10 -62 10 -58C30 -54 30 -32 14 -24C-12 -10 -34 16 -40 54C-43 78 -42 96 -38 116')+line('M-70 26C-62 30 -54 32 -46 30M-104 92C-88 78 -66 72 -44 76',3.5)
 +both(SHADE,'M-118 150C-98 118 -66 104 -34 110L-12 150L-60 190Z')
 +fill(SKIN,`M-124 130${HAND}L-16 140C-52 142 -92 156 -114 188Z`)+fill(SHADE,'M-114 200C-92 236 -22 268 14 320C44 370 56 470 66 560L90 900H70L46 560C36 460 28 384 4 334C-22 286 -82 262 -112 230Z')
 +fill(LIGHT,'M70 150C110 178 160 226 184 280C150 262 100 226 74 188Z')
 +line(`M-124 130${HAND}`.replace('H300','M300 900'))+line('M-16 140C-52 142 -92 156 -114 188')+line('M10 158C6 186 -10 212 -36 232',3.5)+line('M212 268C184 280 150 300 128 330M228 304C204 312 182 324 166 340',3.5);
// in front of the dart: the thumb. Its fill runs into the hand, so only the outer edges are lined
const THUMB=fill(SKIN,'M-16 142C-12 100 -32 62 -41 16C-48 -36 30 -50 39 -8C46 34 60 78 98 118L70 190H0Z')+fill(SHADE,'M-16 142C-12 100 -32 62 -41 16C-42 6 -40 -4 -36 -12C-30 40 -4 84 4 150Z')+fill(LIGHT,'M26 34C32 66 46 96 70 122C52 118 34 90 26 34Z')
 +line('M-16 142C-12 100 -32 62 -41 16C-48 -36 30 -50 39 -8C46 34 60 78 98 118')+`<path d="M-22 6C-28 -26 18 -36 24 -8C27 8 22 16 6 19C-10 22 -20 18 -22 6Z" fill="#f6d5c3" stroke-width="3.5"/>`+line('M-20 58C-6 48 14 42 32 44M-16 70C0 60 18 55 36 57M-6 82C6 76 18 72 30 72',3.5);
// The drawings are of a left hand. From the thumb side a right hand is its mirror image, so the whole picture turns round and the point faces left.
const wrap=(box,s,left)=>{const[x,,w]=box.split(' ').map(Number);return`<svg aria-hidden="true" viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round">${left?s:`<g transform="translate(${2*x+w} 0) scale(-1 1)">${s}</g>`}</svg>`};
export function picture(q,i,now,left=false){const f=run(swap(now,q,i)),at=t=>f.path[Math.min(f.path.length-1,Math.round(t/f.dt))];
 if(q===0){const Y=3,pt=v=>[v[0]*1000,-v[1]*1000*Y],line=f.path.filter((_,j)=>j%20===0).map(v=>pt(v).map(n).join(' ')).join('L'),N=f.path.length-1;
  const d=[.34,.78].map((u,j)=>{const a=pt(f.path[Math.round(u*N)-9]),b=pt(f.path[Math.round(u*N)+9]);return dart((a[0]+b[0])/2,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,4.6,[.6,1][j])}).join('');
  return wrap('-300 -830 2520 1370',`<path d="M${line}" stroke="#f3b9b9" stroke-width="26" stroke-dasharray="1 62"/>${place(BACK+THUMB,0,1.3)}<rect x="2080" y="-420" width="100" height="840" rx="20" fill="#f4f1ea"/><rect x="2060" y="-80" width="60" height="160" rx="16" fill="#e8365f"/>${d}`,left)}
 if(q===1){const a=f.up,k=1.15,at2=(r)=>[r*Math.cos(a*Math.PI/180),-r*Math.sin(a*Math.PI/180)].map(n).join(' '),R=124;
  return wrap('-138 -84 296 190',`<path d="M8 0H152" stroke="#f3b9b9" stroke-width="3" stroke-dasharray="1 8"/><path d="M${at2(70)}L${at2(150)}" stroke="#ffcf9e" stroke-width="3" stroke-dasharray="1 8"/><path d="M${R} 0A${R} ${R} 0 0 0 ${at2(R)}" stroke="#ffcf9e" stroke-width="5"/>${place(BACK,a/2,.3)}${dart(0,0,a,k)}${place(THUMB,a/2,.3)}`,left)}
 const a=deg(at(0)[2]),b=deg(at(.1)[2]);return wrap('-128 -112 408 222',`<path d="M112 -34H276" stroke="#f3b9b9" stroke-width="3.5" stroke-dasharray="1 9"/>${place(BACK,a/2,.3)}${dart(0,0,a,1.05)}${place(THUMB,a/2,.3)}${dart(212,-34,b,1.05)}`,left)}
// a hand on the front, middle or back of a barrel: the hand stays put and the dart slides through it
export const holding=(i,left=false)=>wrap('-196 -46 356 206',`${place(BACK,0,.37)}<g transform="translate(${[-36,6,54][i]} 0) scale(.95)"><path d="M-128 0L-138 -20H-156L-166 0L-156 20H-138Z" fill="#ffbe78"/><path d="M-138 -2.6H-60V2.6H-138Z" fill="#f0a5ae"/><rect x="-62" y="-9" width="112" height="18" rx="6" fill="#f4f1ea"/><path d="${Array.from({length:11},(_,k)=>`M${-52+k*9} -9V9`).join('')}" stroke="#a8969c" stroke-width="2"/><path d="M50 -4L104 0L50 4Z" fill="#f4f1ea"/></g>${place(THUMB,0,.37)}`,left);
