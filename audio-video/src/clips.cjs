// Авторські мальовані кліпи «Один день» (Canvas -> JPEG -> H.264)
const {chromium}=require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
const W=1280,H=720,FPS=30,SEC=8;
const scenes={
 '1-ranok':`const p=ease(t/8);sky(mix('#1d2b53','#7ec8f2',p),mix('#e07a5f','#fff1c9',p));
  sun(980,650-430*p,70);hills('#5b8c5a','#3f6f47');
  c.fillStyle='#d8b48a';c.fillRect(0,600,W,120);c.fillStyle='#b98f63';c.fillRect(0,600,W,12);
  const sh=t>3&&t<5?Math.sin(t*60)*6:0;c.save();c.translate(360+sh,470);
  c.fillStyle='#c0392b';c.fillRect(-80,95,28,45);c.fillRect(52,95,28,45);circ(0,0,130,'#e74c3c');circ(0,0,106,'#fffdf5');circ(-85,-125,36,'#c0392b');circ(85,-125,36,'#c0392b');
  c.strokeStyle='#333';for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.lineWidth=5;line(0,-96,0,-82);c.restore()}
  hand(0,-50,(7+t/60)*Math.PI/6,10);hand(0,-78,t*Math.PI/30*1.2,6);circ(0,0,9,'#333');c.restore();`,
 '2-doroga':`sky('#8fd3f4','#e8f7ff');sun(1080,130,60);for(let i=0;i<4;i++)cloud(((i*420+t*25)%1700)-200,110+i%2*70,1);
  const x=-t*140;for(let i=0;i<16;i++){const bx=x+i*230;const h=180+(i*67)%150;c.fillStyle=['#e9c46a','#f4a261','#a8dadc','#cdb4db'][i%4];c.fillRect(bx,520-h,190,h);c.fillStyle='#fff';for(let r=0;r<Math.floor(h/60)-1;r++)for(let k=0;k<3;k++)c.fillRect(bx+22+k*54,540-h+r*58,30,34)}
  c.fillStyle='#7a7f87';c.fillRect(0,520,W,200);c.fillStyle='#fff';for(let i=0;i<16;i++)c.fillRect(((x*1.6+i*170)%2720+2720)%2720-200,612,90,12);
  c.save();c.translate(560,560+Math.sin(t*9)*3);c.fillStyle='#ffb703';rr(-190,-150,400,150,26);c.fillStyle='#bfe6ff';for(let i=0;i<4;i++){rr(-170+i*92,-130,76,58,8)}c.fillStyle='#fb8500';c.fillRect(-190,-48,400,14);wheel(-105,4);wheel(120,4);c.restore();`,
 '3-doshch':`sky('#5c6b7a','#9fb0bf');hills('#5c7466','#4a5f54');for(let i=0;i<3;i++)cloud(120+i*420+Math.sin(t/2+i)*20,130,1.5,'#76848f');
  c.strokeStyle='rgba(220,235,250,.75)';c.lineWidth=3;for(let i=0;i<190;i++){const x=(i*97)%1400-40,y=((i*193+t*950)%820)-60;line(x,y,x-10,y+34)}
  c.fillStyle='#6b4f3a';c.fillRect(0,640,W,80);c.fillStyle='#8a6a4f';for(const q of [0,W/2-16,W-32])c.fillRect(q,0,32,650);c.fillRect(0,0,W,30);c.fillRect(0,330,W,22);
  c.fillStyle='#f2efe9';rr(860,540,130,104,16);c.lineWidth=14;c.strokeStyle='#f2efe9';c.beginPath();c.arc(996,590,30,-1.4,1.4);c.stroke();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=7;for(let k=0;k<3;k++){c.beginPath();for(let y=0;y<90;y+=5)c.lineTo(895+k*30+Math.sin(y/14+t*3+k)*8,530-y);c.stroke()}`,
 '4-knyha':`c.fillStyle='#f3dfc1';c.fillRect(0,0,W,H);c.fillStyle='#b98f63';c.fillRect(0,500,W,220);c.save();c.translate(640,590);
  c.fillStyle='#8d2f2f';rr(-380,-270,760,300,14);c.fillStyle='#fffdf5';c.fillRect(-362,-262,358,276);c.fillRect(4,-262,358,276);c.fillStyle='#b9b4a6';for(let i=0;i<9;i++){c.fillRect(-335,-232+i*25,300-(i*53)%90,8);c.fillRect(32,-232+i*25,300-(i*71)%110,8)}
  const q=(t%2)/2,a=Math.cos(q*Math.PI);c.fillStyle='#f6f0e0';c.beginPath();c.moveTo(0,-262);c.lineTo(358*a,-262-90*Math.sin(q*Math.PI));c.lineTo(358*a,14-90*Math.sin(q*Math.PI));c.lineTo(0,14);c.fill();c.strokeStyle='#cfc6ae';c.lineWidth=2;c.stroke();c.restore();
  c.fillStyle='#457b9d';rr(60,456,190,44,6);c.fillStyle='#e76f51';rr(75,412,170,44,6);c.fillStyle='#2a9d8f';rr(54,368,196,44,6);
  c.fillStyle='rgba(255,236,170,.45)';c.beginPath();c.moveTo(1090,150);c.lineTo(1230,150);c.lineTo(1280,500);c.lineTo(900,500);c.fill();c.fillStyle='#264653';c.beginPath();c.moveTo(1110,70);c.lineTo(1210,70);c.lineTo(1250,155);c.lineTo(1070,155);c.fill();c.fillRect(1153,155,14,345);`,
 '5-vechir':`sky('#0b1030','#2b3a67');for(let i=0;i<120;i++){const a=.4+.6*Math.abs(Math.sin(t*1.5+i));c.fillStyle='rgba(255,255,255,'+a+')';c.fillRect((i*211)%W,(i*137)%430,3,3)}
  const m=300+t*45;circ(m,170,62,'#fff3c4');circ(m+26,155,56,'#141b41');hills('#18233f','#101828');
  for(let i=0;i<6;i++){const bx=60+i*205,h=150+(i*83)%120;c.fillStyle='#1f2a44';c.fillRect(bx,600-h,160,h+120);for(let r=0;r<3;r++)for(let k=0;k<3;k++){const on=(i*7+r*3+k)%9>t;c.fillStyle=on?'#ffd166':'#2c3957';c.fillRect(bx+18+k*48,618-h+r*44,28,28)}}
  c.fillStyle='#0b1020';c.fillRect(0,660,W,60);`};
const lib=`const cv=document.createElement('canvas');cv.width=${W};cv.height=${H};const c=cv.getContext('2d'),W=${W},H=${H};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const mix=(a,b,p)=>{a=hx(a);b=hx(b);return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*p))+')'};
const sky=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
const circ=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};const line=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
const sun=(x,y,r)=>{circ(x,y,r*1.5,'rgba(255,220,120,.3)');circ(x,y,r,'#ffd166')};const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const hills=(a,b)=>{for(const [f,o,s] of [[a,430,.5],[b,520,.9]]){c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=20)c.lineTo(x,o+Math.sin(x/210*s+o)*50);c.lineTo(W,H);c.fill()}};
const cloud=(x,y,s,f='rgba(255,255,255,.92)')=>{for(const [a,b,r] of [[0,0,42],[48,-20,52],[100,0,44],[50,14,50]])circ(x+a*s,y+b*s,r*s,f)};
const hand=(x,y,a,w)=>{c.save();c.rotate(a);c.lineWidth=w;c.lineCap='round';c.strokeStyle='#333';line(0,0,x,y);c.restore()};const wheel=(x,y)=>{circ(x,y,36,'#333');circ(x,y,16,'#ccc')};`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [n,code] of Object.entries(scenes)){if(process.argv[2]&&!n.startsWith(process.argv[2]))continue;fs.rmSync('fr',{recursive:true,force:true});fs.mkdirSync('fr');
 await p.goto('about:blank');await p.addScriptTag({content:lib+`window.fr=t=>{${code};return cv.toDataURL('image/jpeg',.94)}`});
 for(let i=0;i<FPS*SEC;i++){const d=await p.evaluate(t=>window.fr(t),i/FPS);fs.writeFileSync('fr/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i','fr/%04d.jpg','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart','clips/'+n+'.mp4']);console.log(n)}
await b.close()})();
