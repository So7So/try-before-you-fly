// Darts the person chose to keep. Stored as a list of share codes, newest first, so a saved dart loads the same way a link does.
import{encode,decode}from'./parts.js';
export const MAX=30;
const code=b=>encode(b,b,[1,1,1]);
// anything unreadable is left out rather than breaking the list
export function read(text){try{const l=JSON.parse(text||'[]');return Array.isArray(l)?l.filter(c=>typeof c==='string').map(c=>decode(c)?.yours).filter(Boolean):[]}catch{return[]}}
export const write=l=>JSON.stringify(l.slice(0,MAX).map(code));
export const has=(l,b)=>l.some(q=>code(q)===code(b));
export const add=(l,b)=>has(l,b)?l:[b,...l];
export const without=(l,b)=>l.filter(q=>code(q)!==code(b));
// Whose darts are these? Only a link made with Share ("s-" in front) shows someone else's dart. A plain address is the app's own memory
// of where you were, and may be old, so your saved dart wins over the one in it. mine = saved share code, kind = own or typical.
export function arrive(hash,mine,kind){const shared=hash.startsWith('s-'),h=decode(shared?hash.slice(2):hash),m=decode(mine||''),k=kind==='typical'?'typical':'own';
 if(!h)return m?{yours:m.yours,kind:k}:null;
 if(m&&(!shared||code(m.yours)===code(h.yours)))return{yours:m.yours,next:h.next,hand:h.throw,kind:k};
 return{yours:h.yours,next:h.next,hand:h.throw,kind:shared?'link':'own'}}
