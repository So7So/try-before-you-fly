// Flight model. Knows nothing about the page.
// Method: James & Potts (2018), Sports Engineering, CC BY 4.0. https://doi.org/10.1007/s12283-018-0279-9
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
// outlines: [distance back from front of flight, half-width] in mm. Standard is the study's; others are guesses.
const SHAPES={Standard:[[0,0],[18.4,21.45],[40.5,21.45],[50.3,0]],'No. 6':[[0,0],[16.5,17.5],[38,17.5],[47,0]],
Kite:[[0,0],[27,18.5],[33,19],[47,0]],Pear:[[0,0],[17,9],[29,16.5],[36,17],[43,11],[47,0]],Slim:[[0,0],[21,11.5],[41,11.5],[47,0]]};
// One-piece flights. K-Flex: lengths as Target states them, outline measured from Target's own size chart (28 December 2026). Fusion and Solo borrow it, as our estimate.
SHAPES['One-piece Standard']=[[0,0],[.3,2.6],[1,3.75],[2.2,4.9],[14.2,16.85],[15.4,17.65],[16.6,18.1],[17.8,18.3],[29.7,18.3],[30.9,17.7],[32.1,17.25],[33.3,16.5],[34.5,15.6],[35.7,14.3],[36.9,12.35],[39.3,7.25],[41.6,2.1],[42.6,0]];
SHAPES['One-piece No. 6']=[[0,0],[.5,2.6],[1.7,3.1],[2.9,4],[14.8,15.6],[16,15.9],[30.4,16.85],[31.6,16.8],[32.7,16.4],[33.9,15.9],[35.1,15.1],[36.3,13.9],[37.5,11.9],[38.7,9],[41.1,3.1],[42.3,0]];
function wing(pts){const R=Math.max(...pts.map(p=>p[1])),n=200;let S=0,xa=0,xc=0,sr=0,srr=0,sx=0,srx=0;
 for(let i=0;i<n;i++){const r=(i+.5)*R/n,h=[];for(let j=1;j<pts.length;j++){const[a,b]=[pts[j-1],pts[j]];if((a[1]-r)*(b[1]-r)<0)h.push(a[0]+(r-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
  const le=h[0],c=h.at(-1)-le,w=2*c*R/n,q=le+c/4;S+=w;xa+=w*q;xc+=w*(le+c/2);sr+=r;srr+=r*r;sx+=q;srx+=r*q}
 const sweep=Math.atan((n*srx-sr*sx)/(n*srr-sr*sr)),AR=4*R*R/S,F=AR/Math.cos(sweep);
 return{S,xa:xa/S,xc:xc/S,CN:2*Math.PI*F*Math.cos(sweep)/(2+F*Math.sqrt(1+4/(F*F)))}}
const W=Object.fromEntries(Object.entries(SHAPES).map(([k,v])=>[k,wing(v)])),S0=W.Standard.S;
function props(d){const w=W[d.shape],k=d.len/57.4,mb=(d.weight-1.4*d.point/24.5),b=mb/23.5,f=w.S/S0,back=d.point+d.len;
 // tail = the real weight of a one-piece stem and flight, where the maker gives it; shared out as our own estimate would be
 const e=.6*d.stem/27.1+1.2*f,tk=d.tail?d.tail/e:1,ms=.6*d.stem/27.1*tk,mf=1.2*f*tk;
 const P=[[1.4*d.point/24.5,.75*d.point,31],[2.1*b,d.point+3.6*k,11],[21.4*b,d.point+28.6*k+d.bal,4581.6*b*k*k],[ms,back+d.stem/2,36*(d.stem/27.1)**3],[mf,back+d.stem+w.xc,239*f]];
 const m=P.reduce((a,p)=>a+p[0],0),cg=P.reduce((a,p)=>a+p[0]*p[1],0)/m-5.5; // 5.5mm: study's measured v calculated balance
 const I=P.reduce((a,p)=>a+p[2]+p[0]*(p[1]-cg)**2,0)*1e-9,xs=(back+d.stem+w.xa-cg)/1000,q=xs*1.225*w.S*1e-6*w.CN/(2*I),z=xs*Math.sqrt(q)/2;
 return{m:m/1000,cg,I,xs,S:w.S*1e-6,CN:w.CN,wave:2*Math.PI/Math.sqrt(q*(1-z*z)),damp:z,total:back+d.stem+SHAPES[d.shape].at(-1)[0]}}
const DIST=2.07,DROP=-.02;
// throw h: speed m/s, tilt of dart above its path (deg), rotation at release (deg/s, minus = nose dropping)
function fly(p,h,ang){const V=h.v;let x=0,y=0,vx=V*Math.cos(ang),vy=V*Math.sin(ang),th=ang+rad(h.tilt),w=rad(h.rot),t=0,mx=0;const dt=5e-4,out=[];
 while(x<DIST&&t<2){out.push([x,y,th]);const ux=vx+w*p.xs*Math.sin(th),uy=vy-w*p.xs*Math.cos(th),a=th-Math.atan2(uy,ux),N=.5*1.225*(ux*ux+uy*uy)*p.S*p.CN*Math.sin(a);
  vx-=dt*N*Math.sin(th)/p.m;vy+=dt*(N*Math.cos(th)/p.m-9.81);w-=dt*N*p.xs/p.I;th+=w*dt;x+=vx*dt;y+=vy*dt;t+=dt;mx=Math.max(mx,Math.abs(th-Math.atan2(vy,vx)))}
 out.push([x,y,th]);return{path:out,y,pitch:deg(th),tilt:deg(mx),dt}}
function aim(p,h){let a=rad(-5),b=rad(40);for(let i=0;i<24;i++){const c=(a+b)/2;fly(p,h,c).y<DROP?a=c:b=c}return(a+b)/2}
// where a dart is at u (0 to 1) of its flight, blended between steps. Jumping to the nearest step makes one dart shake against the other.
const at=(path,u)=>{const n=path.length-1,k=Math.max(0,Math.min(1,u))*n,i=Math.min(n-1,Math.floor(k)),f=k-i;return path[i].map((v,j)=>v+(path[i+1][j]-v)*f)};
export{SHAPES,W,props,fly,aim,at,DIST,DROP,rad,deg};
