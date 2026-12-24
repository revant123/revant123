// The big motion pieces: portrait made of code, 2,250 orders as particles, and type driven by scroll speed.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ease=t=>t*t*(3-2*t);

// Portrait: cells flip between the photo and the characters of real code
{const box=$('face'),img=box.querySelector('img'),cv=box.querySelector('canvas'),k=cv.getContext('2d');
let base,cols,rows,cell,lum,heat,noise,W,H,rect,t0=0,mx=-1e4,my=-1e4,dirty=true;const TXT='UPDATE store_inventory SET stock=stock-1 WHERE stock>=1 RETURNING stock;async def offer(batch,rider):{}[]()=>await tx.commit() ';
function build(){const w=box.clientWidth,h=img.clientHeight||w*830/1100;if(!w||!img.naturalWidth)return;const d=Math.min(devicePixelRatio,2);W=cv.width=Math.round(w*d);H=cv.height=Math.round(h*d);cell=Math.max(7,Math.round(w/86))*d;cols=Math.ceil(W/cell);rows=Math.ceil(H/cell);
 base=document.createElement('canvas');base.width=W;base.height=H;base.getContext('2d').drawImage(img,0,0,W,H);const s=document.createElement('canvas');s.width=cols;s.height=rows;const q=s.getContext('2d',{willReadFrequently:true});q.drawImage(img,0,0,cols,rows);const p=q.getImageData(0,0,cols,rows).data;
 const n=cols*rows;lum=new Float32Array(n);heat=new Float32Array(n);noise=new Float32Array(n);for(let i=0;i<n;i++){lum[i]=p[i*4+3]<40?-1:(p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11)/255;noise[i]=Math.random()}
 k.font=`600 ${cell*1.12}px "Geist Mono",ui-monospace,monospace`;k.textAlign='center';k.textBaseline='middle';dirty=true}
function draw(t){requestAnimationFrame(draw);if(!base)return;const ar=$('about').getBoundingClientRect();if(ar.bottom<0)return;
 const intro=clamp((t-t0-900)/1700,0,1),sq=clamp((1-ar.top/innerHeight)*1.9,0,1),wave=innerWidth>820?Math.sin(sq*Math.PI)*.92:0;rect=cv.getBoundingClientRect();const sx=W/rect.width,px=(mx-rect.left)*sx,py=(my-rect.top)*sx,R=cell*11;let any=intro<1||wave>.02;
 const near=px>-R&&px<W+R&&py>-R&&py<H+R;if(!any&&!near&&!dirty)return;dirty=false;
 k.clearRect(0,0,W,H);k.drawImage(base,0,0);const tick=t*.006|0;
 for(let y=0,i=0;y<rows;y++)for(let x=0;x<cols;x++,i++){if(near){const dx=x*cell-px,dy=y*cell-py,d=Math.sqrt(dx*dx+dy*dy);if(d<R*(.55+noise[i]*.45))heat[i]=1}heat[i]*=.93;if(heat[i]>.03)dirty=true;
  const on=heat[i]>noise[i]*.45+.05||noise[i]*.55+y/rows*.45>intro*1.02||noise[i]<wave;if(!on)continue;k.clearRect(x*cell,y*cell,cell+.5,cell+.5);const l=lum[i];if(l<0)continue;
  k.globalAlpha=clamp(.16+l*1.25,0,1);k.fillStyle='#fff';k.fillText(TXT[(i+tick*(1+(noise[i]*3|0)))%TXT.length],(x+.5)*cell,(y+.5)*cell)}k.globalAlpha=1}
if(!still){const go=()=>{build();if(base){box.classList.add('live');t0=performance.now();requestAnimationFrame(draw)}};img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true});const o=new ResizeObserver(()=>{if(base&&Math.abs(box.clientWidth*Math.min(devicePixelRatio,2)-W)>2)build()});o.observe(box);addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true})}}

// Storm: chaos, a grid, "2,250", then "0"
{const sec=$('storm'),cv=sec.querySelector('canvas'),k=cv.getContext('2d'),cap=$('cap'),N=2250;
const CAP=['A flash sale opens on QuickKart','2,250 orders arrive, 50 every second','Each one takes its place in line','All 2,250 placed','None oversold'];let W,H,d,sets,said=-1,mx=-1e4,my=-1e4;const seed=Array.from({length:N},()=>[Math.random(),Math.random(),Math.random()]),off=new Float32Array(N*2);
function glyph(text){const c=document.createElement('canvas');c.width=420;c.height=170;const g=c.getContext('2d',{willReadFrequently:true});let f=170;g.textAlign='center';g.textBaseline='middle';do{f-=4;g.font=`900 ${f}px Doto,"Geist Mono",monospace`}while(g.measureText(text).width>400);g.fillStyle='#fff';g.fillText(text,210,85);const p=g.getImageData(0,0,420,170).data,a=[];for(let y=0;y<170;y++)for(let x=0;x<420;x++)if(p[(y*420+x)*4+3]>120)a.push([x,y]);const s=Math.min(W*.92/420,H*.62/170),o=[];for(let i=0;i<N;i++){const q=a[Math.floor(i/N*a.length)]||[210,85];o.push([W/2+(q[0]-210)*s+(seed[i][2]-.5)*s,H*.44+(q[1]-85)*s+(seed[i][1]-.5)*s])}return o}
function build(){d=Math.min(devicePixelRatio,2);W=cv.width=cv.clientWidth*d;H=cv.height=cv.clientHeight*d;if(!W)return;const c=W>H?75:30,rw=N/c,g=Math.min(W*.9/c,H*.66/rw);
 sets=[seed.map(([a,b,e])=>{const t=a*6.283,r=(.62+b*.9)*Math.max(W,H)*.75;return[W/2+Math.cos(t)*r,H/2+Math.sin(t)*r]}),seed.map(([a,b,e])=>{const t=a*6.283+b*9,r=Math.pow(b,.6)*Math.min(W,H)*.62;return[W/2+Math.cos(t)*r*1.5,H*.45+Math.sin(t)*r*.8]}),seed.map((_,i)=>[W/2+(i%c-c/2+.5)*g,H*.44+((i/c|0)-rw/2+.5)*g]),glyph('2,250'),glyph('0')];sets.g=g}
function draw(t){if(!still)requestAnimationFrame(draw);const r=sec.getBoundingClientRect();if(!sets||r.top>innerHeight||r.bottom<0)return;const q=still?3:clamp(-r.top/(r.height-innerHeight),0,1)*4.7,s=Math.min(3,Math.floor(q)),raw=clamp((q-s)*2,0,1),A=sets[s],B=sets[s+1],end=s===3&&raw>=1;
 const say=Math.min(4,Math.floor(q+.7));if(say!==said){said=say;cap.classList.add('swap');setTimeout(()=>{cap.textContent=CAP[said];cap.classList.remove('swap')},still?0:220)}
 k.clearRect(0,0,W,H);k.fillStyle='#fff';const box=canvasTop(),px=mx*d,py=(my-box)*d,R=130*d,size=Math.max(2.2*d,Math.min(sets.g*.62,7*d)),swirl=s<2?1-(s===1?ease(raw):0):0;
 for(let i=0;i<N;i++){const e=seed[i],f=ease(clamp(raw*1.5-e[2]*.5,0,1)),a=A[i],b=B[i];let x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;const arc=Math.sin(f*Math.PI)*(e[0]-.5)*260*d;x+=arc*(e[1]-.5)*2;y+=arc;
  if(swirl){const w=t*.0004*(1+e[1])+e[0]*6;x+=Math.cos(w*3)*38*d*swirl;y+=Math.sin(w*2.3)*38*d*swirl}
  const dx=x-px,dy=y-py,D=dx*dx+dy*dy;let tx=0,ty=0;if(D<R*R){const l=Math.sqrt(D)||1;tx=dx/l*(R-l)*.9;ty=dy/l*(R-l)*.9}off[i*2]+=(tx-off[i*2])*.16;off[i*2+1]+=(ty-off[i*2+1])*.16;x+=off[i*2];y+=off[i*2+1];
  const v=Math.sin(f*Math.PI),l=size*(1+v*3.2*(1-e[2]*.6));k.globalAlpha=.45+e[2]*.55;k.fillRect(x-size/2,y-l/2,size,l)}k.globalAlpha=1}
const canvasTop=()=>cv.getBoundingClientRect().top;document.fonts.load('900 100px Doto','2,250').catch(()=>{}).then(()=>{build();if(still)draw(0);else requestAnimationFrame(draw)});const o=new ResizeObserver(()=>{build();if(still)draw(0)});o.observe(cv);addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true})}

// Running type
{const rows=[...document.querySelectorAll('.run-type>div')];rows.forEach(r=>{const t=r.textContent;r.replaceChildren(...[0,1,2,3].map(()=>Object.assign(document.createElement('span'),{textContent:t})))});let y=scrollY,v=0,x=[0,0],last=0;
if(!still)requestAnimationFrame(function go(t){requestAnimationFrame(go);const dt=Math.min(50,t-last);last=t;v+=((scrollY-y)-v)*.12;y=scrollY;const b=rows[0].parentNode.getBoundingClientRect();if(b.top>innerHeight||b.bottom<0)return;rows.forEach((r,i)=>{const w=r.firstChild.offsetWidth;x[i]=(x[i]+dt*.07+Math.abs(v)*2.2)%w;const p=i?x[i]-w:-x[i];r.style.transform=`translateX(${p}px) skewX(${clamp(v*(i?-.55:.55),-24,24)}deg)`})})}
