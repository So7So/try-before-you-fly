// Three quick readings for a dart. METERS.md says where each one comes from.
import{props,fly,aim,SHAPES}from'./flight.js';import{model,shape,flightName}from'./parts.js';import{hand}from'./compare.js';
const clamp=v=>Math.max(.04,Math.min(1,v)),seen=new Map;
// the average of the biggest wobble in each of our 27 kinds of throw, in degrees
export function wobble(b){const k=JSON.stringify(model(b));if(!seen.has(k)){if(seen.size>200)seen.clear();const p=props(model(b));let t=0;for(let i=0;i<27;i++){const h=hand([i%3,Math.floor(i/3)%3,Math.floor(i/9)]);t+=fly(p,h,aim(p,h)).tilt}seen.set(k,t/27)}return seen.get(k)}
export const across=b=>2*Math.max(...SHAPES[shape(b)].map(v=>v[1]));
// what Harrows, Target and Red Dragon suggest for a first dart, kept to the points they don't disagree on
export const tips=b=>[['A barrel of 22 to 24 g',b.w>=22&&b.w<=24],['A straight barrel',b.form==='straight'],['A Standard or No. 6 flight',b.flight<2]];
export function meters(b){const w=wobble(b),a=across(b),t=tips(b).filter(q=>q[1]).length;
 return[{id:'steady',name:'Steadiness',v:clamp((17.25-w)/6.75),word:w<12.4?'Steady':w<14?'Fairly steady':'Lively'},
 {id:'space',name:'Space on board',v:clamp((47-a)/25),word:a>=40?'Least':a>=30?'Some':'Most'},
 {id:'start',name:'Suits beginners',v:clamp(t/3),word:`${t} of 3 tips`}]}
