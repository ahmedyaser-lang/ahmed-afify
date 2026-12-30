const langButton=document.getElementById('lang');
let language='en';
function setLanguage(next){language=next;document.documentElement.lang=next;document.documentElement.dir=next==='ar'?'rtl':'ltr';document.body.dir=next==='ar'?'rtl':'ltr';document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[next]});langButton.textContent=next==='en'?'عربي':'English';}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'ar':'en'));
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible')}else{entry.target.classList.remove('visible')}})},{threshold:.14});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
