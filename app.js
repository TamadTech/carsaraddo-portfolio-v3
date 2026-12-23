(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],NS='http://www.w3.org/2000/svg',D=document.documentElement;D.classList.add('js');
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e},cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const COL=['#1C5FC4','#0B7F73','#D98200','#C63D2F'],NM=['Engineering','Security','Vendors','Training'],CT=['#1C5FC4','#0B7F73','#8F5300','#C63D2F'];
const LN=[[[0,0],[.29,0],[.37,.74],[.58,.74],[.66,0],[1,0]],[[0,1],[1,1]],[[0,2],[.46,2],[.54,2.74],[.74,2.74],[.82,2],[1,2]],[[0,3],[1,3]]];
// for each line: where it gets blocked, and the detour around it
const BL=[{k:[.545,.74],pre:[[0,0],[.29,0]],de:[[.29,0],[.66,0]],suf:[[.66,0],[1,0]]},
{k:[.545,1],pre:[[0,1],[.40,1]],de:[[.40,1],[.445,1.42],[.575,1.42],[.62,1]],suf:[[.62,1],[1,1]]},
{k:[.31,2],pre:[[0,2],[.215,2]],de:[[.215,2],[.262,1.56],[.36,1.56],[.407,2]],suf:[[.407,2],[.46,2],[.54,2.74],[.74,2.74],[.82,2],[1,2]]},
{k:[.38,3],pre:[[0,3],[.28,3]],de:[[.28,3],[.325,3.42],[.44,3.42],[.485,3]],suf:[[.485,3],[1,3]]}];
const ST=[[0,[0,.14,.22,.78,.9]],[1,[0,.1,.32,.72,.86]],[2,[0,.12,.88]],[3,[0,.15,.24,.82,.92]]],IX=[[.475,.74,1],[.64,2.74,3],[.17,1,2]];
const svg=$('#map'),cap=$('#cap'),box=$('.mapbox');let V=false,W,H,M,L=[],T=[],blk=2,t0=0,clock=0,last=0,raf=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,phase=-1,auto=true;
const path=(pts)=>{const p=pts.map(M);let d=`M${p[0]}`;const R=V?13:22;for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],c=p[i+1],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Math.min(R,l1/2,l2/2);d+=`L${b[0]-(b[0]-a[0])/l1*r} ${b[1]-(b[1]-a[1])/l1*r}Q${b} ${b[0]+(c[0]-b[0])/l2*r} ${b[1]+(c[1]-b[1])/l2*r}`}return d+`L${p[p.length-1]}`};
function draw(){V=innerWidth<760;W=V?360:1240;H=V?560:366;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';M=V?([u,l])=>[46+l*82,58+u*438]:([u,l])=>[168+u*(W-168-142),34+l*92];
 const sw=V?9:13;L=LN.map((p,i)=>mk('path',{d:path(p),stroke:COL[i],'stroke-width':sw,class:'ln'},svg));
 const g=mk('g',{id:'det'},svg);T.d=mk('path',{class:'det','stroke-width':sw,pathLength:1},g);T.gr=mk('path',{class:'grey','stroke-width':sw+1},g);T.x=mk('g',{class:'x'},svg);
 ST.forEach(([i,us])=>us.forEach(u=>{const [x,y]=M([u,i]);mk('circle',{cx:x,cy:y,r:V?6:8,class:'st',stroke:'#14212B'},svg)}));
 IX.forEach(([u,a,b])=>{const p=M([u,a]),q=M([u,b]);mk('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],class:'ix','stroke-width':V?20:26},svg);mk('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],class:'ix2','stroke-width':V?11:14},svg)});
 const a=M([1,0]),b=M([1,3]);mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:'ix','stroke-width':V?28:38},svg);T.end=mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:'ix2 term','stroke-width':V?16:23},svg);
 const tx=(s,x,y,o={})=>{const e=mk('text',{x,y,...o},svg);e.textContent=s;return e};
 if(V){NM.forEach((n,i)=>{const p=M([0,i]);tx(n,p[0],p[1]-24,{'text-anchor':'middle','font-size':14.5,'font-weight':750,fill:CT[i]})});tx('Launch',(a[0]+b[0])/2,a[1]+42,{'text-anchor':'middle','font-size':22,'font-weight':800})}
 else{NM.forEach((n,i)=>{const p=M([0,i]);tx(n,p[0]-26,p[1]+8,{'text-anchor':'end','font-size':23,'font-weight':750,fill:CT[i]})});tx('Launch',a[0]+30,(a[1]+b[1])/2+9,{'font-size':27,'font-weight':800})}
 T.t=NM.map((n,i)=>{const e=mk('g',{class:'tr'},svg),w=V?26:44,h=V?15:23;mk('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:h*.32,fill:COL[i],stroke:'#fff','stroke-width':V?2:3},e);for(let k=0;k<3;k++)mk('rect',{x:-w/2+w*(.14+k*.26),y:-h*.2,width:w*.18,height:h*.4,rx:1.5,fill:'#fff'},e);return e});
 setBlk(blk);frame(paused?12:clock)}
const len=pts=>{const p=mk('path',{d:path(pts)});return p};let R={};
function setBlk(i){blk=i;const b=BL[i],full=[...b.pre,...b.de.slice(1),...b.suf.slice(1)];R.p=mk('path',{d:path(full)});R.L=R.p.getTotalLength();R.s0=len(b.pre).getTotalLength();T.d.setAttribute('d',path(b.de));T.d.setAttribute('stroke',COL[i]);
 // greyed section between the two ends of the detour
 const a=b.de[0],z=b.de[b.de.length-1],seg=LN[i].filter(p=>p[0]>a[0]+.001&&p[0]<z[0]-.001);T.gr.setAttribute('d',path([a,...seg,z]));const [x,y]=M(b.k),r=V?11:16;T.x.innerHTML='';mk('circle',{cx:x,cy:y,r,fill:'#14212B',stroke:'#fff','stroke-width':3},T.x);mk('path',{d:`M${x-r*.42} ${y-r*.42}l${r*.84} ${r*.84}M${x+r*.42} ${y-r*.42}l${-r*.84} ${r*.84}`,stroke:'#fff','stroke-width':3.4,'stroke-linecap':'round'},T.x);
 $$('.pick button').forEach((q,k)=>q.setAttribute('aria-pressed',k===i))}
const place=(e,p,Lt,s)=>{s=cl(s,.5,Lt-.5);const a=p.getPointAtLength(s-.5),b=p.getPointAtLength(s+.5);e.setAttribute('transform',`translate(${(a.x+b.x)/2} ${(a.y+b.y)/2}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})`)};
const say=[()=>`Four projects, one plan. They all have to reach launch together.`,i=>`The ${NM[i].toLowerCase().replace('vendors','vendor')} project is blocked.`,i=>`I find it another route, and the other three keep moving.`,()=>`All four arrive on the date.`];
const A=.6,Z=11.2,END=15;
function frame(t){const stall=(()=>{const f=R.s0/R.L;return A+f*(Z-A)})(),go=Math.max(stall+2.6,6.4);
 L.forEach((p,i)=>{if(i===blk)return;const n=p.getTotalLength();place(T.t[i],p,n,n*cl((t-A)/(Z-A)))});
 const f0=R.s0-(V?16:26);let s=t<stall?f0*cl((t-A)/(stall-A)):t<go?f0:f0+(R.L-f0)*ez(cl((t-go)/(Z-go)));if(t<A)s=0;place(T.t[blk],R.p,R.L,s);
 const b=t>stall-.9,d=t>go-1.1;T.x.style.opacity=b?1:0;T.x.style.transform=b?'none':'scale(.3)';const [x,y]=M(BL[blk].k);T.x.style.transformOrigin=`${x}px ${y}px`;T.gr.style.opacity=b?1:0;T.d.style.strokeDashoffset=d?0:1.02;T.d.style.opacity=d?1:0;T.end.style.stroke=t>Z-.1?'#0B7F73':'#fff';
 const ph=t>Z-.1?3:d?2:b?1:0;if(ph+'.'+blk!==phase){phase=ph+'.'+blk;cap.textContent=say[ph](blk);cap.dataset.p=ph;cap.style.setProperty('--c',ph===1||ph===2?CT[blk]:ph===3?'#0B7F73':'#14212B')}}
function tick(n){raf=0;const dt=Math.min(.05,(n-last)/1000);last=n;if(!paused){clock+=dt;if(clock>END){clock=0;if(auto)setBlk([2,0,3,1][([2,0,3,1].indexOf(blk)+1)%4])}frame(clock)}const r=box.getBoundingClientRect();if(!paused&&r.bottom>0&&r.top<innerHeight&&!document.hidden)go()}
function go(){if(!raf&&!paused)raf=requestAnimationFrame(n=>{if(n-last>200)last=n;tick(n)})}
$$('.pick button').forEach((b,i)=>b.onclick=()=>{auto=false;setBlk(i);if(paused){frame(12);return}const f=R.s0/R.L;clock=Math.max(0,A+f*(Z-A)-1.6);frame(clock);go()});
const pb=$('#pause'),lab=()=>pb.textContent=paused?'Play animation':'Pause animation';lab();pb.onclick=()=>{paused=!paused;lab();if(!paused&&clock===0)clock=0;go()};
// career map: my route between three industries, newest job at the top
const cm=$('#route'),ol=$('.jobs'),li=$$('.jobs>li'),TC=['#1C5FC4','#0B7F73','#D98200'];let rt,rl;
function route(){const w=cm.clientWidth,h=ol.offsetHeight;cm.setAttribute('viewBox',`0 0 ${w} ${h}`);cm.setAttribute('height',h);cm.innerHTML='';const X=k=>w*(k+.5)/3,s=innerWidth<760;[0,1,2].forEach(k=>mk('line',{x1:X(k),x2:X(k),y1:0,y2:h,stroke:TC[k],'stroke-width':s?5:8,opacity:.24},cm));
 const pt=li.map(e=>[X(+e.dataset.k),e.offsetTop+(s?18:30)]);let d=`M${pt[0]}`;for(let i=1;i<pt.length;i++){const a=pt[i-1],b=pt[i],dx=b[0]-a[0],q=Math.abs(dx),r=q?Math.min(s?8:16,q/2):0,y=(a[1]+b[1])/2-q/2,g=Math.sign(dx);if(!q){d+=`L${b}`;continue}d+=`L${a[0]} ${y-r}Q${a[0]} ${y} ${a[0]+g*r*.7} ${y+r*.7}L${b[0]-g*r*.7} ${y+q-r*.7}Q${b[0]} ${y+q} ${b[0]} ${y+q+r}L${b}`}
 rt=mk('path',{d,class:'rt','stroke-width':s?8:13},cm);rl=rt.getTotalLength();rt.style.strokeDasharray=rl;pt.forEach((p,i)=>mk('circle',{cx:p[0],cy:p[1],r:s?8:13,class:'rs',stroke:TC[+li[i].dataset.k],'stroke-width':s?5:7},cm));scroll()}
function scroll(){if(!rt)return;const r=ol.getBoundingClientRect(),f=paused&&matchMedia('(prefers-reduced-motion: reduce)').matches?1:cl((innerHeight*.72-r.top)/r.height);rt.style.strokeDashoffset=rl*(1-f);go()}
addEventListener('scroll',scroll,{passive:true});let rw=0;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;draw();route()}});document.addEventListener('visibilitychange',go);
rw=innerWidth;draw();route();addEventListener('load',route);if(document.fonts)document.fonts.ready.then(route);go();window.__t={set:(t,b)=>{paused=true;if(b!=null)setBlk(b);clock=t;frame(t)}}})();
