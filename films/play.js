const phone=matchMedia('(max-width:700px)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,bgs=[...document.querySelectorAll('.bg')].filter(e=>e.tagName==='VIDEO');
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!calm&&!document.body.classList.contains('playing'))x.target.play().catch(()=>{});else x.target.pause()}));
bgs.forEach(b=>{if(calm){b.removeAttribute('autoplay');b.pause()}io.observe(b)});
document.querySelectorAll('.v').forEach(v=>{
 const e=v.querySelector('video'),b=v.querySelector('.pb'),r=phone?'9x16':'16x9';
 e.poster=v.dataset.n+'-'+r+'-poster.jpg';
 b.addEventListener('click',()=>{document.querySelectorAll('.v video').forEach(o=>o!==e&&o.pause());e.src=v.dataset.n+'-'+r+'.mp4';e.controls=true;v.classList.add('on');e.play().catch(()=>{})});
 e.addEventListener('play',()=>{document.body.classList.add('playing');bgs.forEach(o=>o.pause())});
 const off=()=>{document.body.classList.remove('playing');if(!calm)bgs.forEach(o=>o.play().catch(()=>{}))};e.addEventListener('pause',off);e.addEventListener('ended',off);
});
