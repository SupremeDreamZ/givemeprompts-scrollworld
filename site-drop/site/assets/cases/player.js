/* GiveMePrompts film player: one engine, five bodies. The look of every part lives in player.css. */
(()=>{
const phone=matchMedia('(max-width:700px)').matches,all=[];
const mk=(t,c,a)=>{const e=document.createElement(t);if(c)e.className=c;for(const k in a||{})e.setAttribute(k,a[k]);return e};
const clock=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
document.querySelectorAll('.player').forEach(P=>{
  const V=P.querySelector('.v'),v=V.querySelector('video'),pb=V.querySelector('.pb'),dir=V.dataset.src||'',len=+P.dataset.len,name=v.getAttribute('aria-label');
  const cut=dir+V.dataset.n+'-'+(phone?'9x16':'16x9'),src=V.dataset.file||cut+'.mp4';v.poster=V.dataset.poster||cut+'-poster.jpg';
  let lp=null;if(V.dataset.loop&&!matchMedia('(prefers-reduced-motion:reduce)').matches){lp=mk('video','lp',{muted:'',loop:'',playsinline:'','aria-hidden':'true',tabindex:'-1',preload:'metadata'});lp.muted=true;v.after(lp);new IntersectionObserver(x=>{if(!lp)return;if(x[0].isIntersecting){if(!lp.src)lp.src=V.dataset.loop;lp.play().catch(()=>{})}else lp.pause()}).observe(V)}
  const D=mk('div','deck',{role:'group','aria-label':'Controls for '+name});
  const play=mk('button','bt bp',{type:'button','aria-label':'Play'}),tl=mk('div','tl'),tr=mk('div','tr',{'aria-hidden':'true'}),seek=mk('input','seek',{type:'range',min:0,max:1000,value:0,step:1,'aria-label':'Timeline'}),
        time=mk('span','tm'),mute=mk('button','bt bm',{type:'button','aria-label':'Mute'}),vol=mk('input','vol',{type:'range',min:0,max:100,value:100,step:1,'aria-label':'Volume'}),full=mk('button','bt bf',{type:'button','aria-label':'Full screen'});
  tr.append(mk('i','off'),mk('i','on'),mk('i','th'));tl.append(tr,seek);[play,mute,full].forEach(b=>b.append(mk('i','ic')));D.append(play,tl,time,mute,vol,full);P.append(D);
  /* the light from the picture spills onto the page behind it */
  const amb=mk('canvas','amb',{'aria-hidden':'true',width:32,height:18}),cx=amb.getContext('2d');V.before(amb);
  const dur=()=>v.duration||len;let drag=false,was=false,raf=0,n=0;
  const load=()=>{if(!v.src)v.src=src;if(lp){lp.pause();lp.remove();lp=null}};
  const paint=()=>{const p=Math.min(1,v.currentTime/dur());if(!drag){P.style.setProperty('--p',p.toFixed(5));seek.value=Math.round(p*1000)}const t=drag?seek.value/1000*dur():v.currentTime;time.textContent=clock(t)+' / '+clock(dur());seek.setAttribute('aria-valuetext',clock(t)+' of '+clock(dur()))};
  const loop=()=>{paint();if(n++%4===0&&v.readyState>1)try{cx.drawImage(v,0,0,32,18)}catch(e){}raf=v.paused?0:requestAnimationFrame(loop)};
  const go=()=>{all.forEach(o=>o.v!==v&&o.v.pause());load();V.classList.add('on');v.play().catch(()=>{})};
  const toggle=()=>{if(v.paused||v.ended)go();else v.pause()};
  const lab=(b,t)=>b.setAttribute('aria-label',t);
  const state=()=>{const on=!v.paused&&!v.ended;P.classList.toggle('playing',on);P.classList.toggle('ended',v.ended);lab(play,on?'Pause':v.ended?'Play again':'Play');lab(pb,(on?'Pause ':'Play ')+name)};
  const sound=()=>{const q=v.muted||v.volume===0;P.classList.toggle('muted',q);lab(mute,q?'Turn sound on':'Mute');vol.value=q?0:v.volume*100;P.style.setProperty('--v',vol.value/100)};
  const jump=s=>{load();const f=()=>{v.currentTime=Math.min(dur()-.05,Math.max(0,s));V.classList.add('on')};v.readyState?f():v.addEventListener('loadedmetadata',f,{once:true});P.style.setProperty('--p',s/dur())};
  play.addEventListener('click',toggle);pb.addEventListener('click',toggle);
  seek.addEventListener('pointerdown',()=>{was=!v.paused});
  seek.addEventListener('input',()=>{drag=true;P.style.setProperty('--p',seek.value/1000);if(v.readyState)v.currentTime=seek.value/1000*dur();paint()});
  seek.addEventListener('change',()=>{const s=seek.value/1000*dur();drag=false;jump(s);if(was)go()});
  mute.addEventListener('click',()=>{if(v.muted||!v.volume){v.muted=false;if(!v.volume)v.volume=1}else v.muted=true});
  vol.addEventListener('input',()=>{v.volume=vol.value/100;v.muted=vol.value==0});
  full.addEventListener('click',()=>{load();if(v.requestFullscreen)v.requestFullscreen().catch(()=>{});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
  document.addEventListener('fullscreenchange',()=>{v.controls=document.fullscreenElement===v});
  P.addEventListener('keydown',e=>{if('kmf ArrowLeftArrowRight'.includes(e.key))e.stopPropagation();if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key,onVol=e.target===vol,b=e.target.tagName==='BUTTON';
    if((k===' '&&!b)||k==='k'){e.preventDefault();toggle()}else if((k==='ArrowRight'||k==='ArrowLeft')&&!onVol){e.preventDefault();jump(v.currentTime+(k==='ArrowRight'?5:-5))}else if(k==='m')mute.click();else if(k==='f')full.click()});
  /* his site has its own music: make sure it steps aside, even if it starts on the same tap */
  const hush=()=>{const m=window.gmpAudio;if(m&&m.pause&&!v.paused&&!v.muted)try{m.pause()}catch(e){}};v.addEventListener('play',()=>[0,350,1200,2500].forEach(t=>setTimeout(hush,t)));
  ['play','pause','ended'].forEach(k=>v.addEventListener(k,()=>{state();if(!raf&&!v.paused)raf=requestAnimationFrame(loop);else paint()}));
  ['seeked','loadedmetadata','timeupdate'].forEach(k=>v.addEventListener(k,()=>{if(!raf)paint()}));v.addEventListener('volumechange',sound);
  ['waiting','playing','canplay'].forEach(k=>v.addEventListener(k,()=>P.classList.toggle('wait',k==='waiting')));
  P.style.setProperty('--p',0);state();sound();paint();all.push({v,go,V,n:V.dataset.n});
});
document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{const o=all.find(o=>o.n===b.dataset.play);o.go();o.V.closest('.player').scrollIntoView({block:'center'})}));
})();
(()=>{const near=()=>{q=0;const m=document.getElementById('gmp-player');if(!m)return;const r=m.getBoundingClientRect(),W=Math.max(r.width,330);
  const hit=[...document.querySelectorAll('.player .deck')].some(d=>{const b=d.getBoundingClientRect();return b.width&&b.bottom>innerHeight-110&&b.top<innerHeight+4&&b.right>innerWidth-W-24});
  m.classList.toggle('cs-aside',hit)};let q=0;const go=()=>{if(!q)q=requestAnimationFrame(near)};
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);[300,1500,4000].forEach(t=>setTimeout(go,t))})();
