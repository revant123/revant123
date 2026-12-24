const RAW='https://raw.githubusercontent.com/revant123/',$=i=>document.getElementById(i),HOUR=36e5;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
const el=(t,s,a={})=>Object.assign(document.createElement(t),{textContent:s,...a}),each=(s,f)=>document.querySelectorAll(s).forEach(f);
const press=(g,b)=>g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b)),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const seen=(e,f,t=.4)=>{const o=new IntersectionObserver(r=>{if(r[0].isIntersecting){o.disconnect();f()}},{threshold:t});o.observe(e)};

// Opening count, then the screen clears in pixels
if(!still&&!sessionStorage.getItem('seen')&&!location.hash){try{sessionStorage.setItem('seen',1)}catch{}
 const c=innerWidth<700?6:14,rows=innerWidth<700?11:8,B=el('div','',{id:'boot',ariaHidden:'true'}),num=el('b','0',{className:'dots'});B.style.setProperty('--c',c);B.append(...Array.from({length:c*rows},()=>el('i','')),num);document.body.append(B);
 const t0=performance.now();(function up(t){const k=clamp((t-t0)/850,0,1);num.textContent=Math.round(k*100);if(k<1)return requestAnimationFrame(up);num.remove();B.querySelectorAll('i').forEach(x=>setTimeout(()=>x.style.opacity=0,Math.random()*420));setTimeout(()=>B.remove(),620)})(t0)}

// Name: letters near the pointer switch to a dot-matrix display
each('#name>span',w=>{const t=w.textContent;w.ariaHidden='true';w.replaceChildren(...[...t].map(c=>el('b',c)))});
const L=[...document.querySelectorAll('#name b')],fix=()=>{L.forEach(b=>{b.className='';b.style.width=''});const ws=L.map(b=>b.getBoundingClientRect().width);L.forEach((b,i)=>b.style.width=ws[i]+'px')};document.fonts.ready.then(fix);addEventListener('resize',fix);
if(!still){if(mouse){$('name').onpointermove=e=>L.forEach(b=>{const q=b.getBoundingClientRect();b.classList.toggle('dots',Math.abs(e.clientX-q.left-q.width/2)<q.width*.9)});$('name').onpointerleave=()=>L.forEach(b=>b.classList.remove('dots'))}
 setTimeout(()=>L.forEach((b,i)=>{b.classList.add('dots');setTimeout(()=>b.classList.remove('dots'),260+i*85)}),900)}

// About: words brighten as they are read, with loose pixels drifting past
$('lit').replaceChildren(...$('lit').textContent.split(' ').flatMap(w=>[el('span',w),' ']));const words=[...$('lit').children];
const bits=still?[]:[[58,20,22,.9],[66,8,10,.35],[62,62,14,1.1],[91,26,16,.6],[96,70,26,.8],[74,3,8,.4],[94,46,9,1.3],[59,88,12,.7]].map(([x,y,z,v])=>{const e=el('i','',{className:'bit'});e.style.cssText=`left:${x}%;top:0;width:${z}px;height:${z}px`;$('top').prepend(e);return{e,v,y}});
let ptr={x:-999,y:-999};if(mouse)addEventListener('pointermove',e=>{ptr={x:e.clientX,y:e.clientY};ask()},{passive:true});

// Stepped blocks between black and white sections
each('[data-to]',e=>{const d=el('div','',{className:'steps',ariaHidden:'true'});d.style.setProperty('--to',e.dataset.to);d.append(...Array.from({length:innerWidth<700?5:9},()=>el('i','')));e.append(d)});
const OFF=[.42,.1,.3,0,.22,.5,.14,.36,.05];

// One scroll loop for everything that moves with the page
const links=[...document.querySelectorAll('#menu a')],secs=links.map(a=>document.querySelector(a.hash)),wide=matchMedia('(min-width:821px)');const bar=document.querySelector('.top'),lights=document.querySelectorAll('.w');let busy=false;
function frame(){busy=false;const H=innerHeight;let on=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<H*.5)on=i});links.forEach((a,i)=>a.classList.toggle('on',i===on));bar.classList.toggle('lt',[...lights].some(e=>{const r=e.getBoundingClientRect();return r.top<30&&r.bottom>30}));
 const lr=$('lit').getBoundingClientRect(),lp=still?1:clamp((H*.82-lr.top)/(H*.45),0,1);words.forEach((w,i)=>w.classList.toggle('on',i<lp*words.length));if(still)return;
 const ar=$('about').getBoundingClientRect(),q=clamp((1-ar.top/H)*1.9,0,1),e=q*q*(3-2*q);$('face').style.transform=wide.matches?`translateX(${e*26}vw) scale(${1+e*.1})`:'';
 if(ar.bottom>0){const o=$('top').getBoundingClientRect().top;bits.forEach(b=>{const x=b.e.offsetLeft,y=ar.top+H*(b.y/100+.25)-(H-ar.top)*.3*b.v,dx=x-ptr.x,dy=y-ptr.y,d=Math.hypot(dx,dy)||1,f=d<170?(170-d)/d*.9:0;b.e.style.transform=`translate(${dx*f}px,${y-o+dy*f}px)`})}
 each('.steps',s=>{const r=s.getBoundingClientRect(),p=clamp((H*1.02-r.top)/r.height,0,1.6);if(r.top<H+50&&r.bottom>-H)[...s.children].forEach((c,i)=>c.style.transform=`scaleY(${clamp((p-OFF[i%9])/.95,0,1)})`)});
 each('[data-p]',x=>{const r=x.getBoundingClientRect();if(r.bottom>-200&&r.top<H+200){x.style.setProperty('--p',clamp((H-r.top)/(H+r.height),0,1).toFixed(4));if(x.className==='stage')x.firstElementChild.style.setProperty('--rx',(clamp((r.top+r.height*.35-H*.45)/H,0,.6)*56).toFixed(2))}})}
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(frame)}};addEventListener('scroll',ask,{passive:true});const sized=new ResizeObserver(ask);sized.observe(document.body);
if(mouse&&!still)each('.stage',s=>{const d=s.firstElementChild;s.onpointermove=e=>{const r=s.getBoundingClientRect();d.style.setProperty('--tx',(((e.clientX-r.left)/r.width-.5)*12).toFixed(2));d.style.setProperty('--ty',(((e.clientY-r.top)/r.height-.5)*-9).toFixed(2))};s.onpointerleave=()=>{d.style.setProperty('--tx',0);d.style.setProperty('--ty',0)}});
if(!still)import('https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.mjs').then(({default:Lenis})=>new Lenis({autoRaf:true,anchors:{offset:-40},lerp:.11,prevent:n=>n.id==='log'})).catch(()=>document.documentElement.style.scrollBehavior='smooth');

// Figures count up once, when they come into view
if(!still)each('b[data-n]',b=>seen(b,()=>{const N=+b.dataset.n,u=b.dataset.u||'',t0=performance.now();(function go(t){const k=clamp((t-t0)/1100,0,1);b.textContent=Math.round(N*(1-(1-k)**4)).toLocaleString('en-US')+u;if(k<1)requestAnimationFrame(go)})(t0)},.8));
let rolled=still;function total(v){const t=$('total');t.setAttribute('aria-label',v);t.setAttribute('role','img');t.replaceChildren(...[...String(v)].map((c,i)=>{const s=el('span','');for(let d=0;d<=+c;d++)s.append(el('i',d));s.style.transitionDelay=i*150+'ms';s.dataset.y=-.72*+c;s.style.transform=rolled?`translateY(${s.dataset.y}em)`:'none';return s}))}
total(405);if(!still)seen($('total'),()=>{rolled=true;requestAnimationFrame(()=>each('#total span',s=>s.style.transform=`translateY(${s.dataset.y}em)`))},.5);

// Live screenshots and numbers
const old={quickkart:RAW+'quickkart/main/docs/images/shop.png',quickserve:RAW+'QuickServe/main/docs/screenshots/checkout-desktop.png'},desk={},phone={};
const day=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
each('img[data-s]',i=>{if(old[i.dataset.s])i.src=old[i.dataset.s]});
function photos(){for(const k in phone)delete phone[k];for(const s of['quickkart','quickserve','plant'])fetch('/api/shot?site='+s).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{desk[s]=URL.createObjectURL(b);each(`img[data-s=${s}]`,i=>{if(!i.closest('.phone'))i.src=desk[s]})}).catch(()=>{})}
each('.view',g=>g.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const s=g.dataset.v,f=g.closest('.proj').querySelector('.dev'),i=f.querySelector('img'),ph=b.textContent==='Phone';press(g,b);
 if(!ph){f.classList.remove('phone','busy');if(desk[s]||old[s])i.src=desk[s]||old[s];return}
 f.classList.add('phone','busy');try{if(!phone[s]){const r=await fetch(`/api/shot?site=${s}&view=phone`);if(!r.ok)throw 0;phone[s]=URL.createObjectURL(await r.blob())}
  if(b.getAttribute('aria-pressed')==='true')i.src=phone[s]}catch{f.classList.remove('phone');press(g,g.firstElementChild)}f.classList.remove('busy')});
function repoList(a){if(!a?.length)return;$('repos').replaceChildren(...a.map(r=>{const e=el('a','',{href:r.url});e.append(el('b',r.name.replace(/[-_]/g,' ')),el('span',r.about||r.lang||''),el('span',day(r.date)));return e}))}
let live=null;async function stats(){try{
 const r=await fetch('/api/live');if(!r.ok)return;const d=await r.json(),c=d.codeforces,l=d.leetcode;
 if(c)$('cf').textContent=c.solved;if(l){$('lc').textContent=l.solved;$('mix').textContent=[l.easy,l.medium,l.hard].join(', ');$('streak').textContent=l.streak+' days'}
 live=d;const t=+$('cf').textContent+ +$('lc').textContent;if(String(t)!==$('total').getAttribute('aria-label'))total(t);
 each('[data-d]',e=>e.classList.toggle('up',d.projects[e.dataset.d].site.up));
 each('[data-l]',e=>{const p=d.projects[e.dataset.l];e.replaceChildren(p.site.up?'Online. ':'Not responding at the last check. ');if(p.commit)e.append('Latest change, '+day(p.commit.date)+': ',el('a',p.commit.message,{href:p.commit.url}))});
 $('now').textContent='Checked '+new Date(d.checked).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+'. Refreshes every hour.';
 if(d.repos)repoList(d.repos);else{const g=await fetch('https://api.github.com/users/revant123/repos?sort=pushed&per_page=30');if(g.ok)repoList((await g.json()).filter(x=>!x.fork&&x.name!=='revant123').slice(0,6).map(x=>({name:x.name,about:x.description,lang:x.language,date:x.pushed_at,url:x.html_url})))}
}catch(e){console.warn(e)}}
$('where').onclick=e=>{const b=e.target.closest('button');if(!b)return;press($('where'),b);const f=b.textContent==='Lab photos'?0:1;$('wherenote').textContent='Accuracy on '+(f?'real field photos':'lab photos');each('.bar[data-a]',x=>{const v=x.dataset.a.split(',')[f];x.querySelector('i').style.width=v+'%';x.querySelector('b').textContent=v+'%'})};

// Overselling simulation
const sleep=ms=>new Promise(r=>setTimeout(r,still?0:ms)),CARTON='<svg viewBox="0 0 26 50" aria-hidden="true"><path d="M3 18 8 6h10l5 12v29a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#fff"/><path d="M7 1h12v6H7z" fill="#bdbdb9"/><path d="M3 24h20v13H3z" fill="#0a0a0a"/></svg>';
const left=(k,v)=>{const b=$('s'+k).querySelector('b');b.textContent=v<0?-v+' oversold':v+' left';b.className=v<0?'dots neg':'dots'};
function crowd(){const m=+$('milk').value;for(const k of[0,1]){$('s'+k).innerHTML=CARTON.repeat(m)+'<b class="dots"></b>';left(k,m);$('c'+k).replaceChildren(...Array.from({length:+$('buyers').value},()=>el('i','')));$('o'+k).replaceChildren()}$('nb').textContent=$('buyers').value;$('nm').textContent=m}
$('buyers').oninput=$('milk').oninput=crowd;crowd();
$('run').onclick=async()=>{const N=+$('buyers').value,m=+$('milk').value;crowd();for(const i of['run','buyers','milk'])$(i).disabled=true;
 const at=Array.from({length:N},()=>Math.random()*1100),ev=[],q=[m,m],sold=[0,0];
 const sell=(k,p)=>{q[k]--;sold[k]++;left(k,q[k]);$('s'+k).querySelectorAll('svg')[sold[k]-1]?.classList.add('gone');p.className=sold[k]>m?'bad':'got'};
 at.forEach((t,i)=>{const a=$('c0').children[i],b=$('c1').children[i];let saw;ev.push([t,()=>{saw=q[0];a.className=b.className='look'}],[t+650,()=>{saw>0?sell(0,a):a.className='no'}],[t+650,()=>{q[1]>=1?sell(1,b):b.className='no'}])});
 ev.sort((x,y)=>x[0]-y[0]);let now=0;for(const[t,f]of ev){if(t-now>12){await sleep((t-now)*1.8);now=t}f()}
 for(const k of[0,1]){const x=sold[k]-m;const no=N-sold[k];$('o'+k).replaceChildren(el('b',x>0?'Oversold by '+x:'Correct',{className:'dots'}),
  x>0?`Sold ${sold[k]} packets when only ${m} existed. ${x} ${x>1?'shoppers':'shopper'} paid for nothing.`:k?`Sold ${sold[k]} of ${m} packets. ${no?no+(no>1?' shoppers were':' shopper was')+' told it was sold out, and no one was charged for nothing.':'Everyone got their milk.'}`:N<=m?'There was enough milk for everyone. Add more shoppers to see the bug.':'Lucky timing this run. Run it again and the bug will usually show up.');$('o'+k).className=x>0?'fail':''}
 for(const i of['run','buyers','milk'])$(i).disabled=false;$('run').textContent='Run it again'};

// Skills as keycaps
const P={k:['QuickKart','#quickkart'],s:['QuickServe','#quickserve'],p:['Plant Disease Recognition','#plant'],i:['Sign language project','#isl'],c:['LeetCode problems','#practice'],r:['Listed on my resume','#resume']};
const SK='Python:sp,TypeScript:ks,JavaScript:kp,Java:r,C++:c,SQL:ks,React:ks,TanStack Query:ks,HTML:ksp,CSS:ksp,FastAPI:sp,SQLAlchemy:s,Node.js:k,Express:k,REST APIs:ksp,JWT:ks,Server-Sent Events:k,Razorpay:k,PostgreSQL:ks,Redis:ks,Docker:ksp,GitHub Actions:ks,Render:ks,Vercel:sp,Railway:p,TensorFlow:p,Keras:p,PyTorch:i,Vision Transformers:i,Grad-CAM:p,pytest:s,Vitest:ks,k6:k';
const pit=$('pit');pit.append(...SK.split(',').map(x=>{const[a,u]=x.split(':');return el('button',a,{type:'button',value:u,ariaPressed:'false'})}));
const pick=b=>{press(pit,b);$('used').replaceChildren(b.textContent+': ',...[...b.value].map(k=>el('a',P[k][0],{href:P[k][1]})))};pick([...pit.children].find(b=>b.textContent==='Redis'));
let hop=()=>{};pit.onclick=e=>{const b=e.target.closest('button');if(b){pick(b);hop(b)}};
function box(){const M=window.Matter;if(!M||still){$('shake').remove();return}
 const{Engine,Bodies,Body,Composite}=M,eng=Engine.create();eng.gravity.y=1.1;let W=0,H=0,items=[],held=null,at={x:0,y:0},live=false,id=0,last=0;pit.classList.add('on');
 const build=()=>{if(pit.clientWidth===W)return;W=pit.clientWidth;H=pit.clientHeight;Composite.clear(eng.world,false);
  Composite.add(eng.world,[Bodies.rectangle(W/2,H+50,W*2,100,{isStatic:true}),Bodies.rectangle(-50,H/2-800,100,H+2400,{isStatic:true}),Bodies.rectangle(W+50,H/2-800,100,H+2400,{isStatic:true})]);
  items=[...pit.children].map((b,i)=>{const w=b.offsetWidth,h=b.offsetHeight,o=Bodies.rectangle(w/2+Math.random()*(W-w),-60-i*46,w,h,{restitution:.25,friction:.5,angle:(Math.random()-.5)*.5,slop:.02});Body.setInertia(o,o.inertia*3);return{b,o,w,h}});Composite.add(eng.world,items.map(i=>i.o));draw()};
 const draw=()=>{for(const{b,o,w,h}of items)b.style.transform=`translate(${(o.position.x-w/2).toFixed(1)}px,${(o.position.y-h/2).toFixed(1)}px) rotate(${o.angle.toFixed(3)}rad)`};
 const tick=t=>{if(!live)return;if(t-last>=15){last=t;if(held)Body.setVelocity(held.o,{x:clamp((at.x-held.o.position.x)*.28,-32,32),y:clamp((at.y-held.o.position.y)*.28,-32,32)});for(const{o}of items)Body.setAngularVelocity(o,o.angularVelocity*.97-Math.sin(o.angle)*.006);Engine.update(eng,1000/60);draw()}id=requestAnimationFrame(tick)};
 const vis=new IntersectionObserver(r=>{const v=r[0].isIntersecting;if(v&&!live){live=true;id=requestAnimationFrame(tick)}else if(!v){live=false;cancelAnimationFrame(id)}},{threshold:.15});vis.observe(pit);
 const pos=e=>{const r=pit.getBoundingClientRect();at={x:e.clientX-r.left,y:e.clientY-r.top}};
 pit.onpointerdown=e=>{const b=e.target.closest('button');if(b&&e.pointerType==='mouse'){held=items.find(i=>i.b===b);pos(e)}};addEventListener('pointermove',e=>{if(held)pos(e)});addEventListener('pointerup',()=>held=null);addEventListener('pointercancel',()=>held=null);
 hop=b=>{const i=items.find(x=>x.b===b);Body.setVelocity(i.o,{x:(Math.random()-.5)*4,y:-9});Body.setAngularVelocity(i.o,(Math.random()-.5)*.12)};
 $('shake').onclick=e=>{e.preventDefault();for(const{o}of items){Body.setVelocity(o,{x:(Math.random()-.5)*22,y:-8-Math.random()*14});Body.setAngularVelocity(o,(Math.random()-.5)*.3)}};
 const w=new ResizeObserver(build);w.observe(pit);build()}
document.fonts.ready.then(box);

$('copy').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText('shuklarevant@gmail.com')}catch{ok=false}$('copy').textContent=ok?'Copied':'Select the address to copy it';setTimeout(()=>$('copy').textContent='Copy email',2500)};

// Terminal
const SITE={quickkart:'https://quickkart-acdk.onrender.com',quickserve:'https://quick-serve-rho.vercel.app',plant:'https://plant-disease-recognition-web.vercel.app',github:'https://github.com/revant123',linkedin:'https://www.linkedin.com/in/revant-shukla/',resume:'Revant_Shukla_Resume.pdf'},log=$('log');
const out=(...n)=>{const d=el('div','');d.append(...n);log.append(d);log.scrollTop=log.scrollHeight},link=(t,h)=>el('a',t,{href:h});
const CMD={help:()=>out('whoami, projects, status, skills, resume, contact, clear\nopen quickkart | quickserve | plant | github | linkedin | resume'),
 whoami:()=>out('Revant Shukla. Full-stack developer, Chennai. B.Tech at SRM, graduating 2027.'),
 projects:()=>{out(link('quickkart','#quickkart'),'   grocery delivery, 27 stores, no overselling at 50 orders a second');out(link('quickserve','#quickserve'),'  food ordering, 3 apps, 881 tests');out(link('plant','#plant'),'       leaf disease model, tested on real field photos')},
 status:()=>{if(!live)return out('Still loading. Try again in a few seconds.');for(const[k,p]of Object.entries(live.projects))out(k.padEnd(12),p.site.up?'online':'not responding',p.commit?'   last change '+day(p.commit.date):'');out('checked '+new Date(live.checked).toLocaleString('en-IN'))},
 skills:()=>out(SK.split(',').map(x=>x.split(':')[0]).join(', ')),resume:()=>out(link('Revant_Shukla_Resume.pdf',SITE.resume)),contact:()=>out(link('shuklarevant@gmail.com','mailto:shuklarevant@gmail.com')),clear:()=>log.replaceChildren(),
 open:a=>SITE[a]?out('Open ',link(SITE[a].replace('https://',''),SITE[a])):out('Nothing called "'+(a||'')+'". Try: open quickkart')};
const run=t=>{t=t.trim().toLowerCase();if(!t)return;out(el('span','$ '),el('b',t));const[c,a]=t.split(/\s+/);Object.hasOwn(CMD,c)?CMD[c](a):out('Unknown command: '+c+'. Type help to see what works.')};
out('Hi. Type a command, or pick one below.');$('ask').onsubmit=e=>{e.preventDefault();run($('cmd').value);$('cmd').value=''};$('tips').onclick=e=>{if(e.target.tagName==='BUTTON')run(e.target.textContent)};
frame();stats();photos();setInterval(()=>{stats();photos()},HOUR);
