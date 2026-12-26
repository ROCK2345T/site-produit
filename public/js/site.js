(() => {
"use strict";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
const survol=matchMedia("(hover:hover) and (pointer:fine)").matches;
const borne=(v,a,b)=>Math.max(a,Math.min(b,v));

// Boucle d'animation qui s'arrête quand l'élément sort de l'écran.
function boucle(el,pas){
  let id=0,avant=0;
  const tour=t=>{id=requestAnimationFrame(tour);const dt=Math.min((t-avant)/1000,.05);avant=t;pas(dt,t/1000)};
  new IntersectionObserver(([e])=>{
    if(e.isIntersecting&&!id){avant=performance.now();id=requestAnimationFrame(tour)}
    else if(!e.isIntersecting&&id){cancelAnimationFrame(id);id=0}
  }).observe(el);
}
function toile(c){
  const x=c.getContext("2d"),o={x,l:0,h:0};
  const taille=()=>{const d=Math.min(devicePixelRatio||1,2);o.l=c.clientWidth;o.h=c.clientHeight;c.width=o.l*d;c.height=o.h*d;x.setTransform(d,0,0,d,0,0);o.change&&o.change()};
  new ResizeObserver(taille).observe(c);taille();return o;
}

/* ---------- Badge : cordon en intégration de Verlet, badge en pendule ---------- */
(function(){
  const scene=$(".scene"),badge=$(".badge"),T=toile($("canvas",scene)),x=T.x;
  const N=12,texte="CHEICK N'DIAYE  •  DÉVELOPPEUR  •  ";
  let P=[],q,ancre,seg,D,ech=1,prise=null,torsion=0,vt=0,angle=0,reste=0;
  function place(entree){
    const mobile=innerWidth<=900;
    ech=mobile?borne(T.l/375,.86,1):borne(T.h/800,.8,1.04);
    ancre={x:mobile?T.l/2:Math.min(T.l*.77,T.l/2+380),y:-14};
    seg=(mobile?92:borne(T.h*.2,120,170))/N;D=240*ech;
    // À l'arrivée, le badge tombe de côté et se balance avant de se poser.
    const a=entree&&!calme?1.05:0,L=seg*N;
    P=Array.from({length:N+1},(_,i)=>{const r=seg*i,px=ancre.x+Math.sin(a)*r,py=ancre.y+Math.cos(a)*r;return{x:px,y:py,ox:px,oy:py,m:1}});
    P[0].m=0;
    const qx=ancre.x+Math.sin(a)*(L+D),qy=ancre.y+Math.cos(a)*(L+D);
    q={x:qx,y:qy,ox:qx,oy:qy,m:.06};
  }
  const lien=(a,b,d)=>{
    const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1e-4,w=a.m+b.m;if(!w)return;
    const k=(l-d)/l/w;a.x+=dx*k*a.m;a.y+=dy*k*a.m;b.x-=dx*k*b.m;b.y-=dy*k*b.m;
  };
  function physique(h,t){
    const vent=Math.sin(t*.9)*26+Math.sin(t*2.3)*10;
    for(const p of [...P.slice(1),q]){
      if(p===q&&prise)continue;
      const f=.9945,vx=(p.x-p.ox)*f,vy=(p.y-p.oy)*f;p.ox=p.x;p.oy=p.y;
      p.x+=vx+(p===q?vent:0)*h*h;p.y+=vy+2300*h*h;
    }
    if(prise){
      q.m=0;q.ox=q.x;q.oy=q.y;
      let cx=prise.x-prise.dx,cy=prise.y-prise.dy;
      const dx=cx-ancre.x,dy=cy-ancre.y,l=Math.hypot(dx,dy),mx=(seg*N+D)*1.02;
      if(l>mx){cx=ancre.x+dx/l*mx;cy=ancre.y+dy/l*mx}
      q.x+=(cx-q.x)*.22;q.y+=(cy-q.y)*.22;
    }else q.m=.06;
    for(let k=0;k<18;k++){for(let i=0;i<N;i++)lien(P[i],P[i+1],seg);lien(P[N],q,D)}
    const vx=(q.x-q.ox)/h;
    vt+=((borne(vx*.035,-34,34)+Math.sin(t*.7)*7-torsion)*60-vt*7)*h;torsion+=vt*h;
  }
  function courbe(){
    const s=[];
    for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(N,i+2)];
      for(let k=0;k<5;k++){const u=k/5,u2=u*u,u3=u2*u,f=n=>.5*(2*b[n]+(c[n]-a[n])*u+(2*a[n]-5*b[n]+4*c[n]-d[n])*u2+(3*b[n]-a[n]-3*c[n]+d[n])*u3);s.push([f("x"),f("y")])}}
    s.push([P[N].x,P[N].y]);return s;
  }
  function dessine(){
    const s=courbe(),e=30*ech;
    x.clearRect(0,0,T.l,T.h);x.lineJoin="round";x.lineCap="butt";
    const trait=(w,c)=>{x.beginPath();s.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineWidth=w;x.strokeStyle=c;x.stroke()};
    trait(e,"#ff4d1c");trait(e-4,"#1b1e2b");
    x.fillStyle="#f5f6fa";x.font=`600 ${12*ech}px "Geist Mono",monospace`;x.textAlign="center";x.textBaseline="middle";
    let n=0,vise=10,cumul=0;const avance=8.6*ech;
    for(let i=1;i<s.length;i++){
      const [ax,ay]=s[i-1],[bx,by]=s[i],l=Math.hypot(bx-ax,by-ay);
      while(l&&vise<=cumul+l){const u=(vise-cumul)/l;x.save();x.translate(ax+(bx-ax)*u,ay+(by-ay)*u);x.rotate(Math.atan2(by-ay,bx-ax));x.fillText(texte[n++%texte.length],0,0);x.restore();vise+=avance}
      cumul+=l;
    }
    const h=P[N];angle=Math.atan2(q.x-h.x,q.y-h.y);
    badge.style.transform=`translate3d(${h.x}px,${h.y}px,0) rotate(${-angle}rad) perspective(1000px) rotateY(${torsion}deg) scale(${ech})`;
    badge.style.setProperty("--ref",(50+torsion*3.2)+"%");
  }
  let larg=0;
  T.change=()=>{if(T.l<50)return;if(Math.abs(T.l-larg)>1||!q){const debut=!larg;larg=T.l;place(debut);dessine();badge.classList.add("pret")}};
  T.change();
  const local=e=>{const r=scene.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  if(calme)return;
  badge.addEventListener("pointerdown",e=>{if(e.button)return;const p=local(e);prise={...p,dx:p.x-q.x,dy:p.y-q.y};badge.setPointerCapture(e.pointerId);badge.classList.add("pris")});
  badge.addEventListener("pointermove",e=>{if(prise)Object.assign(prise,local(e))});
  const lache=()=>{prise=null;badge.classList.remove("pris")};
  ["pointerup","pointercancel","lostpointercapture"].forEach(n=>badge.addEventListener(n,lache));
  boucle(scene,(dt,t)=>{if(!q)return;reste+=dt;const h=1/120;while(reste>=h){physique(h,t);reste-=h}dessine()});
})();

/* ---------- Portrait : le code apparaît sous le curseur, avec des éclairs ---------- */
(function(){
  const el=$(".portrait"),T=toile($("canvas",el)),x=T.x;if(calme)return;
  let sx=.5,sy=.3,cx=.5,cy=.3,dedans=false,ray=0,eclairs=[],attente=0;
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();cx=(e.clientX-r.left)/r.width;cy=(e.clientY-r.top)/r.height;dedans=true});
  ["pointerleave","pointercancel"].forEach(n=>el.addEventListener(n,()=>{dedans=false}));
  function eclair(ax,ay,bx,by){
    let p=[[ax,ay],[bx,by]],e=Math.hypot(bx-ax,by-ay)*.22;
    for(let k=0;k<5;k++){const n=[p[0]];for(let i=1;i<p.length;i++){const [a,b]=[p[i-1],p[i]];n.push([(a[0]+b[0])/2+(Math.random()-.5)*e,(a[1]+b[1])/2+(Math.random()-.5)*e],b)}p=n;e*=.55}
    return p;
  }
  boucle(el,(dt,t)=>{
    const l=T.l/1.24,h=T.h/1.24,mx=T.l*.12/1.24,my=T.h*.12/1.24;
    if(!dedans){cx=.5+Math.sin(t*.7)*.24;cy=.36+Math.sin(t*1.1)*.2}
    sx+=(cx-sx)*Math.min(1,dt*9);sy+=(cy-sy)*Math.min(1,dt*9);
    ray+=((dedans?.3:.19)*l-ray)*Math.min(1,dt*6);
    el.style.setProperty("--x",sx*100+"%");el.style.setProperty("--y",sy*100+"%");el.style.setProperty("--ray",ray+"px");
    const px=mx+sx*l,py=my+sy*h;
    attente-=dt;
    if(attente<0){
      attente=dedans?.09+Math.random()*.1:.7+Math.random()*.9;
      const a=Math.random()*6.28,d=ray*(1+Math.random()*.7),bx=px+Math.cos(a)*d,by=py+Math.sin(a)*d,p=eclair(px+Math.cos(a)*ray*.45,py+Math.sin(a)*ray*.45,bx,by);
      eclairs.push({p,v:1});
      const m=p[p.length>>1],b=a+(Math.random()-.5)*1.8;eclairs.push({p:eclair(m[0],m[1],m[0]+Math.cos(b)*d*.4,m[1]+Math.sin(b)*d*.4),v:.8});
    }
    x.clearRect(0,0,T.l,T.h);x.globalCompositeOperation="lighter";x.lineJoin="round";
    eclairs=eclairs.filter(e=>(e.v-=dt*4)>0);
    for(const e of eclairs){x.beginPath();e.p.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));
      for(const [w,c,o] of [[7,"#ff4d1c",.22],[3,"#ff9a4d",.55],[1.2,"#fff3dc",1]]){x.globalAlpha=o*e.v;x.lineWidth=w;x.strokeStyle=c;x.stroke()}}
    x.globalAlpha=1;
  });
})();

/* ---------- Poussière en fond ---------- */
(function(){
  if(calme)return;
  const c=$("#poussiere"),T=toile(c),x=T.x;
  const g=Array.from({length:innerWidth<700?24:52},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.3,v:.004+Math.random()*.012,p:Math.random()*6}));
  boucle(c,(dt,t)=>{x.clearRect(0,0,T.l,T.h);for(const p of g){p.y-=p.v*dt;if(p.y<0)p.y=1;x.globalAlpha=.25+.3*Math.sin(t+p.p);x.fillStyle=p.p>4?"#ff9a4d":"#cfd6ea";x.beginPath();x.arc(p.x*T.l+Math.sin(t*.3+p.p)*12,p.y*T.h,p.r,0,7);x.fill()}});
})();

/* ---------- Rôles tapés à la machine ---------- */
(function(){
  if(calme)return;
  const el=$("#role"),mots=JSON.parse(el.dataset.mots);let m=0,n=mots[0].length,efface=true;
  const pas=()=>{n+=efface?-1:1;el.textContent=mots[m].slice(0,n);let d=efface?28:62;
    if(efface&&n===0){efface=false;m=(m+1)%mots.length;d=260}else if(!efface&&n===mots[m].length){efface=true;d=2200}setTimeout(pas,d)};
  setTimeout(pas,2400);
})();

/* ---------- Produits, études de cas, graphique ---------- */
const semaines=["19 oct","26 oct","2 nov","9 nov","16 nov","23 nov","30 nov","7 déc"];
// Commits par semaine ISO (S43 à S50, 2026), tirés de git log de chaque dépôt.
const series=[
 {n:"Samalid",c:"#ff4d1c",d:[0,0,0,0,56,18,16,0]},
 {n:"Relais",c:"#f5f6fa",d:[0,0,0,18,8,3,28,6]},
 {n:"Kanaga",c:"#5ee9b5",d:[0,0,0,0,2,0,2,2]},
 {n:"CRM en équipe",c:"#6f9dff",d:[18,8,2,0,12,18,0,0]},
 {n:"Apps mobiles",c:"#ffb45e",d:[0,0,0,0,0,0,94,0]}
];
const fleche='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const produits=[
 ["Samalid","samalid","ligne","En production","Des numéros qui passent et le bon décideur, pour les commerciaux B2B d'Afrique de l'Ouest. Paiement Wave et Orange Money.","<b>350+</b> tests · <b>10+</b> API · SEO programmatique","https://samalid.com","Voir le site"],
 ["Kanaga","kanaga","ligne","En ligne","Repère les arnaques et les usurpations de marque sur TikTok, vidéos en wolof comprises. Un rapport chaque matin.","<b>129</b> tests · règles puis IA · ≈ 0,21 $ par passage","https://getkanaga.com","Voir le site"],
 ["Relais","","interne","Usage interne","Prospection B2B par e-mail pilotée par un agent : collecte, rédaction encadrée, séquences, délivrabilité surveillée.","<b>261</b> tests · SPF, DKIM, DMARC · pause automatique","https://github.com/ROCK2345T/product-portfolio/blob/main/docs/06-relais.md","Lire l'étude de cas"],
 ["Karnet","karnet","equipe","En équipe","CRM mobile pour les commerçants de Dakar. Je livre les écrans et les parcours dans une équipe de trois.","<b>58</b> commits · une PR par tâche · maquette de 33 écrans","https://karnet.cheickstudio.com","Essayer le prototype"],
 ["Dossier prêt","dossierpret","","En test","Lit un dossier d'appel d'offres et prépare la réponse. Chaque citation est vérifiée par le code.","<b>125</b> tests · parcours 90/90 · plafond IA à vie"],
 ["Sous-titres Studio","soustitres","","En test","Sous-titres automatiques pour les vidéos, avec export MP4, sur le serveur ou directement sur l'appareil.","<b>90,2 %</b> de mots justes en moyenne · <b>68</b> tests"],
 ["Carnet de recettes","recettes","","En test","Une recette tapée ou prise en photo devient une fiche propre, à relire avant de l'enregistrer.","<b>91</b> tests · 19/20 sur le corpus d'essai"],
 ["Histoires du soir","histoires","","En test","Lecteur d'histoires pour enfants, hors ligne, avec minuterie et reprise là où on s'est arrêté.","<b>54</b> tests · e2e 35/35 · aucun serveur"],
 ["Rétro Pose","retropose","","En test","Appareil photo au rendu argentique, sans serveur et sans collecte de données.","<b>30</b> tests · Android natif"]
];
$("#produits").innerHTML=produits.map(([n,i,c,e,p,m,u,l],k)=>`<article class="carte produit monte" style="--d:${k%3*80}ms"><div class="vue">${i?`<img src="/img/produits/${i}.webp" alt="Écran d'accueil de ${n}" width="880" height="493" loading="lazy">`:'<div class="flux" aria-hidden="true"><span>Collecte</span><i></i><span>Rédaction</span><i></i><span>Envoi</span><i></i><span>Suivi</span></div>'}<span class="etat ${c}">${e}</span></div><div class="produit-t"><h3>${n}</h3><p>${p}</p><div class="mesure">${m}</div>${u?`<div class="voir"><a href="${u}">${l}<span class="saut"> : ${n}</span>${fleche}</a></div>`:""}</div></article>`).join("");
(function(){
  const NS="http://www.w3.org/2000/svg",svg=$("#graph"),L=48,R=812,H=10,B=262,max=150,larg=54,pas=(R-L)/8;
  const el=(t,a,txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;svg.append(e);return e};
  [0,50,100,150].forEach(v=>{const y=B-v/max*(B-H);el("line",{x1:L,x2:R,y1:y,y2:y,stroke:"#ffffff1f"});el("text",{x:L-12,y:y+5,"text-anchor":"end","font-size":14,fill:"#8b92a6"},v)});
  semaines.forEach((s,i)=>{let y=B;const x=L+i*pas+(pas-larg)/2;
    series.forEach(r=>{const v=r.d[i];if(!v)return;const h=v/max*(B-H);y-=h;const b=el("rect",{x,y,width:larg,height:Math.max(h-2,1),rx:3,fill:r.c});const t=document.createElementNS(NS,"title");t.textContent=`${r.n} : ${v} commits`;b.append(t)});
    el("text",{x:x+larg/2,y:y-8,"text-anchor":"middle","font-size":14,"font-weight":600,fill:"#f5f6fa"},series.reduce((a,r)=>a+r.d[i],0));
    el("text",{x:x+larg/2,y:B+26,"text-anchor":"middle","font-size":14,fill:"#8b92a6"},s)});
  $("#legende").innerHTML=series.map(r=>`<span><i style="background:${r.c}"></i>${r.n}</span>`).join("");
})();

/* ---------- Onglets ---------- */
const onglets=$$("[role=tab]");
const ouvre=b=>onglets.forEach(o=>{const oui=o===b;o.setAttribute("aria-selected",oui);o.tabIndex=oui?0:-1;$("#"+o.getAttribute("aria-controls")).hidden=!oui});
onglets.forEach((b,i)=>{b.onclick=()=>ouvre(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const s=onglets[(i+d+onglets.length)%onglets.length];ouvre(s);s.focus()}}});

/* ---------- Apparitions, compteurs, menu, inclinaison ---------- */
const nf=new Intl.NumberFormat("fr-FR");
const compte=el=>{const but=+el.dataset.n,s=el.dataset.s||"",t0=performance.now();const f=t=>{const u=Math.min(1,(t-t0)/1300);el.textContent=nf.format(Math.round(but*(1-(1-u)**3)))+s;if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const vus=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;vus.unobserve(e.target);e.target.classList.add("vu");const n=$("[data-n]",e.target);if(n&&!calme)compte(n)}),{rootMargin:"0px 0px -6% 0px"});
$$(".monte").forEach(e=>vus.observe(e));
const liens=$$(".nav a"),cibles=liens.map(a=>$(a.hash));
const actif=()=>{let k=0;cibles.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight*.45)k=i});if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)k=liens.length-1;liens.forEach((a,i)=>i===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))};
addEventListener("scroll",actif,{passive:true});actif();
if(survol&&!calme)$$(".carte:not(.graph)").forEach(c=>{
  c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*6+"deg");c.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*6+"deg")});
  c.addEventListener("pointerleave",()=>{c.style.setProperty("--ry","0deg");c.style.setProperty("--rx","0deg")});
});
$("#copier").onclick=async e=>{const b=e.currentTarget,s=$("span",b);try{await navigator.clipboard.writeText("cheick@cheickstudio.com");s.textContent="Adresse copiée"}catch{s.textContent="cheick@cheickstudio.com"}setTimeout(()=>s.textContent="Copier mon adresse",2500)};
})();
