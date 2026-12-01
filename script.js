const root=document.documentElement,tb=document.getElementById('theme');
function label(){tb.textContent=root.dataset.theme==='dark'?'Light mode':'Dark mode'}
label();
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
const menu=document.getElementById('menu'),bg=document.getElementById('burger');
bg.onclick=()=>bg.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=e=>{if(e.target.tagName==='A'){menu.classList.remove('open');bg.setAttribute('aria-expanded','false')}};
document.getElementById('copy').onclick=async()=>{const m=document.getElementById('msg');
try{await navigator.clipboard.writeText('muskaangoyal174@gmail.com');m.textContent='Email address copied.'}catch(e){m.textContent='Email: muskaangoyal174@gmail.com'}};
document.getElementById('yr').textContent=new Date().getFullYear();
document.querySelectorAll('.switch button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.switch button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.cols>div').forEach(d=>d.classList.toggle('dim',b.dataset.f!=='all'&&d.dataset.g!==b.dataset.f));
});
const links=[...menu.querySelectorAll('a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>io.observe(s));
