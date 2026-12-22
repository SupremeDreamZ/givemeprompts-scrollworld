const phone=matchMedia('(max-width:700px)').matches;
document.querySelectorAll('.v').forEach(v=>{
 const e=v.querySelector('video'),b=v.querySelector('.pb'),r=phone?'9x16':'16x9';
 e.poster=v.dataset.n+'-'+r+'-poster.jpg';
 b.addEventListener('click',()=>{document.querySelectorAll('video').forEach(o=>o!==e&&o.pause());e.src=v.dataset.n+'-'+r+'.mp4';e.controls=true;v.classList.add('on');e.play().catch(()=>{})});
});
