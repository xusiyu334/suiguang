import {productViews, scenes} from './content.js';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');observer.observe(el)}});
const activeObserver = new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -60% 0px'});
document.querySelectorAll('main>section').forEach(section=>activeObserver.observe(section));
function setGroup(selector,selected){document.querySelectorAll(selector).forEach(button=>button.setAttribute('aria-pressed',String(button===selected)))}
function setImage(el,data){el.src=data.src;el.alt=data.alt}
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{setGroup('[data-product]',button);setImage(document.querySelector('#product-image'),productViews[button.dataset.product])}));
document.querySelectorAll('[data-scene]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.scene,data=scenes[key],img=document.querySelector('#scene-image');setGroup('[data-scene]',button);img.hidden=key==='reading';document.querySelector('#reading-placeholder').hidden=key!=='reading';if(data.src)setImage(img,data);document.querySelector('#scene-title').textContent=data.title;document.querySelector('#scene-copy').textContent=data.copy;document.querySelector('#scene-note').textContent=data.note}));
let queued=false;
const parallaxImages=[...document.querySelectorAll('[data-parallax]')];
function updateParallax(){queued=false;const enabled=!reduced.matches&&innerWidth>1000;for(const img of parallaxImages){const rect=img.parentElement.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight){img.style.transform=enabled?`translateY(${Math.max(-18,Math.min(18,(innerHeight/2-rect.top-rect.height/2)*.035))}px)`:'none'}}}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateParallax)}},{passive:true});
addEventListener('resize',()=>{if(innerWidth>700)closeMenu();updateParallax()});reduced.addEventListener('change',updateParallax);updateParallax();
