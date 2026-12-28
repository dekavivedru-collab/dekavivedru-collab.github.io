// satu layar: gumpalan cair, barang melayang, dan "bongkar" yang ngikut kursor. semua di dua canvas, jalan cuma waktu kelihatan
(()=>{const A=document.getElementById('adegan');if(!A)return;const c=document.getElementById('cair'),x=c.getContext('2d'),c2=document.getElementById('cair2'),z=c2.getContext('2d'),bongkar=A.querySelector('.bk1'),TENANG=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BR=[// nama, tengah x,y (0..1), lebar (dari sisi pendek layar), miring, gerak; m = susunan HP
 {n:'mobil',x:.815,y:.695,w:.63,g:1.2,m:[.62,.80,.86]},{n:'lampu',x:.125,y:.305,w:.27,g:.8,m:[.15,.175,.25]},{n:'weker',x:.86,y:.235,w:.20,g:1,m:[.86,.165,.25]},{n:'roda',x:.125,y:.80,w:.235,g:1.1,m:[.13,.70,.25]},{n:'serum',x:.325,y:.80,w:.125,g:.9,m:[.885,.605,.13]}];
const GP=[// gumpalan hitam: x,y,r (dari sisi pendek), benih; m = HP
 {x:.945,y:.76,r:.445,s:1,m:[.86,.87,.50]},{x:.865,y:.16,r:.235,s:2,m:[.92,.15,.24]},{x:.07,y:.26,r:.25,s:3,m:[.05,.13,.27]},{x:.05,y:.93,r:.34,s:4,m:[.02,.74,.26]}];
let W=0,H=0,T=0,K=1,S=1,hp=false,t=0,lihat=true,mx=-1,my=-1,px=0,py=0,buka=0,tuju=0,auto=!TENANG,X=0,Y=0;const G={};
const muat=n=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src='g/'+n+'.webp'});
const ukur=()=>{const q=A.getBoundingClientRect();W=q.width;H=q.height;K=Math.min(devicePixelRatio||1,2);hp=W<760;S=hp?W:Math.min(W*.62,H);T=Math.ceil(H+S*.46);/* cairannya nerus ke bagian bawah */c.width=c2.width=W*K;c.height=c2.height=T*K;c.style.height=c2.style.height=T+'px'};
const gel=(a,s,q)=>.11*Math.sin(2*a+s*1.7+q*.55)+.075*Math.sin(3*a-s*2.3-q*.42)+.04*Math.sin(5*a+s+q*.7);
const jalur=(p,cx,cy,r,s,q,k=1)=>{const N=64,P=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,R=r*(1+k*gel(a,s,q));P.push([cx+Math.cos(a)*R,cy+Math.sin(a)*R])}for(let i=0;i<=N;i++){const a=P[i%N],b=P[(i+1)%N],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?p.quadraticCurveTo(a[0],a[1],m[0],m[1]):p.moveTo(m[0],m[1])}p.closePath()};
const kisi=(p,a)=>{p.save();p.clip();p.strokeStyle='rgba(214,222,232,'+a+')';p.lineWidth=1;p.beginPath();const u=S*.052,dx=px*-10,dy=py*-10;for(let i=-2;i<W/u+3;i++){p.moveTo(i*u+dx,0);p.lineTo(i*u+dx-T*.16,T)}for(let j=-2;j<T/u+3;j++){p.moveTo(0,j*u+dy);p.lineTo(W,j*u+dy+W*.03)}p.stroke();p.restore()};
const barang=(p,v,q)=>{for(const b of BR){const i=G[b.n+'_'+v];if(!i)continue;const [bx,by,bw]=hp?b.m:[b.x,b.y,b.w],w=bw*S,h=w*i.height/i.width,s=b.x*9;p.save();p.translate(bx*W+px*-16*b.g+Math.sin(q*.5+s)*S*.006,by*H+py*-16*b.g+Math.sin(q*.62+s*2)*S*.012);p.rotate(Math.sin(q*.38+s)*.022*b.g);p.drawImage(i,-w/2,-h/2,w,h);p.restore()}};
// dari pinggir bawah gumpalan: molor, putus, jatuh
const tetes=q=>{x.fillStyle='#131417';for(const [i,dx,f,k] of [[0,-.13,.1,.030],[0,.05,.62,.021],[3,.10,.35,.026]]){const [gx,gy,gr]=hp?GP[i].m:[GP[i].x,GP[i].y,GP[i].r],p=(q*.13+f)%1,R=k*S*(hp?1.25:1),sd=Math.acos(Math.max(-1,Math.min(1,dx/gr))),rr=gr*S*(1+gel(sd,GP[i].s,q)),X=gx*W+Math.cos(sd)*rr+px*8,Y=gy*H+Math.sin(sd)*rr+py*8,m=Math.min(1,p/.5);x.beginPath();if(p<.5){const L=R*(.6+m*m*4.6);x.moveTo(X-R*.95,Y-R*4);x.bezierCurveTo(X-R*.95,Y,X-R*(1-.35*m),Y+L*.5,X-R*.8,Y+L);x.arc(X,Y+L,R*.8,Math.PI,0,true);x.bezierCurveTo(X+R*(1-.35*m),Y+L*.5,X+R*.95,Y,X+R*.95,Y-R*4)}else{const u=(p-.5)/.5,r=R*.8*(1-u*u),y=Y+R*5.2+u*u*S*.2;x.moveTo(X,y-r*(1.7+u));x.bezierCurveTo(X+r*.5,y-r*.8,X+r,y-r*.4,X+r,y);x.arc(X,y,r,0,Math.PI);x.bezierCurveTo(X-r,y-r*.4,X-r*.5,y-r*.8,X,y-r*(1.7+u))}x.fill()}};
const lukis=()=>{const q=t;x.setTransform(K,0,0,K,0,0);x.clearRect(0,0,W,T);tetes(q);
 for(const g of GP){const [gx,gy,gr]=hp?g.m:[g.x,g.y,g.r];x.beginPath();jalur(x,gx*W+px*8,gy*H+py*8,gr*S,g.s,q);x.fillStyle='#131417';x.fill();kisi(x,.10)}
 barang(x,'jadi',q);
 z.setTransform(K,0,0,K,0,0);z.clearRect(0,0,W,T);
 if(buka>.004){const r=buka*(hp?W*.46:S*.50),d=svg(X,Y,r,q);z.save();z.clip(new Path2D(d));z.fillStyle='#131417';z.fillRect(0,0,W,T);z.beginPath();z.rect(0,0,W,T);kisi(z,.16);barang(z,'rangka',q);z.restore();bongkar.style.clipPath='path("'+d+'")'}
 bongkar.style.visibility=buka>.004?'visible':'hidden'};
const svg=(cx,cy,r,q)=>{let d='';const p={moveTo(a,b){d+='M'+a.toFixed(1)+' '+b.toFixed(1)},quadraticCurveTo(a,b,e,f){d+='Q'+a.toFixed(1)+' '+b.toFixed(1)+' '+e.toFixed(1)+' '+f.toFixed(1)},closePath(){d+='Z'}};jalur(p,cx,cy,r,7,q*1.6,1.15);for(let i=0;i<3;i++){const a=q*.5+i*2.1;jalur(p,cx+Math.cos(a)*r*.72,cy+Math.sin(a)*r*.6,r*.52,i+11,q*1.4,1.2)}return d};
let l=0,jalan=false;const putar=n=>{const d=Math.min(.05,(n-l)/1000);l=n;if(!TENANG)t+=d;if(auto){const u=(t%9)/9;tuju=u>.30&&u<.86?1:0;const a=(u-.30)/.56*Math.PI*2;mx=W*(hp?.5:.45)+Math.cos(a-2.4)*W*(hp?.22:.27);my=H*(hp?.52:.5)+Math.sin(a-2.4)*H*(hp?.26:.22)}
 if(mx>=0){if(buka<.02){X=mx;Y=my}const e=1-Math.pow(.0009,d);X+=(mx-X)*e;Y+=(my-Y)*e}buka+=(tuju-buka)*(1-Math.pow(tuju?.02:.004,d));lukis();if(lihat&&!document.hidden)requestAnimationFrame(putar);else jalan=false};
const mulai=()=>{if(!jalan){jalan=true;l=performance.now();requestAnimationFrame(putar)}};
const di=e=>{const q=A.getBoundingClientRect();mx=e.clientX-q.left;my=e.clientY-q.top;px=mx/W-.5;py=my/H-.5;auto=false;tuju=1;if(TENANG)mulai()};
A.addEventListener('pointermove',di);A.addEventListener('pointerdown',di);A.addEventListener('pointerleave',()=>{tuju=0;setTimeout(()=>{if(!tuju&&!TENANG){auto=true}},2600)});A.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')tuju=0});
document.addEventListener('visibilitychange',()=>lihat&&mulai());addEventListener('resize',()=>{ukur();lukis()});new IntersectionObserver(E=>{lihat=E[0].isIntersecting;lihat&&mulai()},{rootMargin:'340px 0px 0px 0px'}).observe(A);
ukur();Promise.all(BR.flatMap(b=>['jadi','rangka'].map(v=>muat(b.n+'_'+v).then(i=>G[b.n+'_'+v]=i)))).then(()=>{A.classList.add('siap');mulai()});mulai()})();
