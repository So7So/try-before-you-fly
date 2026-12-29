// The sounds of darts. All come from recordings of real darts (samples.js), a different one each time and never quite at the same pitch.
// The made-up ones below stand in until those have loaded.
let ctx,noise,out,on=true,takes=null,asked=false,rate=32000,last={};
const start=()=>{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{} // iPhones: play even when the side switch is on silent; the Sound button is the way to turn it off
 ctx=new A();const c=ctx.createDynamicsCompressor();c.threshold.value=-8;c.ratio.value=8;c.attack.value=.001;c.release.value=.08;out=ctx.createGain();out.gain.value=2.6;out.connect(c);c.connect(ctx.destination);noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ctx.state!=='running')ctx.resume()?.catch?.(()=>{});return ctx};
// the recordings, as plain numbers. Fetched as the page opens, so they are ready for the first throw
const load=async()=>{if(asked)return;asked=true;try{const m=await import('./samples.js');rate=m.RATE;const raw=s=>{const b=atob(s),n=b.length>>1,d=new Float32Array(n);for(let i=0;i<n;i++){const v=b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8;d[i]=(v>32767?v-65536:v)/32768}return d};takes=Object.fromEntries(Object.entries(m.TAKES).map(([k,l])=>[k,l.map(raw)]))}catch{asked=false}};
// Phones: iPhones mute Web Audio when the silent switch is on, but not ordinary audio players. So phones get a few players, each unlocked by a tap.
const phone=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches;let players=[],turn=0,refused=false;
// a sound file made on the spot: stereo, 16 bit. Loudness and side are baked in, because iPhones ignore a player's volume.
export function wav(d,hz,loud=1,pan=0){const n=d.length,v=new DataView(new ArrayBuffer(44+n*4)),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));hz=Math.round(hz);w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,hz,true);v.setUint32(28,hz*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
 for(let i=0;i<n;i++)for(const c of[0,1])v.setInt16(44+i*4+c*2,Math.round(32000*Math.tanh(d[i]*loud*(1+(c?1:-1)*pan*.6))),true);return v.buffer}
const file=b=>URL.createObjectURL(new Blob([b],{type:'audio/wav'}));
const unlock=()=>{if(!players.length){const quiet=file(wav(new Float32Array(1600),32000));players=Array.from({length:6},()=>{const a=new Audio(quiet);a.preload='auto';return{a,ok:false}})}for(const p of players)if(!p.ok)p.a.play().then(()=>{p.ok=true;refused=false}).catch(e=>{if(e.name==='NotAllowedError')refused=true})};
// Every device takes a moment to start a sound. Phones are timed on each one they play, and the next is started that much sooner, so the hit is heard as it is seen.
let wait=.08;export const learn=(old,seen)=>seen>0&&seen<.6?Math.min(.3,old+(seen-old)*.4):old;
const timed=(a,t0,n=0)=>{if(a.currentTime>0)wait=learn(wait,(performance.now()-t0)/1000-a.currentTime);else if(n<60)requestAnimationFrame(()=>timed(a,t0,n+1))};
// how early to start, in seconds: the device's delay, and the time the recording takes to get loud
export const lead=slow=>(slow?.02:.008)+(phone?wait:Math.min(.3,ctx?.outputLatency||ctx?.baseLatency||0));
const viaPlayer=(d,hz,loud,pan)=>{const t0=performance.now(),p=players[turn++%players.length];if(p.url)URL.revokeObjectURL(p.url);p.a.src=p.url=file(wav(d,hz,loud*1.5,pan));p.a.play().then(()=>{p.ok=true;refused=false;timed(p.a,t0)}).catch(e=>{if(e.name==='NotAllowedError')refused=true})};
// at: 0 to 1 picks from soft to hard; leave it out for any of them. Never the same one twice running.
export const choose=(n,at,prev,rnd=Math.random)=>{let i=at===undefined?Math.floor(rnd()*n):Math.round(at*(n-1)+(rnd()*2-1)*1.5);i=Math.max(0,Math.min(n-1,i));return i===prev?(i+1<n?i+1:i-1):i};
// Slow motion: the same recording dragged out and lowered together, like a TV replay. About 3 times slower, not as slow as the picture, which would be too deep to hear.
// The drive adds a little grit higher up, so a phone's small speaker still carries it.
export const SLOW=.32;let drag=1;export const setSlow=v=>{drag=v?SLOW:1};
export function dragged(d,k){const n=Math.floor((d.length-1)/k),o=new Float32Array(n),g=i=>d[Math.max(0,Math.min(d.length-1,i))],D=2.2,T=Math.tanh(D);
 for(let i=0;i<n;i++){const x=i*k,j=Math.floor(x),f=x-j,a=g(j-1),b=g(j),c=g(j+1),e=g(j+2),v=b+.5*f*(c-a+f*(2*a-5*b+4*c-e+f*(3*(b-c)+e-a)));o[i]=Math.tanh(v*D)/T*Math.min(1,(n-i)/(n*.2))}return o}
const play=(kind,pan,loud,at)=>{const all=takes?.[kind];if(!all)return false;const i=last[kind]=choose(all.length,at,last[kind]),l={[i]:drag<1?dragged(all[i],drag):all[i]};if(phone&&players.length){viaPlayer(l[i],rate*vary(1,.05),vary(loud,.12),pan);return true}const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner?.();s.buffer=ctx.createBuffer(1,l[i].length,rate);s.buffer.copyToChannel(l[i],0);s.playbackRate.value=vary(1,.05);g.gain.value=vary(loud,.12)/3;s.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(out)}else g.connect(out);s.start();return true};
export const real=()=>!!takes;export const blocked=()=>phone?refused||!players.some(p=>p.ok):!ctx||ctx.state!=='running';
if(typeof document!=='undefined')load();
export const wake=()=>{if(!on)return;load();if(phone)unlock();else start()}; // phones only allow sound after a tap, so call this from one
export const setOn=v=>{on=v;if(v&&(ctx||players.length))wake()};export const isOn=()=>on;
const vary=(v,k=.12)=>v*(1+(Math.random()*2-1)*k);
const env=(t,peak,len,pan)=>{const g=ctx.createGain(),p=ctx.createStereoPanner?.();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+len);if(p){p.pan.value=pan;g.connect(p);p.connect(out)}else g.connect(out);return g};
const tone=(t,f0,f1,peak,len,pan,type='sine')=>{f0*=drag;f1*=drag;len/=drag;const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);o.connect(env(t,peak,len,pan));o.start(t);o.stop(t+len+.02)};
const hiss=(t,kind,f,q,peak,len,pan)=>{f*=drag;len/=drag;const s=ctx.createBufferSource(),b=ctx.createBiquadFilter();s.buffer=noise;b.type=kind;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(env(t,peak,len,pan));s.loop=true;s.start(t,Math.random()*.3);s.stop(t+len+.02)};
const ready=()=>on&&(phone&&players.length&&takes||start());
// into the board: a soft low knock, and the crunch of the fibres
export function thud(pan=0,loud=1){if(!ready()||play('thud',pan,.9*loud))return;const t=ctx.currentTime;tone(t,vary(190),vary(70),.8*loud,vary(.24),pan);hiss(t,'lowpass',vary(850),.7,1.1*loud,.11,pan);hiss(t,'bandpass',vary(2300),1.2,.35*loud,.04,pan)}
// a dart catching another on its way in: clatter and thud together, as recorded
export function smack(pan=0,hard=.4){if(!ready()||play('smack',pan,.75+.25*Math.min(1,hard),Math.min(1,hard)))return;clatter(pan,hard);thud(pan)}
// tungsten on tungsten alone, for a dart that never goes in
export function clatter(pan=0,hard=.4){if(!ready()||play('clatter',pan,.45+.45*Math.min(1,hard),Math.min(1,hard)))return;const n=1+(hard>.25)+(Math.random()<.5);let t=ctx.currentTime;for(let i=0;i<n;i++){const k=(.1+.35*Math.min(1,hard))*(1-i*.3),f=vary(3100,.18);for(const[m,a,l]of[[1,1,.09],[1.53,.7,.07],[2.27,.5,.05],[2.9,.3,.035]])tone(t,f*m,f*m*.995,k*a*.5,vary(l),pan);hiss(t,'highpass',5200,.7,k*.5,.014,pan);t+=vary(.034,.4)}}
// brushing a flight
export function brush(pan=0){if(!ready()||play('brush',pan,.3))return;hiss(ctx.currentTime,'bandpass',vary(2600),.9,.5,.09,pan)}
// clipping a wire
export function ping(pan=0){if(!ready()||play('wire',pan,.35))return;const t=ctx.currentTime,f=vary(2100);tone(t,f,f*.99,.2,.22,pan,'triangle');tone(t,f*2.41,f*2.4,.1,.12,pan)}
// a dart on the floor
export function drop(pan=0){if(!ready())return;[0,vary(110),vary(190),vary(240)].forEach((ms,i)=>setTimeout(()=>clatter(pan,.5-i*.12),ms/drag))}
