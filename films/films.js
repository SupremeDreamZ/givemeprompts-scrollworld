const phone=matchMedia('(max-width:700px)').matches,vs=[...document.querySelectorAll('.v')];
function go(v){const e=v.querySelector('video');vs.forEach(o=>o!==v&&o.querySelector('video').pause());if(!e.src){e.src=v.dataset.n+'-'+(phone?'9x16':'16x9')+'.mp4'}e.controls=true;v.classList.add('on');e.play().catch(()=>{})}
vs.forEach(v=>{const e=v.querySelector('video');e.poster=v.dataset.n+'-'+(phone?'9x16':'16x9')+'-poster.jpg';v.querySelector('.pb').addEventListener('click',()=>go(v));e.addEventListener('ended',()=>{v.classList.remove('on');e.removeAttribute('src');e.controls=false;e.load()})});
document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{const v=document.querySelector('.v[data-n="'+b.dataset.play+'"]');go(v);v.scrollIntoView({block:'center'})}));
