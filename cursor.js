// CustomCursor: robotic end-effector. CustomCursor() returns destroy().
function CustomCursor(){
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return()=>{};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement,ac=new AbortController(),on=(t,e,f)=>t.addEventListener(e,f,{signal:ac.signal,passive:true});
const css=document.createElement("style");css.textContent=`html.rc,html.rc *:not(input,textarea){cursor:none!important}
.rcur,.rcur i,.rip{position:fixed;left:0;top:0;pointer-events:none;z-index:99}.rcur{display:none}.rcur.on{display:block}
.rcur svg{position:fixed;left:-35px;top:-35px;width:70px;height:70px;overflow:visible;filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 var(--gl,5px) #3b7bff)}
.rcur .edge{fill:#070b2688;stroke:url(#rg);stroke-width:5;stroke-linejoin:bevel;stroke-dasharray:60 4;animation:rdash 2s linear infinite}
.rcur .thin{fill:none;stroke:#b7c4ff99;stroke-width:1.5}.rcur .node{fill:#141c3d;stroke:#dbe4ff;stroke-width:2.5;transition:translate .25s}
.rcur .hud{fill:none;stroke:#8b5cf6;stroke-width:2;opacity:0;transition:.3s;scale:1.35}.rcur .scan{stroke:#35e0ee;stroke-width:2;opacity:0}
.rcur text{font:800 15px Orbitron,sans-serif;fill:#fff;text-anchor:middle;opacity:0}
.rcur i{width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#8ff6ff;box-shadow:0 0 8px 2px #3b7bff}.rcur i.t{width:4px;height:4px;margin:-2px;background:#8b5cf6}
.rcur.hot{--gl:11px}.hot .edge{fill:#070b2622}.rcur.hot .thin{opacity:.35}.hot .hud{opacity:1;scale:1}.hot i.c{animation:rpulse .7s infinite}.hot .node{animation:rjoint .9s infinite alternate}
.rcur.nav .edge{stroke:#35e0ee}.view text{opacity:1}.view i.c{opacity:0}.view .scan{opacity:.9;animation:rscan 1.2s ease-in-out infinite alternate}
.down .n1{translate:0 -10px}.down .n2{translate:9px 6px}.down .n3{translate:-9px 6px}.down i.c{box-shadow:0 0 22px 10px #3b7bff}
.rip{width:70px;height:70px;margin:-35px}
@keyframes rdash{to{stroke-dashoffset:-64}}@keyframes rpulse{50%{box-shadow:0 0 16px 8px #3b7bff}}@keyframes rjoint{to{stroke:#35e0ee;stroke-width:4.5}}@keyframes rscan{from{translate:0 -28px}to{translate:0 18px}}
@media(prefers-reduced-motion:reduce){.rcur *{animation:none!important;transition:none!important}}`;
const el=document.createElement("div");el.className="rcur";el.setAttribute("aria-hidden","true");
const tri="M-5-41L5-41L41 18L36 26L-36 26L-41 18Z";
el.innerHTML=`<i class="t"></i>`.repeat(6)+`<svg viewBox="-50 -50 100 100"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35e0ee"/><stop offset=".6" stop-color="#3b7bff"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
<path class="edge" d="${tri}"/><path class="thin" d="M0-30L26 16H-26ZM0-41V-16M36 22L14 8M-36 22L-14 8M-18 16v-6h-6M18 16v-6h6"/>
<path class="hud" d="M-12-48H0H12M50 14L44 34L32 36M-50 14L-44 34L-32 36"/><path class="scan" d="M-22 0H22"/>
<circle class="node n1" cy="-42" r="6"/><circle class="node n2" cx="38" cy="22" r="6"/><circle class="node n3" cx="-38" cy="22" r="6"/><text y="10">VIEW</text></svg><i class="c"></i>`;
document.head.append(css);document.body.append(el);
const svg=el.querySelector("svg"),core=el.querySelector(".c"),trail=[...el.querySelectorAll(".t")].map(e=>({e,x:0,y:0}));
let x=0,y=0,cx=0,cy=0,s=.45,rot=0,raf=0,target=null,boost=0;
const place=(e,a,b)=>e.style.transform=`translate(${a}px,${b}px)`;
function frame(now){
const host=document.querySelector("dialog[open]")||document.body;if(el.parentNode!==host)host.append(el); // stay above modals
let tx=x,ty=y;if(target&&el.classList.contains("nav")){const r=target.getBoundingClientRect();tx+=(r.left+r.width/2-x)*.3;ty+=(r.top+r.height/2-y)*.3}
const k=calm?1:.35,vx=tx-cx,vy=ty-cy;cx+=vx*k;cy+=vy*k;
const size=now<boost?1:el.classList.contains("view")?.92:el.classList.contains("hot")?.8:.45;s+=(size-s)*(calm?1:.2);
rot+=((calm?0:Math.max(-35,Math.min(35,vx*1.1)))-rot)*.15;const tilt=v=>calm?0:Math.max(-30,Math.min(30,v));
svg.style.transform=`translate(${cx}px,${cy}px) perspective(200px) rotateX(${tilt(-vy)}deg) rotateY(${tilt(vx)}deg) rotate(${el.classList.contains("view")?0:rot}deg) scale(${s})`;
place(core,x,y);let px=x,py=y;trail.forEach((p,i)=>{p.x+=(px-p.x)*.4;p.y+=(py-p.y)*.4;px=p.x;py=p.y;place(p.e,p.x,p.y);p.e.style.opacity=calm?0:Math.min(.7,Math.hypot(x-p.x,y-p.y)/25)*(1-i/7)});
raf=requestAnimationFrame(frame)}
const hide=()=>{el.classList.remove("on","down");root.classList.remove("rc");cancelAnimationFrame(raf);raf=0};
const state=t=>{const field=t.closest("input,textarea"),link=t.closest("nav a,#fn a"),btn=t.closest("a,button,#burger"),card=t.closest("#pg .card");
target=link||btn;el.style.visibility=field?"hidden":"";el.classList.toggle("nav",!!link);el.classList.toggle("hot",!!(btn||card));el.classList.toggle("view",!!card&&!btn)};
on(document,"pointermove",e=>{if(e.pointerType!=="mouse")return hide();x=e.clientX;y=e.clientY;if(!raf){cx=x;cy=y;trail.forEach(p=>{p.x=x;p.y=y});el.classList.add("on");root.classList.add("rc");state(e.target);raf=requestAnimationFrame(frame)}});
on(document,"pointerover",e=>{if(e.pointerType==="mouse")state(e.target)});
on(document,"scroll",()=>{if(raf){const t=document.elementFromPoint(x,y);if(t)state(t)}});
on(document,"pointerdown",e=>{if(e.pointerType!=="mouse")return hide();el.classList.add("down");boost=performance.now()+180;if(calm)return;
const r=document.createElement("div");r.className="rip";r.innerHTML=`<svg viewBox="-50 -50 100 100"><path d="${tri}" fill="none" stroke="#35e0ee" stroke-width="3"/></svg>`;r.style.translate=`${e.clientX}px ${e.clientY}px`;(el.parentNode).append(r);
r.animate([{scale:.4,opacity:1},{scale:2,opacity:0}],{duration:500,easing:"ease-out"}).onfinish=()=>r.remove()});
on(window,"pointerup",()=>el.classList.remove("down"));on(root,"mouseleave",hide);on(window,"blur",hide);
return()=>{hide();ac.abort();el.remove();css.remove()}}
CustomCursor();
