const H=document.documentElement,b=document.getElementById('bhs'),bahasa=x=>{H.dataset.b=x;H.lang=x;try{localStorage.setItem('b',x)}catch{}};
{let x='';try{x=localStorage.getItem('b')}catch{}const q=/^\?(id|en)/.exec(location.search);if(q)x=q[1];if(x||!/^(id|ms)/i.test(navigator.language||'id'))bahasa(x||'en')}if(b)b.onclick=()=>bahasa(H.dataset.b==='id'?'en':'id');
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,m=document.getElementById('meja');
if(m){const v=document.getElementById('v'),c=document.getElementById('c'),x=c.getContext('2d'),g=document.getElementById('g'),r=document.getElementById('r'),[s1,s2]=m.querySelectorAll('span[class]');let p=.5,sentuh=false,t0=performance.now(),jalan=false,lihat=true;
 const gambar=()=>{if(v.readyState<2)return;const w=v.videoWidth/2,h=v.videoHeight,k=c.width/w,s=Math.round(p*w);if(s>0)x.drawImage(v,0,0,s,h,0,0,s*k,c.height);if(s<w)x.drawImage(v,w+s,0,w-s,h,s*k,0,(w-s)*k,c.height)};
 const set=q=>{p=Math.min(1,Math.max(0,q));g.style.left=p*100+'%';r.value=Math.round(p*100);s1.style.opacity=p<.3?0:1;s2.style.opacity=p>.7?0:1};
 const putar=t=>{if(!sentuh&&!tenang)set(.5+.34*Math.sin((t-t0)/1700));gambar();if(lihat)requestAnimationFrame(putar);else jalan=false};
 const mulai=()=>{if(!jalan){jalan=true;requestAnimationFrame(putar)}};
 const ke=e=>{const q=m.getBoundingClientRect();sentuh=true;set((e.clientX-q.left)/q.width)};m.onpointerdown=e=>{m.setPointerCapture(e.pointerId);ke(e)};m.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')ke(e)};r.oninput=()=>{sentuh=true;set(r.value/100)};
 new IntersectionObserver(E=>{lihat=E[0].isIntersecting;if(lihat){if(!tenang)v.play().catch(()=>{});mulai()}else v.pause()}).observe(m);set(.5)}
const I=new IntersectionObserver(E=>E.forEach(e=>{const v=e.target;if(e.isIntersecting&&!tenang){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.25});document.querySelectorAll('[data-m]').forEach(v=>{I.observe(v);if(tenang)v.controls=true});
