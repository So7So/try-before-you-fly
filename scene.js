// Draws darts in 3D with WebGL (three.js). Draws what it is given and works nothing out about flight.
import*as T from'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
import{SHAPES,DIST,DROP,at as spotOn}from'./flight.js';import{radius,span,SLOT,COLOURS,shape,onePiece,barrel as grip}from'./parts.js';import{DEEP,EYE}from'./treble.js';import{tail as axis}from'./clash.js';
const M=.01,BIG=2,MOMENTS=6,BX=DIST*10+.51,BY=DROP*10,LANE=-1,RIM=.45; // 1 unit = 10 cm
// The cut of the barrel, drawn once for each kind: dark and light marks that also work as height. u goes round the barrel, v runs along it.
const cuts={};function cut(kind){if(cuts[kind])return cuts[kind];const c=document.createElement('canvas'),W=512,H=1024;c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);const y0=H*.12,y1=H*(kind==='pixel'?.5:.88);
 g.save();g.beginPath();g.rect(0,H-y1,W,y1-y0);g.clip();g.strokeStyle=g.fillStyle='#4a4a50';
 if(kind==='milled'){g.lineWidth=5;for(let i=-H;i<W+H;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+H/2,H);g.moveTo(i,0);g.lineTo(i-H/2,H);g.stroke()}}
 else if(kind==='micro'){g.lineWidth=2.5;for(let y=0;y<H;y+=9){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}}
 else for(let y=0,k=0;y<H;y+=18,k++)for(let x=k%2?16:0;x<W;x+=32)g.fillRect(x,y,17,10);
 g.restore();const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return cuts[kind]=t}
export function scene(canvas){
 const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true});gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.15;
 const s=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.05,80);
 // a small studio of light panels, so the metal has something to reflect
 const room=new T.Scene();room.background=new T.Color('#38101c');for(const[x,y,z,w,h,c,i]of[[0,6,2,9,2,'#fff3e4',9],[-6,2,4,2,5,'#ff9aa6',4],[6,1,5,2,6,'#ffffff',6],[0,-5,3,10,1,'#b3153f',3],[0,2,-6,8,1,'#ffd9c4',5]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)}
 const pm=new T.PMREMGenerator(gl);s.environment=pm.fromScene(room,.03).texture;pm.dispose();
 s.add(new T.HemisphereLight('#ffe9dc','#5a0a22',.7));
 const spot=new T.SpotLight('#fff1e0',900,0,.32,.5,2);spot.position.set(8,15,13);spot.target.position.set(BX,BY,0);spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.camera.near=8;spot.shadow.camera.far=32;spot.shadow.bias=-.0004;spot.shadow.radius=4;s.add(spot,spot.target);
 const face20=new T.DirectionalLight('#fff1e0',2.1);face20.position.set(BX-6,BY+9,LANE/2+7);face20.castShadow=true;face20.shadow.mapSize.set(2048,2048);Object.assign(face20.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:4,far:20});face20.shadow.bias=-.0006;face20.shadow.radius=3;face20.target=spot.target;face20.visible=false;s.add(face20);const rear=new T.HemisphereLight('#fff6ea','#ffe2cc',2.4);rear.visible=false;s.add(rear); // softens the replay from behind the dart, where the flights are nearly edge on
 // only for the treble 20, where the flights face away from the spotlight
 // board
 const board=new T.Group();{const Q=2048,k=Q/2/2.255,mid=Q/2,R=v=>v*k,sheet=()=>{const c=document.createElement('canvas');c.width=c.height=Q;return c},c=sheet(),g=c.getContext('2d'),dice=(i,n)=>{const v=Math.sin(i*n)*43758.5453;return v-Math.floor(v)};
  const ring=(a,b,A,Z,f)=>{g.beginPath();g.arc(mid,mid,R(b),A,Z);g.arc(mid,mid,R(a),Z,A,true);g.fillStyle=f;g.fill()};g.fillStyle='#100d0e';g.fillRect(0,0,Q,Q);
  const N=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];N.forEach((v,i)=>{const m=-Math.PI/2+i*Math.PI/10,A=m-Math.PI/20,Z=m+Math.PI/20,o=i%2;ring(.16,1.62,A,Z,o?'#dcc692':'#1a1516');for(const[a,b]of[[.993,1.074],[1.62,1.7]])ring(a,b,A,Z,o?'#0c7449':'#bd1f2c')});ring(0,.16,0,7,'#0c7449');ring(0,.064,0,7,'#bd1f2c');
  // sisal: the cut ends of packed fibres, so fine specks both lighter and darker. The same specks make the bumps.
  const b=sheet(),h=b.getContext('2d');h.fillStyle='#808080';h.fillRect(0,0,Q,Q);const tile=document.createElement('canvas');tile.width=tile.height=256;const t=tile.getContext('2d'),px=t.createImageData(256,256),hill=document.createElement('canvas');hill.width=hill.height=256;const hx=hill.getContext('2d'),hp=hx.createImageData(256,256);
  for(let i=0;i<65536;i++){const x=i%256,y=i>>8,v=(dice(x+1+(y>>1)*257,12.9898)+dice((x>>1)+1+y*131,78.233))/2,n=(v-.5)*2,o=i*4;px.data[o]=px.data[o+1]=px.data[o+2]=n>0?255:0;px.data[o+3]=Math.abs(n)**1.3*(n>0?46:120);hp.data[o]=hp.data[o+1]=hp.data[o+2]=128+n*110;hp.data[o+3]=255}t.putImageData(px,0,0);hx.putImageData(hp,0,0);
  g.save();g.beginPath();g.arc(mid,mid,R(1.7),0,7);g.clip();g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,Q,Q);
  // old holes, most of them where people aim
  for(let i=0;i<900;i++){const busy=i<330,a=busy?-Math.PI/2+(dice(i+1,3.17)-.5)*.42:dice(i+1,7.31)*6.283,r=busy?1.03+(dice(i+1,5.77)+dice(i+1,9.13)-1)*.2:.05+dice(i+1,4.19)*1.6;g.fillStyle=`rgba(10,5,5,${.25+dice(i+1,2.3)*.35})`;g.beginPath();g.ellipse(mid+R(r)*Math.cos(a),mid+R(r)*Math.sin(a),2.1,1.5,dice(i,1.7)*3,0,7);g.fill()}g.restore();
  h.save();h.beginPath();h.arc(mid,mid,R(1.7),0,7);h.clip();h.fillStyle=h.createPattern(hill,'repeat');h.fillRect(0,0,Q,Q);h.restore();
  const tex=(q,srgb)=>{const x=new T.CanvasTexture(q);if(srgb)x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};
  const face=new T.Mesh(new T.CircleGeometry(2.255,128),new T.MeshStandardMaterial({map:tex(c,true),bumpMap:tex(b),bumpScale:1.2,roughness:.97,envMapIntensity:.22}));face.receiveShadow=true;
  // raised wires: thin blades between the numbers, rings round the treble, double and bull, and the ring that holds the numbers
  const steel=new T.MeshStandardMaterial({color:'#d3d4d6',metalness:1,roughness:.32}),wires=new T.Group(),loop=(r,w)=>{const q=new T.Mesh(new T.TorusGeometry(r,w,8,160),steel);q.position.z=.006;q.castShadow=true;wires.add(q)};
  for(const r of[.993,1.074,1.62,1.7])loop(r,.0055);loop(.16,.007);loop(.064,.007);for(let i=0;i<20;i++){const a=(i+.5)*Math.PI/10,q=new T.Mesh(new T.BoxGeometry(1.54,.008,.016),steel);q.position.set(.93*Math.cos(a),.93*Math.sin(a),.006);q.rotation.z=a;q.castShadow=true;wires.add(q)}
  loop(2.16,.013);loop(1.79,.009);const nums=sheet(),z=nums.getContext('2d');z.font='800 124px "Big Shoulders Display",Impact,sans-serif';z.textAlign='center';z.textBaseline='middle';z.fillStyle='#e9e8e4';N.forEach((v,i)=>{const m=-Math.PI/2+i*Math.PI/10;z.fillText(v,mid+R(1.975)*Math.cos(m),mid+R(1.975)*Math.sin(m))});
  const digits=new T.Mesh(new T.CircleGeometry(2.255,96),new T.MeshStandardMaterial({map:tex(nums,true),transparent:true,alphaTest:.2,metalness:.5,roughness:.4}));digits.position.z=.03;digits.castShadow=false;
  const rim=new T.Mesh(new T.TorusGeometry(2.255,.03,12,128),new T.MeshStandardMaterial({color:'#0b090a',roughness:.6}));
  const wall=new T.Mesh(new T.RingGeometry(2.27,3.5,96),new T.MeshStandardMaterial({color:'#4a0b1e',roughness:.9,envMapIntensity:.2}));wall.receiveShadow=true;wall.position.z=.02;board.add(face,wires,digits,rim,wall);board.rotation.y=-Math.PI/2;board.position.set(BX,BY,LANE/2);s.add(board)}
 // crowd lights
 {const n=420,p=new Float32Array(n*3),r=(i,k)=>{const v=Math.sin(i*k)*43758.5;return v-Math.floor(v)};for(let i=0;i<n;i++){p[i*3]=-22+r(i,12.9)*60;p[i*3+1]=-3.2-r(i,78.2)*5;p[i*3+2]=-9-r(i,37.7)*22}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
  const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,2,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(.6,'rgba(255,220,200,.7)');q.addColorStop(1,'rgba(255,200,180,0)');x.fillStyle=q;x.fillRect(0,0,32,32);
  s.add(new T.Points(g,new T.PointsMaterial({map:new T.CanvasTexture(c),size:.3,transparent:true,opacity:.6,depthWrite:false,color:'#ffd9c4'})))}
 // one dart: tip at the origin, pointing along +x
 // Flights are thin film, not solid plastic: a soft sheen, a slight curve, some light coming through from behind, and darker where the wings meet.
 const FILM={take:.88,rich:1.35,thru:.6,curve:.2,crease:.62};
 const film=o=>{const q=new T.MeshStandardMaterial({metalness:0,roughness:.66,side:T.DoubleSide,...o});q.userData.env=.7;q.onBeforeCompile=filmShader;q.customProgramCacheKey=()=>'film';return q};
 function filmShader(p){
  p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vFilm;varying vec3 vAcross;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFilm=position.xy;vAcross=normalize(normalMatrix*vec3(0.,1.,0.));');
  p.fragmentShader=p.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vFilm;varying vec3 vAcross;')
   .replace('#include <color_fragment>',`#include <color_fragment>\nvec3 rich=pow(diffuseColor.rgb,vec3(${FILM.rich.toFixed(3)}));diffuseColor.rgb=rich*max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))/max(rich.r,max(rich.g,rich.b))*${FILM.take.toFixed(3)}*mix(${FILM.crease.toFixed(3)},1.,smoothstep(0.,.075,abs(vFilm.y)));`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\nnormal=normalize(normal+faceDirection*vAcross*${FILM.curve.toFixed(3)}*(abs(vFilm.y)/.12-1.)*sign(vFilm.y));`)
   .replace('#include <lights_physical_pars_fragment>',`#include <lights_physical_pars_fragment>
void RE_Direct_Film(const in IncidentLight l,const in vec3 pos,const in vec3 n,const in vec3 v,const in vec3 cn,const in PhysicalMaterial m,inout ReflectedLight o){
 RE_Direct_Physical(l,pos,n,v,cn,m,o);
 o.directDiffuse+=saturate(-dot(n,l.direction))*l.color*BRDF_Lambert(m.diffuseColor)*${FILM.thru.toFixed(3)};}
#undef RE_Direct
#define RE_Direct RE_Direct_Film`)
   .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>\niblIrradiance=mix(iblIrradiance,getIBLIrradiance(-geometryNormal),${FILM.thru.toFixed(3)});`)}
 function make(b){const g=new T.Group(),m=(o)=>new T.MeshStandardMaterial(o),geo0=pts=>new T.LatheGeometry(pts.map(([x,r])=>new T.Vector2(Math.max(0,r)*M,x*M)),56),lathe=(pts,mat,part)=>{const q=new T.Mesh(geo0(pts),mat);q.rotation.z=Math.PI/2;q.castShadow=true;q.userData.part=part;g.add(q);
   // a thin bright edge, only shown on the part being changed
   const n=pts.length-1,h=new T.Mesh(geo0([[pts[0][0]-RIM,0],...pts.map(([x,r],i)=>[x+(i===0?-RIM:i===n?RIM:0),r+RIM]),[pts[n][0]+RIM,0]]),new T.MeshBasicMaterial({color:'#ffcf9e',side:T.BackSide,toneMapped:false}));h.rotation.z=Math.PI/2;h.userData.rim=part;h.visible=false;g.add(h)};
  lathe([[0,.02],[4,.5],[14,1.1],[b.point,1.15]],m({color:'#c9c9c6',metalness:1,roughness:.28}),'point');
  const kind=grip(b)?.grip||'rings',from=kind==='rings'?.14:kind==='pixel'?.52:1;const pts=[[b.point,0]];for(let i=0;i<=260;i++){const t=i/260,x=b.point+t*b.len,groove=t>from&&t<.9&&((t*b.len)%2)<.7?.22:0;pts.push([x,radius(b.form,b.dia,t)-groove])}pts.push([b.point+b.len,0]);
  lathe(pts,m({color:'#d6d7da',metalness:1,roughness:.24,...(kind==='rings'?{}:{map:cut(kind),bumpMap:cut(kind),bumpScale:1.5})}),'barrel');
  const S0=b.point+b.len,S1=S0+b.stem-SLOT,one=onePiece(b),plastic=()=>m({color:COLOURS[b.col],roughness:.5,metalness:0});
  if(!one)lathe([[S0,2.7],[S0+2,2.7],[S0+3,2.1],[S1-6,1.9],[S1,2.3],[S1+SLOT-2,1.75],[S1+SLOT-.5,1.35],[S1+SLOT,.7],[S1+SLOT+.1,0]],m({color:'#141015',roughness:.35,metalness:.1}),'stem');
  else{ // moulded in one: a collar, then a stem with four ridges that run into the wings, all one colour
   const L=SHAPES[shape(b)].at(-1)[0],p=[[S0,0],[S0,3],[S0+2.2,3],[S0+2.8,2.9]];for(let i=0;i<=16;i++)p.push([S0+3+(S1-S0-3)*i/16,2.9-.35*i/16]);p.push([S1,0]);lathe(p,plastic(),'stem');
   const body=g.children.at(-2).geometry,v=body.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i)/M,z=v.getZ(i),d=Math.min(1,Math.max(0,(y-S0-2.6)/2)),q=1-.42*d*Math.abs(Math.sin(2*(Math.atan2(z,x)-Math.PI/4)));v.setX(i,x*q);v.setZ(i,z*q)}body.computeVertexNormals();
   const spine=new T.Mesh(geo0([[S1-.5,1.6],[S1+4,1.3],[S1+L*.6,.8],[S1+L-.6,.45],[S1+L,0]]),plastic());spine.rotation.z=Math.PI/2;spine.castShadow=true;spine.userData.part='flight';g.add(spine)}
  const o=SHAPES[shape(b)],sh=new T.Shape();o.forEach((v,i)=>i?sh.lineTo(-(S1+v[0])*M,v[1]*M):sh.moveTo(-(S1+v[0])*M,v[1]*M));
  const geo=new T.ShapeGeometry(sh),mat=film({color:COLOURS[b.col],roughness:one?.55:.66}),edge=new T.LineBasicMaterial({color:b.col===2?'#f4e3cf':'#7a4a1c'}),line=new T.BufferGeometry().setFromPoints(o.map(v=>new T.Vector3(-(S1+v[0])*M,v[1]*M,0)));
  if(!one){const L=o.at(-1)[0],fold=new T.Mesh(geo0([[S1+SLOT-1,.45],[S1+L-.4,.4],[S1+L,0]]),m({color:COLOURS[b.col],roughness:.6,metalness:0}));fold.rotation.z=Math.PI/2;fold.userData.part='flight';g.add(fold)}
  for(let i=0;i<4;i++){const f=new T.Mesh(geo,mat);f.castShadow=f.receiveShadow=true;f.rotation.x=Math.PI/4+i*Math.PI/2;const l=new T.Line(line,edge);l.rotation.x=f.rotation.x;f.userData.part=l.userData.part='flight';g.add(f,l)}g.traverse(q=>{if(q.material?.userData.env)q.material.envMapIntensity=q.material.userData.env});return g}
 const fade=(g,a)=>g.traverse(o=>{if(o.material){const was=o.material;o.material=was.clone();o.material.onBeforeCompile=was.onBeforeCompile;o.material.customProgramCacheKey=was.customProgramCacheKey;o.material.transparent=true;o.material.opacity=a;o.castShadow=false}});
 const kill=g=>{s.remove(g);g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})};
 let D,trio=null,Mine,front='',seen=null,then=0,Bn,sa=[],sb=[],W=1,H=1;
 function darts(yours,next){if(trio){[...trio.yours,...trio.next].forEach(kill);trio=null}[Mine,Bn,...sa,...sb].forEach(g=>g&&kill(g));Mine=make(yours);Bn=make(next);const copies=b=>Array.from({length:MOMENTS-1},()=>{const g=make(b);fade(g,.34);s.add(g);return g});sa=copies(yours);sb=copies(next);s.add(Mine,Bn);D={yours,next}}
 // fade every part except one; no part = everything as normal
 const lit=(g,part,rim,own=1,rest=.3)=>{const k=part+rim;if(g.userData.lit===k)return;g.userData.lit=k;g.traverse(o=>{const p=o.userData.part;if(o.userData.rim)o.visible=rim&&o.userData.rim===part;if(!p)return;const m=o.material;m.userData.base??=m.color.clone();const v=!part?1:p===part?own:rest;m.color.copy(m.userData.base).multiplyScalar(v);if('envMapIntensity'in m)m.envMapIntensity=v*(m.userData.env??1)})};
 const look=(x,y,z,d,yaw,pitch,fov)=>{const a=yaw*Math.PI/180,p=pitch*Math.PI/180;cam.fov=fov;cam.position.set(x+d*Math.sin(a)*Math.cos(p),y+d*Math.sin(p),z+d*Math.cos(a)*Math.cos(p));cam.updateProjectionMatrix();cam.lookAt(x,y,z)};
 // how far you can turn the view: right round the front of the board, never behind it. turned = the part of your drag that counted
 const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),turned={yaw:0,pitch:0},TILT=[-60,75],spin=(base,v,max=-4,min=-176)=>base+(turned.yaw=lim(v,min-base,max-base)),tip=(base,v)=>base+(turned.pitch=lim(v,TILT[0]-base,TILT[1]-base));
 const wide=(w,d)=>2*Math.atan(w/2/d/(W/H))*180/Math.PI; // field of view that shows a given width
 const put=(g,f,u,cg,z,size,ex)=>{const q=spotOn(f.path,u);let th=q[2];if(ex){const d=1/(f.path.length-1),p=spotOn(f.path,u-d),r=spotOn(f.path,u+d),a=Math.atan2(r[1]-p[1],r[0]-p[0]);th=a+(th-a)*2}g.visible=true;g.scale.setScalar(size);g.rotation.set(0,0,th);g.position.set(q[0]*10+cg*M*Math.cos(q[2]),q[1]*10+cg*M*Math.sin(q[2]),z);return q};
 const rest=on=>{if(trio)for(const g of[...trio.yours,...trio.next])g.visible=on};
 return{turned,size(){W=canvas.clientWidth;H=canvas.clientHeight;gl.setPixelRatio(Math.min(2,devicePixelRatio||1));gl.setSize(W,H,false);cam.aspect=W/H},darts,
  // The dart being changed is large, with the other tiny at the bottom left. Comparing: both the same size, new above yours, lined up at the front of the part. Returns true while still moving.
  build({tw,turn,who,part,zoomed,cmp,snap}){board.visible=face20.visible=rear.visible=false;rest(false);for(const g of[...sa,...sb])g.visible=false;if(front!==who+cmp){front=who+cmp;snap=true}
   const F=who==='next'?Bn:Mine,O=who==='next'?Mine:Bn,all=b=>span(b,'all')[1],asp=W/H,small=H<480;let want;
   if(cmp){const start=b=>zoomed?span(b,part)[0]:b.point,len=b=>zoomed?span(b,part)[1]-span(b,part)[0]:all(b)-b.point,L=Math.max(len(D.next),len(D.yours)),lead=zoomed?0:Math.max(D.next.point,D.yours.point),flights=!zoomed||part==='flight',w=Math.max((L+lead)*(zoomed?1.5:1.12),flights?asp*146:72);
    want=[start(D.next)+(L-lead)/2,start(D.yours)+(L-lead)/2,w,small?36:40,small?57:60]}
   else{const f=D[who],[a,z]=span(f,part||'all'),longest=Math.max(all(D.next),all(D.yours));want=[zoomed?(a+z)/2:all(f)/2,0,!zoomed?longest*1.12:part==='flight'?Math.max(120,asp*93):Math.max(part==='stem'?100:72,(z-a)*1.8),small?48:46,0]}
   const now=performance.now(),e=1-Math.exp(-Math.min(60,now-then)/110);then=now;
   seen=!seen||snap?want:seen.map((v,i)=>Math.abs(want[i]-v)<.05?want[i]:v+(want[i]-v)*e);
   const px=seen[2]*M/W,at=y=>(H/2-y)*px,set=(g,c,y,k,t)=>{g.visible=true;g.scale.setScalar(k);g.rotation.set(t.roll+.15,t.yaw,0);g.position.set(c*M*k,0,0).applyEuler(g.rotation);g.position.y+=at(y)},none={roll:0,yaw:0};
   if(cmp){set(Bn,seen[0],seen[3]*H/100,1,none);set(Mine,seen[1],seen[4]*H/100,1,none);for(const g of[Bn,Mine])lit(g,zoomed?part:'',zoomed,1,.35)}
   else{set(F,seen[0],seen[3]*H/100,1,turn);lit(F,part,true);const len=all(D[who==='next'?'yours':'next']),k=tw*px/(len*M);set(O,len/2,H-22,k,none);O.position.x+=(14+tw/2-W/2)*px;lit(O,'',false)}
   look(0,0,0,9,0,0,wide(seen[2]*M,9));gl.render(s,cam);return seen.some((v,i)=>v!==want[i])},
  // where a point on a dart is on the screen: mm from the tip, and mm above the middle
  spot(who,mm,up=0){const F=who==='next'?Bn:Mine,v=new T.Vector3(-mm*M,0,0);F.updateMatrixWorld();F.localToWorld(v);v.y+=up*M;v.project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]},
  // three of each dart in the treble 20, yours on the left and new on the right, from where you stand or from the side
  treble(r,{poses,side,yaw,pitch,solo}){rear.visible=false;board.visible=face20.visible=true;seen=null;for(const g of[Mine,Bn,...sa,...sb])g.visible=false;trio??=Object.fromEntries(['yours','next'].map(w=>[w,[0,1,2].map(()=>{const g=make(D[w]);s.add(g);return g})]));
   const shown=solo?['next']:['yours','next'],half=W/shown.length,d=Math.hypot(EYE[2],103)*M;cam.aspect=half/H;gl.setScissorTest(true);
   for(const[i,w]of shown.entries()){rest(false);trio[w].forEach((g,k)=>{const q=poses[w][k];g.visible=!!q;if(!q)return;const t=axis(q.up,q.side);g.scale.setScalar(1);g.rotation.set(q.roll,q.side,-q.up,'ZYX');g.position.set(BX-(q.z-DEEP*t[2])*M,BY+(q.y-DEEP*t[1])*M,LANE/2+(q.x-DEEP*t[0])*M)});
    // the further round you turn, the wider the view, so the flights stay in the picture
    const a=spin(side?-32:-90,yaw),p=tip(side?4:-2.6,pitch),k=Math.min(1,Math.hypot(a+90,p)/55),mix=(x,y)=>x+(y-x)*k,mm=Math.max(mix(78,215),mix(92,120)*half/H),v=2*Math.atan(mm*M/2/d/(half/H))*180/Math.PI;look(BX-.72*k,BY+1.2,LANE/2,d,a,p,v);
    gl.setViewport(i*half,0,half,H);gl.setScissor(i*half,0,half,H);gl.render(s,cam)}
   face20.visible=false;gl.setScissorTest(false);gl.setViewport(0,0,W,H);cam.aspect=W/H},
  // the flight end of a dart in the throw, for its label
  tail(who){const g=who==='next'?Bn:Mine,v=new T.Vector3(-span(D[who],'all')[1]*M*.93,0,0);g.updateMatrixWorld();g.localToWorld(v);v.project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]},
  // which part of which dart is at this place on the screen. Generous, because a point is thin and a thumb isn't.
  hit(x,y){let best=null;for(const[who,g]of[['next',Bn],['yours',Mine]]){g.updateMatrixWorld();const v=new T.Vector3(),at=mm=>{v.set(-mm*M,0,0);g.localToWorld(v);v.project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]};for(const part of['point','barrel','stem','flight']){const[a,z]=span(D[who],part),p=at(a),q=at(z),t=(x-p[0])/(q[0]-p[0]);if(t<0||t>1)continue;const d=Math.abs(y-(p[1]+(q[1]-p[1])*t));if(d<40&&(!best||d<best.d))best={who,part,d}}}return best},
  throw(r,o){board.visible=true;face20.visible=rear.visible=!!o.chase;rest(false);seen=null;lit(Mine,'',false);lit(Bn,'',false);const{u,strobe,side,yaw,pitch,ex,still,after,left,solo,chase}=o,big=strobe?BIG:1,one=solo||r.same,zb=one?LANE/2:left?LANE:0,za=left?0:LANE;
   // a left-handed throw is watched over the other shoulder: the same view, mirrored about the middle of the board
   const see=(x,y,z,d,a,...more)=>left?look(x,y,LANE-z,d,180-a,...more):look(x,y,z,d,a,...more);const q=put(Bn,r.b,u,r.B.cg,zb,big,ex);put(Mine,r.a,u,r.A.cg,za,big,ex);const n=MOMENTS-1,k=Math.floor(u*n+1e-6);
   for(let i=0;i<n;i++){const on=strobe&&i<=k&&(i/n<u);sa[i].visible=sb[i].visible=on;if(on){put(sa[i],r.a,i/n,r.A.cg,za,BIG,ex);put(sb[i],r.b,i/n,r.B.cg,zb,BIG,ex)}}
   const solid=u>=1;for(const g of[...sa,...sb])if(g.userData.solid!==solid){g.userData.solid=solid;const a=!solid?.34:sb.includes(g)?1:.5;g.traverse(o=>{if(o.material)o.material.opacity=a})}
   Mine.visible=!one;if(one)sa.forEach(g=>g.visible=false);
   const X=q[0]*10,Y=q[1]*10,S=base=>{const v=spin(base,left?-yaw:yaw,35*(1-u));if(left)turned.yaw=-turned.yaw;return v},P=tip(side?3:12,pitch);
   if(strobe){const e=u*u*(3-2*u),mix=(a,b)=>a+(b-a)*e;see(mix(X+.4,side?9.8:6.9),mix(Y,.2),-.5,mix(8,side?26:19),S(side?0:-36),P,mix(wide(7,8),side?wide(26,26):wide(23.5,19)))}
   // a TV replay: the camera flies along behind the dart, facing the board. It rises less than half as much as the dart does, so you see the dart climb and then drop in.
   else if(chase){const e=u*u*(3-2*u),mix=(a,b)=>a+(b-a)*e,mid=BY+(Y-BY)*.4,end=Math.max(14,Math.min(40,16-r.b.path.at(-1)[2]*180/Math.PI)); // finish above the angle the dart lands at, or its thin wings vanish edge on
    see(X-.4,mid+mix(.3,0),-.5,mix(3.3,4.2),S(-90),tip(mix(8,end),pitch),mix(37,47))}
   else if(still){ // the camera stands behind the thrower, then moves up to the board once the darts are in
    const k=1-(1-after)**3,mix=(a,b)=>a+(b-a)*k;see(mix(side?10.3:10,X+.2),mix(side?.2:-.35,Y),mix(-.5,-.35),mix(side?26:19,5.6),S(side?0:mix(-90,-26)),tip(side?3:mix(3,12),pitch),mix(side?wide(24,26):wide(9,30),wide(side?3.1:3.3,4.6)))}
   else{const e=u*u*u;see(X-.15+e*.35,Y,-.35,mix2(4.6,5.6,e),S(side?0:-46+20*u),P,wide(side?3.1:3.3,4.6))}
   gl.render(s,cam)}}}
const mix2=(a,b,t)=>a+(b-a)*t;
