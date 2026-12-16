/* App shell: header, mega menu, footer, cart drawer, age gate, toasts, shared renderers.
   Each block maps to a Shopify section/snippet (see docs/theme-mapping.md). */
(function(){
const D=window.BD, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2);
const RED=new Set(["article-protein-powder", "article-sleep-recovery", "article-training-log", "collection-hero-shelf", "goal-build-muscle", "goal-cut-shred", "goal-recovery", "goal-strength-power", "goal-womens", "gym-interior-wide", "hero-athlete-female", "hero-athlete-male-v2", "reel-coach-squat-rack", "reel-curls-mirror", "reel-scoop-tub", "reel-shake-mixing", "trainer-contest-prep-m", "trainer-fatloss-coach-f", "trainer-hypertrophy-m-alt", "trainer-nutrition-m", "trainer-powerlifting-m", "trainer-strength-coach-m", "trainer-womens-strength-f", "tub-bcaa", "tub-creatine", "tub-mass-gainer", "tub-pre-workout", "tub-whey-isolate"]);
const img=n=>`assets/img/${prefs.palette==='red'&&RED.has(n)?'red/':''}${n}.webp`;
const stars=r=>'★★★★★'.slice(0,Math.round(r))+'☆☆☆☆☆'.slice(0,5-Math.round(r));
const prod=s=>D.products.find(p=>p.slug===s);
const trainer=s=>D.trainers.find(t=>t.slug===s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const prefs=store.get('bd-prefs',{palette:'lime',anim:true});
{const q=new URLSearchParams(location.search).get('palette');if(q==='red'||q==='lime'){prefs.palette=q;store.set('bd-prefs',prefs)}}
function applyPrefs(){document.documentElement.dataset.palette=prefs.palette==='red'?'red':'';document.documentElement.classList.toggle('no-anim',!prefs.anim||matchMedia('(prefers-reduced-motion:reduce)').matches)}
applyPrefs();
/* fonts: prototype loads from Google. Theme build self-hosts woff2 in assets/ */
document.head.insertAdjacentHTML('beforeend','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;700;800&family=Big+Shoulders+Display:wght@800;900&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">');

/* ---------- cart ---------- */
let cart=store.get('bd-cart',[]);
const saveCart=()=>store.set('bd-cart',cart);
const cartQty=()=>cart.reduce((a,l)=>a+l.qty,0);
const cartTotal=()=>cart.reduce((a,l)=>a+l.price*l.qty,0);
function addToCart(slug,opts={},fromEl){
  const p=prod(slug);if(!p)return;
  if(p.restricted&&!store.get('bd-age21',false)){return ageGate(()=>addToCart(slug,opts,fromEl))}
  const size=opts.size||p.sizes[0][0],flavor=opts.flavor||p.flavors[0];
  const extra=(p.sizes.find(s=>s[0]===size)||[0,0])[1];
  const price=p.price+extra, key=[slug,size,flavor].join('|');
  const ex=cart.find(l=>l.key===key);
  if(ex)ex.qty+=opts.qty||1;else cart.push({key,slug,name:p.name,img:p.img,size,flavor,price,qty:opts.qty||1});
  saveCart();
  if(fromEl)fly(fromEl,p.img);
  setTimeout(()=>{renderCart();openDrawer('cart');bumpCount()},fromEl&&!document.documentElement.classList.contains('no-anim')?550:0);
}
function fly(el,image){
  if(document.documentElement.classList.contains('no-anim'))return;
  const t=$('#cart-btn');if(!t)return;const a=el.getBoundingClientRect(),b=t.getBoundingClientRect();
  const f=document.createElement('img');f.src=img(image);f.className='fly';f.alt='';
  f.style.left=a.left+a.width/2-28+'px';f.style.top=a.top+a.height/2-28+'px';document.body.appendChild(f);
  f.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(b.left-a.left)/2}px,${(b.top-a.top)/2-90}px) scale(.9)`,opacity:1,offset:.5},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(.2)`,opacity:.2}],{duration:600,easing:'cubic-bezier(.5,0,.5,1)'}).onfinish=()=>f.remove();
}
function bumpCount(){const c=$('.cart-count');if(!c)return;c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function renderCart(){
  const n=cartQty();$$('.cart-count').forEach(c=>c.textContent=n);
  const box=$('#cart-lines');if(!box)return;
  const th=D.store.shipThreshold,tot=cartTotal(),left=Math.max(0,th-tot);
  $('#ship-msg').innerHTML=tot>=th?'<b>You unlocked free US shipping.</b>':`Add <b>${money(left)}</b> more for free US shipping.`;
  requestAnimationFrame(()=>$('#ship-bar').style.width=Math.min(100,tot/th*100)+'%');
  box.innerHTML=cart.length?cart.map((l,i)=>`<div class="line"><img src="${img(l.img)}" alt=""><div><b>${l.name}</b><div class="muted" style="font-size:13px">${l.flavor} · ${l.size}</div><div class="qty"><button aria-label="Decrease quantity of ${l.name}" data-q="${i}" data-d="-1">−</button><span>${l.qty}</span><button aria-label="Increase quantity of ${l.name}" data-q="${i}" data-d="1">+</button></div></div><b>${money(l.price*l.qty)}</b></div>`).join(''):`<div class="empty"><p class="display" style="font-size:2rem;color:var(--text)">Your cart is empty</p><p style="margin:10px 0 20px">Start with the best sellers.</p><a class="btn btn-primary" href="shop.html">Shop supplements</a></div>`;
  $('#cart-sub').textContent=money(tot);$('#checkout').disabled=!cart.length;
}
function cartAdjust(i,d){const l=cart[i];if(!l)return;l.qty+=d;if(l.qty<1)cart.splice(i,1);saveCart();renderCart();window.App&&App.onCart&&App.onCart()}
/* ---------- drawers / modal / toast ---------- */
let lastFocus=null;
function openDrawer(id){const d=$('#'+id+'-drawer');lastFocus=document.activeElement;d.classList.add('on');$('#scrim').classList.add('on');d.removeAttribute('inert');(d.querySelector('button,a,input')||d).focus();document.body.style.overflow='hidden'}
function closeAll(){$$('.drawer.on').forEach(d=>{d.classList.remove('on');d.setAttribute('inert','')});$('#scrim').classList.remove('on');$$('.modal.on').forEach(m=>m.classList.remove('on'));document.body.style.overflow='';const lf=lastFocus;setTimeout(()=>lf&&lf.focus&&lf.focus(),30)}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600)}
function ageGate(cb){const m=$('#age-modal');lastFocus=document.activeElement;m.classList.add('on');$('#age-yes').focus();m._cb=cb}
/* ---------- renderers (shared) ---------- */
function productCard(p,opts={}){
  const badge=p.badge?`<span class="badge ${p.badge.includes('%')?'hot':''}">${p.badge}</span>`:(p.restricted?'<span class="badge ghost">21+</span>':'');
  return `<article class="card pcard" data-tilt data-slug="${p.slug}">
   <a class="media" href="product.html?p=${p.slug}" aria-label="${p.name}">${badge}<img src="${img(p.img)}" alt="${p.name}, ${p.brand}" loading="lazy">${p.img2!==p.img?`<img class="i2" src="${img(p.img2)}" alt="" loading="lazy">`:''}<span class="shine"></span></a>
   <div class="body"><div class="meta"><span class="cat">${p.cat}</span><span class="stars" title="Sample rating" aria-label="Rated ${p.rating} out of 5 (sample)">${stars(p.rating)} <span class="muted">${p.rating}</span></span></div>
    <h3><a href="product.html?p=${p.slug}">${p.name}</a></h3><p class="benefit">${p.benefit}</p>
    <div class="foot"><span class="price">${p.was?`<s>${money(p.was)}</s>`:''}${money(p.price)}</span><button class="add" data-quick="${p.slug}" aria-haspopup="dialog">Add</button></div></div>
   <div class="qa-pop" hidden role="dialog" aria-label="Choose options for ${p.name}"></div></article>`;
}
function trainerCard(t){
  return `<a class="tcard" data-tilt href="trainer.html?t=${t.slug}" data-cursor="VIEW"><img class="p" src="${img(t.img)}" alt="${t.name}, ${t.specs.join(' and ')} coach (stand-in image)" loading="lazy">
   <div class="cap"><span class="sample">Sample</span><h3>${t.name}</h3><div class="tags">${t.specs.map(s=>`<span class="tag">${s}</span>`).join('')}</div><span class="muted" style="font-size:13px">${t.years} yrs coaching · ${t.certs[0]}</span></div></a>`;
}
function vm({label,ratio='16:9',poster,src,mode='inline',loopBg=false,id}){
  const mini=label.replace(/"/g,'&quot;');
  return `<div class="vm" data-vm data-ratio="${ratio}" data-mode="${mode}" ${src?`data-src="${src}"`:''} data-cursor="PLAY" tabindex="0" role="button" aria-label="Play video: ${mini}">
   ${poster?`<img class="poster" src="${poster}" alt="" loading="lazy">`:''}
   ${src&&loopBg?`<video muted loop playsinline preload="none" poster="${poster||''}" data-bg><source src="${src}" type="video/mp4"></video><button class="pause" aria-label="Pause background video" data-pause>❚❚</button>`:''}
   ${!src?`<div class="ph"><div class="play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg></div><small>VIDEO: ${label}</small></div>`:(!loopBg?`<div class="ph" style="background:none"><div class="play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg></div></div>`:'')}
  </div>`;
}
/* ---------- shell ---------- */
const NAV=[['Shop','shop.html',1],['The Gym','gym.html'],['Trainers','trainers.html'],['Programs','programs.html'],['Knowledge','knowledge.html'],['About','about.html']];
function shell(page){
  const featured=D.products[0],tp=D.trainers[0];
  document.body.insertAdjacentHTML('afterbegin',`
  <a class="skip" href="#main">Skip to content</a>
  <div class="proto"><b>Prototype</b> · sample data · <label>Palette <select id="pal" aria-label="Colour palette"><option value="lime">A · Lime</option><option value="red">B · Red</option></select></label> · <label><input type="checkbox" id="anim"> Animations</label></div>
  <div class="ann" id="ann" role="region" aria-label="Announcements"><span class="on">Free US shipping over $${D.store.shipThreshold}</span><span>${D.store.guarantee}-day money-back guarantee</span><span>[[CURRENT PROMO]]</span></div>
  <header class="hdr"><div class="wrap in">
    <button class="btn btn-icon burger" id="burger" aria-label="Open menu" aria-controls="menu-drawer"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <a class="logo" href="index.html" aria-label="Big Dan's Fitness, home"><img src="assets/img/big-dans-logo.webp" alt="">Big Dan's <b>Fitness</b></a>
    <nav aria-label="Main"><ul class="nav">${NAV.map(([n,h,m])=>`<li class="${m?'has-mega':''}"><a href="${h}" ${page===n?'aria-current="page"':''}>${n}${m?' <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>':''}</a>${m?`
      <div class="mega"><div class="wrap grid">
        <div><h4>Shop by goal</h4><ul>${D.goals.map(g=>`<li><a href="shop.html?goal=${g.id}">${g.name}</a></li>`).join('')}</ul></div>
        <div><h4>Shop by category</h4><ul>${D.categories.map(c=>`<li><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
        <div><h4>Featured</h4><a class="feat" href="product.html?p=${featured.slug}"><img src="${img(featured.img)}" alt=""><div><b>${featured.name}</b><div class="muted" style="font-size:13px">${featured.benefit}</div><div class="price" style="font-size:1rem">${money(featured.price)}</div></div></a></div>
        <div><h4>Trainer pick</h4><a class="feat" href="trainer.html?t=${tp.slug}"><img src="${img(tp.img)}" alt=""><div><b>${tp.name}'s stack</b><div class="muted" style="font-size:13px">${tp.specs.join(' · ')}</div></div></a></div>
      </div></div>`:''}</li>`).join('')}</ul></nav>
    <div class="tools"><a class="btn btn-icon hide-m" href="shop.html" aria-label="Search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><a class="btn btn-icon hide-m" href="#" aria-label="Account"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg></a>
      <button class="btn btn-sm" id="cart-btn" aria-label="Open cart" aria-haspopup="dialog">Cart<span class="cart-count" aria-live="polite">0</span></button></div>
  </div></header>
  <aside class="drawer left" id="menu-drawer" inert aria-label="Menu"><header><b class="display" style="font-size:1.6rem">Menu</b><button class="btn btn-icon" data-close aria-label="Close menu">✕</button></header><div class="scroll"><ul>${NAV.map(([n,h])=>`<li><a style="display:block;padding:14px 0;font-weight:800;font-size:1.25rem;border-bottom:1px solid var(--line)" href="${h}">${n}</a></li>`).join('')}</ul></div></aside>
  <aside class="drawer" id="cart-drawer" inert role="dialog" aria-modal="true" aria-label="Cart"><header><b class="display" style="font-size:1.8rem">Your cart</b><button class="btn btn-icon" data-close aria-label="Close cart">✕</button></header>
    <div class="ship"><span id="ship-msg"></span><div class="bar"><i id="ship-bar"></i></div></div>
    <div class="scroll" id="cart-lines"></div>
    <footer><div style="display:flex;justify-content:space-between;font-weight:800"><span>Subtotal</span><span id="cart-sub">$0.00</span></div><p class="muted" style="font-size:12px">Taxes and shipping calculated at checkout.</p><a class="btn btn-primary" id="checkout" href="#" aria-disabled="false">Checkout</a><a class="btn btn-ghost" href="#" style="display:none">View cart</a></footer></aside>
  <div class="scrim" id="scrim"></div>
  <div class="modal" id="age-modal" role="dialog" aria-modal="true" aria-labelledby="age-t"><div class="box"><h2 id="age-t" style="font-size:2.4rem">Are you 21 or older?</h2><p class="muted" style="margin:12px 0 24px">This product is restricted to adults. You must be 21+ to view or buy it.</p><div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn-primary" id="age-yes">Yes, I'm 21+</button><button class="btn" id="age-no">No, take me back</button></div></div></div>
  <div class="toast" id="toast" role="status"></div>
  <div class="cursor" id="cursor" aria-hidden="true"></div>`);
  const fl=(h,a)=>`<li><a href="${h}">${a}</a></li>`;
  document.body.insertAdjacentHTML('beforeend',`<footer class="ftr"><div class="wrap">
    <section class="join" style="display:grid;grid-template-columns:1.2fr 1fr;gap:32px;align-items:center;margin-bottom:64px;padding:36px;border-radius:var(--r-card);background:var(--accent);color:var(--accent-ink)">
      <div><h2 style="font-size:var(--fs-h2)">Join the pack</h2><p style="font-weight:600;max-width:40ch;margin-top:8px">Training tips, new drops and [[OFFER, e.g. 10% off]] your first order.</p></div>
      <form data-form style="display:flex;gap:10px;flex-wrap:wrap"><label class="sr" for="em">Email address</label><input id="em" class="input" style="flex:1;min-width:200px;background:#fff;color:#0A0B0D;border-color:transparent" type="email" required placeholder="you@email.com" autocomplete="email"><button class="btn" style="border-color:var(--accent-ink);background:var(--accent-ink);color:var(--text)">Sign me up</button></form></section>
    <div class="cols"><div><a class="logo" href="index.html"><img src="assets/img/big-dans-logo.webp" alt="">Big Dan's <b>Fitness</b></a><p class="muted" style="margin:14px 0;max-width:34ch">Supplements, a gym and coaches in one place.</p><p class="muted" style="font-size:14px">${D.store.phone}<br>${D.store.address}</p></div>
      <div><h4>Shop</h4><ul>${D.categories.slice(0,5).map(c=>fl('shop.html?cat='+encodeURIComponent(c),c)).join('')}</ul></div>
      <div><h4>Gym</h4><ul>${fl('gym.html','The Gym')}${fl('trainers.html','Trainers')}${fl('programs.html','Programs & schedule')}${fl('memberships.html','Memberships')}</ul></div>
      <div><h4>Help</h4><ul>${fl('contact.html','Contact')}${fl('reviews.html','Reviews')}${fl('knowledge.html','Knowledge centre')}${fl('about.html','About')}${fl('cart.html','Cart')}${fl('#','Shipping & returns')}</ul></div></div>
    <p class="disclaimer">*These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure or prevent any disease. Results vary. Consult your physician before use. Restricted products are for adults 21+.</p>
    <div class="giant" aria-hidden="true">Big Dan's</div></div></footer>`);
  /* wire */
  $('#pal').value=prefs.palette;$('#anim').checked=prefs.anim;
  $('#pal').onchange=e=>{prefs.palette=e.target.value;store.set('bd-prefs',prefs);const u=new URL(location.href);u.searchParams.delete('palette');location.replace(u)};
  $('#anim').onchange=e=>{prefs.anim=e.target.checked;store.set('bd-prefs',prefs);applyPrefs()};
  $('#cart-btn').onclick=()=>openDrawer('cart');
  $('#burger').onclick=()=>openDrawer('menu');
  $('#scrim').onclick=closeAll;$$('[data-close]').forEach(b=>b.onclick=closeAll);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();
    if(e.key==='Tab'){const d=$('.drawer.on');if(d){const f=$$('button,a[href],input',d).filter(x=>!x.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}}});
  $('#cart-lines').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const l=cart[+b.dataset.q];l.qty+= +b.dataset.d;if(l.qty<1)cart.splice(+b.dataset.q,1);saveCart();renderCart()});
  $('#checkout').onclick=e=>{e.preventDefault();toast('Checkout is handled by Shopify in the theme build')};
  $('#age-yes').onclick=()=>{store.set('bd-age21',true);const m=$('#age-modal');m.classList.remove('on');m._cb&&m._cb()};
  $('#age-no').onclick=()=>{$('#age-modal').classList.remove('on');if(document.body.dataset.restricted)location.href='shop.html'};
  $$('[data-form]').forEach(f=>f.onsubmit=e=>{e.preventDefault();toast('Thanks. Check your inbox.');f.reset()});
  /* announcements */
  const as=$$('#ann span');let ai=0;setInterval(()=>{as[ai].classList.remove('on');ai=(ai+1)%as.length;as[ai].classList.add('on')},4200);
  /* quick add popover (event delegation across all pages) */
  document.addEventListener('click',e=>{
    const q=e.target.closest('[data-quick]');
    if(q){const c=q.closest('.pcard'),p=prod(q.dataset.quick),pop=$('.qa-pop',c);
      $$('.qa-pop').forEach(x=>{if(x!==pop)x.hidden=true});
      if(p.flavors.length<2&&p.sizes.length<2){addToCart(p.slug,{},q);return}
      pop.innerHTML=`<b style="font-size:13px">${p.flavors.length>1?'Flavor':'Size'}</b><div class="opts" data-g="f">${p.flavors.map((f,i)=>`<button class="opt" aria-pressed="${i==0}">${f}</button>`).join('')}</div>${p.sizes.length>1?`<b style="font-size:13px">Size</b><div class="opts" data-g="s">${p.sizes.map((s,i)=>`<button class="opt" aria-pressed="${i==0}" data-s="${s[0]}">${s[0]}</button>`).join('')}</div>`:''}<button class="btn btn-primary btn-sm" style="width:100%" data-confirm>Add to cart</button>`;
      pop.hidden=!pop.hidden;if(!pop.hidden)pop.querySelector('.opt,button').focus();return}
    const o=e.target.closest('.qa-pop .opt');
    if(o){$$('.opt',o.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===o));return}
    const cf=e.target.closest('[data-confirm]');
    if(cf){const c=cf.closest('.pcard'),p=prod(c.dataset.slug),f=$('[data-g=f] [aria-pressed=true]',c),s=$('[data-g=s] [aria-pressed=true]',c);
      addToCart(p.slug,{flavor:f&&f.textContent,size:s&&s.textContent},cf);cf.closest('.qa-pop').hidden=true}
    if(!e.target.closest('.qa-pop')&&!e.target.closest('[data-quick]'))$$('.qa-pop').forEach(x=>x.hidden=true);
  });
  renderCart();
  /* restricted-page gate */
  if(document.body.dataset.restricted&&!store.get('bd-age21',false))ageGate(()=>{});
}
function initPage(page){if(prefs.palette==='red')document.querySelectorAll('img[src*="assets/img/"]').forEach(im=>{const n=(im.getAttribute('src').match(/assets\/img\/([a-z0-9-]+)\.webp$/)||[])[1];if(n&&RED.has(n))im.src=img(n)});shell(page);document.body.classList.add('grain')}

/* keep keyboard + screen-reader focus inside an open drawer or modal */
(function(){const bg=()=>[...document.querySelectorAll('main,.hdr,.ftr,.ann,.proto,.skip')];
 const sync=()=>{const open=document.querySelector('.drawer.on,.modal.on');bg().forEach(e=>open?e.setAttribute('inert',''):e.removeAttribute('inert'))};
 new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});})();
window.App={cartAdjust,getCart:()=>cart,cartTotal,D,$,$$,money,img,stars,prod,trainer,productCard,trainerCard,vm,addToCart,renderCart,toast,openDrawer,closeAll,store,initPage};
})();
