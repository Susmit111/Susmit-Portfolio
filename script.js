// EDIT YOUR DETAILS HERE
const C={name:"Susmit",initials:"S",photo:"",email:"sahiljoon1628@gmail.com",
links:{LinkedIn:"https://www.linkedin.com/in/susmit-joon-581204346",GitHub:"https://github.com/Susmit111"},
stats:["3rd|year of B.Tech","2|internships","3|certificates","Always|learning"],
skills:{"Frontend & Programming":"HTML5:Page structure;CSS3:Layout and style;JavaScript:ES6+ interactivity;TypeScript:Typed JavaScript;React.js:Component interfaces;Tailwind CSS:Utility-first styling;Bootstrap:Responsive components;C/C++:Programming;Python:Scripting and AI work",
"Robotics & Automation":"Arduino:Microcontroller prototyping;Sensors & Actuators:Sensing and motion;Robot Programming:Defining robot behaviour;Industrial Robotics:Robots in production;Automation Systems:Controlled processes;Embedded Systems:Software on hardware;SolidWorks:CAD design",
Technologies:"AI:Intelligent behaviour;IoT:Connected devices;ML Fundamentals:Learning from data;MERN Stack:Full-stack web;Git & GitHub:Version control",
"Design & Creative":"Figma:Interface design;Canva:Visual content;Graphic Design:Posters and branding;Responsive Design:Layouts for every screen;Cross-Browser:Consistent across browsers;3D Visualization:Presenting ideas in space"},
projects:[["Hand Gesture Controlled Robotic Arm (6 DOF)","A robotic arm controlled through hand gestures using sensors and embedded electronics.","Arduino, Sensors, Embedded electronics","Built during my AICTE summer internship (Jun – Jul 2026). Real-time sensor inputs are translated into precise mechanical actuation."],
["STEM Shiksha: Integrated Learning Platform","An educational platform designed to make STEM learning interactive through simulations, gamification, and multilingual accessibility.","HTML, CSS, JavaScript, REST API, Gamification","An interactive dashboard that fetches and displays real-time data with clear error and loading states, built from reusable UI components with smooth CSS transitions."],
["Netflix Clone","A fully responsive web app with dynamic filtering, interactive navigation and dark/light mode.","React, Tailwind CSS","High-contrast, mobile-first layouts focused on accessibility, with reduced layout shifts across screen sizes."]].map((p,i)=>({t:p[0],d:p[1],tags:p[2],more:p[3]||"",image:"",github:["","https://github.com/Susmit111/Integrated-learning-platform-STEM-SHIKSHA/tree/main","https://github.com/Susmit111/Netflix-Clone-/tree/main"][i],demo:""})),
xp:[["Robotics & Embedded Systems Summer Intern, AICTE","Six-week internship at AICTE IDEA Lab, GGSIPU. Designed and programmed a 6-DOF hand-gesture-controlled robotic arm with Arduino. Project mentor: Dr. Sourabh Anand.","22 June – 31 July 2026"],["Full Stack Web Development Intern, SmartED Innovations","Built responsive React interfaces, integrated backend APIs, fixed UI issues and joined agile code reviews.","Jun – Jul 2025"],["Graphic Design & Event Branding","Posters, branding assets and digital schedules for college festivals and technical society events."],["Samsung Innovation Campus: AI","Completed the Artificial Intelligence training program."],["Abhedya, Cybersecurity Club","Joint Secretary. Coordination, event planning, teamwork and organizational activities."],["Technical & Creative Activities","Engineering projects, technical events and creative initiatives."]],
edu:[["USAR, GGSIPU East Delhi Campus","B.Tech, Automation & Robotics. 2024 – 2028."]],
services:[["⬢","Robotics & Automation","Sensing, control and motion brought together."],["◎","Artificial Intelligence","Exploring intelligent solutions to real problems."],["▣","Web Development","Responsive apps with React and the MERN stack."],["◈","Creative Technology","Design and 3D that make ideas tangible."]]};
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const toast=m=>{const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(t.h);t.h=setTimeout(()=>t.style.display="none",4000)};
const link=(u,l)=>u?`<a class="btn" href="${u}" target="_blank" rel="noopener">${l}</a>`:`<button type="button" data-miss="${l}">${l}</button>`;
all("[data-n]").forEach(e=>e.textContent=C.name);
$("#photo").innerHTML=C.photo?`<img src="${C.photo}" alt="${C.name}" >`:C.initials;
const secs=["home","about","skills","projects","experience","certificates","contact"],nav=secs.map(s=>`<a href="#${s}">${s[0].toUpperCase()+s.slice(1)}</a>`).join("");
$("#menu").innerHTML=$("#fn").innerHTML=nav;
$("#burger").onclick=()=>$("#menu").classList.toggle("open");$("#menu").onclick=()=>$("#menu").classList.remove("open");
all("[data-s]").forEach(e=>e.innerHTML=link(C.email&&"mailto:"+C.email,"Email")+Object.entries(C.links).map(([k,v])=>link(v,k)).join(""));
const card=(h,p,i="")=>`<article class="card rv">${i&&`<h2 style="color:var(--c)">${i}</h2>`}<h3>${h}</h3><p>${p}</p></article>`;
$("#stats").innerHTML=C.stats.map(s=>card(...s.split("|"))).join("");
$("#xp").innerHTML=C.xp.map(x=>card(x[0],x[1]+(x[2]?"<br><small>"+x[2]+"</small>":""))).join("");
$("#edu").innerHTML=C.edu.map(x=>card(...x)).join("");$("#sv").innerHTML=C.services.map(x=>card(x[1],x[2],x[0])).join("");
const certs=[["cert-aicte","Summer Internship 2026","AICTE IDEA Lab, GGSIPU. 31 July 2026."],["cert-intern","Full Stack Web Development Internship","SmartED Innovations. 6 July 2025."],["cert-course","Full Stack Web Development Course","SmartED Innovations. 6 July 2025."]];
$("#certs").innerHTML=certs.map(([f,t,d])=>`<article class="card rv"><img class="art" src="${f}.jpg" alt="${t} certificate" style="object-fit:contain"><h3>${t}</h3><p>${d}</p><div class="row"><button data-c="${f}">View certificate</button></div></article>`).join("");
const art=(i,p)=>p.image?`<img class="art" src="${p.image}" alt="${p.t}" style="object-fit:cover">`:`<svg class="art" viewBox="0 0 300 170" fill="none" stroke="#35e0ee" stroke-width="4" aria-hidden="true" style="background:#3b7bff1c">${["<path d='M70 145h70M105 145V105l55-50 55 25'/><circle cx='105' cy='105' r='9'/><circle cx='160' cy='55' r='9'/><path d='M235 70l-20 10 8 20'/>","<path d='M60 85l60-50 60 50v60H60zM195 145V55h50v90'/>","<circle cx='150' cy='85' r='22'/><ellipse cx='150' cy='85' rx='90' ry='30'/><ellipse cx='150' cy='85' rx='30' ry='75'/>","<path d='M80 30h140M80 145h140M90 30l120 58L90 145M210 30L90 88l120 57'/>"][i%4]}</svg>`;
$("#pg").innerHTML=C.projects.map((p,i)=>`<article class="card rv">${art(i,p)}<h3>${p.t}</h3><p>${p.d}</p><p style="color:var(--v)">${p.tags}</p><div class="row"><button class="p" data-p="${i}">View project</button>${i?link(p.github,"GitHub"):""}</div></article>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=$("#dlg");
if(b.dataset.miss)toast(b.dataset.miss+" link not added yet.");
if(b.dataset.p){const p=C.projects[b.dataset.p];d.innerHTML=art(+b.dataset.p,p)+`<h2>${p.t}</h2><p>${p.d}</p><p>${p.more}</p><p style="color:var(--c)">${p.tags}</p><div class="row"><button data-close="1">Close</button></div>`;d.showModal()}
if(b.dataset.c){d.innerHTML=`<img src="${b.dataset.c}.jpg" alt="Certificate" style="width:100%"><div class="row"><button data-close="1">Close</button></div>`;d.showModal()}
if(b.dataset.close)d.close()});
$("#f").onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(!C.email)return toast("Not sent: no email address is set up on this site yet.");const a=document.createElement("a");a.href=`mailto:${C.email}?subject=${encodeURIComponent(v.s)}&body=${encodeURIComponent(v.m+"\n\n"+v.n+" · "+v.e)}`;a.click();toast("Finish sending in your email app. If it didn’t open, write to "+C.email)};
const tags=["Building intelligent systems.","Engineering the future.","Turning ideas into reality."];let k=0;$("#tag").textContent=tags[0];$("#tag").onanimationiteration=()=>$("#tag").textContent=tags[++k%3];
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add("in")));all(".rv").forEach(e=>io.observe(e));
const spy=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&all("#menu a").forEach(l=>l.classList.toggle("on",l.hash=="#"+x.target.id))),{rootMargin:"-45% 0px -50%"});all("section").forEach(s=>spy.observe(s));
let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(e.pointerType=="mouse"){$("#glow").style.left=e.clientX+"px";$("#glow").style.top=e.clientY+"px"}});
all(".card,.btn").forEach(el=>{el.onpointermove=e=>{if(calm)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=el.classList.contains("btn")?`translate(${x*8}px,${y*8}px)`:`perspective(700px) rotateX(${-y*7}deg) rotateY(${x*7}deg)`};el.onpointerleave=()=>el.style.transform=""});
// Skill sphere
const S=$("#sphere"),cv=S.querySelector("canvas"),list=Object.entries(C.skills).flatMap(([g,s])=>s.split(";").map(x=>[g,...x.split(":")]));
let spin=0,hot=-1;const nodes=list.map(([g,nm,d],i)=>{const b=document.createElement("button");b.textContent=nm;S.append(b);b.onpointerenter=b.onfocus=b.onclick=()=>{hot=i;$("#info").innerHTML=`<h3>${nm}</h3><p style="color:var(--c)">${g}</p><p>${d}</p>`};b.onpointerleave=b.onblur=()=>hot=-1;return b});
function sphere(){const w=S.clientWidth,h=S.clientHeight,c=cv.getContext("2d");cv.width=w;cv.height=h;if(hot<0&&!calm)spin+=.003;
nodes.forEach((b,i)=>{const y=1-2*(i+.5)/nodes.length,r=Math.sqrt(1-y*y),a=i*2.4+spin,x=w/2+Math.cos(a)*r*w*.38,Y=h/2+y*h*.44,z=Math.sin(a)*r;
b.style.left=x+"px";b.style.top=Y+"px";b.style.opacity=.55+(z+1)*.22;b.style.zIndex=z>0?2:1;b.style.borderColor=i==hot?"#35e0ee":"";c.strokeStyle=i==hot?"#35e0ee":"#3b7bff33";c.beginPath();c.moveTo(w/2,h/2);c.lineTo(x,Y);c.stroke()});
const g=c.createRadialGradient(w/2,h/2,2,w/2,h/2,48);g.addColorStop(0,"#8b5cf6");g.addColorStop(1,"#8b5cf600");c.fillStyle=g;c.fillRect(0,0,w,h)}
// Robotic arm
let draw=()=>{};
try{const T=THREE,R=new T.WebGLRenderer({canvas:$("#gl"),antialias:true,alpha:true}),sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);
R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.shadowMap.enabled=true;sc.fog=new T.Fog(0x04060f,12,28);
const light=(col,i,x,y,z)=>{const l=new T.DirectionalLight(col,i);l.position.set(x,y,z);sc.add(l);return l};light(0xffffff,.8,3,8,5).castShadow=true;light(0x3b7bff,1.2,-6,3,2);light(0x8b5cf6,1.2,6,2,-4);sc.add(new T.AmbientLight(0x334477,.6));
const metal=new T.MeshStandardMaterial({color:0x8d99b8,metalness:.8,roughness:.3}),neon=new T.MeshBasicMaterial({color:0x35e0ee});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
const rig=new T.Group();sc.add(rig);add(rig,new T.CylinderGeometry(1,1.25,.5,32),metal,0,.25);add(rig,new T.TorusGeometry(1.05,.04,8,48),neon,0,.52).rotation.x=Math.PI/2;
const joint=(p,y,len,w)=>{const j=new T.Group();j.position.y=y;p.add(j);add(j,new T.CylinderGeometry(w,w,w*2.6,24),metal).rotation.x=Math.PI/2;add(j,new T.TorusGeometry(w*.65,.04,8,32),neon,0,0,w*1.32);add(j,new T.BoxGeometry(w,len,w),metal,0,len/2);add(j,new T.BoxGeometry(.05,len*.6,w+.02),neon,0,len/2);return j};
const a=joint(rig,.7,2,.42),b=joint(a,2,1.7,.34),h=joint(b,1.7,.6,.24);[-.22,.22].forEach(x=>add(h,new T.BoxGeometry(.1,.55,.18),neon,x,.8));add(h,new T.BoxGeometry(.55,.12,.25),metal,0,.55);
const floor=add(sc,new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.5}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;const grid=new T.GridHelper(40,40,0x3b7bff,0x17214a);sc.add(grid);
const pts=new Float32Array((innerWidth<700?150:600)*3).map((_,i)=>(Math.random()-.5)*(i%3==1?16:24));const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pts,3));const dust=new T.Points(pg,new T.PointsMaterial({color:0x7aa8ff,size:.04}));sc.add(dust);
const bits=[0,1,2,3,4,5].map(i=>add(sc,i%2?new T.OctahedronGeometry(.25):new T.TorusGeometry(.3,.02,6,6),new T.MeshBasicMaterial({color:i%2?0x8b5cf6:0x35e0ee,wireframe:true}),Math.cos(i)*4,2+i%3*1.3,Math.sin(i)*2));
let W=0;draw=t=>{const cvs=R.domElement,w=cvs.clientWidth,ht=cvs.clientHeight;if(w!=W){W=w;R.setSize(w,ht,false);cam.aspect=w/ht;cam.updateProjectionMatrix()}
const s=calm?0:t/1000,wide=w>900;rig.position.x=wide?2.6:0;rig.scale.setScalar(wide?1:.8);cvs.style.opacity=wide?1:.35;
rig.rotation.y=-.4+mx*1.4+Math.sin(s*.3)*.3;a.rotation.z=.45+Math.sin(s*.7)*.15+my*.3;b.rotation.z=-1.25+Math.sin(s*.9)*.2;h.rotation.z=-.7+Math.sin(s*1.3)*.25;h.rotation.y=s*.5;
bits.forEach((o,i)=>{o.rotation.x=o.rotation.y=s*.4+i});dust.rotation.y=s*.02;cam.position.set(mx*1.5,4.2-my,wide?10:11);cam.lookAt(0,2.4,0);R.render(sc,cam)}}catch(e){$("#gl").style.display="none"}
let seen={home:1,lab:0,skills:0};const vis=new IntersectionObserver(a=>a.forEach(x=>seen[x.target.id]=x.isIntersecting));vis.observe($("#lab"));vis.observe($("#home"));vis.observe($("#skills"));
// Front picture with electric reveal lens
const P=$("#pc"),me=new Image();me.src="me.webp";const bg=new Image();bg.src="bg.jpg";let lens=null,hide=0;
P.onpointermove=P.onpointerdown=e=>{const r=P.getBoundingClientRect();lens=[e.clientX-r.left,e.clientY-r.top];hide=0};
P.onpointerleave=P.onpointercancel=()=>lens=null;P.onpointerup=e=>{if(e.pointerType!="mouse")hide=performance.now()+1500};
function portrait(t){const w=P.clientWidth,h=P.clientHeight,d=Math.min(devicePixelRatio,1.5),c=P.getContext("2d");if(!me.width||!bg.width)return;
if(P.width!=Math.round(w*d)||P.height!=Math.round(h*d)){P.width=Math.round(w*d);P.height=Math.round(h*d)}c.setTransform(d,0,0,d,0,0);
const scene=(f,txt)=>{c.filter=f;const k=Math.max(w/bg.width,h/bg.height);c.drawImage(bg,(w-bg.width*k)/2,(h-bg.height*k)*.19,bg.width*k,bg.height*k);
if(txt){c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font=`800 100px Sora,sans-serif`;const fs=Math.min(w*.94*100/c.measureText("PORTFOLIO").width,h*.3);c.font=`800 ${fs}px Sora,sans-serif`;c.shadowColor="#3b7bff";c.shadowBlur=30;c.fillText("PORTFOLIO",w/2,h*.27);c.shadowBlur=0;c.textBaseline="alphabetic"}
const p=Math.min(h*.88/me.height,w*1.1/me.width);c.drawImage(me,(w-me.width*p)/2,h-me.height*p,me.width*p,me.height*p);c.filter="none"};
scene("none");
if(hide&&t>hide){lens=null;hide=0}if(!lens)return;
const [X,Y]=lens;
const R=Math.min(w,h)*.2,path=new Path2D();for(let i=0;i<=90;i++){const a=i/90*6.283,r=R+(i%90&&!calm?Math.sin(i*2.3+t/70)*5+Math.random()*7:0);path[i?"lineTo":"moveTo"](X+Math.cos(a)*r,Y+Math.sin(a)*r)}
c.save();c.clip(path);scene("grayscale(1) sepia(1) hue-rotate(330deg) saturate(5)",true);c.restore();
c.strokeStyle="#fff";c.lineWidth=2;c.shadowColor="#9fdcff";c.shadowBlur=18;c.stroke(path);c.shadowBlur=0}
(function loop(t=0){if(seen.lab)draw(t);if(seen.home)portrait(t);if(seen.skills)sphere();requestAnimationFrame(loop)})();
