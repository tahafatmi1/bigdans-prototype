/* Motion layer. transform/opacity only; IntersectionObserver lazy-init; respects prefers-reduced-motion and the global "Animations" setting.
   Theme build: same behaviours, GSAP+ScrollTrigger lazy-loaded for the pinned rail and split text. */
window.Motion=(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const off=()=>document.documentElement.classList.contains('no-anim')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches&&innerWidth>980;
function io(sel,cb,opt={threshold:.15}){const o=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){cb(e.target);o.unobserve(e.target)}}),opt);$$(sel).forEach(el=>o.observe(el))}
function split(){ $$('[data-split]').forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;const t=el.textContent;el.setAttribute('aria-label',t);el.textContent='';
  t.split(' ').forEach((w,wi,arr)=>{const word=document.createElement('span');word.setAttribute('aria-hidden','true');word.style.cssText='display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em';
    [...w].forEach((c,i)=>{const s=document.createElement('i');s.textContent=c;s.style.cssText=`display:inline-block;font-style:normal;transform:translateY(${off()?0:108}%);transition:transform .9s var(--ease-out) ${(wi*7+i)*40+200}ms`;word.appendChild(s)});
    el.appendChild(word);if(wi<arr.length-1)el.appendChild(document.createTextNode(' '))});
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('i',el).forEach(s=>s.style.transform='none')))})}
function reveal(){io('[data-reveal],.sh',el=>el.classList.add('in'),{threshold:.12})}
function counts(){io('[data-count]',el=>{const to=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,suf=el.dataset.suffix||'';
  if(off()){el.textContent=to.toFixed(dec)+suf;return}const t0=performance.now(),d=1400;
  (function f(t){const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)})(t0)})}
function marquee(){const rows=$$('.rib .band');if(!rows.length)return;
  rows.forEach((b,i)=>{const t=$('.track',b);t.innerHTML+=t.innerHTML+t.innerHTML;b._x=0;b._dir=i%2?1:-1});
  let last=scrollY,vel=0,run=true;
  new IntersectionObserver(es=>run=es[0].isIntersecting).observe(rows[0].parentNode);
  (function tick(){if(run){const dy=scrollY-last;last=scrollY;vel+=(Math.abs(dy)-vel)*.1;
    rows.forEach(b=>{const t=$('.track',b),w=t.scrollWidth/3;b._x+=b._dir*(off()?0:(.7+Math.min(vel,60)*.12));if(b._x<=-w)b._x+=w;if(b._x>=0)b._x-=w;t.style.transform=`translateX(${b._x}px)`})}requestAnimationFrame(tick)})()}
function magnetic(){if(!fine)return;$$('[data-magnetic]').forEach(b=>{b.addEventListener('mousemove',e=>{if(off())return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})}
function tilt(){if(!fine)return;document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('[data-tilt]');if(!c||off())return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.transform=`perspective(900px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*7}deg) translateY(-4px)`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
  document.addEventListener('mouseout',e=>{const c=e.target.closest&&e.target.closest('[data-tilt]');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
function parallax(){const els=$$('[data-parallax]');if(!els.length)return;let tick=false;
  const f=()=>{tick=false;if(off())return;els.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translate3d(0,${p*-parseFloat(el.dataset.parallax)}px,0)`})};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(f)}},{passive:true});f()}
function mouseParallax(){if(!fine)return;const els=$$('[data-mouse]');addEventListener('mousemove',e=>{if(off())return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;els.forEach(el=>{const k=parseFloat(el.dataset.mouse);el.style.setProperty('--ry',(-10+x*k*2)+'deg');el.style.setProperty('--rx',(4-y*k*1.4)+'deg');el.style.setProperty('--tx',x*k*-1.4+'px');el.style.setProperty('--ty',y*k*-1.4+'px')})})}
function tabs(){$$('[data-tabs]').forEach(t=>{const tabs=$$('[role=tab]',t),panels=$$('[role=tabpanel]',t);
  const sel=i=>{tabs.forEach((x,j)=>{x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1});panels.forEach((p,j)=>p.hidden=j!==i)};
  tabs.forEach((x,i)=>{x.onclick=()=>sel(i);x.onkeydown=e=>{if(e.key==='ArrowRight')sel((i+1)%tabs.length),tabs[(i+1)%tabs.length].focus();if(e.key==='ArrowLeft')sel((i+tabs.length-1)%tabs.length),tabs[(i+tabs.length-1)%tabs.length].focus()}});sel(0)})}
function countdown(){$$('[data-countdown]').forEach(el=>{const end=new Date(el.dataset.countdown).getTime();const draw=()=>{let s=Math.max(0,(end-Date.now())/1000|0);const v=[s/86400|0,s%86400/3600|0,s%3600/60|0,s%60];$$('b',el).forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))};draw();setInterval(draw,1000)})}
function cursor(){const c=$('#cursor');if(!fine||!c)return;
  addEventListener('mousemove',e=>{c.style.opacity=1;c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';const t=e.target.closest&&e.target.closest('[data-cursor]');c.classList.toggle('big',!!t);c.textContent=t?t.dataset.cursor:''});}
/* video-media: bg autoplay when in view, inline play, lightbox */
function video(){
  $$('video[data-bg]').forEach(v=>{const vm=v.closest('.vm'),pb=$('[data-pause]',vm);let paused=false;
    new IntersectionObserver(es=>{const inV=es[0].isIntersecting;if(inV&&!paused&&!off())v.play().catch(()=>{});else v.pause()}).observe(v);
    pb&&(pb.onclick=e=>{e.stopPropagation();paused=!paused;paused?v.pause():v.play();pb.textContent=paused?'▶':'❚❚';pb.setAttribute('aria-label',paused?'Play background video':'Pause background video')});
    if(off()){v.removeAttribute('autoplay');pb&&(pb.hidden=true)}});
  $$('[data-vm]').forEach(vm=>{if($('video[data-bg]',vm)&&vm.dataset.mode==='background')return;
    const act=e=>{if(e.target.closest('[data-pause]'))return;const src=vm.dataset.src;
      if(vm.dataset.mode==='lightbox'||!src){openLightbox(vm,src);return}
      vm.innerHTML=`<video src="${src}" controls autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>`};
    vm.addEventListener('click',act);vm.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}})})}
function openLightbox(vm,src){let m=$('#vm-modal');if(!m){document.body.insertAdjacentHTML('beforeend','<div class="modal" id="vm-modal" role="dialog" aria-modal="true" aria-label="Video"><div class="box" style="padding:12px;width:min(960px,100%)"><button class="btn btn-icon" style="position:absolute;right:16px;top:16px;z-index:3" data-x aria-label="Close video">✕</button><div id="vm-body"></div></div></div>');m=$('#vm-modal');m.onclick=e=>{if(e.target===m||e.target.closest('[data-x]'))close()}}
  const close=()=>{m.classList.remove('on');$('#vm-body').innerHTML=''};
  const ph=$('.ph small',vm);$('#vm-body').innerHTML=src?`<video src="${src}" controls autoplay playsinline style="width:100%;border-radius:12px"></video>`:`<div class="vm" data-ratio="16:9" style="cursor:default"><div class="ph"><small>${ph?ph.textContent:'VIDEO placeholder'}</small><small>Replace with the final footage in the theme editor.</small></div></div>`;
  m.classList.add('on');addEventListener('keydown',e=>{if(e.key==='Escape')close()},{once:true})}
function pinRail(){const s=$('[data-pin]');if(!s||!fine)return;const track=$('.rail',s);
  const set=()=>{if(off()){s.style.height='';return}s.style.height=(track.scrollWidth-innerWidth+innerHeight*.9)+'px'};set();addEventListener('resize',set);
  const f=()=>{if(off())return;const r=s.getBoundingClientRect(),max=track.scrollWidth-innerWidth+80,p=Math.min(1,Math.max(0,-r.top/(s.offsetHeight-innerHeight)));track.style.transform=`translateX(${-p*max}px)`};
  addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f();
  if(off())s.querySelector('.rail-wrap').style.position='static'}
function stickyAtc(){const t=$('[data-atc-main]'),bar=$('#sticky-atc');if(!t||!bar)return;new IntersectionObserver(es=>bar.classList.toggle('on',!es[0].isIntersecting&&es[0].boundingClientRect.top<0)).observe(t)}
function init(){split();reveal();counts();marquee();magnetic();tilt();parallax();mouseParallax();tabs();countdown();cursor();video();pinRail();stickyAtc()}
return {init,split,reveal,counts,tabs,countdown,video,off};
})();
