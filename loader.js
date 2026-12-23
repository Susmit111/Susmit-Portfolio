(()=>{const L=document.getElementById("load"),root=document.documentElement,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,T=5000;
root.classList.add("loading");
const lock=v=>document.querySelectorAll("nav,main,footer").forEach(e=>e.inert=v);let done=false,raf;
document.addEventListener("DOMContentLoaded",()=>{if(!done)lock(true)});
let i=0;L.querySelector(".ln").innerHTML="SUSMIT JOON".split(" ").map(w=>"<span>"+[...w].map(ch=>`<em style="--i:${i};--x:${Math.random()*300-150}px;--y:${Math.random()*260-130}px;--r:${Math.random()*180-90}deg">${ch}</em>`+(i++,"")).join("")+"</span>").join(" ");
const cv=L.querySelector("canvas"),c=cv.getContext("2d"),pct=L.querySelector("b"),bar=L.querySelector(".lb span"),st=L.querySelector(".ls");
const dots=Array.from({length:innerWidth<700?45:110},(_,k)=>[Math.random(),Math.random(),Math.random()*1.8+.4,k%2?"#3b7bff":"#a26bff"]);
const t0=performance.now();
const tick=now=>{const t=now-t0,p=Math.min(1,t/4700),n=Math.floor(p*100);pct.textContent=n+"%";bar.style.transform=`scaleX(${p})`;
if(p==1&&!L.classList.contains("ready")){L.classList.add("ready");st.textContent="SYSTEM READY"}
const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}c.clearRect(0,0,w,h);
dots.forEach(([x,y,r,col])=>{c.fillStyle=col;c.globalAlpha=.7;c.beginPath();c.arc(x*w,((y-(calm?0:t/22000*r))%1+1)%1*h,r,0,7);c.fill()});
if(!done)raf=requestAnimationFrame(tick)};
raf=requestAnimationFrame(tick);
setTimeout(()=>{tick(performance.now());done=true;cancelAnimationFrame(raf);L.classList.add("out");root.classList.remove("loading");lock(false);setTimeout(()=>L.remove(),calm?0:800)},T)})();
