// A dark desk with several monitors, in black and white. The screens scroll real code from my repositories.
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
const canvas=document.getElementById('desk'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<700;
const R=new T.WebGLRenderer({canvas,antialias:!small,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,small?1.25:1.6));R.toneMapping=T.ACESFilmicToneMapping;
const S=new T.Scene();S.background=new T.Color('#000');S.fog=new T.Fog('#000',9,24);const C=new T.PerspectiveCamera(42,1,.1,60);
const mat=(c,r=.6,m=.2)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),box=(w,h,d,m,x,y,z,p=S)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);p.add(b);return b};
const black=mat('#141414',.45,.5),grey=mat('#2b2b2b',.5,.4);
box(13,.16,3.6,mat('#1b1b1b',.32,.35),0,0,0);for(const x of[-6,6])box(.14,3,3,black,x,-1.55,0);
const floor=new T.Mesh(new T.PlaneGeometry(60,60),mat('#0c0c0c',.5,.3));floor.rotation.x=-Math.PI/2;floor.position.y=-3;S.add(floor);

const FILES=['quickkart/main/backend/src/repositories/inventory.repository.ts','QuickServe/main/app/modules/delivery/dispatcher.py','plant-disease-recognition/main/server.py','quickkart/main/backend/src/services/inventory.service.ts','QuickServe/main/app/modules/delivery/capacity.py'];
const KEY=/\b(import|from|export|const|let|async|await|function|return|if|else|for|def|class|raise|with|as|in|not|UPDATE|SET|WHERE|SELECT|AND|RETURNING|FROM)\b/g;
const screens=[];
function monitor(w,h,x,y,z,ry,i,cols){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);box(w+.1,h+.1,.09,black,0,0,-.05,g);
 const px=Math.round(150*cols/9),c=document.createElement('canvas');c.width=1024;c.height=2048;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.repeat.set(1,h/w/2);
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,fog:false}));m.position.z=.002;g.add(m);
 const ghost=new T.Mesh(new T.PlaneGeometry(w,h*.8),new T.MeshBasicMaterial({map:t,transparent:true,opacity:.09,fog:false,depthWrite:false,blending:T.AdditiveBlending}));ghost.rotation.x=-Math.PI/2;ghost.scale.y=-1;ghost.position.set(0,.09-y,h*.42+.05);g.add(ghost);
 const draw=src=>{const k=c.getContext('2d'),L=src.split('\n').map(l=>l.replace(/\t/g,'  ')).slice(0,400),n=52,lh=2048/n;k.fillStyle='#0b0b0b';k.fillRect(0,0,1024,2048);k.font='500 25px "Geist Mono",ui-monospace,monospace';k.textBaseline='middle';for(let r=0;r<n;r++){const l=L[r%L.length]||'',yy=r*lh+lh/2;k.fillStyle='#5a5a58';k.fillText(String(r+1).padStart(3),12,yy);const note=/^\s*(\/\/|#|\*|\/\*|""")/.test(l);k.fillStyle=note?'#777':'#c4c4c0';k.fillText(l.slice(0,62),84,yy);if(!note){k.fillStyle='#fff';let q;KEY.lastIndex=0;while(q=KEY.exec(l.slice(0,62)))k.fillText(q[0],84+k.measureText(l.slice(0,q.index)).width,yy)}}t.needsUpdate=true};
 draw('SELECT stock\nFROM store_inventory\n\nUPDATE store_inventory\nSET stock = stock - 1\nWHERE stock >= 1\nRETURNING stock\n\n');fetch('https://raw.githubusercontent.com/revant123/'+FILES[i]).then(r=>r.ok?r.text():Promise.reject()).then(async s=>{await document.fonts.load('25px "Geist Mono"').catch(()=>{});draw(s)}).catch(()=>{});
 screens.push({t,v:.012+i*.004});return g}
monitor(3.5,2,0,2.05,-.75,0,0,9);monitor(2.9,1.75,-3.35,1.95,-.3,.42,1,9);monitor(2.9,1.75,3.35,1.95,-.3,-.42,2,9);monitor(1.3,2.300,-5.350,2.050,.55,.8,3,5);
for(const[x,z,h]of[[0,-.85,1.1],[-3.35,-.45,1.1],[3.35,-.45,1.1],[-5.45,.45,.9]]){box(.12,h,.12,grey,x,h/2,z);box(.9,.04,.6,grey,x,.1,z)}
// Keyboard: the keys you press move here too
const rows=['`1234567890-=',' qwertyuiop[]',' asdfghjkl;\' ',' zxcvbnm,./  '],K=new T.InstancedMesh(new T.BoxGeometry(.15,.09,.15),mat('#d9d9d6',.55,.05),56),o=new T.Object3D(),keys=[],down=new Float32Array(56);let n=0;
rows.forEach((r,y)=>[...r].forEach((ch,x)=>{keys.push({ch,x:-1.08+x*.18+y*.04,z:.72+y*.18,s:1});n++}));keys.push({ch:'space',x:0,z:1.440,s:6});for(const k of['ctrl','alt','fn'])keys.push({ch:k,x:.75+(keys.length-53)*.18,z:1.440,s:1});
box(2.650,.07,1.02,black,.02,.12,1.080);K.count=keys.length;S.add(K);const glow=new T.PointLight('#fff',1.6,3.2,1.8);glow.position.set(0,.32,1.1);S.add(glow);
addEventListener('keydown',e=>{const i=keys.findIndex(k=>k.ch===(e.key===' '?'space':e.key.toLowerCase()));if(i>=0)down[i]=1});
box(.27,.07,.42,mat('#d9d9d6',.5,.05),1.9,.12,1.1);const mug=new T.Mesh(new T.CylinderGeometry(.17,.15,.36,24),mat('#cfcfcc',.6,.05));mug.position.set(-2,.26,1);S.add(mug);
// Light comes from the screens
for(const[x,y,z,p]of[[0,2.1,.5,16],[-3,2,.9,11],[3,2,.9,11]]){const l=new T.PointLight('#fff',p,9,1.9);l.position.set(x,y,z);S.add(l)}const rim=new T.DirectionalLight('#fff',.35);rim.position.set(-4,8,-6);S.add(rim);S.add(new T.AmbientLight('#fff',.12));

// Camera path: wide desk, along the keyboard, then back out for contact
const V=(...a)=>new T.Vector3(...a),shots=[[V(0,1.9,11),V(0,1.5,0)],[V(-3.6,1.55,4.6),V(-1.4,1.5,-.4)],[V(0,3.1,8.4),V(.2,1.75,0)]];
let mx=0,my=0;const pos=shots[0][0].clone(),look=shots[0][1].clone(),a=V(0,0,0),b=V(0,0,0);addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
const title=document.getElementById('name'),flank=[...document.querySelectorAll('.flank>div')],about=document.getElementById('about'),end=document.getElementById('contact');
function size(){const w=innerWidth,h=canvas.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.fov=C.aspect<.8?64:C.aspect<1.3?52:42;C.updateProjectionMatrix();fit();if(still)draw(0)}
// Fit the row of monitors into the free space under the name and above the text
function fit(){const H=innerHeight,y=scrollY,top=title.getBoundingClientRect().bottom+y,wide=innerWidth>820,bot=wide?Math.min(...flank.map(e=>e.getBoundingClientRect().top+y)):top+260,room=Math.max(120,bot-top-34),unit=Math.min(room/2.35,wide?innerWidth/9.2:innerWidth/5.2),dist=H/unit/2/Math.tan(C.fov*Math.PI/360)-.75,mid=(top+bot)/2;shots[0][1].set(0,2.05-(H/2-mid)/unit,0);shots[0][0].set(0,shots[0][1].y+.15,dist);S.fog.near=dist+1;S.fog.far=dist+15}
function draw(t){const H=innerHeight,ar=about.getBoundingClientRect(),er=end.getBoundingClientRect(),last=er.top<H;if(ar.bottom<0&&!last)return;
 const q=Math.min(1,Math.max(0,1-ar.top/H)),e=q*q*(3-2*q);if(last){a.copy(shots[2][0]);b.copy(shots[2][1])}else{a.lerpVectors(shots[0][0],shots[1][0],e);b.lerpVectors(shots[0][1],shots[1][1],e)}
 canvas.style.opacity=last?.22:1-e*(innerWidth<821?.9:.84);a.x+=mx*.9;a.y-=my*.5;const k=still?1:.07;pos.lerp(a,k);look.lerp(b,k);C.position.copy(pos);C.lookAt(look);
 if(!still){screens.forEach((s,i)=>s.t.offset.y=-t*.001*s.v);if(Math.random()<.09)down[Math.random()*52|0]=1}
 keys.forEach((kk,i)=>{down[i]*=.86;o.position.set(kk.x,.19-down[i]*.055,kk.z);o.scale.set(kk.s,1,1);o.updateMatrix();K.setMatrixAt(i,o.matrix)});K.instanceMatrix.needsUpdate=true;R.render(S,C)}
addEventListener('resize',size);size();document.fonts.ready.then(fit);setTimeout(fit,2500);if(still)addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});else R.setAnimationLoop(draw);
