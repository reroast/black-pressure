// 검은 수압: 해구 — 모든 그래픽과 소리는 코드로 생성된다. 외부 에셋 없음.
{
const $=i=>document.getElementById(i),R=Math.random,PI=Math.PI,rnd=(a,b)=>a+R()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const store={get(k){try{return JSON.parse(localStorage.getItem('bpc_'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('bpc_'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- art: everything is drawn by code ---------- */
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});f(x,w,h);return{w,h,c,d:new Uint32Array(x.getImageData(0,0,w,h).data.buffer)}};
const ell=(x,cx,cy,rx,ry,f,a=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(cx,cy,rx,ry,a,0,7);x.fill()};
const poly=(x,f,...p)=>{x.fillStyle=f;x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()};
const line=(x,s,w,...p)=>{x.strokeStyle=s;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};
const box=(x,f,a,b,c,d)=>{x.fillStyle=f;x.fillRect(a,b,c,d)};
const orb=(x,cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);ell(x,cx,cy,r,r,g)};
const grit=(x,n,a)=>{for(let i=0;i<n;i++){x.fillStyle=R()<.5?`rgba(0,0,0,${R()*a})`:`rgba(255,255,255,${R()*a*.5})`;x.fillRect(R()*64|0,R()*64|0,1+R()*2|0,1+R()*2|0)}};
const tex=(bg,f,n=420,a=.22)=>mk(64,64,x=>{box(x,bg,0,0,64,64);f(x);grit(x,n,a)}).d;
const riv=(x,...p)=>{for(let i=0;i<p.length;i+=2){box(x,'#0006',p[i],p[i+1]+1,3,3);box(x,'#d8d2c0',p[i],p[i+1],2,2)}};
const plate=x=>{box(x,'#5f8784',1,1,62,30);box(x,'#547a78',1,33,30,30);box(x,'#5a827f',33,33,30,30);box(x,'#8ab0aa',1,1,62,2);box(x,'#8ab0aa',1,33,30,2);box(x,'#8ab0aa',33,33,30,2);riv(x,4,5,57,5,4,26,57,26,4,37,26,37,36,37,57,37,4,57,26,57,36,57,57,57);for(let i=0;i<6;i++)box(x,'#a2543a55',R()*60,R()*30+4,2,12+R()*20)};
const T=[];
T[1]=tex('#2b4443',plate);
T[2]=tex('#253735',x=>{[[2,12,'#b0663f'],[17,18,'#6c8a86'],[38,9,'#c9a45c'],[50,12,'#7a5044']].forEach(([a,w,c])=>{box(x,c,a,0,w,64);box(x,'#0007',a+w*.65,0,w*.35,64);box(x,'#fff5',a+2,0,2,64);box(x,c,a-1,20,w+2,6);box(x,'#0005',a-1,25,w+2,2)})});
T[3]=tex('#5a3440',x=>{for(let i=0;i<46;i++){const a=R()*64,b=R()*64,r=3+R()*7;[-64,0,64].forEach(o=>orb(x,a+o,b,r,['#d9776f','#a94f62','#e0a183'][i%3],'#43222f'));}for(let i=0;i<9;i++)ell(x,R()*64,R()*64,1.3,1.3,'#8ffff0')},300,.2);
T[4]=tex('#2b4443',x=>{plate(x);ell(x,32,32,23,23,'#1b2b2a');ell(x,32,32,21,21,'#c99a55');ell(x,32,32,16,16,'#0a4a5c');ell(x,32,38,13,8,'#14798a');ell(x,26,25,4,2.5,'#eafffb',-.6);ell(x,37,37,2,2,'#7dfff0');ell(x,30,42,1.4,1.4,'#7dfff0');for(let i=0;i<8;i++)ell(x,32+18.5*Math.cos(i*PI/4),32+18.5*Math.sin(i*PI/4),1.6,1.6,'#5c3f1e')},260);
T[5]=tex('#324a48',x=>{box(x,'#1a2a2a',4,6,56,30);for(let i=0;i<4;i++)for(let j=0;j<7;j++)box(x,['#ff6a52','#f1ece0','#6ff0e0','#24504e','#24504e'][R()*5|0],8+j*7.4,10+i*6,5,3);box(x,'#8a6f46',4,40,56,4);for(let i=0;i<5;i++){ell(x,10+i*11,53,4,4,'#172423');box(x,'#f1ece0',9+i*11,49,2,5)}},240);
T[9]=tex('#8c3526',x=>{box(x,'#c14a35',3,3,58,58);ell(x,32,32,22,22,'#6b2419');ell(x,32,32,18,18,'#c14a35');for(let i=0;i<4;i++)line(x,'#f1ece0',4,32,32,32+16*Math.cos(i*PI/2+.78),32+16*Math.sin(i*PI/2+.78));ell(x,32,32,5,5,'#f1ece0');riv(x,6,6,55,6,6,55,55,55)},260);
const dtex=(a,b,c)=>tex(a,x=>{box(x,b,2,2,60,60);for(let i=0;i<5;i++){box(x,'#0005',6,9+i*11,52,3);box(x,'#fff3',6,12+i*11,52,1)}box(x,a,26,0,12,64);ell(x,32,32,8,8,'#182423');ell(x,32,32,5,5,c)},260);
T[10]=dtex('#4d5f58','#8d8a72','#f1ece0');T[11]=dtex('#7d2c20','#c9523c','#ff8a70');T[12]=dtex('#1c6a6c','#3aa39d','#8ffff0');T[13]=T[1];
T[17]=tex('#1a1c22',x=>{box(x,'#3a3e48',3,3,58,58);box(x,'#23262e',8,8,48,48);for(const[a,b]of[[12,12],[52,12],[12,52],[52,52]])ell(x,a,b,3,3,'#8a8f98');[['#c9523a',20],['#5fd8cc',32],['#b880ff',44]].forEach(([c,a])=>{ell(x,a,32,6,6,'#0a0b0e');ell(x,a,32,4,4,c);ell(x,a-1,31,1.5,1.5,'#ffffff')});box(x,'#c99a55',8,46,48,3);box(x,'#c99a55',8,15,48,3)},260);
T[16]=tex('#0b0f10',x=>{for(let i=0;i<6;i++){box(x,'#2e3a3a',3+i*10.5,0,6,64);box(x,'#6f8682',4+i*10.5,0,2,64);box(x,'#121818',7+i*10.5,0,2,64)}for(const y of[8,52]){box(x,'#3a4644',0,y,64,6);box(x,'#8a9e98',0,y,64,1)}box(x,'#ff3a2a',28,26,8,8);box(x,'#ffd0c0',30,28,4,4)},260);
const F=[tex('#33403d',x=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){box(x,'#4c5c57',i*8+1,j*8+1,6,6);box(x,'#18211f',i*8+3,j*8+3,3,3)}}),tex('#3d3a33',x=>{for(const[a,b]of[[1,1],[33,1],[1,33],[33,33]]){box(x,'#59564b',a,b,30,30);box(x,'#716d5f',a,b,30,1)}},700,.3),tex('#402c33',x=>{for(let i=0;i<60;i++)ell(x,R()*64,R()*64,2+R()*5,1+R()*4,['#5a3a42','#332329','#6e4a4c'][i%3])},500)];
const CE=[tex('#22302f',x=>{box(x,'#30423f',1,1,62,62);box(x,'#1a2625',0,28,64,8);riv(x,4,4,57,4,4,57,57,57)}),tex('#272c2a',x=>{box(x,'#3a403c',4,0,10,64);box(x,'#5a4436',22,0,7,64);box(x,'#333a37',40,0,18,64)}),tex('#2b1d25',x=>{for(let i=0;i<40;i++)orb(x,R()*64,R()*64,3+R()*6,'#58353f','#261821')})];

const post=(x,w,h,n)=>{x.globalCompositeOperation='source-atop';for(let i=0;i<n;i++){x.fillStyle=R()<.65?`rgba(0,0,0,${R()*.4})`:`rgba(255,235,200,${R()*.16})`;x.fillRect(R()*w|0,R()*h|0,1+R()*3|0,1+R()*3|0)}for(let i=0;i<60;i++){x.fillStyle=`rgba(205,235,228,${R()*.3})`;x.fillRect(R()*w|0,R()*h*.7|0,1,2+R()*5|0)}box(x,'rgba(5,12,18,.2)',0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(1,4,8,.82)');box(x,g,0,0,w,h);x.globalCompositeOperation='source-over'};
const frames=(w,h,f,g='#1d7f77')=>{const base=[[-1],[0],[1],[0,1]].map(k=>mk(w,h,x=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');f(q,k[0],k[1],0);post(q,w,h,700);for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2]])x.drawImage(c,a,b);x.globalCompositeOperation='source-atop';box(x,'#030608',0,0,w,h);x.globalCompositeOperation='source-over';const rm=document.createElement('canvas');rm.width=w;rm.height=h;const z=rm.getContext('2d');z.drawImage(c,0,0);z.globalCompositeOperation='source-atop';box(z,'#4d7f80',0,0,w,h);x.globalAlpha=.75;x.drawImage(rm,-1,-1);x.globalAlpha=1;x.drawImage(c,0,0)}));
 const a=base.map((b,i)=>mk(w,h,x=>{x.drawImage(b.c,0,0);f(x,i-1>1?0:i-1,i==3,1)}));
 const tint=(s,c)=>mk(w,h,x=>{x.drawImage(s.c,0,0);x.globalCompositeOperation='source-atop';box(x,c,0,0,w,h)});a[4]=tint(a[3],'#ffd8c077');
 [.72,.42,.2].forEach((s,i)=>a[5+i]=mk(w,h,x=>{ell(x,w/2,h-6,w*(.25+i*.1),6,g);x.save();x.translate(w/2,h-3);x.scale(1+i*.08,s);x.rotate(i*.12);x.translate(-w/2,-h);x.drawImage(base[3].c,0,0);x.restore();x.globalCompositeOperation='source-atop';box(x,`rgba(4,14,18,${.1+i*.12})`,0,0,w,h)}));a[8]=tint(a[3],'#ff5a3070');return a};
const limb=(x,c,hi,wd,...p)=>{line(x,c,wd,...p);line(x,hi,wd*.28,...p.map((v,i)=>v-wd*.2))};
const fang=(x,a,b,w,l,c='#b8ab84')=>{poly(x,c,a-w,b,a+w,b,a+w*.2,b+l);poly(x,'#6b5c40',a,b,a+w,b,a+w*.2,b+l)};
const glare=(x,a,b,r,t,c='#ff5a24')=>{x.save();x.translate(a,b);x.rotate(t);x.globalAlpha=.3;ell(x,0,0,r*2.1,r*1.5,c);x.globalAlpha=1;poly(x,c,-r*1.4,0,-r*.2,-r*.8,r*1.4,-r*.1,0,r*.7);ell(x,0,-r*.05,r*.5,r*.42,'#fff3c0');x.restore()};
const drool=(x,...p)=>{for(let i=0;i<p.length;i+=3){line(x,'#a9c4b4',1.3,p[i],p[i+1],p[i]+1,p[i+1]+p[i+2]);ell(x,p[i]+1,p[i+1]+p[i+2],1.5,2.6,'#c4dccb')}};
const rag=(x,c,a,b,w,l)=>{for(let i=0;i<4;i++)poly(x,c,a+i*w/4,b,a+(i+1)*w/4,b,a+(i+.6)*w/4,b+l*(.5+(i*7%5)/8))};
const S={};
S.c=frames(180,130,(x,p,at,G)=>{ // 집게꾼: spider-legged crusher
 const Y=at?-10:0;if(G){for(const s of[-1,1]){glare(x,90+s*13,58+Y,5,s*.45);glare(x,90+s*25,51+Y,3.4,s*.6);glare(x,90+s*7,47+Y,2.4,s*.3)}return}
 for(const s of[-1,1])for(let i=0;i<4;i++){const k=p*(i%2?1:-1)*s*5;limb(x,'#1f0a0e','#6b2d26',8-i,90+s*24,68+Y,90+s*(46+i*9),22+i*13+k+Y,90+s*(54+i*10),126-i*5+Math.min(0,k));poly(x,'#6b261f',90+s*(44+i*9),20+i*13+k+Y,90+s*(50+i*9),8+i*13+k+Y,90+s*(51+i*9),25+i*13+k+Y)}
 orb(x,90,64+Y,42,'#6e2c24','#12060a');ell(x,90,80+Y,32,20,'#1f090e');
 for(let i=-4;i<5;i++){const a=-PI/2+i*.32,l=i%2?16:26;poly(x,'#54201c',90+36*Math.cos(a-.12),58+32*Math.sin(a-.12)+Y,90+(36+l)*Math.cos(a),58+(32+l)*Math.sin(a)+Y,90+36*Math.cos(a+.12),58+32*Math.sin(a+.12)+Y)}
 for(let i=0;i<12;i++)ell(x,62+i*5.2,34+(i*7%11)+Y,2+i%3,1.6+i%2,i%2?'#c08a68':'#5b2a24');
 const m=at?20:11;poly(x,'#0c0306',70,72+Y,110,72+Y,103,82+m+Y,90,90+m+Y,77,82+m+Y);poly(x,'#7d1c22',80,80+Y,100,80+Y,90,86+m+Y);for(let i=0;i<7;i++)fang(x,72+i*6,71+Y,3,i%2?17:10);for(let i=0;i<4;i++)poly(x,'#a0946e',78+i*7,88+m*.7+Y,84+i*7,88+m*.7+Y,81+i*7,74+m*.6+Y);
 drool(x,78,98+m*.5+Y,15,91,104+m*.6+Y,9,104,94+m*.5+Y,19);rag(x,'#1f3a2e',58,94+Y,22,30);rag(x,'#274536',100,96+Y,24,26);for(let i=0;i<8;i++){x.strokeStyle=i%2?'#8a7a58':'#4d4534';x.lineWidth=2;x.beginPath();x.ellipse(64+i*7.4,38+Math.sin(i*.45)*9+Y,4,2.6,.4,0,7);x.stroke()}
 // huge crusher + hooked blade
 const cy=at?53:66+p*3,cx=at?140:146;limb(x,'#260d11','#6b2d26',14,118,68+Y,150,82+Y,cx+6,cy+12);x.save();x.translate(cx,cy);x.rotate(at?-.35:.25);orb(x,0,4,25,'#7c3328','#17070b');poly(x,'#5f241e',-22,0,-24,-40,-6,-50,-3,-8);poly(x,'#4a1a18',22,0,28,-34,14,-48,1,-6);for(let i=0;i<4;i++){poly(x,'#b8ab84',-8,-38+i*9,2,-34+i*9,-7,-30+i*9);poly(x,'#9a8d68',15,-38+i*9,5,-33+i*9,14,-29+i*9)}x.restore();
 const by=at?37:60-p*3;limb(x,'#260d11','#6b2d26',10,62,70+Y,34,80+Y,30,by+16);poly(x,'#5f241e',20,by+20,12,by-16,30,by-34,24,by-6,40,by+14);poly(x,'#b8ab84',14,by-14,30,by-34,22,by-8)},'#7d1c22');
S.l=frames(140,170,(x,p,at,G)=>{ // 초롱잡이: gaunt angler stalker
 const b=at?-4:0;if(G){ell(x,47,46+b,2.6,2.6,'#f4fff0');ell(x,87,46+b,2.6,2.6,'#f4fff0');x.globalAlpha=.35;ell(x,112,24,at?17:12,at?17:12,at?'#ff5a24':'#6ff0e0');x.globalAlpha=1;ell(x,112,24,7,8,at?'#ff5a24':'#a8fff4');ell(x,112,24,4,4,'#ffffff');return}
 for(const s of[-1,1]){const k=p*s*9;limb(x,'#152522','#3f5a4c',12,70+s*13,112,70+s*(24)+k*.4,136,70+s*20+k,162);for(let i=-1;i<2;i++)line(x,'#8d8a68',3,70+s*20+k,162,70+s*20+k+i*9,168)}
 poly(x,'#1c2f29',42,66,98,66,90,120,50,120);for(let i=0;i<5;i++){line(x,'#5d7a66',3,67,78+i*8,48+i*1.5,74+i*8);line(x,'#5d7a66',3,73,78+i*8,92-i*1.5,74+i*8)}poly(x,'#6f5420',44,66,62,66,56,104,47,92);poly(x,'#59431a',98,66,84,66,86,98,94,112);poly(x,'#3b2d12',50,112,90,112,94,134,80,124,72,138,62,124,48,136);
 for(const s of[-1,1]){const hx=at?70+s*48:70+s*(50+p*4),hy=at?112:132+p*s*5;limb(x,'#1c322b','#4d6f5b',11,70+s*30,74,70+s*(at?64:50),at?84:98,hx,hy);if(at)ell(x,hx,hy,9,8,'#5d7a66');for(let i=-2;i<3;i++)line(x,'#b8ab84',at?3.4:2.6,hx,hy,hx+i*(at?7:4),hy+(at?16:12),hx+i*(at?8:5)-s*3,hy+(at?42:27))}
 poly(x,'#1e332e',34,40,2,18,14,44,4,62,36,58);poly(x,'#1e332e',104,40,138,44,126,56,134,70,104,60);
 const g=x.createRadialGradient(58,24+b,4,68,46+b,44);g.addColorStop(0,'#7c8c7c');g.addColorStop(.5,'#2f4540');g.addColorStop(1,'#0a1413');ell(x,68,44+b,39,34,g);for(let i=0;i<6;i++)poly(x,'#4d6f5b',40+i*10,16+Math.abs(i-2.5)*3+b,47+i*10,2+Math.abs(i-2.5)*4+b,50+i*10,16+Math.abs(i-2.5)*3+b);
 const m=at?34:20;ell(x,68,64+b,34,m*.8,'#1a0509');ell(x,68,70+b,20,m*.45,'#5d141c');line(x,'#2b4538',7,34,62+b,44,68+m*.75+b,68,72+m*.8+b,92,68+m*.75+b,102,62+b);
 for(let i=0;i<10;i++){const q=Math.abs(i-4.5);fang(x,37+i*7,52+q*1.5+b,2.8,(i%2?24:15)*(at?1.15:.9));poly(x,'#a0946e',39+i*6.5,72+m*.75-q*2.4+b,44+i*6.5,72+m*.75-q*2.4+b,41+i*6.5,(i%2?50:60)+m*.6+b)}
 ell(x,47,45+b,12,10,'#040908');ell(x,87,45+b,12,10,'#040908');for(const a of[40,54,80,94])line(x,'#0d1a18',2,a,54+b,a+2,66+b);drool(x,50,84+b+m*.4,20,66,90+b+m*.4,12,84,84+b+m*.4,26);rag(x,'#3b2d12',26,70,16,44);rag(x,'#2f240f',98,70,16,50);line(x,'#2b4538',5,66,12+b,74,2,98,2,112,16);for(const a of[50,76])line(x,'#8fb8a888',1.5,a,90+b,a+2,104+b)});
S.j=frames(150,170,(x,p,at,G)=>{ // 종해파리: cracked bell with something living inside
 if(G){const r=at?17:12;x.globalAlpha=.35;ell(x,75,78,r*1.5,r*1.4,'#ff2f5c');x.globalAlpha=1;ell(x,75,78,r,r*.9,'#ff2f5c');ell(x,75,78,r*.62,r*.55,'#fff0c0');ell(x,75,78,2.4,r*.6,'#100206');for(const[a,b,t]of[[40,48,.5],[110,48,-.5],[54,32,.4],[96,32,-.4]])glare(x,a,b,4,t,'#ff2f5c');line(x,'#ff2f5c',2,70,12,64,26,73,38,66,52);return}
 for(let i=0;i<11;i++){const a=22+i*10.6,k=p*(i%2?7:-7),e=at?166:148+i%3*8;limb(x,i%2?'#5d2148':'#38142f',i%2?'#b8587f':'#7a3560',i%3?4:7,a,74,a+k+(a-75)*.1,104,a-k,126,a+k*.8+(at?(a-75)*.35:0),e);for(let j=0;j<3;j++)poly(x,'#a0946e',a+k*.4,100+j*16,a+k*.4+7,105+j*16,a+k*.4,108+j*16)}
 ell(x,75,78,56,at?25:19,'#12040c');for(let i=0;i<13;i++){const q=(i-6)/6.6;fang(x,75+q*52,68-q*q*3,3.4,i%2?20:13);poly(x,'#857954',72+q*44,96-q*q*14,78+q*44,96-q*q*14,75+q*44,(at?86:84)-q*q*12)}
 const g=x.createLinearGradient(12,0,140,0);g.addColorStop(0,'#5f6a4c');g.addColorStop(.3,'#54452a');g.addColorStop(1,'#0e0a09');x.fillStyle=g;x.beginPath();x.moveTo(8,78);x.bezierCurveTo(26,56,14,10,75,8);x.bezierCurveTo(136,10,124,56,142,78);x.quadraticCurveTo(75,52,8,78);x.fill();
 for(const[a,b,c]of[[30,42,6],[25,58,5]])line(x,'#3d2712',3,a,b,75,b-c,150-a,b);for(let i=0;i<7;i++)poly(x,'#332a1c',22+i*17,24+Math.abs(i-3)**2*2.2,28+i*17,Math.abs(i-3)**2*3,32+i*17,24+Math.abs(i-3)**2*2.2);
 for(let i=0;i<14;i++)ell(x,24+i*7.6,26+(i*13%34),3+i%3,2+i%2*2,i%2?'#1f5a50':'#2f7a68');for(const[a,b]of[[40,48],[110,48],[54,32],[96,32]])ell(x,a,b,9,6,'#140a06');line(x,'#0a0405',5,70,10,64,26,73,38,66,54);line(x,'#0a0405',3,73,38,86,46);line(x,'#0a0405',3,64,26,50,24);for(const a of[18,34,112,128])line(x,'#1c3b33',3,a,70,a+p*3,92,a-p*2,118);drool(x,52,92,16,97,90,22)},'#8a2048');
S.W=frames(250,158,(x,p,at,G)=>{ // 심연의 여왕
 if(G){for(const[a,b,r,t]of[[100,62,8,.35],[150,62,8,-.35],[80,50,5,.5],[170,50,5,-.5],[111,44,4,.2],[139,44,4,-.2],[68,66,4,.6],[182,66,4,-.6]])glare(x,a,b,r,t,'#ff3f6a');if(at){x.globalAlpha=.4;ell(x,125,106,28,20,'#ff7a30');x.globalAlpha=1;ell(x,125,106,17,12,'#ff8a3a');ell(x,125,106,9,6,'#fff6d0')}return}
 for(const s of[-1,1])for(let i=0;i<5;i++){const u=at?44-i*9:p*s*(i%2?5:-5);limb(x,i%2?'#3d1230':'#571a3a',i%2?'#8a3a5c':'#a8475a',15-i*1.6,125+s*34,98,125+s*(62+i*9),62+i*17-u,125+s*(84+i*6),84+i*13-u*1.2,125+s*(94+i*6),150-i*4-u*1.6);for(let j=0;j<3;j++)ell(x,125+s*(66+i*8+j*9),68+i*16-u+j*7,3,2.4,'#d98a86')}
 poly(x,'#2a0c22',52,150,70,80,125,48,180,80,198,150);orb(x,125,82,58,'#7a2a44','#12050f');
 for(let i=0;i<11;i++){const a=-PI/2+(i-5)*.27,l=i%2?22:40-Math.abs(i-5)*2;poly(x,'#4a1a2c',125+50*Math.cos(a-.1),80+48*Math.sin(a-.1),125+(50+l)*Math.cos(a+.05),82+(44+l*.85)*Math.sin(a),125+50*Math.cos(a+.1),80+48*Math.sin(a+.1));line(x,'#b89a78',1.5,125+52*Math.cos(a-.06),80+48*Math.sin(a-.06),125+(48+l)*Math.cos(a+.05),82+(43+l*.85)*Math.sin(a))}
 for(const[a,b,r]of[[100,62,13],[150,62,13],[80,50,9],[170,50,9],[111,44,7],[139,44,7],[68,66,7],[182,66,7]])ell(x,a,b,r*1.15,r*.8,'#0f030a');
 const m=at?38:25;ell(x,125,108,50,m,'#0d0207');ell(x,125,110,34,m*.65,'#5d1020');ell(x,125,112,20,m*.4,'#1d040a');for(let i=0;i<13;i++){const q=(i-6)/6.5;fang(x,125+q*48,108-m*Math.sqrt(1-q*q*.9)*.95,4,i%2?28:17);poly(x,'#93865f',120+q*46,110+m*Math.sqrt(1-q*q*.9),130+q*46,110+m*Math.sqrt(1-q*q*.9),125+q*44,110+m*.2+(i%2?-4:4))}
 drool(x,98,108+m*.8,22,125,112+m*.8,14,150,108+m*.8,28);rag(x,'#1f0a1a',52,120,50,44);rag(x,'#1f0a1a',150,120,50,44);for(const s of[-1,1])poly(x,'#4d182c',125+s*44,90,125+s*66,112,125+s*(at?58:34),150,125+s*52,114);for(const a of[104,119,141])line(x,'#d9a0a488',2,a,118+m*.6,a+1,140+m*.3)},'#8a2048');
S.p=frames(130,130,(x,p,at,G)=>{const R0=at?50:36,cx=65,cy=68+p*1.5;
 if(G){for(const s of[-1,1])glare(x,cx+s*15,cy-14,at?5:4,s*.3,'#f6ff6a');for(let i=0;i<9;i++){const a=i*.7+1,rr=R0*.62;ell(x,cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8,2,2,'#c8ff70')}return}
 for(let i=0;i<24;i++){const a=i/24*PI*2,l=at?24:13;poly(x,'#2e2416',cx+Math.cos(a-.09)*R0*.88,cy+Math.sin(a-.09)*R0*.88,cx+Math.cos(a)*(R0+l),cy+Math.sin(a)*(R0+l),cx+Math.cos(a+.09)*R0*.88,cy+Math.sin(a+.09)*R0*.88);line(x,'#d8cfb0',1.4,cx+Math.cos(a)*R0,cy+Math.sin(a)*R0,cx+Math.cos(a)*(R0+l-2),cy+Math.sin(a)*(R0+l-2))}
 poly(x,'#34402a',cx-4,cy+R0*.5,cx-18+p*5,cy+R0+16,cx+10+p*5,cy+R0+18);
 const g=x.createRadialGradient(cx-R0*.3,cy-R0*.4,3,cx,cy,R0);g.addColorStop(0,at?'#c9ae86':'#7c7c50');g.addColorStop(.6,at?'#6e4a3a':'#3e3e24');g.addColorStop(1,'#12120a');ell(x,cx,cy,R0,R0*.92,g);
 ell(x,cx,cy+R0*.4,R0*.68,R0*.42,at?'#d8c4a4':'#86846a');
 if(at)for(let i=0;i<8;i++)line(x,'#a8303a',1.3,cx-R0*.7+i*R0*.2,cy-R0*.55,cx-R0*.62+i*R0*.18+5,cy-4,cx-R0*.7+i*R0*.2,cy+R0*.45);
 for(let i=0;i<14;i++)ell(x,cx-R0*.7+((i*37)%100)/100*R0*1.4,cy-R0*.65+((i*53)%100)/100*R0*.8,2.6,2,'#1c1c0a');
 for(const s of[-1,1])poly(x,'#4a5432',cx+s*R0*.85,cy+2,cx+s*(R0+13),cy-12+p*3*s,cx+s*(R0+10),cy+12);
 for(const s of[-1,1]){ell(x,cx+s*15,cy-14,10,11,'#0e0e06');ell(x,cx+s*15,cy-15,8,8,'#cfc48c');ell(x,cx+s*15,cy-14,3.5,6,'#060603');ell(x,cx+s*15-3,cy-18,1.6,1.6,'#fff')}
 ell(x,cx,cy+9,10,at?8:5,'#140406');for(let i=0;i<5;i++){poly(x,'#efe6c8',cx-9+i*4,cy+5,cx-6+i*4,cy+5,cx-7.5+i*4,cy+10);poly(x,'#d8ceb0',cx-9+i*4,cy+13+(at?3:0),cx-6+i*4,cy+13+(at?3:0),cx-7.5+i*4,cy+9)}
 drool(x,cx-4,cy+14,12,cx+5,cy+14,8)},'#5a5a28');
S.n=frames(120,170,(x,p,at,G)=>{
 if(G){x.globalAlpha=.45;ell(x,60,40,15,14,'#7dff9a');x.globalAlpha=1;ell(x,60,41,6,7,'#c8ffd0');ell(x,60,41,2,5,'#062010');if(at){x.globalAlpha=.5;ell(x,60,98,12,12,'#ff3a2a');x.globalAlpha=1;ell(x,60,98,4,4,'#ffe0c0')}return}
 for(const s of[-1,1]){const k=p*s*6;limb(x,'#24241e','#4d4b42',16,60+s*12,110,60+s*14+k*.4,138,60+s*13+k,156);box(x,'#2e281e',60+s*13+k-12,152,24,16);box(x,'#8a6f46',60+s*13+k-12,152,24,3)}
 poly(x,'#353228',28,62,92,62,98,120,22,120);poly(x,'#25231c',60,62,92,62,98,120,60,120);
 for(let i=0;i<4;i++)line(x,'#1c1a14',2,30+i*3,74+i*12,90-i*3,74+i*12);
 box(x,'#5a4a30',26,108,68,8);box(x,'#c9a45c',56,108,8,8);for(const a of[34,46,74,86])box(x,'#3a3a34',a,116,6,10);
 for(let i=0;i<10;i++)ell(x,32+((i*37)%58),72+((i*53)%40),2.6,2.1,'#9a9f90');
 rag(x,'#1a3428',24,114,28,32);rag(x,'#22402f',70,114,26,28);
 poly(x,'#7a5a22',36,56,84,56,80,74,40,74);line(x,'#c9a45c',2,38,58,82,58);for(const a of[42,52,68,78])ell(x,a,66,2,2,'#e9d08a');
 if(at){limb(x,'#302d24','#57534a',13,34,66,40,92,52,102);limb(x,'#302d24','#57534a',13,86,66,80,92,68,102);box(x,'#2e2418',46,88,28,24);box(x,'#8a6f46',46,88,28,3);ell(x,60,98,12,12,'#140e08');ell(x,60,98,8,8,'#4a3a24');ell(x,60,98,4,4,'#0a0806');poly(x,'#c9cfc8',55,91,65,91,60,80)}
 else{limb(x,'#302d24','#57534a',13,32,66,26+p*2,92,36,112);limb(x,'#302d24','#57534a',13,88,66,98,90,90,110);x.save();x.translate(60,110);x.rotate(-.5);box(x,'#2e2418',-36,-5,62,10);box(x,'#8a6f46',-36,-5,62,3);box(x,'#4a3a24',20,-8,11,16);poly(x,'#c9cfc8',27,-3,46,0,27,3);line(x,'#8a8f80',1.5,46,0,54,-3,60,2);x.restore()}
 line(x,'#16160f',6,84,40,102,52,100,76,106,96);line(x,'#55534a',1.5,84,39,101,51,99,75,105,95);ell(x,106,98,4,4,'#3a3a30');
 const g=x.createRadialGradient(50,26,4,60,40,31);g.addColorStop(0,'#d8b060');g.addColorStop(.5,'#8a6428');g.addColorStop(1,'#2a1c0a');ell(x,60,40,31,30,g);
 for(let i=0;i<6;i++)box(x,'#3a6a4a',36+i*9,22+(i%3)*14,4,7);for(let i=0;i<7;i++)ell(x,40+((i*41)%40),20+((i*29)%40),2.4,2,'#a8a898');
 for(const s of[-1,1]){ell(x,60+s*24,40,7,8,'#4a3010');ell(x,60+s*24,40,4.5,5.5,'#0a100c')}
 ell(x,60,40,16,15,'#5a3e14');ell(x,60,40,12,11,'#081009');
 for(let i=0;i<6;i++)line(x,i%2?'#3a5a3a':'#26442c',2.2,60,44,50+i*4,50+i%2*3,48+i*5,60+i*1.5);
 line(x,'#d8e8d8',1,51,31,58,38,54,45);line(x,'#d8e8d8',1,58,38,67,33);line(x,'#d8e8d8',1,58,38,63,46);
 for(let i=0;i<8;i++){const a=i*PI/4;ell(x,60+15*Math.cos(a),40+14*Math.sin(a),1.4,1.4,'#e9d08a')}
 poly(x,'#6a4c1c',32,58,88,58,82,66,38,66);drool(x,56,56,16,64,54,10)},'#1e2a1e');
S.v=frames(170,90,(x,p,at,G)=>{const hy=at?24:40,hx=at?120:114;
 if(G){for(let i=0;i<6;i++)ell(x,30+i*14,66-Math.sin(i*.9+p)*5,2,2,'#ff6ae0');for(const[a,b]of[[hx-8,hy-7],[hx+1,hy-10],[hx+9,hy-7]])glare(x,a,b,2.6,0,'#ff5ad8');return}
 const pts=[];for(let i=0;i<=13;i++){const t=i/13;pts.push([8+t*(hx-18),74-Math.sin(t*PI*2+p*.9)*7*(1-t)-t*(74-hy-8)])}
 for(let i=0;i<pts.length;i++){const[a,b]=pts[i],r=5+i*.95;ell(x,a,b,r*1.25,r,'#170812');ell(x,a-1,b-r*.35,r*.95,r*.45,'#4a1e3c');if(i%2)ell(x,a,b+r*.3,r*.8,r*.3,'#2a1020');for(let k=-1;k<2;k++)poly(x,'#22091c',a-2.5,b-r*.8,a+k*3,b-r-5-(i%3)*2,a+2.5,b-r*.8)}
 for(let i=1;i<pts.length;i+=2){const[a,b]=pts[i];poly(x,'#5a2246',a-4,b+4,a,b+11+p*2,a+4,b+4)}
 x.save();x.translate(hx,hy);x.rotate(at?-.38:-.1);ell(x,-2,0,22,15,'#22091c');ell(x,-6,-5,15,6,'#5a2a4c');for(const a of[-12,-6,0])ell(x,a,-9,2,2,'#c8b8a8');
 const jw=at?17:8;poly(x,'#0a0206',2,-2,36,-7-jw*.3,36,6+jw,2,6);ell(x,20,2+jw*.3,8,jw*.4,'#5a0c18');
 for(let i=0;i<8;i++){poly(x,'#efe2d0',6+i*3.7,-3-jw*.25,8+i*3.7,-3-jw*.25,7+i*3.7,4);poly(x,'#d8ccb8',6+i*3.7,6+jw*.9,8+i*3.7,6+jw*.9,7+i*3.7,1)}
 for(let i=0;i<4;i++)line(x,'#7a2a5a',1.2,-16+i*4,3,-18+i*4,10);x.restore();drool(x,hx+22,hy+12,14)},'#2e0c26');
S.q=frames(170,140,(x,p,at,G)=>{const ey=at?36:46;
 if(G){for(const s of[-1,1])glare(x,85+s*14,ey,4,s*.3,'#ffaa40');if(at){x.globalAlpha=.55;ell(x,85,74,26,17,'#ff7a30');x.globalAlpha=1}for(const[a,b]of[[58,66],[112,66]])ell(x,a,b,3,3,'#ffd080');return}
 for(const s of[-1,1])for(let i=0;i<3;i++){const k=p*(i%2?1:-1)*s*5;limb(x,'#24100a','#5a3220',9,85+s*30,104,85+s*(52+i*10),92+k,85+s*(58+i*11),136)}
 const g=x.createLinearGradient(30,0,140,0);g.addColorStop(0,'#4a3c2e');g.addColorStop(.4,'#6e5840');g.addColorStop(1,'#1e1610');x.fillStyle=g;x.beginPath();x.moveTo(28,112);x.bezierCurveTo(30,40,50,14,85,12);x.bezierCurveTo(120,14,140,40,142,112);x.closePath();x.fill();
 for(const y of[40,70,98])line(x,'#22180f',3,32,y,138,y);for(let i=0;i<16;i++)ell(x,38+((i*41)%96),22+((i*29)%84),1.8,1.8,'#c9a45c');
 for(let i=0;i<11;i++)box(x,'#8a3a1a77',38+i*9,28+(i%3)*14,3,18+(i%4)*6);for(let i=0;i<14;i++)ell(x,34+((i*53)%100),28+((i*31)%78),3,2.5,'#a8a090');
 for(const[a,b]of[[58,66],[112,66]]){ell(x,a,b,9,9,'#b08a40');ell(x,a,b,6,6,'#120806')}
 ell(x,85,18,12,5,'#2a2018');box(x,'#6a5a40',80,4,10,12);for(let i=0;i<6;i++){x.strokeStyle=i%2?'#6a6a60':'#34342e';x.lineWidth=2;x.beginPath();x.ellipse(88+i*4,8-i*1,3,2,.6,0,7);x.stroke()}
 const op=at?20:9;ell(x,85,76,28,op,'#080303');
 for(const s of[-1,1]){line(x,'#341810',4,85+s*8,76-op*.5,85+s*14,ey);ell(x,85+s*14,ey,5.5,5.5,'#140804')}
 for(let i=0;i<7;i++)fang(x,62+i*7.5,76-op*.5,2.4,op*.95,'#c8bc9c');
 for(const s of[-1,1]){const cy=at?56:98+p*s*2,cx=85+s*(at?62:52);limb(x,'#341408','#6a3220',12,85+s*26,102,85+s*44,at?84:110,cx,cy+8);x.save();x.translate(cx,cy);x.rotate(s*(at?-.5:.2));orb(x,0,0,18,'#7a3e22','#200a06');poly(x,'#5a2214',-14,-4,-18,-32,-4,-38,0,-8);poly(x,'#40160c',14,-4,21,-28,10,-36,2,-6);for(let i=0;i<3;i++)poly(x,'#d8cfb4',-6,-30+i*8,2,-27+i*8,-5,-23+i*8);for(let i=0;i<4;i++)ell(x,-8+i*5,6,1.6,1.6,'#a8a090');x.restore()}
 drool(x,78,76+op,12,92,76+op,18)},'#30160c');
S.o4=mk(32,32,x=>{poly(x,'#ff6a3a',16,1,22,16,16,31,10,16);poly(x,'#ffd0a0',16,6,19,16,16,26,13,16);ell(x,16,16,2.5,2.5,'#fff')});
S.o5=mk(32,32,x=>{for(let i=0;i<4;i++){const a=i*PI/4;line(x,'#e8e0b0',3,16-Math.cos(a)*12,16-Math.sin(a)*12,16+Math.cos(a)*12,16+Math.sin(a)*12)}ell(x,16,16,4,4,'#fffbe0')});
const item=f=>mk(48,48,f);
S.m1=item(x=>{for(const[a,b,r,c]of[[17,32,10,'#6c2418'],[31,33,8,'#a8432e'],[24,22,8,'#c9523a']])poly(x,c,a-r,b+r*.5,a,b-r,a+r,b+r*.3,a+r*.2,b+r*.8);line(x,'#f0c0a0',1,20,18,26,26);line(x,'#f0c0a0',1,30,28,33,34)});
S.m2=item(x=>{box(x,'#17302f',18,8,12,7);box(x,'#c99a55',17,6,14,4);ell(x,24,31,12,13,'#103030');ell(x,24,32,10,11,'#5fd8cc');ell(x,24,34,7,8,'#bffff6');ell(x,20,27,2,3,'#ffffff')});
S.m3=item(x=>{poly(x,'#4a1c7a',24,3,32,24,24,45,16,24);poly(x,'#b880ff',24,8,29,24,24,39,19,24);poly(x,'#f0d8ff',24,12,26,22,24,31,22,22);poly(x,'#7040a8',9,31,15,22,20,41,12,43);poly(x,'#7040a8',39,31,33,22,28,41,36,43)});
S.Q=item(x=>{for(let i=0;i<8;i++){x.save();x.translate(24,24);x.rotate(i*PI/4);box(x,'#8a6020',-4,-22,8,9);x.restore()}ell(x,24,24,16,16,'#b8862e');ell(x,24,24,12,12,'#e9bd6c');ell(x,24,24,7,7,'#3a2810');ell(x,24,24,4,4,'#ffe9a0')});
S.G=mk(110,80,x=>{box(x,'#241a12',6,40,98,8);box(x,'#5a4630',6,38,98,4);for(const a of[10,94])box(x,'#241a12',a,46,6,34);box(x,'#36362f',16,24,22,16);box(x,'#6a6a60',16,22,22,4);box(x,'#8a8f80',23,12,8,12);for(let i=0;i<4;i++)box(x,['#c14a35','#8a8f80','#c99a55','#6fe8dc'][i],44+i*8,25,5,13);box(x,'#17302f',70,6,28,32);box(x,'#ffe9a0',73,9,22,15);box(x,'#bffff6',73,26,22,8);for(let i=0;i<3;i++)box(x,'#3a2810',76+i*6,12,3,9);ell(x,58,36,7,3,'#ffd38a')});
S.h=item(x=>{box(x,'#0a3a3c',15,12,18,34);box(x,'#e9f5ee',16,16,16,28);box(x,'#ff6a52',22,21,4,16);box(x,'#ff6a52',17,27,14,4);box(x,'#c99a55',19,9,10,6)});
S.H=item(x=>{box(x,'#17302f',4,16,40,30);box(x,'#f1ece0',5,17,38,27);box(x,'#ff6a52',20,20,8,21);box(x,'#ff6a52',13,27,22,7);line(x,'#c99a55',3,17,16,18,10,30,10,31,16)});
S.a=item(x=>{box(x,'#6d4620',8,26,32,20);box(x,'#b5803a',9,27,30,7);for(let i=0;i<5;i++){box(x,'#d8d2c0',12+i*5,17,3,11);ell(x,13.5+i*5,17,3,2,'#f7f3e4')}});
S.s=item(x=>{for(let i=0;i<4;i++){box(x,'#c14a35',8+i*8,24,7,18);box(x,'#e9bd6c',8+i*8,40,7,6);poly(x,'#e8f0ec',8+i*8,24,11.5+i*8,13,15+i*8,24)}});
S.e=item(x=>{box(x,'#12393b',12,12,24,34);box(x,'#e8fffb',17,18,14,22);box(x,'#6ff0e0',17,28,14,12);box(x,'#c99a55',15,8,6,5);box(x,'#c99a55',27,8,6,5)});
S.A=item(x=>{poly(x,'#173c3c',8,12,18,8,30,8,40,12,36,46,12,46);poly(x,'#4fa89f',11,14,19,11,29,11,37,14,33,43,15,43);ell(x,24,26,7,7,'#c99a55');ell(x,24,26,4,4,'#eafffb')});
const key=c=>item(x=>{ell(x,24,14,10,10,'#14201f');ell(x,24,14,9,9,c);ell(x,24,14,4,4,'#14201f');box(x,c,21,22,6,24);box(x,c,27,34,7,4);box(x,c,27,41,9,4);box(x,'#fff',22,24,2,18)});
S.r=key('#ff6a52');S.k=key('#3fdccc');
S.K=mk(56,110,x=>{box(x,'#17302f',40,58,14,20);box(x,'#ffe9a0',42,61,10,6);box(x,'#bffff6',42,69,10,5);box(x,'#1a2a2a',4,96,48,14);box(x,'#c99a55',4,96,48,4);box(x,'#1a2a2a',4,0,48,12);box(x,'#c99a55',4,8,48,4);const g=x.createLinearGradient(0,0,56,0);g.addColorStop(0,'#5fd8cc');g.addColorStop(.5,'#e8fffb');g.addColorStop(1,'#5fd8cc');x.globalAlpha=.75;box(x,g,9,12,38,84);x.globalAlpha=1;ell(x,28,40,7,8,'#2a6a6a');box(x,'#2a6a6a',21,48,14,30);box(x,'#e8fffb',12,14,3,80);for(const a of[6,46])box(x,'#3a4a48',a,12,4,84)});
const ICV={},ICON={};
function icon(f){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)},Q=(a,b,col)=>P(a,b,1,1,col),X=(a,b,w,h)=>x.clearRect(a,b,w,h);
 const D=(cx,cy,r,col)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++)if((i+.5-cx)**2+(j+.5-cy)**2<=r*r)Q(i,j,col)};
 const N=(a,b,c2,d,col)=>{const n=Math.max(Math.abs(c2-a),Math.abs(d-b))||1;for(let k=0;k<=n;k++)Q(Math.round(a+(c2-a)*k/n),Math.round(b+(d-b)*k/n),col)};
 const A=(cx,cy,r,a0,a1,col)=>{for(let t=a0;t<=a1;t+=.05)Q(Math.round(cx+Math.cos(t)*r-.5),Math.round(cy+Math.sin(t)*r-.5),col)};
 f(P,Q,D,N,A,X);const im=x.getImageData(0,0,16,16),d=im.data,o=new Uint8Array(256);for(let i=0;i<256;i++)o[i]=d[i*4+3]>40;
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const k=j*16+i;if(o[k])continue;if((i>0&&o[k-1])||(i<15&&o[k+1])||(j>0&&o[k-16])||(j<15&&o[k+16])){d[k*4]=6;d[k*4+1]=10;d[k*4+2]=12;d[k*4+3]=255}}x.putImageData(im,0,0);return c}
const IC={
 m1:(P,Q,D,N)=>{P(2,7,5,6,'#5c1e16');P(3,5,3,2,'#5c1e16');P(7,4,5,8,'#a8432e');P(8,2,3,2,'#a8432e');P(12,6,2,5,'#c9523a');N(8,3,8,10,'#e58a6a');P(3,8,1,3,'#8a3428');P(7,8,5,1,'#6c2418');P(10,12,3,2,'#7c2c20');Q(11,5,'#f0b090')},
 m2:(P,Q,D)=>{P(6,1,4,2,'#8a6020');P(6,3,4,2,'#7fa39e');D(8,10,5.3,'#17403e');D(8,10.5,4.3,'#3fc8bc');D(8,11.2,2.6,'#bffff6');P(5,7,1,3,'#ffffff');Q(10,13,'#e8fffb')},
 m3:(P,Q)=>{P(7,1,2,1,'#b880ff');P(6,2,4,2,'#9a60e8');P(5,4,6,6,'#8a50d8');P(6,10,4,2,'#7040b8');P(7,12,2,2,'#5a2a9a');P(9,4,2,6,'#5a2a9a');P(7,3,1,7,'#f0d8ff');P(2,8,2,4,'#6a30a8');Q(2,7,'#b880ff');P(12,7,2,5,'#6a30a8');Q(13,6,'#b880ff')},
 lens:(P,Q,D)=>{D(8,8,6.6,'#3a3e48');D(8,8,5.4,'#c99a55');D(8,8,4.2,'#0b3a3c');D(8,8,3.2,'#36cfc0');P(6,5,2,2,'#e8fffb');P(8,3,1,10,'#0b3a3caa');P(3,8,10,1,'#0b3a3caa')},
 armor:(P,Q)=>{P(3,2,10,8,'#7f8a8a');P(4,10,8,2,'#7f8a8a');P(6,12,4,2,'#7f8a8a');P(3,2,10,1,'#c9d8d2');P(3,2,1,8,'#c9d8d2');P(7,3,2,10,'#5a6666');P(5,6,6,2,'#ff6a52');Q(4,4,'#3a3e48');Q(11,4,'#3a3e48')},
 wrench:(P,Q,D,N,A,X)=>{N(3,13,10,6,'#a9bdb6');N(4,13,11,6,'#a9bdb6');N(3,12,10,5,'#d8e8e0');D(11.5,4.5,3.4,'#a9bdb6');X(11,1,2,4);P(1,12,4,3,'#c14a35');Q(2,12,'#e57558')},
 magnet:(P,Q)=>{P(3,3,3,9,'#c14a35');P(10,3,3,9,'#c14a35');P(3,10,10,3,'#c14a35');P(3,3,1,9,'#e57558');P(3,1,3,2,'#e8f0ec');P(10,1,3,2,'#e8f0ec');P(6,10,4,1,'#7d2c20');Q(7,5,'#ffe9a0');Q(8,7,'#ffe9a0');Q(7,8,'#ffe9a0')},
 reload:(P,Q)=>{P(3,3,6,11,'#8d3a28');P(3,3,1,11,'#c9523a');P(4,1,4,2,'#e9bd6c');P(12,4,1,8,'#6fe8dc');P(11,5,3,1,'#6fe8dc');P(10,6,5,1,'#6fe8dc');P(4,8,4,1,'#5a2418')},
 fin:(P,Q,D)=>{D(8,3.8,2.9,'#5fd8cc');D(12.2,10.5,2.9,'#3aa39d');D(3.8,10.5,2.9,'#3aa39d');Q(7,2,'#bffff6');Q(12,9,'#8fe8e0');D(8,8.5,2.2,'#c99a55');Q(7,8,'#ffe9a0')},
 mag:(P,Q)=>{P(5,2,6,13,'#8d3a28');P(5,2,1,13,'#c9523a');P(6,1,4,1,'#e9bd6c');P(5,7,6,1,'#c99a55');P(12,2,3,1,'#ffe9a0');P(13,1,1,3,'#ffe9a0')},
 oxygen:(P,Q)=>{P(5,3,6,11,'#e9f5ee');P(6,2,4,1,'#e9f5ee');P(9,3,2,11,'#b8c9c2');P(7,0,2,2,'#c99a55');P(5,8,6,2,'#36cfc0');P(6,4,1,3,'#ffffff')},
 absorb:(P,Q,D)=>{D(8,10,5,'#3a3e48');D(8,10,3.5,'#5a6a50');for(const[a,b]of[[7,9],[9,9],[8,11],[6,11],[10,11]])Q(a,b,'#2a3020');P(7,1,2,1,'#ff6a52');P(6,2,4,3,'#ff6a52');P(7,5,2,1,'#c14a35');Q(6,2,'#ffb0a0')},
 coil:(P,Q,D,N)=>{for(let i=0;i<5;i++){N(4,3+i*2,12,4+i*2,'#e9bd6c');N(4,4+i*2,12,5+i*2,'#8a6020')}P(2,2,2,12,'#3a3e48');P(12,2,2,12,'#3a3e48');Q(8,1,'#6fe8dc');Q(9,14,'#6fe8dc')},
 thorn:(P,Q)=>{P(4,4,8,7,'#6a5a44');P(5,11,6,2,'#6a5a44');P(4,4,8,1,'#a8906c');for(const[a,b,w,h]of[[2,4,2,1],[1,5,3,1],[12,4,2,1],[12,5,3,1],[5,2,1,2],[10,2,1,2],[7,1,2,3],[2,8,2,1],[12,8,2,1]])P(a,b,w,h,'#e8dfc0');P(7,6,2,4,'#c14a35')},
 scav:(P,Q)=>{P(2,8,11,6,'#6d4620');P(2,8,11,1,'#b5803a');for(let i=0;i<3;i++){P(3+i*3,4,2,4,'#e9bd6c');Q(3+i*3,3,'#c99a55')}P(13,2,1,6,'#a9bdb6');P(12,7,2,1,'#a9bdb6');Q(12,6,'#a9bdb6')},
 lure:(P,Q,D)=>{P(0,7,16,2,'#3a2e1c');D(4.5,8,3.4,'#3a3e48');D(11.5,8,3.4,'#3a3e48');D(4.5,8,2.3,'#7dff9a');D(11.5,8,2.3,'#7dff9a');Q(3,6,'#e8ffe8');Q(10,6,'#e8ffe8');P(7,7,2,2,'#3a3e48')},
 ripper:(P,Q,D)=>{for(let i=0;i<8;i++){const a=i*PI/4;Q(Math.round(8+Math.cos(a)*6.6-.5),Math.round(8+Math.sin(a)*6.6-.5),'#d8e8e0')}D(8,8,5.6,'#a9bdb6');D(8,8,4.4,'#7f8a8a');D(8,8,1.8,'#3a3e48');P(5,4,2,1,'#e8f0ec');P(9,10,3,1,'#c14a35')},
 cutter:(P,Q)=>{P(4,3,8,11,'#12393b');P(6,2,4,1,'#c99a55');P(4,3,1,11,'#1d6a6c');P(8,4,2,3,'#ffe9a0');P(6,7,4,2,'#ffe9a0');P(7,9,2,3,'#ffe9a0');Q(6,12,'#ffe9a0')},
 heart:(P,Q,D)=>{D(5.5,6,3.2,'#c14a35');D(10.5,6,3.2,'#c14a35');P(3,7,10,2,'#c14a35');P(4,9,8,2,'#c14a35');P(5,11,6,1,'#c14a35');P(6,12,4,1,'#a03028');P(7,13,2,1,'#a03028');P(4,4,2,1,'#ff9a80');P(11,1,2,3,'#a9bdb6');P(7,7,2,1,'#ffd0c0')},
 harp:(P,Q,D,N)=>{N(2,14,12,4,'#c9cfc8');N(3,14,13,4,'#8a8f80');P(11,2,4,2,'#e8f0ec');P(13,2,2,4,'#e8f0ec');Q(10,4,'#e8f0ec');Q(12,6,'#e8f0ec');P(1,12,2,3,'#c14a35');Q(3,14,'#c14a35')},
 vamp:(P,Q,D)=>{D(6,4,2.2,'#c99a55');P(4,4,4,7,'#e9bd6c');P(4,4,1,7,'#fff2c8');P(4,11,4,3,'#8a6020');P(11,8,3,4,'#ff3a2a');P(12,6,1,2,'#ff3a2a');Q(11,8,'#ffb0a0')},
 crit:(P,Q,D,N,A)=>{A(8,8,5.5,0,6.3,'#ff6a52');A(8,8,5,0,6.3,'#ff6a52');P(7,1,2,4,'#ffd0c0');P(7,11,2,4,'#ffd0c0');P(1,7,4,2,'#ffd0c0');P(11,7,4,2,'#ffd0c0');P(7,7,2,2,'#ff3a2a')},
 echo:(P,Q,D,N,A)=>{D(8,8,6.9,'#3a3e48');D(8,8,5.9,'#06201f');A(8.5,8.5,4.6,0,6.3,'#1d6a6c');A(8.5,8.5,2.5,0,6.3,'#1d6a6c');N(8,8,12,4,'#6fe8dc');N(8,8,11,4,'#3aa39d');Q(10,10,'#ff3a2a');Q(5,5,'#ff3a2a');Q(8,8,'#bffff6')},
 c0:(P,Q)=>{P(2,5,5,9,'#8d3a28');P(2,5,1,9,'#c9523a');P(3,3,3,2,'#e9bd6c');P(8,3,6,11,'#a8432e');P(8,3,1,11,'#e57558');P(9,1,4,2,'#e9bd6c');P(8,8,6,1,'#5a2418')},
 c1:(P,Q)=>{for(let i=0;i<3;i++){P(4+i*3,4,1,11,'#c9cfc8');P(3+i*3,3,3,1,'#e8f0ec');Q(4+i*3,1,'#e8f0ec');Q(4+i*3,2,'#e8f0ec')}P(3,9,9,2,'#c99a55')},
 c2:(P,Q)=>{P(4,3,8,11,'#12393b');P(6,2,4,1,'#c99a55');for(let i=0;i<3;i++)P(5,10-i*3,6,2,i<2?'#6fe8dc':'#1d6a6c');P(4,3,1,11,'#1d6a6c')},
 c3:(P,Q)=>{P(2,4,12,10,'#e9f5ee');P(2,4,12,1,'#ffffff');P(6,2,4,2,'#7f8a8a');P(7,6,2,6,'#ff3a2a');P(5,8,6,2,'#ff3a2a');P(2,13,12,1,'#b8c9c2')},
 c4:(P,Q)=>{P(3,2,10,8,'#3aa39d');P(4,10,8,2,'#3aa39d');P(6,12,4,2,'#3aa39d');P(3,2,10,1,'#bffff6');P(3,2,1,8,'#bffff6');P(7,3,2,10,'#1d6a6c');P(11,1,3,1,'#ffe9a0');P(12,0,1,3,'#ffe9a0')},
 c5:(P,Q)=>{P(5,1,2,1,'#b880ff');P(4,2,4,2,'#9a60e8');P(3,4,6,6,'#8a50d8');P(4,10,4,2,'#7040b8');P(5,12,2,2,'#5a2a9a');P(5,3,1,7,'#f0d8ff');P(10,7,5,1,'#ffe9a0');P(12,5,1,5,'#ffe9a0')}};
for(const k in IC){ICV[k]=icon(IC[k]);ICON[k]=ICV[k].toDataURL()}
const icS=k=>mk(48,48,x=>{x.imageSmoothingEnabled=false;x.drawImage(ICV[k],0,0,48,48)});
for(const k of['m1','m2','m3'])S[k]=icS(k);for(const k in IC)if(!/^(m\d|c\d)$/.test(k))S['Q_'+k]=icS(k);
S.V=mk(48,48,x=>{box(x,'#17302f',6,12,36,26);box(x,'#c99a55',6,10,36,4);for(let i=0;i<6;i++)box(x,i<5?'#5fd8cc':'#ffe9a0',10+(i%3)*10,17+(i/3|0)*10,7,7);box(x,'#c99a55',14,38,4,6);box(x,'#c99a55',30,38,4,6)});
S.O=mk(80,40,x=>{ell(x,40,30,38,9,'#1a2418');ell(x,40,29,34,7,'#030803');for(let i=0;i<7;i++)box(x,'#5a6a50',10+i*10,22,3,14);box(x,'#5a6a50',6,28,68,3);ell(x,40,30,36,8,'rgba(0,0,0,0)');for(const a of[20,58])box(x,'#8a6f46',a,0,4,30);for(let i=0;i<3;i++)box(x,'#b5803a',24,4+i*8,34,3);ell(x,40,33,20,3,'#7dff60')});
S.N=mk(90,90,x=>{for(let i=0;i<7;i++){const a=20+((i*37)%50),b=40+((i*23)%40),r=10+(i%3)*5;orb(x,a+8,b,r,'#8fae5c','#203414');ell(x,a+6,b-r*.3,r*.35,r*.25,'#e8ffb0')}for(let i=0;i<5;i++)line(x,'#2a3a1a',3,45,88,20+i*12,40+(i%2)*10);ell(x,45,86,40,5,'#101a0c');for(let i=0;i<6;i++)ell(x,22+i*9,70+(i%2)*6,2.5,2.5,'#c8ff70')});
S.Z=mk(64,90,x=>{ell(x,32,82,31,8,'#c9a45c');ell(x,32,82,27,6,'#000');for(let i=0;i<8;i++){const a=i*PI/4;box(x,i%2?'#1a1a1a':'#e9bd6c',32+29*Math.cos(a)-2,82+7*Math.sin(a)-2,4,4)}for(const a of[14,46]){box(x,'#6d4620',a,6,5,78);box(x,'#e9bd6c',a+1,6,1,78)}for(let i=0;i<6;i++)box(x,'#b5803a',19,14+i*12,27,3);for(const a of[14,46])ell(x,a+2.5,8,5,4,'#8a6f46')});
S.U=mk(48,104,x=>{for(const a of[6,36]){box(x,'#6d4620',a,0,6,104);box(x,'#e9bd6c',a+1,0,1,104)}for(let i=0;i<9;i++)box(x,'#b5803a',12,6+i*11,24,3);ell(x,24,101,20,3,'#0006')});
S.b=mk(48,64,x=>{box(x,'#7d2c20',9,10,30,52);box(x,'#d9573e',10,12,20,48);box(x,'#f1ece0',9,28,30,12);poly(x,'#7d2c20',24,29,29,38,19,38);box(x,'#f19a80',13,12,3,48);box(x,'#5b6f6a',18,3,12,8);ell(x,24,61,15,3,'#3d130e')});
const lampS=(a,b)=>mk(48,104,x=>{box(x,'#26322f',20,30,8,70);box(x,'#8a6f46',21,30,3,70);ell(x,24,100,13,4,'#1a2422');box(x,'#8a6f46',12,6,24,5);box(x,a,14,11,20,22);box(x,b,18,13,12,18);for(let i=0;i<3;i++)box(x,'#4a3a22',14+i*9,11,2,22);box(x,'#8a6f46',12,33,24,4)});
S.t=lampS('#ffb08c','#fffbe8');S.y=lampS('#7ff5e8','#f4ffff');
const wItem=f=>mk(64,40,f);
S[2]=wItem(x=>{box(x,'#8d3a28',2,18,20,12);box(x,'#c99a55',20,14,38,6);box(x,'#8a6f46',20,21,38,6);box(x,'#17302f',24,27,10,10);box(x,'#e8f0ec',56,13,5,15)});
S[3]=wItem(x=>{box(x,'#17464a',4,14,30,18);for(let i=0;i<4;i++)box(x,i%2?'#e8fffb':'#6ff0e0',34+i*5,12,3,20);box(x,'#c99a55',54,18,8,8);box(x,'#17302f',12,30,9,10)});
const shot=(a,b)=>mk(32,32,x=>{ell(x,16,16,13,13,a);ell(x,16,16,9,9,b);ell(x,16,16,5,5,'#ffffff')});
S.o1=shot('#2fae9f','#9ffff2');S.o2=shot('#c93a68','#ff9db8');S.o3=shot('#e0592f','#ffd07a');S.arc=shot('#36d8ff','#d0fbff');
S.boom=[0,1,2,3].map(i=>mk(64,64,x=>{for(let k=0;k<16;k++){const a=k*2.4,d=(5+i*6)*(.4+(k%5)/5);ell(x,32+d*Math.cos(a),32+d*Math.sin(a),10-i*1.8,10-i*1.8,['#fff8d8','#ffc46a','#ff7a48','#8a3a30'][Math.min(3,i+(k%2))])}}));

/* weapons in the player's hands */
const glove=(x,a,b,s=1)=>{ell(x,a,b,17,14,'#173234');ell(x,a-2*s,b-2,15,12,'#d8593f');for(let i=0;i<4;i++)ell(x,a-9*s+i*6*s,b-9,4,6,'#ee7a5c');box(x,'#8c3526',a-14,b+8,28,40);box(x,'#f1ece0',a-15,b+14,30,5)};
const VW=[mk(200,150,x=>{x.save();x.translate(118,100);x.rotate(-.35);box(x,'#3e4f4c',-7,-74,14,90);box(x,'#a9bdb6',-5,-74,5,90);ell(x,0,-80,19,17,'#82968f');ell(x,-3,-83,14,12,'#b8cac2');poly(x,'#04181a',-8,-104,8,-104,6,-80,-6,-80);x.restore();glove(x,126,112)}),
 mk(200,150,x=>{box(x,'#132a2b',82,44,36,64);box(x,'#c14a35',84,46,32,50);box(x,'#e57558',86,47,8,48);box(x,'#8a6f46',90,24,20,24);box(x,'#e9bd6c',92,24,6,24);ell(x,100,24,10,4,'#2a1c10');box(x,'#f1ece0',97,40,6,5);ell(x,100,68,9,9,'#f1ece0');line(x,'#c14a35',2,100,68,105,62);line(x,'#233b3b',10,118,90,150,96,170,150);glove(x,100,118)}),
 mk(200,150,x=>{for(const a of[78,102]){box(x,'#6d4620',a,26,20,84);box(x,'#e9bd6c',a+3,26,5,84);ell(x,a+10,26,10,5,'#1d1410');poly(x,'#e8f0ec',a+6,26,a+10,12,a+14,26)}box(x,'#17302f',74,52,52,8);box(x,'#8d3a28',76,74,48,34);box(x,'#c9523a',76,74,48,8);glove(x,74,104,-1);glove(x,124,126)}),
 mk(200,150,x=>{box(x,'#12393b',70,62,60,60);box(x,'#1d5d60',74,64,20,54);for(let i=0;i<4;i++){const w=44-i*7;box(x,'#c99a55',100-w/2,54-i*10,w,5);box(x,'#eafffb',100-w/2+3,59-i*10,w-6,4)}ell(x,100,18,7,7,'#6ff0e0');ell(x,100,18,4,4,'#ffffff');box(x,'#e8fffb',92,74,16,28);box(x,'#36cfc0',92,86,16,16);glove(x,66,110,-1);glove(x,134,118)})];

/* ---------- levels ---------- */
// rooms: x,y,w,h,wallTex,floor · cells: kind -> [x,y]...
const LV=[
{n:'B1 · 접안 시설',arena:{room:2,waves:['c,v','l,c,p','j,n,c'],loot:'H,a,a',gear:'wrench'},w:44,h:43,gear:'20,2,lens 4,15,armor 36,16,magnet 39,21,reload 4,39,lure 13,38,thorn 7,3,vamp',amb:[.2,.27,.28],fog:[6,26,28],
 rooms:[[2,17,6,5,1,0],[9,18,4,3,2,0],[14,14,8,8,1,0],[13,6,9,7,5,1],[4,7,8,6,2,1],[14,1,7,4,4,0],[23,14,4,7,2,1],[3,14,3,2,3,2],[23,8,3,3,4,0,1],[28,16,6,2,1,0],[35,13,5,5,5,1],[28,19,12,5,2,1],[30,25,10,4,4,0],[26,30,16,6,1,1],[10,31,15,5,2,0],[3,33,6,8,4,0,1],[12,37,20,4,5,1],[5,2,5,4,4,0]],vault:[{m1:6,m2:4}],
 deco:{4:'4,22 14,22 19,22 10,21 13,16',5:'5,16 22,19 16,13',3:'27,16 3,10'},
 put:{'@':'3,19',D:'8,19 13,19 17,13 12,9 22,17 22,9 34,16 30,18 34,24 33,29 25,33 9,34 20,36',K:'24,9',R:'17,5 27,17',S:'4,16',Z:'30,39',G:'38,14',O:'10,20',K2:'5,36',n:'33,21 33,26 12,32 22,35 28,38',p:'31,17 36,20 35,31 19,40',v:'29,22 32,27 16,33 20,31',q:'33,33 22,38',T:'27,30 40,35 10,31 24,35 12,37 31,40',Y:'40,30 27,35 17,31 3,33 24,37 31,37',C2:'30,32 37,32',L2:'18,34',J2:'16,38 26,39',I2:'41,33 3,40 11,35 13,40 26,33 8,40',t:'16,16 19,19 5,8 20,11 36,13 39,22 31,26',y:'16,19 19,16 14,7 6,17 15,1 26,20 29,16 28,23 39,28',
 c:'11,18 20,15 15,10 6,11 10,8 18,2 25,15',l:'20,20 19,8 5,9 19,3',a:'7,21 12,20 21,14 14,12 10,12 15,4 39,19',h:'2,21 21,21 13,6 28,19',H:'24,20 11,7',A:'3,14 9,5',M:'9,6',X3:'5,2 9,2',Y2:'5,5',s:'5,14 24,14 26,14 20,4',2:'25,18',r:'4,12',b:'21,18 20,6 7,7 14,2'}},
{n:'B2 · 열수 정제소',arena:{room:4,waves:['c,q,l','p,p,n,v','j,q,n,c'],loot:'H,s,e',gear:'oxygen'},w:46,h:41,gear:'5,8,fin 44,11,mag 9,30,harp 34,36,scav 34,4,crit',amb:[.31,.24,.23],fog:[30,16,16],
 rooms:[[2,2,5,5,1,1],[8,3,6,3,2,1],[15,2,10,9,2,0],[26,3,5,8,5,0],[12,12,14,8,3,2],[3,12,8,7,3,2],[27,13,4,7,4,0],[16,21,5,2,1,1],[13,24,11,3,5,1],[3,8,3,2,3,2],[5,20,3,3,4,0,1],[32,15,5,2,1,1],[38,10,7,8,5,0],[36,19,9,7,4,1],[30,27,15,6,1,1],[16,29,13,5,3,2],[3,28,12,8,4,0,1],[17,35,18,5,5,1],[32,3,4,4,5,0]],vault:[{m1:8,m2:6,m3:1}],
 deco:{4:'3,1 18,1 22,1 14,27 18,27 22,27',5:'10,2 20,11 1,4'},
 put:{'@':'3,4',D:'7,4 14,4 25,6 19,11 26,16 18,23 6,19 37,15 40,18 40,26 29,31 15,31 24,34',K:'6,21',B:'11,15 31,16',R:'18,20',S:'4,7',Z:'33,38',K2:'4,29',O:'10,5',q:'41,13 39,23 37,29 25,37',n:'43,12 37,21 42,31 20,36 30,36',p:'35,16 41,22 33,30 28,39',v:'40,15 38,24 18,32 27,32 22,38',T:'30,27 44,32 16,29 14,35 17,35 34,39',Y:'37,27 28,33 3,35 34,35 17,39',C2:'31,28 44,28',L2:'25,30',J2:'20,31',I2:'35,32 40,32 22,33 14,28 9,35 19,39',U:'2,4',t:'17,4 22,8 15,15 22,17 5,14 20,24 38,10 36,25',y:'22,4 17,8 22,14 15,18 8,17 28,9 30,14 2,2 11,3 44,17 44,19 33,15',
 c:'10,5 12,3 20,3 16,9 13,13 24,13 20,18 4,17 6,13 19,21 22,25',l:'21,6 24,9 29,4 28,15 14,17 9,13 16,25',j:'19,6 24,18 4,13 15,25',a:'6,6 13,5 15,2 30,10 13,19 17,22 36,19',s:'2,6 24,2 26,10 25,12 10,18 23,24',h:'6,2 24,10 12,12 25,19 20,22',H:'30,3 3,18 4,9',A:'27,19 5,9 35,3',M:'31,5',X3:'32,3 35,6',e:'27,14 30,18 25,14 3,12 23,26 3,9 44,14',3:'29,17',k:'30,7',r:'3,15',b:'18,10 21,10 13,16 24,15 9,18 17,26'}},
{n:'B3 · 여왕의 둥지',arena:{room:3,waves:['q,c,c,v','n,n,p,p','j,q,q,v,c'],loot:'H,e,A',gear:'absorb'},w:45,h:42,gear:'2,8,coil 9,37,cutter 38,38,echo',amb:[.38,.3,.42],fog:[46,18,40],
 rooms:[[13,25,4,4,1,0],[10,19,10,5,3,1],[2,17,7,9,3,2],[21,17,7,9,2,0],[12,15,6,3,5,0],[5,3,20,11,3,2],[2,7,2,3,4,0],[4,27,3,2,4,0,1],[29,20,5,2,2,0],[35,15,8,7,3,2],[35,23,8,6,2,1],[29,30,14,6,2,1],[12,31,16,5,3,2],[2,32,9,7,4,0,1],[14,37,14,4,3,2],[35,37,6,3,3,2]],vault:[{m1:10,m2:8,m3:2}],
 deco:{4:'12,27 17,27 12,18 17,18',5:'20,23'},
 put:{'@':'14,27',D:'14,24 9,21 20,21 5,26 28,21 34,21 38,22 39,29 28,33 11,33 20,36',K:'5,28',R:'14,18',B:'14,14',S:'4,8',X:'14,2',U:'13,27',K2:'3,33',O:'17,23',q:'39,18 37,26 35,32 18,38 23,39',n:'41,19 40,34 25,37',p:'36,17 40,25 31,31 16,40',v:'30,21 38,27 38,31 21,37',T:'29,30 42,35 12,35 2,38 14,37 27,40',Y:'42,30 29,35 27,31 10,38 27,37 14,40',C2:'13,31 26,35',L2:'20,34',J2:'16,33 24,32',I2:'33,35 36,30 18,31 10,32 6,38 15,38',t:'9,6 20,10 11,20 4,19 23,23 35,15 42,28',y:'20,6 9,10 18,22 6,23 25,19 16,16 12,15 42,15 35,28 31,20',
 c:'12,20 17,20 3,18 7,18 5,24 23,18 26,24 24,21',l:'15,19 3,21 26,18 22,24 17,15',j:'5,20 25,22',W:'14,5',a:'16,28 10,23 27,25 12,17 5,13 24,3 42,21',s:'13,28 19,23 2,25 17,17 24,13 5,3 2,9',e:'21,17 8,25 12,16 5,8 24,8 2,7 36,23',h:'13,25 8,17 27,17 5,10 24,10',H:'19,19 17,16 3,7 22,13',A:'10,19 3,9 40,37',M:'38,36',X3:'36,37 40,39',r:'2,17',k:'26,39',b:'7,24 22,18 27,24 7,5 22,5 7,12 22,11'}}];
const WN=['렌치','리벳건','쌍작살포','전류 절단기'],AN=['','리벳','작살','전지'],AK=['','a','s','e'],MAX={a:72,s:20,e:40};
LV.push({n:'하수구',sewer:1,w:47,h:27,amb:[.16,.25,.14],fog:[10,24,8],
 rooms:[[2,3,6,6,3,2],[7,6,16,2,2,1],[22,2,12,12,3,2],[33,6,8,2,2,1],[40,3,6,6,3,2],[27,13,2,9,2,1],[22,21,12,5,3,2],[35,22,5,3,4,0]],vault:[{m1:12,m2:12,m3:3}],deco:{},
 put:{'@':'27,8',O:'3,4 44,4 31,24',N:'24,4 31,4 24,11 31,11',y:'2,3 45,3 22,13 33,2 22,25 33,25 36,24',M:'34,23',V:'38,23',X3:'36,22 39,24',t:'27,2',c:'26,8 30,7',v:'12,6',p:'36,6',l:'25,23',j:'29,9',a:'6,8 41,8',h:'7,3',s:'23,24',e:'32,21'},
 gear:'5,7,ripper 43,7,heart'});const SEW=3;
const MAGB=[0,12,4,8],RTB=[0,1.05,1.35,1.5];let MAG=[...MAGB],RT=[...RTB],HPM=50;
const EN={p:{n:'가시복어',hp:40,sp:1.6,r:.34,h:.62,z:.32,dmg:16,cd:1},n:{n:'익사 잠수부',hp:90,sp:1.3,r:.32,h:.98,dmg:13,cd:2.4,sh:1,o:'o4',v:9},v:{n:'굴착 장어',hp:55,sp:3.2,r:.34,h:.5,dmg:9,cd:.9},q:{n:'방패게',hp:170,sp:1,r:.46,h:.86,dmg:15,cd:1.8},c:{n:'집게꾼',hp:48,sp:2.6,r:.4,h:.8,dmg:11,cd:1},l:{n:'초롱잡이',hp:65,sp:1.6,r:.34,h:.98,dmg:11,cd:1.9,sh:1,o:'o1',v:5.5},j:{n:'종해파리',hp:130,sp:1.2,r:.38,h:.9,z:.05,dmg:11,cd:2.4,sh:3,o:'o2',v:4.6},W:{n:'여왕',hp:1100,sp:1.35,r:.75,h:.99,dmg:13,cd:1.6,sh:7,o:'o3',v:5}};

let INV={own:{},eq:[],mat:{m1:0,m2:0,m3:0}},GBENCH=0;
const GEAR={lens:{n:'조준 렌즈',v:[.12,.22,.34],d:l=>`총기 피해 +${[12,22,34][l]}%`,p:'m2',s:'m1'},armor:{n:'압력 장갑판',v:[.1,.16,.24],d:l=>`받는 피해 -${[10,16,24][l]}%`,p:'m1',s:'m2'},
 wrench:{n:'강화 렌치 헤드',v:[.25,.45,.7],d:l=>`근접 피해 +${[25,45,70][l]}%`,p:'m1',s:'m2'},magnet:{n:'부산물 자석',v:[.3,.55,.8],d:l=>`부산물 추가 획득 확률 ${[30,55,80][l]}%`,p:'m2',s:'m1'},
 reload:{n:'빠른 장전기',v:[.18,.3,.42],d:l=>`재장전 시간 -${[18,30,42][l]}%`,p:'m1',s:'m2'},fin:{n:'추진 핀',v:[.08,.14,.2],d:l=>`이동 속도 +${[8,14,20][l]}%`,p:'m2',s:'m1'},
 mag:{n:'확장 탄창',v:[.25,.5,.75],d:l=>`탄창 크기 +${[25,50,75][l]}%`,p:'m1',s:'m2'},oxygen:{n:'산소 재순환기',v:[10,20,30],d:l=>`최대 체력 +${[10,20,30][l]}`,p:'m2',s:'m1'},
 absorb:{n:'흡수 필터',v:[4,8,12],d:l=>`근접 처치 회복 +${[4,8,12][l]}`,p:'m2',s:'m1'},thorn:{n:'가시 갑옷',v:[8,14,20],d:l=>`맞으면 주변 적에게 반사 피해 ${[8,14,20][l]}`,p:'m1',s:'m2'},scav:{n:'탄약 회수기',v:[.2,.35,.5],d:l=>`총으로 처치 시 탄창 드랍 확률 +${[20,35,50][l]}%`,p:'m1',s:'m2'},
 lure:{n:'야간 투시경',v:[.15,.3,.45],d:l=>`시야 밝기 +${[15,30,45][l]}%`,p:'m2',s:'m1'},ripper:{n:'톱니 날',v:[.1,.17,.25],d:l=>`적이 비틀대기 시작하는 체력 +${[10,17,25][l]}%p`,p:'m1',s:'m1'},
 cutter:{n:'과충전 코일',v:[.25,.45,.7],d:l=>`전류 절단기 폭발 범위 +${[25,45,70][l]}%`,p:'m2',s:'m2'},heart:{n:'심장 펌프',v:[1,1.6,2.4],d:l=>`체력 15 이하일 때 초당 ${[1,1.6,2.4][l]} 회복`,p:'m2',s:'m1'},
 harp:{n:'작살 가속기',v:[.15,.28,.4],d:l=>`쌍작살포 피해 +${[15,28,40][l]}%`,p:'m1',s:'m2'},
 vamp:{n:'흡혈 탄두',v:[2,3,5],d:l=>`총으로 처치 시 체력 +${[2,3,5][l]}`,p:'m2',s:'m1'},crit:{n:'약점 분석기',v:[.4,.7,1],d:l=>`비틀대는 적에게 총 피해 +${[40,70,100][l]}%`,p:'m1',s:'m2'},echo:{n:'음파 탐지기',v:[8,11,15],d:l=>`미니맵에 반경 ${[8,11,15][l]}칸 안의 적 표시`,p:'m2',s:'m1'},
 coil:{n:'반응 코일',v:[.15,.3,.45],d:l=>`피격 후 무적 +${[.15,.3,.45][l]}초`,p:'m1',s:'m2'}};
const CRAFT=[['리벳 탄창 ×2','리벳 +24',{m1:2},()=>P.am.a<MAX.a&&(P.am.a=Math.min(MAX.a,P.am.a+24),1)],['작살 묶음','작살 +8',{m1:3,m2:1},()=>P.am.s<MAX.s&&(P.am.s=Math.min(MAX.s,P.am.s+8),1)],['전지 팩','전지 +16',{m2:3},()=>P.am.e<MAX.e&&(P.am.e=Math.min(MAX.e,P.am.e+16),1)],['구급 상자','체력 +25',{m2:2,m1:1},()=>P.hp<HPM&&(P.hp=Math.min(HPM,P.hp+25),1)],['잠수 장갑판','방호 +25',{m1:3},()=>P.ar<50&&(P.ar=Math.min(50,P.ar+25),1)],['결정 정제','심해 결정 +1',{m1:4,m2:4},()=>(INV.mat.m3++,1)]];
const MATS=[['m1','키틴 조각','#c9523a'],['m2','발광액','#5fd8cc'],['m3','심해 결정','#b880ff']];
function gb(id){const l=INV.eq.includes(id)?INV.own[id]:null;return l==null?0:GEAR[id].v[l]}
function applyGear(cl=1){HPM=50+gb('oxygen');BR=cfg.bri/100*(1+gb('lure'));MAG=MAGB.map(m=>Math.round(m*(1+gb('mag'))));RT=RTB.map(t=>t*(1-gb('reload')));if(cl&&P&&P.mag){P.hp=Math.min(P.hp,HPM);for(let i=1;i<4;i++)P.mag[i]=Math.min(P.mag[i],MAG[i])}}
function addGear(id,quiet){if(INV.own[id]!=null)return;$('banner').style.setProperty('--gi',`url(${ICON[id]})`);INV.own[id]=0;if(INV.eq.length<(INV.slots||5))INV.eq.push(id);applyGear();sfx('key');if(!quiet)banner(GEAR[id].n,GEAR[id].d(0)+' · I 키로 장착 관리',1)}
const cost=id=>{const g=GEAR[id],l=INV.own[id],c={};const add=(k,n)=>c[k]=(c[k]||0)+n;if(l==0){add(g.p,4);add(g.s,2)}else{add(g.p,6);add(g.s,4);add('m3',2)}return c};
const costHtml=c=>Object.entries(c).map(([k,n])=>`<span class="ci"><img class="mi" src="${ICON[k]}" alt="">${MATS.find(m=>m[0]==k)[1]} ${n}</span>`).join(' ');
const can=c=>Object.entries(c).every(([k,n])=>INV.mat[k]>=n),costTxt=c=>Object.entries(c).map(([k,n])=>MATS.find(m=>m[0]==k)[1]+' '+n).join(' · ');
const mat=(k,e)=>({k,x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),item:1,h:.3});
function matDrop(e,ml){const t={c:'m1',q:'m1',v:'m1',l:'m2',j:'m2',p:'m2'}[e.k]||(R()<.5?'m1':'m2');let n=ml?2:R()<.65?1:0;if(R()<gb('magnet'))n++;for(let i=0;i<n;i++)ents.push(mat(t,e));if(R()<(e.k=='q'||e.k=='n'?.3:.08)+(ml?.1:0))ents.push(mat('m3',e))}
let MD={},AR=null,CH=[],SNAP=null,deaths=0,playT=0,curRoom=-1,RID,bT=0;
let L,G,M,block,door,seen,lm,LW,bfs,ents=[],shots=[],parts=[],P,lv=0,diff=1,mode='title',stats,time=0,check=null,bossE=null;
const LS=6;
const cells=s=>s.split(' ').map(a=>a.split(',').map(Number));
function load(i,title,via){
 lv=i;M=LV[i];MD={};const{w,h}=M,C=title?null:CH[i];L=new Uint8Array(w*h).fill(1);G={f:new Uint8Array(w*h)};block=new Uint8Array(w*h);seen=C?C.seen:new Uint8Array(w*h);RID=new Int8Array(w*h).fill(-1);curRoom=-1;door={};ents=[];shots=[];parts=[];bossE=null;stats={k:0,kt:0,s:0,st:0,t:0};
 for(const[x,y,a,b,t]of M.rooms)for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++)L[v*w+u]=t;
 M.rooms.forEach(([x,y,a,b,t,f],n)=>{for(let v=y;v<y+b;v++)for(let u=x;u<x+a;u++){L[v*w+u]=0;G.f[v*w+u]=f;RID[v*w+u]=n}})
 for(const t in M.deco)for(const[x,y]of cells(M.deco[t]))if(L[y*w+x])L[y*w+x]=+t;
 const lamps=[];
 const ALIAS={K2:'K',T:'t',Y:'y',Y2:'y',C2:'c',L2:'l',J2:'j',X3:'m3'},LOOT='HaseAh';for(const k0 in M.put){let ix=0,iq=0,oc=0,mi=0;for(const[x,y]of cells(M.put[k0])){const k=k0=='I2'?LOOT[iq++%LOOT.length]:ALIAS[k0]||k0,c=y*w+x;if('hHa'.includes(k)&&ix++%2&&diff)continue;
  if(k=='M'){MD[c]=M.vault[mi++];if(C&&C.unl.has(c)){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else L[c]=17}
  else if('DRBS'.includes(k)){if(k=='S'){stats.st++}L[c]={D:10,R:11,B:12,S:13}[k];door[c]={o:0,go:0,t:0,x,y,lock:k=='R'?'r':k=='B'?'k':'',s:k=='S',tx:k=='S'?(L[c-1]||L[c-w]):0};if(C&&C.unl.has(c))door[c].lock='';if(C&&C.sec.has(c)){door[c].o=1;door[c].go=1}}
  else if(k=='X')L[c]=9;
  else if(k=='@'){if(P){P.x=x+.5;P.y=y+.5}}
  else{const e={k,x:x+.5,y:y+.5,id:k+':'+c};
   if(k=='G'){block[c]=1;e.solid=1;e.bench=1;e.h=.72;lamps.push([x+.5,y+.5,[1,.7,.35]])}
   else if(k=='K'){block[c]=1;e.solid=1;e.cp=1;e.h=.98;lamps.push([x+.5,y+.5,[.3,1,.95]])}
   else if(k=='Z'||k=='U'||k=='O'){block[c]=1;e.solid=1;e.lad=k;e.h=k=='U'?.98:k=='O'?.4:.82;if(k=='O')e.oi=oc++;lamps.push([x+.5,y+.5,k=='O'?[.45,1,.3]:[.35,.9,.85]])}
   else if(k=='N'){block[c]=1;e.solid=1;e.nest=1;e.h=.78;lamps.push([x+.5,y+.5,[.5,1,.35]])}
   else if(k=='t'||k=='y'){block[c]=1;e.solid=1;e.h=.98;lamps.push([x+.5,y+.5,k=='t'?[1.15,.62,.42]:[.4,.95,.95]])}
   else if(k=='b'){block[c]=1;e.hp=20;e.h=.62;e.r=.28}
   else if(EN[k]){if(title||(C&&C.dead.has(e.id)))continue;Object.assign(e,{E:EN[k],hp:EN[k].hp*[.8,1,1.25][diff],st:'idle',t:0,cd:R()*1.5,ph:R()*9,h:EN[k].h,r:EN[k].r});stats.kt++;e.mx=e.hp;if(k=='W')bossE=e}
   else{if(C&&C.got.has(e.id))continue;e.item=1;e.h=k=='2'||k=='3'?.34:.36}
   ents.push(e)}}}

 // baked coloured light
 if(M.gear&&!title)for(const t of M.gear.split(' ')){const[x,y,gid]=t.split(','),c=+y*w+ +x,id='Q:'+c;if(C&&C.got.has(id))continue;ents.push({k:'Q',x:+x+.5,y:+y+.5,item:1,id,gid,h:.42})}
 LW=w*LS;lm=new Float32Array(LW*h*LS*3);
 for(let y=0;y<h*LS;y++)for(let x=0;x<LW;x++){const o=(y*LW+x)*3,u=(x+.5)/LS,v=(y+.5)/LS;let r=M.amb[0],g=M.amb[1],b=M.amb[2];
  if(!L[(v|0)*w+(u|0)]||L[(v|0)*w+(u|0)]>9)for(const[a,c,q]of lamps){const dx=u-a,dy=v-c,d=dx*dx+dy*dy;if(d<42&&clear(u,v,a,c)){const s=1.5/(1+d*.45)*(1-d/42);r+=q[0]*s;g+=q[1]*s;b+=q[2]*s}}
  lm[o]=r;lm[o+1]=g;lm[o+2]=b}
 lmB=lm.slice();lit=[];AR=title||!M.arena?null:{...M.arena,on:0,wave:0,t:0,done:C&&C.arena};
 if(P&&!title&&via){const w2=M.w;let a=null;if(via=='up')a=ents.find(e=>e.lad=='Z');if(via=='sewo')a=ents.find(e=>e.lad=='O');else if(via&&String(via).startsWith('sew')){const j=+String(via).slice(3);a=ents.find(e=>e.lad=='O'&&e.oi==j)}
  if(via&&String(via).startsWith('cp')){const rr=+String(via).slice(2);a=ents.find(e=>e.cp&&RID[(e.y|0)*w2+(e.x|0)]==rr)||ents.find(e=>e.cp)}if(a){const c=(a.y|0)*w2+(a.x|0);for(const n of[c+1,c-1,c+w2,c-w2])if(!L[n]&&!block[n]){P.x=n%w2+.5;P.y=(n/w2|0)+.5;P.a=Math.atan2(P.y-a.y,P.x-a.x);break}}
  else{const u=ents.find(e=>e.lad=='U');P.a=u?Math.atan2(P.y-u.y,P.x-u.x):i==2?-PI/2:0}}
 bfs=new Int16Array(w*h);flood()}
function clear(a,b,c,d){const n=Math.ceil(Math.hypot(c-a,d-b)*5);for(let i=1;i<n;i++){const t=L[((b+(d-b)*i/n)|0)*M.w+((a+(c-a)*i/n)|0)];if(t)return false}return true}
function flood(){if(!P)return;bfs.fill(-1);const q=[(P.y|0)*M.w+(P.x|0)];P.cell=q[0];bfs[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i];for(const n of[c-1,c+1,c-M.w,c+M.w])if(bfs[n]<0&&!block[n]&&(!L[n]||door[n]&&!door[n].lock&&!door[n].bar&&(!door[n].s||door[n].o))){bfs[n]=bfs[c]+1;q.push(n)}}}
let lmB,lit=[];
const GL={p:[.7,.8,.25,2,.5],n:[.3,.8,.4,2.2,.6],v:[.6,.2,.6,1.6,.5],q:[.9,.4,.15,2.2,.5],c:[.5,.15,.05,1.5,.5],l:[.14,.55,.52,2.8,.86],j:[.6,.08,.18,2.2,.5],W:[.85,.15,.3,4,.55]},SL={o4:[1.4,.6,.4],o5:[1,1,.6],o1:[.4,1.3,1.2],o2:[1.3,.3,.5],o3:[1.5,.7,.3],arc:[.4,1.2,1.5]};
function lights(){for(const[a,b,w]of lit)for(let y=b[0];y<b[1];y++){const o=(y*LW+a[0])*3;lm.set(lmB.subarray(o,o+w*3),o)}lit=[];
 const q=[];for(const e of ents)if(e.E&&e.hp>0){const g=GL[e.k],d=Math.hypot(e.x-P.x,e.y-P.y);if(d<13)q.push([e.x,e.y,g,g[3],(e.st=='wind'?1.7:1)*(.85+.15*Math.sin(time*9+e.ph*3)),d])}for(const o of shots)q.push([o.x,o.y,SL[o.o],2.4,1,Math.hypot(o.x-P.x,o.y-P.y)]);
 q.sort((a,b)=>a[5]-b[5]);for(const[x,y,c,rad,k]of q.slice(0,9)){const x0=Math.max(0,(x-rad)*LS|0),x1=Math.min(LW,(x+rad)*LS+1|0),y0=Math.max(0,(y-rad)*LS|0),y1=Math.min(M.h*LS,(y+rad)*LS+1|0);lit.push([[x0],[y0,y1],x1-x0]);
  for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++){const a=(u+.5)/LS,b=(v+.5)/LS,d=Math.hypot(a-x,b-y);if(d>=rad||L[(b|0)*M.w+(a|0)]||!clear(x,y,a,b))continue;const f=k*(1-d/rad)**2,o=(v*LW+u)*3;lm[o]+=c[0]*f;lm[o+1]+=c[1]*f;lm[o+2]+=c[2]*f}}}
const halo=c=>mk(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,c+'88');g.addColorStop(.35,c+'2e');g.addColorStop(1,c+'00');box(x,g,0,0,64,64)}).c;
const HL={p:halo('#d8ff60'),n:halo('#7dff9a'),v:halo('#ff5ad8'),q:halo('#ffaa40'),c:halo('#ff5a24'),l:halo('#4fe0d4'),j:halo('#ff2f5c'),W:halo('#ff3f6a')},HP={p:[0,.62,.7],n:[0,.84,.6],v:[.25,.55,.5],q:[0,.55,.8],c:[0,.58,.75],l:[.3,.86,.8],j:[0,.54,.9],W:[0,.6,1.5]};
const solid=(x,y)=>{const c=(y|0)*M.w+(x|0);return L[c]?!(door[c]&&!door[c].bar&&door[c].o>.85):block[c]};
function move(e,dx,dy,r){const t=(x,y)=>solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r);let ok=1;if(!t(e.x+dx,e.y))e.x+=dx;else ok=0;if(!t(e.x,e.y+dy))e.y+=dy;else ok=0;return ok}

/* ---------- raycaster ---------- */
let hc,hs,hu;
function ray(px,py,dx,dy,mark){let mx=px|0,my=py|0;const ax=Math.abs(1/(dx||1e-9)),ay=Math.abs(1/(dy||1e-9)),sx=dx<0?-1:1,sy=dy<0?-1:1,w=M.w;let tx=(dx<0?px-mx:mx+1-px)*ax,ty=(dy<0?py-my:my+1-py)*ay;
 for(let i=0;i<90;i++){if(tx<ty){tx+=ax;mx+=sx;hs=0}else{ty+=ay;my+=sy;hs=1}const c=my*w+mx,t=L[c];if(mark)seen[c]=1;
  if(t>9&&t<14){const D=door[c],d=hs?ty-ay/2:tx-ax/2,p=hs?px+d*dx-mx:py+d*dy-my;if(p>=D.o&&p<1){hc=c;hu=p-D.o;return d}}
  else if(t){hc=c;const d=hs?ty-ay:tx-ax;hu=hs?px+d*dx:py+d*dy;hu-=Math.floor(hu);if(hs?dy<0:dx>0)hu=1-hu;return d}}
 hc=0;hu=0;return 90}
const sees=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);return ray(a.x,a.y,dx/d,dy/d)>d-.1};

const cv=$('cv'),cx=cv.getContext('2d');let W=400,H=240,img,buf,zb,top_,bot_,FL;
function size(){const r=$('view').getBoundingClientRect();if(!r.width||!r.height)return;H=240;W=Math.round(H*r.width/r.height);if(W>520){H=Math.round(H*520/W);W=520}W=Math.max(120,W);cv.width=W;cv.height=H;img=cx.createImageData(W,H);buf=new Uint32Array(img.data.buffer);zb=new Float32Array(W);top_=new Int16Array(W);bot_=new Int16Array(W);FL=Math.min(H*.95,W*.85);cx.imageSmoothingEnabled=false}
const ro=new ResizeObserver(size);ro.observe($('view'));size();
const FOG=new Float32Array(2048);for(let i=0;i<2048;i++)FOG[i]=Math.exp(-i/32*.15);
let flash=0;
let BR=1.15;
const px3=(c,r,g,b,f,R0,G0,B0)=>{let a=c&255,d=c>>8&255,e=c>>16&255;if((a+d+e<640||d<200)&&!(a==255&&d<190)){a*=r*BR;d*=g*BR;e*=b*BR}a=a*f+R0;d=d*f+G0;e=e*f+B0;return(0xff000000|(e>255?255:e)<<16|(d>255?255:d)<<8|(a>255?255:a))>>>0};
function render(C){
 lights();
 const dx=Math.cos(C.a),dy=Math.sin(C.a),pl=W/2/FL,qx=-dy*pl,qy=dx*pl,hor=H/2+(C.bob||0)|0,fog=M.fog,w=M.w,mxX=LW-1,mxY=M.h*LS-1;
 for(let x=0;x<W;x++){const k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k;const d=Math.max(.02,ray(C.x,C.y,rx,ry,mode!='title'));zb[x]=d;const lh=FL/d,y0=hor-lh/2,y1=hor+lh/2,a=Math.max(0,Math.ceil(y0)),b=Math.min(H,Math.ceil(y1));top_[x]=a;bot_[x]=b;
  const t=L[hc],D=door[hc],tx=T[D&&D.s?D.tx:t]||T[1],u=Math.min(63,hu*64|0),f=FOG[Math.min(2047,d*32|0)],n=1-f,bd=d-.06,wx=C.x+rx*bd,wy=C.y+ry*bd,o=(clamp(wy*LS|0,0,mxY)*LW+clamp(wx*LS|0,0,mxX))*3,fl=flash*2/(1+d*.7),sd=hs?.82:1.05,lr=(lm[o]+fl)*sd,lg=(lm[o+1]+fl*.8)*sd,lb=(lm[o+2]+fl*.55)*sd,r0=fog[0]*n,g0=fog[1]*n,b0=fog[2]*n,st=64/lh;let v=(a-y0)*st;
  for(let y=a,i=a*W+x;y<b;y++,i+=W,v+=st)buf[i]=px3(tx[(v&63)<<6|u],lr,lg,lb,f,r0,g0,b0)}
 for(let y=0;y<H;y++){const p=y+.5-hor,fl0=p>0,d=.5*FL/Math.abs(p);const f=FOG[Math.min(2047,d*32|0)],n=1-f,r0=fog[0]*n,g0=fog[1]*n,b0=fog[2]*n,fl=flash*2/(1+d*.7),sx=2*qx*d/W,sy=2*qy*d/W,set=fl0?F:CE;let wx=C.x+(dx-qx)*d+sx/2,wy=C.y+(dy-qy)*d+sy/2;
  for(let x=0,i=y*W;x<W;x++,i++,wx+=sx,wy+=sy){if(fl0?y<bot_[x]:y>=top_[x])continue;const mx=wx|0,my=wy|0;if(wx<0||wy<0||mx>=w||my>=M.h){buf[i]=0xff000000;continue}const o=((wy*LS|0)*LW+(wx*LS|0))*3;buf[i]=px3(set[G.f[my*w+mx]][((wy-my)*64|0)<<6|(wx-mx)*64|0],lm[o]+fl,lm[o+1]+fl*.8,lm[o+2]+fl*.55,f,r0,g0,b0)}}
 const list=[];const add=(e,s,h,z)=>{const ex=e.x-C.x,ey=e.y-C.y,dp=ex*dx+ey*dy;if(dp>.15)list.push({dp,sx:W/2+(ex*-dy+ey*dx)*FL/dp,s,h,z,e})};
 for(const e of ents){if(e.gone)continue;if(e.E){const s=S[e.k];let i;if(e.st=='dead')i=Math.min(7,5+(e.t/.13|0));else if(e.st=='pain')i=4;else if(e.st=='stun')i=(time*7|0)&1?8:3;else if(e.st=='wind'||e.st=='leap')i=3;else i=e.st=='idle'?1:[0,1,2,1][(e.ph*7|0)&3];const al=e.st!='dead',tw=al&&e.k=='l'&&Math.sin(time*1.7+e.x*5)>.93?Math.sin(time*70)*.03:0;add(tw?{...e,x:e.x-dy*tw,y:e.y+dx*tw}:e,s[i],e.h*(al?1+.018*Math.sin(time*2.1+e.x*3):1),al?(e.E.z||0)*(1+.5*Math.sin(e.ph*2)):0)}else add(e,S[e.gid?'Q_'+e.gid:e.k],e.h,e.item?.04+.03*Math.sin(time*3+e.x):0)}
 for(const s of shots)add(s,S[s.o],s.sz||.28,.36);
 for(const p of parts)p.boom?add(p,S.boom[Math.min(3,(1-p.l/p.m)*4|0)],p.boom,.1):add(p,null,p.s,p.z);
 list.sort((a,b)=>b.dp-a.dp);
 for(const q of list){const sc=FL/q.dp,yb=hor+sc*.5-q.z*sc,hh=q.h*sc,f=FOG[Math.min(2047,q.dp*32|0)],n=1-f,e=q.e,o=(clamp(e.y*LS|0,0,mxY)*LW+clamp(e.x*LS|0,0,mxX))*3,fl=(e.E?.2:.34)+flash*2/(1+q.dp*.7),dk=e.E&&e.st=='idle'?.4:1,lr=(lm[o]+fl)*dk,lg=(lm[o+1]+fl)*dk,lb=(lm[o+2]+fl)*dk;
  if(!q.s){const r=Math.max(1,hh/2),c=e.c;for(let x=Math.max(0,q.sx-r|0);x<Math.min(W,q.sx+r);x++)if(q.dp<zb[x])for(let y=Math.max(0,yb-r|0);y<Math.min(H,yb+r);y++)buf[y*W+x]=c;continue}
  const ww=hh*q.s.w/q.s.h,x0=q.sx-ww/2,y0=yb-hh,xa=Math.max(0,Math.ceil(x0)),xb=Math.min(W,x0+ww),ya=Math.max(0,Math.ceil(y0)),yc=Math.min(H,yb),D=q.s.d,sw=q.s.w,kx=sw/ww,ky=q.s.h/hh;
  for(let x=xa;x<xb;x++){if(q.dp>=zb[x])continue;const u=(x-x0)*kx|0;for(let y=ya;y<yc;y++){const c=D[((y-y0)*ky|0)*sw+u];if(c>>>24>127)buf[y*W+x]=px3(c,lr,lg,lb,f,fog[0]*n,fog[1]*n,fog[2]*n)}}}
 cx.putImageData(img,0,0);cx.globalCompositeOperation='lighter';cx.imageSmoothingEnabled=true;for(const q of list){const e=q.e;if(!e.E||e.hp<=0||e.st=='dead')continue;const sc=FL/q.dp,h=HP[e.k],X=q.sx+h[0]*q.h*sc*.95,c=X|0;if(c<0||c>=W||q.dp>=zb[c])continue;const Y=hor+sc*.5-(q.z+q.h*h[1])*sc,z=h[2]*sc*(e.st=='wind'?1.35:1)*(.92+.08*Math.sin(time*8+e.x));cx.globalAlpha=Math.min(1,.35+q.dp*.12)*Math.exp(-q.dp*.05);cx.drawImage(HL[e.k],X-z/2,Y-z/2,z,z)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.imageSmoothingEnabled=false}
const MG=[null,mk(40,50,x=>{box(x,'#132a2b',8,8,24,40);box(x,'#c14a35',10,10,20,36);box(x,'#e57558',11,10,5,36);for(let i=0;i<4;i++)box(x,'#e9bd6c',18,14+i*8,10,4);box(x,'#d8d2c0',14,3,12,7)}),mk(40,50,x=>{for(const a of[8,22]){box(x,'#8d3a28',a,18,11,28);box(x,'#e9bd6c',a,40,11,6);poly(x,'#e8f0ec',a,18,a+5.5,3,a+11,18)}}),mk(40,50,x=>{box(x,'#12393b',8,8,24,40);box(x,'#e8fffb',12,13,16,14);box(x,'#36cfc0',12,27,16,17);box(x,'#c99a55',12,3,6,6);box(x,'#c99a55',22,3,6,6)})];
function viewmodel(){const s=H/240*Math.min(1,W/220),i=P.w,b=P.walk,kick=P.kick,ml=P.mel>0?1-P.mel/.46:-1,rl=P.rl>0?1-P.rl/RT[i]:-1;const x=W/2+Math.sin(b)*6*s,dip=rl>=0?Math.min(1,Math.sin(PI*rl)*1.5):0;let y=H+34*s+Math.abs(Math.cos(b))*5*s+Math.max(P.sw,ml>=0?1:0)*130*s+kick*16*s;
 const spr=(im,X,Y,a,w,h)=>{cx.save();cx.translate(X,Y);cx.rotate(a);cx.drawImage(im,-w*s/2,-h*s,w*s,h*s);cx.restore()};
 if(flash>.35&&i&&P.mf&&ml<0&&rl<0){const fy=y-(i==3?134:i==2?130:128)*s,r=(i==2?34:24)*s*(.8+R()*.4);cx.fillStyle=i==3?'#7ff5ff':'#ffb45c';cx.beginPath();for(let k=0;k<14;k++){const a=k*PI/7,q=k%2?r*.4:r;cx.lineTo(x+q*Math.cos(a),fy+q*Math.sin(a))}cx.fill();cx.fillStyle='#fffbe0';cx.beginPath();cx.arc(x,fy,r*.35,0,7);cx.fill()}
 if(i||ml<0)spr(VW[i].c,x+dip*26*s,y+dip*26*s,dip*.42,200,150);
 if(rl>=0){const im=MG[i].c;if(rl<.4){const q=rl/.4;spr(im,x-(10+q*40)*s,H-(40-q*q*110)*s,-q*1.4,40,50)}else{const q=Math.min(1,(rl-.4)/.35);if(q<1||rl<.8)spr(im,x-(60-q*52)*s,H+(40-q*78)*s,-.5+q*.6,40,50)}}
 if(ml>=0){const q=Math.min(1,ml*1.7),e=1-(1-q)**3;spr(VW[0].c,W/2+(120-e*210)*s,H+(40+(ml>.6?(ml-.6)*300:0))*s,.75-e*1.5,230,172)}
 if(i||ml>=0){const m=W/2|0,n=H/2|0;cx.fillStyle=P.hit>0?'#ff6a52':'#f1ece0';cx.fillRect(m-5,n,3,1);cx.fillRect(m+3,n,3,1);cx.fillRect(m,n-5,1,3);cx.fillRect(m,n+3,1,3);
  if(rl>=0){cx.fillStyle='#04181acc';cx.fillRect(m-21,n+12,42,5);cx.fillStyle='#6fe8dc';cx.fillRect(m-20,n+13,40*rl,3)}}}

/* ---------- sound: synthesised ---------- */
let ac,mg,sg,nb,step=0,nt=0;const cfg=Object.assign({sens:100,vol:70,mus:45,bri:115},store.get('cfg')||{});
function audio(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}sg=ac.createGain();mg=ac.createGain();sg.connect(ac.destination);mg.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;gains()}ac.resume().catch(()=>{})}
function gains(){if(ac){sg.gain.value=cfg.vol/100*.6;mg.gain.value=cfg.mus/100*.34}}
function tone(ty,a,b,d,v,t=0,out=sg){const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(out);o.start(n);o.stop(n+d)}
function nz(a,b,d,v,t=0,out=sg,ty='lowpass'){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime+t;s.buffer=nb;f.type=ty;f.frequency.setValueAtTime(a,n);f.frequency.exponentialRampToValueAtTime(b,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(f).connect(g).connect(out);s.start(n,R()*.5);s.stop(n+d)}
const SF={w0:v=>nz(900,200,.15,.3*v),w1:v=>{nz(5000,500,.1,.6*v);tone('square',240,70,.08,.3*v)},w2:v=>{nz(3500,120,.4,1*v);tone('sawtooth',130,35,.28,.5*v);nz(2500,1500,.07,.3*v,.45)},w3:v=>{tone('sawtooth',1400,160,.22,.3*v);tone('square',700,90,.2,.2*v)},
 rl0:v=>{tone('square',300,140,.06,.3*v);nz(3000,600,.1,.35*v)},rl1:v=>{nz(2200,500,.08,.6*v);tone('triangle',210,320,.09,.5*v)},exec:v=>{nz(1200,70,.45,1*v);tone('sawtooth',110,30,.4,.8*v);tone('triangle',660,880,.25,.3*v,.1)},heart:v=>{tone('sine',70,40,.13,.9*v);tone('sine',62,36,.15,.7*v,.2)},slam:v=>{nz(700,60,.3,.8*v)},groan:v=>{const f=rnd(48,80);tone('sawtooth',f,f*.6,2.4,.12*v);tone('sine',f*2.02,f*1.3,2.6,.2*v);nz(260,70,2.4,.25*v)},drip:v=>{const f=rnd(900,1500);tone('sine',f,f*1.7,.07,.1*v);tone('sine',f*.8,f*1.4,.06,.05*v,.16)},clang:v=>{tone('triangle',620,430,.2,.4*v);nz(4000,900,.08,.4*v)},empty:v=>tone('square',160,120,.05,.2*v),boom:v=>{nz(1600,50,.8,1.2*v);tone('sine',110,25,.6,.9*v)},door:v=>{nz(500,1400,.45,.3*v);tone('sawtooth',55,80,.4,.15*v)},
 item:v=>{tone('triangle',520,540,.08,.3*v);tone('triangle',780,800,.12,.3*v,.07)},key:v=>[440,660,990].forEach((f,i)=>tone('triangle',f,f,.18,.35*v,i*.09)),hurt:v=>{tone('sawtooth',210,90,.2,.4*v);nz(900,200,.15,.4*v)},lock:v=>{tone('square',110,90,.12,.3*v);tone('square',110,80,.14,.3*v,.15)},
 c:v=>{for(let i=0;i<6;i++)nz(2600,700,.04,.5*v,i*.06);tone('sawtooth',150,45,.55,.6*v)},l:v=>{tone('sawtooth',95,38,1,.7*v);tone('square',310,120,.7,.14*v);nz(900,150,.9,.5*v)},j:v=>{tone('sine',196,180,1.5,.6*v);tone('sine',277,262,1.2,.35*v);tone('sawtooth',58,40,1,.4*v)},W:v=>{tone('sawtooth',75,32,1.2,.8*v);nz(500,80,1,.6*v)},spit:v=>tone('sine',260,720,.18,.3*v),die:v=>{nz(1400,150,.4,.6*v);tone('sawtooth',180,40,.4,.35*v)},p:v=>{tone('sine',120,520,.6,.35*v);nz(3000,800,.5,.2*v)},n:v=>{tone('sawtooth',60,40,1.2,.5*v);nz(700,120,1.2,.5*v);tone('sine',300,280,.8,.15*v)},v:v=>{for(let i=0;i<8;i++)nz(4000,1500,.03,.35*v,i*.04);tone('square',240,90,.4,.2*v)},q:v=>{nz(400,60,1,.8*v);tone('sawtooth',48,30,1.1,.6*v);tone('triangle',180,90,.3,.3*v,.3)},forge:v=>{tone('triangle',880,860,.3,.3*v);nz(6000,2000,.15,.4*v);tone('triangle',1320,1300,.4,.2*v,.1)},secret:v=>[330,392,494,587].forEach((f,i)=>tone('sine',f,f,.3,.3*v,i*.12))};
const sfx=(n,e)=>{if(ac&&ac.state=='running')SF[n](e?1/(1+.22*Math.hypot(e.x-P.x,e.y-P.y)):1)};
function music(){if(!ac||ac.state!='running'||mode!='play')return;if(nt<ac.currentTime)nt=ac.currentTime+.05;const s=[.112,.104,.098,.13][lv],root=[41.2,36.7,38.9,34.6][lv];
 while(nt<ac.currentTime+.3){const t=nt-ac.currentTime,i=step%14,bar=step/14|0,n=[0,12,null,0,1,null,0,7,null,6,null,3,1,null][i];
  if(n!=null)tone('sawtooth',root*2**((n+[0,0,3,-2][(bar>>1)%4])/12),root*2**((n+[0,0,3,-2][(bar>>1)%4])/12),s*1.6,.5,t,mg);
  if(i==0||i==6||i==9)tone('sine',120,38,.16,.9,t,mg);if(i==4||i==11)nz(5000,900,.12,.5,t,mg);if(i%2==0)nz(9000,8000,.03,.16,t,mg,'highpass');
  if(bar%8>3&&i%7==0){const m=[24,27,31,30,36,31,25,27][(bar%4)*2+(i?1:0)];tone('square',root*2**(m/12),root*2**(m/12),s*5,.13,t,mg)}step++;nt+=s}}
setInterval(music,90);

/* ---------- game rules ---------- */
let msgT=0;const say=s=>{$('msg').textContent=s;msgT=3};
const IT={h:['산소 앰플. 체력 +6',()=>P.hp<HPM&&heal(6)],H:['구급 상자. 체력 +20',()=>P.hp<HPM&&heal(20)],A:['잠수 장갑. 방호 +25',()=>P.ar<50&&(P.ar=Math.min(50,P.ar+25))],
 a:['리벳 탄창 획득',()=>ammo('a',12)],s:['작살 탄창 획득',()=>ammo('s',4)],e:['전지 탄창 획득',()=>ammo('e',8)],Q:['',()=>1],V:['기어 슬롯 확장 모듈! 이제 기어를 6칸까지 장착할 수 있다',()=>{INV.slots=6;return 1}],m1:['키틴 조각 +1',()=>{INV.mat.m1++;return 1}],m2:['발광액 +1',()=>{INV.mat.m2++;return 1}],m3:['심해 결정 +1',()=>{INV.mat.m3++;return 1}],r:['산호 열쇠를 얻었다',()=>P.keys.r=1],k:['청색 열쇠를 얻었다',()=>P.keys.k=1],2:['쌍작살포! 가까울수록 강하다',()=>gun(2,'s',4)],3:['전류 절단기! 폭발에 휘말리지 않게 조심',()=>gun(3,'e',8)]};
const ammo=(k,n)=>P.am[k]<MAX[k]&&(P.am[k]=Math.min(MAX[k],P.am[k]+n));
const heal=n=>{P.hp=Math.min(HPM,P.hp+n);return 1};
const gun=(i,k,n)=>{if(!P.own[i])P.mag[i]=MAG[i];P.own[i]=1;P.am[k]=Math.min(MAX[k],P.am[k]+n);sel(i);return 1};
function sel(i){if(P.own[i]&&i!=P.w&&P.nw==null){P.nw=i;P.rl=0}}
function burst(x,y,c,n,z=.5,v=2){for(let i=0;i<n;i++){const l=rnd(.3,.8);parts.push({x,y,z,c,s:rnd(.02,.05),l,m:l,vx:rnd(-v,v),vy:rnd(-v,v),vz:rnd(0,3)})}}
const RED=0xff5a5ae8,TEAL=0xffb8d030,SPARK=0xff8ce0ff,PINK=0xff8a50e0;
function hurtE(e,d,ml){if(e.hp<=0||e.gone)return;if(e.k=='q'&&!ml&&e.st!='wind'&&e.st!='leap'&&e.st!='stun'){d*=.3;if(R()<.4)sfx('clang',e)}e.hp-=d;P.hit=.1;
 if(e.k=='b'){burst(e.x,e.y,SPARK,4);if(e.hp<=0){e.gone=1;block[(e.y|0)*M.w+(e.x|0)]=0;explode(e.x,e.y,95,2.4);flood()}return}
 burst(e.x,e.y,e.k=='c'||e.k=='l'?TEAL:PINK,5);
 if(e.hp<=0&&e.k=='p'&&e.st=='wind'){pop(e);return}
 if(e.hp<=0){e.st='dead';e.t=0;stats.k++;if(e.id&&CH[lv])CH[lv].dead.add(e.id);sfx('die',e);if(e.k!='W'){reward(e,ml);matDrop(e,ml)}else for(let i=0;i<5;i++)ents.push(mat('m3',e));burst(e.x,e.y,e.k=='c'||e.k=='l'?TEAL:PINK,16);if(e.k=='W'){say('여왕이 쓰러졌다. 북쪽 해치로 탈출하라!');for(const o of ents)if(o.E&&o.hp>0)hurtE(o,999)}return}
 if(e.st=='idle')wake(e);const lim=e.k=='W'?.75-.25*(e.stn||0):e.stn?0:.45+gb('ripper');if(e.hp<e.mx*lim){e.stn=(e.stn||0)+1;e.st='stun';e.t=0;P.shk=Math.max(P.shk,.3);return}if(e.st=='stun'||e.st=='leap')return;if(R()<(e.k=='W'?.03:e.k=='j'?.25:.45)){e.st='pain';e.t=0}}
function pop(e){if(e.st=='dead')return;e.hp=0;e.st='dead';e.t=0;stats.k++;if(e.id&&CH[lv])CH[lv].dead.add(e.id);sfx('boom',e);burst(e.x,e.y,0xffa0f0d0,24,.4,4);parts.push({x:e.x,y:e.y,boom:1.2,l:.4,m:.4,vx:0,vy:0,z:.3,vz:0});
 for(let i=0;i<10;i++){const a=i/10*PI*2;shots.push({x:e.x+Math.cos(a)*.3,y:e.y+Math.sin(a)*.3,vx:Math.cos(a)*5.5,vy:Math.sin(a)*5.5,o:'o5',d:6,sz:.18})}
 const d=Math.hypot(P.x-e.x,P.y-e.y);if(d<2.2)hurtP(16*(1-d/2.2*.6),e);for(const o of ents)if(o!=e&&o.E&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<2)hurtE(o,30)}
function wake(e){if(e.st=='idle'){e.st='chase';sfx(e.k,e);const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<9)P.shk=Math.max(P.shk,e.k=='W'?1:.35)}}
function drop(e){const g=[1,2,3].filter(i=>P.own[i]).sort((a,b)=>(P.am[AK[a]]/MAX[AK[a]]+R()*.5)-(P.am[AK[b]]/MAX[AK[b]]+R()*.5))[0];ents.push({k:AK[g],x:e.x,y:e.y,item:1,h:.36})}
function reward(e,ml){if(!ml){if(gb('vamp'))heal(gb('vamp'));if(R()<.3+gb('scav'))drop(e);return}const full=P.hp>=HPM;if(full)P.ar=Math.min(50,P.ar+8);else heal((e.k=='j'?18:12)+gb('absorb'));say(full?'근접 처치! 방호 +8, 탄창 확보':'근접 처치! 체력 회복, 탄창 확보');drop(e);P.gain=.5;slow=.16;sfx('exec')}
let slow=0,amb=3;
function target(){let b=null,bs=9;for(const e of ents)if(e.hp>0&&!e.gone){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)-(e.k=='W'?.5:0),st=e.st=='stun';let a=Math.atan2(dy,dx)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<(st?2.4:1.5)&&a<(d<.8?1:.6)&&sees(P,e)){const s=d+a+(st?-2:0)+(e.k=='b'?3:0);if(s<bs){bs=s;b=e}}}return b}
function melee(){if(P.mel>0)return;P.mel=.46;P.rl=0;sfx('w0');const e=target();if(!e){const c=Math.cos(P.a),q=Math.sin(P.a),d=ray(P.x,P.y,c,q);if(d<1.2){sfx('clang');burst(P.x+c*(d-.05),P.y+q*(d-.05),SPARK,4,.5,1)}return}
 const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1,v=Math.max(0,d-.8)*9;P.vx+=dx/d*v;P.vy+=dy/d*v;P.shk=Math.max(P.shk,.35);
 if(e.st=='stun'){P.inv=Math.max(P.inv,.7);if(e.k=='W'){e.st='chase';hurtE(e,110*(1+gb('wrench')),1);heal(20);drop(e);P.gain=.5;slow=.2;say('여왕에게 치명타! 체력 회복');sfx('exec')}else hurtE(e,e.hp+1,1)}else{sfx('slam');hurtE(e,rnd(28,36)*(1+gb('wrench')),1);if(e.hp>0&&e.k!='W'&&e.E&&e.st!='stun'){e.st='pain';e.t=0}}}
function reload(){const w=P.w,k=AK[w];if(!w||P.rl>0||P.nw!=null||P.mel>0||P.mag[w]>=MAG[w])return;if(P.am[k]<1){sfx('empty');return}P.rl=RT[w];P.rh=0;sfx('rl0')}
function explode(x,y,d,r){sfx('boom',{x,y});flash=Math.max(flash,.5);parts.push({x,y,boom:1.1,l:.4,m:.4,vx:0,vy:0,z:0,vz:0});burst(x,y,SPARK,14,.5,4);
 for(const e of ents)if(e.hp>0&&!e.gone){const q=Math.hypot(e.x-x,e.y-y);if(q<r&&q>=0&&(q<.1||sees({x,y},e)))hurtE(e,d*(1-q/r*.7))}
 const q=Math.hypot(P.x-x,P.y-y);if(q<r&&(q<.1||sees({x,y},P)))hurtP(d*.45*(1-q/r*.7),{x,y})}
function hurtP(d,s){if(mode!='play'||P.inv>0)return;d=Math.min(24,d*[.6,1,1.3][diff])*(1-gb('armor'));P.inv=[.75,.5,.35][diff]+gb('coil');P.shk=.8;const a=Math.min(P.ar,d*.5);P.ar-=a;P.hp-=d-a;if(gb('thorn'))for(const o of ents)if(o.E&&o.hp>0&&o.st!='dead'&&Math.hypot(o.x-P.x,o.y-P.y)<1.8)hurtE(o,gb('thorn'),1);P.pain=Math.min(1,P.pain+d/25);sfx('hurt');if(P.hp<=0){P.hp=0;mode='dead';P.dt=0;unlock()}}
function fire(){if(P.cd>0||P.nw!=null||P.rl>0||P.mel>0)return;const w=P.w;if(!w){melee();return}
 if(P.mag[w]<1){if(P.am[AK[w]]>0){reload();return}sfx('empty');P.cd=.4;const b=[3,2,1].find(i=>P.own[i]&&P.mag[i]+P.am[AK[i]]>0);say(b?'':'탄약이 없다. 근접 처치로 탄창을 확보하라!');sel(b??0);return}
 P.mag[w]--;P.cd=[0,.16,.7,.34][w];P.kick=1;P.mf=w;flash=w==2?1:.7;P.shk=Math.max(P.shk,w==2?.35:.08);sfx('w'+w);
 for(const e of ents)if(e.st=='idle'){const b=bfs[(e.y|0)*M.w+(e.x|0)];if(b>=0&&b<9)wake(e)}
 if(w==3){shots.push({x:P.x+Math.cos(P.a)*.3,y:P.y+Math.sin(P.a)*.3,vx:Math.cos(P.a)*13,vy:Math.sin(P.a)*13,o:'arc',mine:1,d:42*(1+gb('lens')),sz:.22});return}
 for(let i=0;i<(w==2?9:1);i++){const a=P.a+(w==2?rnd(-.11,.11):w?rnd(-.015,.015):0),dx=Math.cos(a),dy=Math.sin(a);let bd=ray(P.x,P.y,dx,dy),h=null;if(!w)bd=Math.min(bd,1.35);
  for(const e of ents)if(e.hp>0&&!e.gone){const ex=e.x-P.x,ey=e.y-P.y,t=ex*dx+ey*dy;if(t>0&&t<bd+(w?0:.3)&&Math.abs(ex*dy-ey*dx)<e.r*(w?1:1.5)){bd=t;h=e}}
  if(h){hurtE(h,(w==0?rnd(26,38):w==1?rnd(13,19):rnd(8,13))*(w?1+gb('lens'):1)*(w==2?1+gb('harp'):1)*(w&&h.st=='stun'?1+gb('crit'):1));if(!w)sfx('clang')}else if(w||bd<1.3){if(!w)sfx('clang');burst(P.x+dx*(bd-.05),P.y+dy*(bd-.05),SPARK,w==2?2:4,.5,1)}}}
function capsule(){for(const e of ents)if(e.cp){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.7&&a<.8)return e}return null}
function bench(){for(const e of ents)if(e.bench){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.7&&a<.8)return e}return null}
function ladder(){for(const e of ents)if(e.lad){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.45&&a<.75)return e}return null}
function arenaIn(){const[x,y,w,h]=M.rooms[AR.room];return P.x>x+.65&&P.x<x+w-.65&&P.y>y+.65&&P.y<y+h-.65}
function arenaFoes(){return ents.filter(e=>e.E&&e.hp>0&&!e.gone&&e.st!='dead'&&RID[(e.y|0)*M.w+(e.x|0)]==AR.room)}
function arenaStart(){const[x,y,w,h]=M.rooms[AR.room];AR.on=1;AR.wave=0;AR.t=1;for(const c in door){const D=door[c],u=c%M.w,v=c/M.w|0;if(u>=x-1&&u<=x+w&&v>=y-1&&v<=y+h){D.pt=L[c];L[c]=16;D.bar=1;D.o=0;D.go=0}}
 for(const e of arenaFoes())if(e.st=='idle')e.st='chase';flood();sfx('lock');sfx('W');P.shk=1;banner('아레나','철창이 내려왔다. 모든 적을 처치하라')}
function arenaSpawn(list){const[x,y,w,h]=M.rooms[AR.room];for(const k of list.split(',')){let px,py,n=0;do{px=x+.5+((R()*w)|0);py=y+.5+((R()*h)|0)}while(++n<60&&(block[(py|0)*M.w+(px|0)]||Math.hypot(px-P.x,py-P.y)<3.5));
  const E=EN[k],e={k,x:px,y:py,E,hp:E.hp*[.8,1,1.25][diff],st:'chase',t:0,cd:1+R(),ph:R()*9,h:E.h,r:E.r};e.mx=e.hp;ents.push(e);burst(px,py,PINK,16);parts.push({x:px,y:py,boom:1,l:.4,m:.4,vx:0,vy:0,z:.2,vz:0})}sfx('W');P.shk=Math.max(P.shk,.7)}
function arenaTick(dt){if(!AR||AR.done)return;if(!AR.on){if(RID[(P.y|0)*M.w+(P.x|0)]==AR.room&&arenaIn())arenaStart();return}
 if(arenaFoes().length)return;AR.t-=dt;if(AR.t>0)return;
 if(AR.wave<AR.waves.length){arenaSpawn(AR.waves[AR.wave]);AR.wave++;AR.t=1.2;if(AR.wave>1)say(`웨이브 ${AR.wave} / ${AR.waves.length}`);return}
 AR.on=0;AR.done=1;CH[lv].arena=1;for(const c in door){const D=door[c];if(D.bar){L[c]=D.pt;D.bar=0;if(!D.lock)open(D)}}flood();
 const[x,y,w,h]=M.rooms[AR.room];AR.loot.split(',').forEach((k,i)=>ents.push({k,x:x+w/2+(i-1)*.7,y:y+h/2,item:1,h:.36}));for(let i=0;i<2;i++)ents.push(mat('m3',{x:x+w/2,y:y+h/2+.6}));const ng=AR.gear&&INV.own[AR.gear]==null;if(ng)addGear(AR.gear,1);sfx('secret');P.shk=.5;banner('아레나 돌파',ng?`철창이 올라갔다 · 기어 획득: ${GEAR[AR.gear].n}`:'철창이 올라갔다. 보상이 떨어졌다')}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function openGear(b){if(mode!='play')return;mode='gear';GBENCH=b;gearUI();show('gear');unlock()}
function gearUI(){const b=GBENCH;$('gh').textContent=b==1?'작업대 · 기어 강화':b==2?'체크포인트 · 제작':'기어';$('gsub').textContent=b==2?'캡슐의 제작기로 부산물을 탄창과 회복 도구로 바꾼다. 기어 강화는 B1 작업대에서만 할 수 있다.':b?'몹이 떨어뜨린 부산물로 탄과 회복 도구를 만들고, 기어를 강화한다. 기어는 최대 Lv.3.':`장착 ${INV.eq.length} / ${INV.slots||5} · 장착한 기어만 효과가 있다. 강화는 B1 작업대에서.`;
 $('mats').innerHTML=MATS.map(([k,n,c])=>`<span class="mat"><img class="ic" src="${ICON[k]}" alt="">${n}<b>${INV.mat[k]}</b></span>`).join('');
 $('slots').innerHTML=Array.from({length:INV.slots||5},(_,i)=>i).map(i=>{const id=INV.eq[i];return id?`<div class="slot on"><img class="ic" src="${ICON[id]}" alt=""><span>${esc(GEAR[id].n)}<small>Lv.${INV.own[id]+1}</small></span></div>`:'<div class="slot">빈 슬롯</div>'}).join('');
 $('craft').innerHTML=b?`<h3>제작 <small>리벳 ${P.am.a}/${MAX.a} · 작살 ${P.am.s}/${MAX.s} · 전지 ${P.am.e}/${MAX.e} · 체력 ${Math.ceil(P.hp)}/${HPM} · 방호 ${Math.ceil(P.ar)}</small></h3><div class="crow">`+CRAFT.map((c,i)=>`<button data-cr="${i}" ${can(c[2])?'':'disabled'}><img class="ic" src="${ICON['c'+i]}" alt=""><span><b>${c[0]}</b><small>${c[1]}</small><small class="cost">${costHtml(c[2])}</small></span></button>`).join('')+'</div><h3>'+(b==1?'기어 강화':'장착 기어')+'</h3>':'';
 const ids=Object.keys(INV.own);$('glist').innerHTML=ids.length?ids.map(id=>{const g=GEAR[id],l=INV.own[id],on=INV.eq.includes(id),c=l<2?cost(id):null;return`<div class="card${on?' on':''}"><div class="ch"><img class="ic big" src="${ICON[id]}" alt=""><b>${esc(g.n)}</b></div><span class="pips">${'●'.repeat(l+1)}${'○'.repeat(2-l)}</span><p>${g.d(l)}</p>${l<2?`<p class="nx">다음 단계: ${g.d(l+1)}</p>`:'<p class="nx">최대 단계</p>'}<div class="btns"><button data-eq="${id}">${on?'해제':'장착'}</button>${b==1&&c?`<button data-up="${id}" ${can(c)?'':'disabled'}>강화 · ${costHtml(c)}</button>`:''}</div></div>`}).join(''):'<p>아직 기어가 없다. 숨은 방, 아레나, 새 구역에서 찾을 수 있다.</p>'}
let SWT=2;
function sewTick(dt){if((SWT-=dt)>0)return;SWT=rnd(2.6,4.4);ents=ents.filter(e=>!(e.E&&e.st=='dead'&&e.t>3));if(ents.filter(e=>e.E&&e.hp>0&&e.st!='dead').length>=9)return;
 const ns=ents.filter(e=>e.nest&&Math.hypot(e.x-P.x,e.y-P.y)>4.5);if(!ns.length)return;const n=ns[R()*ns.length|0],w=M.w,c=(n.y|0)*w+(n.x|0),op=[c+1,c-1,c+w,c-w].filter(q=>!L[q]&&!block[q]);if(!op.length)return;const q=op[R()*op.length|0];
 const k='ccvvplljnqp'[R()*11|0],E=EN[k],e={k,x:q%w+.5,y:(q/w|0)+.5,E,hp:E.hp*[.8,1,1.25][diff],st:'chase',t:0,cd:1+R(),ph:R()*9,h:E.h,r:E.r};e.mx=e.hp;ents.push(e);burst(e.x,e.y,0xff60ff90,14);sfx(k,e)}
function checkpoint(){P.hp=Math.max(P.hp,HPM);P.am.a=Math.max(P.am.a,24);if(P.own[2])P.am.s=Math.max(P.am.s,8);if(P.own[3])P.am.e=Math.max(P.am.e,16);SNAP=snapshot('cp'+curRoom);store.set('ch',SNAP);sfx('secret');banner('체크포인트','체력 회복 · 탄 보충 · 쓰러지면 여기서 다시 깨어난다')}
function climb(e){if(fadeing)return;let n=e.lad=='Z'?lv+1:lv-1,via=e.lad=='Z'?'down':'up';if(e.lad=='O'){if(M.sewer){if(!CH[e.oi]){say('철창 너머로 터널이 무너져 있다. 아직 가 보지 않은 곳으로 이어진 듯하다.');sfx('lock');return}n=e.oi;via='sewo'}else{n=SEW;via='sew'+lv}}fadeing=1;sfx('door');$('fade').style.opacity=1;setTimeout(()=>{enter(n,via);fadeing=0;$('fade').style.opacity=0},380)}
function enter(n,via){if(CH[lv]&&mode!='title'&&L){CH[lv].keys=P.keys;CH[lv].L=L}const first=!CH[n];if(first)CH[n]={seen:new Uint8Array(LV[n].w*LV[n].h),got:new Set(),unl:new Set(),sec:new Set(),dead:new Set(),keys:{}};P.keys=CH[n].keys;shots=[];load(n,false,via);
 banner(LV[n].n,LV[n].sewer?(first?'끝없이 기어 나오는 곳. 터널은 가 본 층으로만 이어진다':'다시 하수구로 들어왔다'):via=='sewo'?'하수구 터널을 빠져나왔다':via=='up'?'다시 올라왔다. 못 채운 지도를 마저 채우자':first&&n?'사다리를 타고 더 깊이 내려왔다':via=='down'?'다시 내려왔다':'기지의 가장 윗층');SNAP=snapshot(via);store.set('ch',SNAP)}
function front(){const d=ray(P.x,P.y,Math.cos(P.a),Math.sin(P.a));return d<1.6?hc:-1}
function use(){if(bench()){openGear(1);return}if(capsule()){openGear(2);return}const ld=ladder();if(ld){climb(ld);return}const c=front(),D=door[c];if(c<0)return;if(L[c]==17){const cost=MD[c];if(!can(cost)){say('봉인문. 부산물을 바쳐야 열린다 · 필요 '+costTxt(cost));sfx('lock');return}for(const k in cost)INV.mat[k]-=cost[k];L[c]=10;door[c]={o:0,go:0,t:0,x:c%M.w,y:c/M.w|0,lock:'',s:false,tx:0};CH[lv].unl.add(c);open(door[c]);sfx('forge');P.shk=.5;banner('봉인 해제','부산물을 바치자 봉인문이 열렸다');flood();return}
 if(L[c]==16){say('철창이 내려와 있다. 모든 적을 처치해야 열린다.');sfx('lock');return}if(L[c]==9){if(bossE&&bossE.hp>0){say('해치가 잠겨 있다. 여왕을 먼저 쓰러뜨려야 한다.');sfx('lock')}else finish();return}
 if(D&&!D.go){if(D.lock){if(!P.keys[D.lock]){say((D.lock=='r'?'산호':'청색')+' 열쇠가 필요하다.');sfx('lock');return}D.lock='';CH[lv].unl.add(c);say('잠금 해제')}if(D.s){stats.s++;CH[lv].sec.add(c);say('비밀 장소를 찾았다!');sfx('secret')}open(D)}}
function open(D){if(D.bar)return;if(!D.go){D.go=1;sfx('door',{x:D.x+.5,y:D.y+.5});setTimeout(flood,0)}D.t=4}
function spawnShot(e,n,sp){const E=e.E,a=Math.atan2(P.y-e.y,P.x-e.x);sfx('spit',e);for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*sp,v=E.v*[.85,1,1.2][diff];shots.push({x:e.x+Math.cos(b)*.3,y:e.y+Math.sin(b)*.3,vx:Math.cos(b)*v,vy:Math.sin(b)*v,o:E.o,d:E.dmg*rnd(.8,1.2)})}}
const minion=(x,y)=>{stats.kt++;burst(x,y,PINK,10);return{k:'c',x,y,E:EN.c,hp:48,mx:48,st:'chase',t:0,cd:1,ph:R()*9,h:EN.c.h,r:EN.c.r}};
function ai(e,dt){const E=e.E;e.t+=dt;if(e.st=='dead')return;e.ph+=dt;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||.01;
 if(e.k=='p'&&e.st=='wind'){if(e.t>.85)pop(e);return}
 if(e.st=='idle'){if(d<11&&sees(e,P))wake(e);return}
 if(e.st=='stun'){if(e.t>(e.k=='W'?3.2:2.8)){e.st='chase';e.cd=.3}return}
 if(e.st=='leap'){move(e,e.lx*dt,e.ly*dt,.3);if(d<.95&&!e.hitp){e.hitp=1;hurtP(E.dmg*1.2,e)}if(e.t>(e.k=='q'?.7:.42)){e.st='chase';e.t=0;e.cd=1.3;sfx('slam',e)}return}
 if(e.st=='pain'){if(e.t>.22)e.st='chase';return}
 if(e.st=='wind'){if(e.t>(e.lp?(e.k=='q'?.8:.5):e.k=='c'?.3:e.k=='n'?.85:.42)){if(e.lp){e.lp=0;e.st='leap';e.t=0;e.hitp=0;const lv2=e.k=='v'?10:e.k=='q'?7:8;e.lx=dx/d*lv2;e.ly=dy/d*lv2;sfx('c',e);return}e.st='chase';e.t=0;e.cd=E.cd*rnd(.7,1.3)*[1.2,1,.75][diff];if(!E.sh||d<1.35){if(d<1.55)hurtP(E.dmg*rnd(.8,1.2),e)}else if(e.k=='W'){R()<.5?spawnShot(e,7,.2):spawnShot(e,3,.07)}else spawnShot(e,E.sh,.22)}return}
 e.cd-=dt;const los=d<16&&sees(e,P);
 if(e.k=='W'){const q=e.hp/e.mx,n=q<.33?2:q<.66?1:0;if(n>(e.sp||0)){e.sp=n;sfx('W',e);say('여왕이 새끼를 부른다!');for(const[x,y]of[[6.5,11.5],[23.5,11.5],[12.5,4.5],[17.5,4.5]].slice(0,2+n)){ents.push(minion(x,y))}}}
 if(e.k=='W'){e.tm=(e.tm||0)+dt;if(e.tm>13){e.tm=0;if(ents.filter(o=>o.k=='c'&&o.hp>0).length<3)ents.push(minion(R()<.5?6.5:23.5,11.5))}}
 if('cvq'.includes(e.k)&&los&&e.cd<=0&&d>2&&d<(e.k=='q'?7:5)){e.st='wind';e.lp=1;e.t=0;return}
 if(e.k=='p'&&d<2.1){e.st='wind';e.t=0;sfx('p',e);return}
 if(los&&e.cd<=0&&d<(E.sh?13:1.2)){e.st='wind';e.t=0;return}
 let tx=dx/d,ty=dy/d;const sp=E.sp*[.85,1,1.2][diff]*dt;
 if(los){if(E.sh){const s=Math.sin(e.ph*.9+e.x)>0?1:-1,f=d<3?-.6:d>6?1:.15,a=tx;tx=tx*f-ty*s*.8;ty=ty*f+a*s*.8}else if(d<.95)return}
 else{const c=(e.y|0)*M.w+(e.x|0);let b=-1,bv=bfs[c]<0?999:bfs[c];for(const n of[c-1,c+1,c-M.w,c+M.w])if(bfs[n]>=0&&bfs[n]<bv){bv=bfs[n];b=n}if(b<0)return;const D=door[b];if(D&&!D.lock&&D.o<.9){open(D);return}const gx=b%M.w+.5-e.x,gy=(b/M.w|0)+.5-e.y,g=Math.hypot(gx,gy)||1;tx=gx/g;ty=gy/g}
 for(const o of ents)if(o!=e&&o.E&&o.hp>0){const ox=e.x-o.x,oy=e.y-o.y,q=Math.hypot(ox,oy);if(q<e.r+o.r&&q>.01){tx+=ox/q*.9;ty+=oy/q*.9}}
 move(e,tx*sp,ty*sp,Math.min(e.r*.8,.6))}

const K={};let tmx=0,tmy=0,firing=false,tfire=false,mdx=0;
function tick(dt){time+=dt;stats.t+=dt;
 const run=K.ShiftLeft||K.ShiftRight?1.35:1;let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-tmy,s=(K.KeyD?1:0)-(K.KeyA?1:0)+tmx;const n=Math.hypot(f,s);if(n>1){f/=n;s/=n}
 P.a+=((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*2.6*dt+mdx;mdx=0;
 const c=Math.cos(P.a),q=Math.sin(P.a),g=Math.min(1,dt*11);P.vx+=((c*f-q*s)*3.7*run*(1+gb('fin'))-P.vx)*g;P.vy+=((q*f+c*s)*3.7*run*(1+gb('fin'))-P.vy)*g;move(P,P.vx*dt,P.vy*dt,.22);
 const sp=Math.hypot(P.vx,P.vy);P.walk+=sp*dt*2.3;P.bob=Math.sin(P.walk*2)*Math.min(1,sp/3)*2.2;
 if((P.y|0)*M.w+(P.x|0)!=P.cell){flood();const rid=RID[(P.y|0)*M.w+(P.x|0)];if(rid>=0&&rid!=curRoom){curRoom=rid;const[x,y,a,b]=M.rooms[rid];let nw=0;for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++){const c=v*M.w+u;if(!seen[c]){seen[c]=1;nw++}}if(nw>6)say('새 구역 · 지도가 채워졌다 ('+pct(lv)+'%)');if(M.rooms[rid][6])checkpoint()}}
 playT+=dt;bT-=dt;arenaTick(dt);if(M.sewer)sewTick(dt);if(P.hp>0&&P.hp<=15&&gb('heart'))P.hp=Math.min(HPM,P.hp+gb('heart')*dt);
 P.cd-=dt;P.mel=Math.max(0,P.mel-dt);P.inv=Math.max(0,P.inv-dt);P.gain=Math.max(0,P.gain-dt);P.shk=Math.max(0,P.shk-dt*2.4);if(P.rl>0){P.rl-=dt;const w=P.w;if(!P.rh&&P.rl<RT[w]*.3){P.rh=1;sfx('rl1')}if(P.rl<=0){P.rl=0;const n=Math.min(MAG[w]-P.mag[w],P.am[AK[w]]);P.mag[w]+=n;P.am[AK[w]]-=n}}
 if((amb-=dt)<0){amb=rnd(2,6);sfx(R()<.3?'groan':'drip')}
 if(P.hp<=15&&(P.hb-=dt)<0){P.hb=.9;sfx('heart')}
 P.kick=Math.max(0,P.kick-dt*6);P.pain=Math.max(0,P.pain-dt*2);P.hit-=dt;flash=Math.max(0,flash-dt*7);
 if(P.nw!=null){P.sw+=dt*6;if(P.sw>=1){P.w=P.nw;P.nw=null;P.sw=1}}else P.sw=Math.max(0,P.sw-dt*6);
 if(firing||tfire||K.Space)fire();
 for(const i in door){const D=door[i];if(D.go==1){D.o=Math.min(1,D.o+dt*2.6);if(D.o>=1&&!D.s){D.t-=dt;if(D.t<=0){const near=e=>Math.abs(e.x-D.x-.5)<.95&&Math.abs(e.y-D.y-.5)<.95;if(!near(P)&&!ents.some(e=>e.E&&near(e)))D.go=-1;else D.t=.5}}}else if(D.go<0){D.o=Math.max(0,D.o-dt*2.6);if(!D.o)D.go=0}}
 for(let i=0;i<ents.length;i++){const e=ents[i];if(e.E)ai(e,dt);else if(e.item&&!e.gone&&Math.hypot(e.x-P.x,e.y-P.y)<.6&&IT[e.k][1]()){e.gone=1;if(e.id&&CH[lv])CH[lv].got.add(e.id);if(e.gid)addGear(e.gid);else say(IT[e.k][0]);sfx('rk23'.includes(e.k)?'key':'item')}}
 for(const o of shots){for(let k=0;k<3&&!o.x0;k++){o.x+=o.vx*dt/3;o.y+=o.vy*dt/3;const cc=(o.y|0)*M.w+(o.x|0);let hit=L[cc]&&!(door[cc]&&door[cc].o>.6),t=null;
   if(o.mine){for(const e of ents)if(e.hp>0&&!e.gone&&Math.hypot(e.x-o.x,e.y-o.y)<e.r+.12)t=e}else if(mode=='play'&&Math.hypot(P.x-o.x,P.y-o.y)<.34){hurtP(o.d,o);o.x0=1;break}
   if(hit||t){o.x0=1;const bx=o.x-o.vx*dt/2,by=o.y-o.vy*dt/2;if(o.mine){if(t)hurtE(t,o.d);sfx('boom',{x:bx,y:by});burst(bx,by,0xffffe070,10,.5,3);parts.push({x:bx,y:by,boom:.6,l:.25,m:.25,vx:0,vy:0,z:.1,vz:0});for(const e of ents)if(e!=t&&e.hp>0&&!e.gone&&Math.hypot(e.x-bx,e.y-by)<1.3*(1+gb('cutter')))hurtE(e,18);if(Math.hypot(P.x-bx,P.y-by)<1)hurtP(9,o)}else burst(bx,by,SPARK,4,.5,1)}}}
 shots=shots.filter(o=>!o.x0);
 for(const p of parts){p.l-=dt;if(!p.boom){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vz-=9*dt;p.z=Math.max(.01,p.z+p.vz*dt)}}parts=parts.filter(p=>p.l>0);
 if(msgT>0&&(msgT-=dt)<=0)$('msg').textContent='';
 const u=front(),D=door[u],kn=touch?'열기':'E',ld=ladder();let h='';if(bench())h=kn+': 작업대 · 기어 강화';else if(capsule())h=kn+': 체크포인트 · 탄창 제작';else if(u>=0&&L[u]==17)h=kn+': 봉인문 · '+costTxt(MD[u])+(can(MD[u])?'':' (재료 부족)');else if(u>=0&&L[u]==16)h='철창 · 모든 적을 처치하면 열린다';else if(ld)h=kn+(ld.lad=='O'?(M.sewer?(CH[ld.oi]?': 하수구 터널 → '+LV[ld.oi].n:': 무너진 터널'):': 하수구로 내려가기'):ld.lad=='Z'?': 사다리 · 더 깊은 곳으로 내려가기':': 사다리로 올라가기 → '+LV[lv-1].n);else if(u>=0){if(L[u]==9)h=kn+': 탈출 해치';else if(D&&!D.s&&!D.go)h=kn+': 문 열기'+(D.lock?` (${D.lock=='r'?'산호':'청색'} 열쇠)`:'')}const tg=target();if(tg&&tg.st=='stun')h=(touch?'근접':'F')+': 마무리 (체력 회복)';else if(!h&&P.w&&!P.mag[P.w]&&!P.rl)h=P.am[AK[P.w]]?(touch?'재장전 필요':'R: 재장전'):'탄창 없음. 근접으로 잡아라!';if($('hint').textContent!=h)$('hint').textContent=h}

/* ---------- screens ---------- */
let touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('tch',touch);if(touch)$('ctl').innerHTML='<dt>화면 왼쪽</dt><dd>끌어서 이동</dd><dt>화면 오른쪽</dt><dd>끌어서 시점 회전</dd><dt>발사</dt><dd>누른 채 끌면 조준도 함께</dd><dt>근접</dt><dd>비틀대는 적을 마무리하고 회복</dd>';
let prev='';
function hud(){const k=[Math.ceil(P.hp),Math.ceil(P.ar),P.w,P.nw,P.own,P.mag,MAG,HPM,P.rl>0,JSON.stringify(P.am),P.keys.r,P.keys.k].join();if(k!=prev){prev=k;$('hpn').textContent=Math.ceil(P.hp);$('arn').textContent=Math.ceil(P.ar);$('ndl').setAttribute('transform',`rotate(${-125+P.hp/HPM*250} 34 34)`);$('kr').className=P.keys.r?'r':'';$('kk').className=P.keys.k?'k':'';const w=P.nw??P.w;$('wp').innerHTML=WN.map((n,i)=>`<span class="${P.own[i]?'on':''} ${i==w?'cur':''}">${i+1} ${n}</span>`).join('');const z=w?Math.ceil(P.am[AK[w]]/MAG[w]):0;$('amt').textContent=w?`예비 탄창 ${z}`:'근접 무기';$('amn').innerHTML=w?P.mag[w]+`<em>/${MAG[w]}</em>`:'∞';$('am').className=w&&P.mag[w]<=MAG[w]*.25?'low':''}
 $('hp').className=P.inv>0?'inv':'';{const on=AR&&AR.on&&mode=='play';$('arenab').hidden=!on;if(on)$('arenab').textContent=`아레나 · 웨이브 ${Math.max(1,AR.wave)} / ${AR.waves.length} · 남은 적 ${arenaFoes().length}`}$('banner').style.opacity=bT>0?1:0;$('inv').style.opacity=mode=='play'?P.gain>0?P.gain*1.6:P.inv>0?.55:0:0;
 $('hurt').style.opacity=mode=='dead'?.9:P.pain*.8;const b=bossE&&bossE.hp>0&&bossE.st!='idle'&&mode=='play';$('boss').hidden=!b;if(b)$('boss').querySelector('b').style.width=bossE.hp/bossE.mx*100+'%'}
const mc=$('map'),mx=mc.getContext('2d');let showMap=true;
function minimap(){const s=6;if(mc.width!=M.w*s){mc.width=M.w*s}if(mc.height!=M.h*s)mc.height=M.h*s;mx.clearRect(0,0,mc.width,mc.height);for(let i=0;i<L.length;i++)if(seen[i]){const t=L[i];mx.fillStyle=!t?'#0c3a3ccc':t==17?'#b880ff':t==11&&door[i].lock?'#ff6a52':t==12&&door[i].lock?'#6fe8dc':t==9?'#ffffff':t>9&&t<13?'#c9a45c':'#7fa39e';mx.fillRect(i%M.w*s,(i/M.w|0)*s,s,s)}
 for(const e of ents)if((e.k=='r'||e.k=='k')&&!e.gone&&seen[(e.y|0)*M.w+(e.x|0)]){mx.fillStyle=e.k=='r'?'#ff6a52':'#6fe8dc';mx.fillRect(e.x*s-3,e.y*s-3,6,6)}
 for(const e of ents)if((e.lad||e.cp||e.bench)&&seen[(e.y|0)*M.w+(e.x|0)]){mx.fillStyle=e.cp?'#6fe8dc':e.bench?'#ffb45c':e.lad=='O'?'#8aff6a':'#ffd38a';mx.fillRect(e.x*s-4,e.y*s-4,8,8)}
 if(gb('echo'))for(const e of ents)if(e.E&&e.hp>0&&e.st!='dead'&&Math.hypot(e.x-P.x,e.y-P.y)<gb('echo')){mx.fillStyle='#ff3a2a';mx.fillRect(e.x*s-3,e.y*s-3,6,6)}
 mx.save();mx.translate(P.x*s,P.y*s);mx.rotate(P.a);poly(mx,'#fff',8,0,-5,-5,-5,5);mx.restore()}
const fresh=()=>({x:0,y:0,a:0,vx:0,vy:0,hp:HPM,mag:[...MAG],rl:0,rh:0,mel:0,inv:0,gain:0,shk:0,hb:0,ar:0,w:1,nw:null,own:[1,1,0,0],am:{a:24,s:0,e:0},keys:{},cd:.3,kick:0,walk:0,bob:0,sw:1,pain:0,hit:0,mf:0});
function show(id){for(const i of['title','pause','end','gear','mapv'])$(i).hidden=i!=id;$('map').hidden=!!id||!showMap;if(id)$('hint').textContent='';$('touch').style.display=touch&&!id?'block':'none'}
function go(){mode='play';show('');for(const k in K)K[k]=0;firing=tfire=false;tmx=tmy=0;audio();lock()}
function banner(h,p,gi){$('banner').classList.toggle('gi',!!gi);$('banner').firstChild.textContent=h;$('banner').lastChild.textContent=p||'';bT=3.2}
function snapshot(via){return{inv:JSON.parse(JSON.stringify(INV)),lv,via,diff,playT,p:{hp:P.hp,ar:P.ar,own:[...P.own],am:{...P.am},mag:[...P.mag],w:P.w},ch:CH.map(C=>C&&{seen:Array.from(C.seen).join(''),got:[...C.got],unl:[...C.unl],sec:[...C.sec],dead:[...C.dead],keys:{...C.keys},arena:C.arena})}}
function restore(s){diff=s.diff;playT=s.playT;INV=JSON.parse(JSON.stringify(s.inv||{own:{},eq:[],mat:{m1:0,m2:0,m3:0}}));applyGear(0);CH=s.ch.map((C,i)=>C&&{seen:Uint8Array.from(C.seen,ch=>ch=='1'?1:0),got:new Set(C.got),unl:new Set(C.unl),sec:new Set(C.sec),dead:new Set(C.dead),keys:{...C.keys},arena:C.arena});
 P=fresh();Object.assign(P,{...s.p,own:[...s.p.own],am:{...s.p.am},mag:[...s.p.mag]});P.hp=Math.max(30,P.hp);P.keys=CH[s.lv].keys;lv=s.lv;load(s.lv,false,s.via);for(let i=0;i<CH.length;i++)if(CH[i]&&i!=lv)CH[i].L=buildL(i)}
function buildL(i){const m=LV[i],a=new Uint8Array(m.w*m.h).fill(1);for(const[x,y,w,h,t]of m.rooms)for(let v=y-1;v<=y+h;v++)for(let u=x-1;u<=x+w;u++)a[v*m.w+u]=t;for(const[x,y,w,h]of m.rooms)for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++)a[v*m.w+u]=0;for(const t in m.deco)for(const[x,y]of cells(m.deco[t]))if(a[y*m.w+x])a[y*m.w+x]=+t;for(const k of'DRBSXM')if(m.put[k])for(const[x,y]of cells(m.put[k]))a[y*m.w+x]={D:10,R:11,B:12,S:1,X:9,M:17}[k];return a}
function newGame(d){diff=d;CH=[];INV={own:{},eq:[],mat:{m1:0,m2:0,m3:0}};applyGear(0);deaths=0;playT=0;P=fresh();lv=0;enter(0,'start');go()}
function title(){mode='title';P=fresh();load(0,true);P.x=17.6;P.y=20.7;P.w=1;Object.assign(P,{pain:0});for(const[k,x,y]of[['n',17.9,17.7],['q',19.1,18.5],['p',19.9,16.4]])ents.push({k,x,y,E:EN[k],hp:9,st:'chase',t:0,ph:R()*9,h:EN[k].h,r:.3,mx:9});
 const s=store.get('ch');SNAP=s;$('cont').hidden=!s;if(s)$('cont').lastChild.textContent=LV[s.lv].n+' · '+fmt(s.playT);unlock();show('title')}
function finish(){mode='end';unlock();$('eh').textContent='수면 위로';$('ep').textContent='탈출정이 어둠을 뚫고 떠오른다. 세 층의 지도가 당신의 기록으로 남았다.';
 $('es').innerHTML=[['시간',fmt(playT)],...LV.map((m,i)=>[`${LV[i].sewer?'하수구':'B'+(i+1)} 탐사`,pct(i)+'%']).filter((a,i)=>CH[i]),['기어',Object.keys(INV.own).length+' / '+Object.keys(GEAR).length],['비밀',CH.reduce((a,C)=>a+(C?C.sec.size:0),0)+' / '+LV.reduce((a,m)=>a+(m.put.S?cells(m.put.S).length:0),0)],['사망',deaths]].map(a=>`<dt>${a[0]}</dt><dd>${a[1]}</dd>`).join('');$('next').textContent='처음 화면으로';store.set('ch',null);SNAP=null;show('end')}
$('next').onclick=()=>{if(mode=='deadend'){deaths++;const d=deaths;restore(SNAP);deaths=d;go();banner(String(SNAP.via).startsWith('cp')?'부활':LV[lv].n,String(SNAP.via).startsWith('cp')?'체크포인트 캡슐에서 깨어났다':'층 입구에서 깨어났다')}else title()};
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>newGame(+b.dataset.d));
$('cont').onclick=()=>{const s=store.get('ch')||SNAP;if(!s)return;SNAP=s;restore(s);go();banner(LV[lv].n,'이어하기')};
$('resume').onclick=go;$('retry').onclick=()=>{if(SNAP){restore(SNAP);go()}};$('quit').onclick=title;
const canLock=()=>!touch&&cv.requestPointerLock;let locked=false;
function lock(){if(!canLock())return;try{const p=$('view').requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function unlock(){if(document.pointerLockElement)document.exitPointerLock()}
let fadeing=0;
const totalCells=[],pct=i=>{const C=CH[i];if(!C)return 0;const m=LV[i];if(!totalCells[i]){let n=0;for(const[x,y,a,b]of m.rooms)n+=a*b;totalCells[i]=n}let n=0;for(const[x,y,a,b]of m.rooms)for(let v=y;v<y+b;v++)for(let u=x;u<x+a;u++)n+=C.seen[v*m.w+u];return Math.round(n/totalCells[i]*100)};
let MZ=8,MX=0,MY=0,mfirst=1;const MGAP=6;
function mapLayout(){let ox=0;return LV.map((m,i)=>i).filter(i=>CH[i]).map(i=>{const o={i,ox,oy:3};ox+=LV[i].w+MGAP;return o})}
function mapSize(){const c=$('pmap'),r=c.getBoundingClientRect(),dp=devicePixelRatio||1,w=Math.max(200,Math.round(r.width*dp)),h=Math.max(150,Math.round(r.height*dp));if(c.width!=w||c.height!=h){c.width=w;c.height=h;return 1}return 0}
function mapFit(){const c=$('pmap'),lay=mapLayout(),W=lay.reduce((a,o)=>Math.max(a,o.ox+LV[o.i].w),0),H=Math.max(...lay.map(o=>LV[o.i].h))+3;MZ=Math.min(c.width/(W+2),c.height/(H+2));MX=(c.width-W*MZ)/2;MY=(c.height-H*MZ)/2-MZ}
function mapFocus(){const c=$('pmap'),o=mapLayout().find(o=>o.i==lv),m=LV[lv];MZ=Math.min(c.width/(m.w+4),c.height/(m.h+6))*1.6;MX=c.width/2-(o.ox+P.x)*MZ;MY=c.height/2-(o.oy+P.y)*MZ}
function mapZoom(f,px,py){const c=$('pmap');px=px??c.width/2;py=py??c.height/2;const z=clamp(MZ*f,2,70);f=z/MZ;MX=px-(px-MX)*f;MY=py-(py-MY)*f;MZ=z;drawChapters()}
function drawChapters(){mapSize();const c=$('pmap'),x=c.getContext('2d'),s=MZ;x.fillStyle='#03141a';x.fillRect(0,0,c.width,c.height);
 for(const o of mapLayout()){const i=o.i,m=LV[i],C=CH[i],cur=i==lv,X=MX+o.ox*s,Y=MY+o.oy*s;
  x.font=`bold ${Math.round(clamp(s*1.5,13,34))}px "IBM Plex Sans KR",sans-serif`;x.fillStyle=cur?'#ff6a52':'#f1ece0';x.fillText(`${m.n} · ${pct(i)}%`,X,Y-s*1.1);
  x.strokeStyle=cur?'#ff6a52':'#15565a';x.lineWidth=2;x.strokeRect(X-s*.5,Y-s*.5,m.w*s+s,m.h*s+s);
  const lay=i==lv?L:C.L;if(lay)for(let k=0;k<C.seen.length;k++)if(C.seen[k]){const t=lay[k];x.fillStyle=!t?'#0f4a4c':t==16?'#ff3a2a':t==17?'#b880ff':t==11?'#ff6a52':t==12?'#6fe8dc':t==9?'#ffffff':t>9?'#c9a45c':'#7fa39e';x.fillRect(X+k%m.w*s,Y+(k/m.w|0)*s,s+.6,s+.6)}
  const AL={K2:'K'};for(const[k0,v]of Object.entries(m.put)){const k=AL[k0]||k0;if(!'GKZUO'.includes(k))continue;for(const[a,b]of cells(v)){if(!C.seen[b*m.w+a])continue;const px=X+a*s,py=Y+b*s;
   if(k=='G'){x.fillStyle='#ffb45c';x.fillRect(px-s*.3,py-s*.3,s*1.6,s*1.6)}else if(k=='K'){x.fillStyle='#6fe8dc';x.fillRect(px-s*.2,py+s*.35,s*1.4,s*.3);x.fillRect(px+s*.35,py-s*.2,s*.3,s*1.4)}
   else if(k=='O'){x.fillStyle='#8aff6a';x.beginPath();x.arc(px+s/2,py+s/2,s*.75,0,7);x.fill();x.fillStyle='#03141a';x.fillRect(px+s*.1,py+s*.4,s*.8,s*.2)}
   else{x.fillStyle='#ffd38a';x.beginPath();if(k=='Z'){x.moveTo(px-s*.3,py);x.lineTo(px+s*1.3,py);x.lineTo(px+s*.5,py+s*1.3)}else{x.moveTo(px-s*.3,py+s);x.lineTo(px+s*1.3,py+s);x.lineTo(px+s*.5,py-s*.3)}x.fill()}}}
  if(m.arena){const[ax,ay,aw,ah]=m.rooms[m.arena.room];if(C.seen[(ay+1)*m.w+ax+1]){x.strokeStyle=C.arena?'#6fe8dc':'#ff3a2a';x.lineWidth=2;x.setLineDash([s*.6,s*.35]);x.strokeRect(X+ax*s,Y+ay*s,aw*s,ah*s);x.setLineDash([]);x.fillStyle=x.strokeStyle;x.font=`bold ${Math.round(clamp(s*1.1,10,22))}px sans-serif`;x.fillText(C.arena?'돌파':'아레나',X+ax*s+3,Y+ay*s+s*1.3)}}
  if(cur){x.save();x.translate(X+P.x*s,Y+P.y*s);x.rotate(P.a);poly(x,'#fff',Math.max(7,s*1.6),0,-Math.max(4,s*.9),-Math.max(4,s*.9),-Math.max(4,s*.9),Math.max(4,s*.9));x.restore()}}}
function openMap(){if(mode!='play'&&mode!='pause')return;mode='map';if(CH[lv])CH[lv].L=L;show('mapv');mapSize();mapFocus();drawChapters();$('pinfo').textContent=`${LV[lv].n} · 탐사 ${pct(lv)}% · 사망 ${deaths} · ${fmt(playT)}  —  ▼ 내려가는 사다리 · ▲ 올라가는 사다리 · ✚ 체크포인트 · ■ 작업대 · ● 하수구 터널 · 보라 봉인문 · 붉은 점선 아레나 · 휠·드래그·핀치로 확대와 이동`;unlock()}
function pause(){if(mode!='play')return;mode='pause';show('pause');unlock();ac&&ac.suspend()}
const fmt=t=>(t/60|0)+'분 '+(t%60|0)+'초';
for(const i of['sens','vol','mus','bri']){$(i).value=cfg[i];$(i).oninput=()=>{cfg[i]=+$(i).value;BR=cfg.bri/100*(1+gb('lure'));gains();store.set('cfg',cfg)}}BR=cfg.bri/100;

addEventListener('keydown',e=>{if(mode!='play'){if(e.repeat)return;if(mode=='map'&&/Escape|KeyM|Tab/.test(e.code)){e.preventDefault();go()}else if(mode=='map'&&/Equal|NumpadAdd/.test(e.code))mapZoom(1.3);else if(mode=='map'&&/Minus|NumpadSubtract/.test(e.code))mapZoom(1/1.3);else if(mode=='map'&&e.code=='Digit0'){mapFit();drawChapters()}else if(mode=='pause'&&e.code=='Escape')go();else if(mode=='pause'&&e.code=='KeyM')openMap();if(mode=='gear'&&/Escape|KeyI/.test(e.code)&&!e.repeat)go();return}if(/^(Arrow|Space|Tab)/.test(e.code))e.preventDefault();K[e.code]=1;if(e.repeat)return;if(e.code=='KeyE')use();else if(e.code=='KeyR')reload();else if(e.code=='KeyF'||e.code=='KeyV')melee();else if(/^Digit[1-4]$/.test(e.code))sel(e.code[5]-1);else if(e.code=='KeyI')openGear(0);else if(e.code=='Tab'){showMap=!showMap;$('map').hidden=!showMap}else if(e.code=='KeyM')openMap();else if(e.code=='Escape'||e.code=='KeyP')pause()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>document.hidden&&pause());
document.addEventListener('pointerlockchange',()=>{const l=!!document.pointerLockElement;if(!l&&locked)pause();locked=l});
const vw=$('view');vw.addEventListener('contextmenu',e=>e.preventDefault());
const onGame=e=>!e.target.closest('.scr,button');
vw.addEventListener('mousedown',e=>{if(mode!='play'||touch||!onGame(e))return;if(!locked)lock();if(e.button==0)firing=true;if(e.button==2)melee()});addEventListener('mouseup',()=>firing=false);
let lx=null;addEventListener('mousemove',e=>{if(mode!='play'||touch)return;if(locked)mdx+=clamp(e.movementX,-200,200)*.0022*cfg.sens/100;else{if(lx!=null)mdx+=(e.clientX-lx)*.005*cfg.sens/100;lx=e.clientX}});
const cyc=d=>{let i=P.nw??P.w;do i=(i+d+4)%4;while(!P.own[i]);sel(i)};
vw.addEventListener('wheel',e=>{if(mode=='play'){e.preventDefault();cyc(e.deltaY>0?1:-1)}},{passive:false});
let sid=null,sx0,sy0,lid=null,lxx;
vw.addEventListener('pointerdown',e=>{if(e.pointerType!='touch')return;if(!touch){touch=true;document.body.classList.add('tch');if(mode=='play')$('touch').style.display='block'}if(mode!='play'||!onGame(e))return;const r=vw.getBoundingClientRect();if(e.clientX-r.left<r.width*.45&&sid==null){sid=e.pointerId;sx0=e.clientX;sy0=e.clientY;Object.assign($('stick').style,{display:'block',left:e.clientX-r.left+'px',top:e.clientY-r.top+'px'})}else if(lid==null){lid=e.pointerId;lxx=e.clientX}});
addEventListener('pointermove',e=>{if(e.pointerId===sid){tmx=clamp((e.clientX-sx0)/45,-1,1);tmy=clamp((e.clientY-sy0)/45,-1,1)}else if(e.pointerId===lid){mdx+=(e.clientX-lxx)*.008*cfg.sens/100;lxx=e.clientX}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===sid){sid=null;tmx=tmy=0;$('stick').style.display='none'}if(e.pointerId===lid)lid=null});
$('tf').onpointerdown=e=>{tfire=true;lid=e.pointerId;lxx=e.clientX};addEventListener('pointerup',e=>{if(e.target==$('tf')||lid==null)tfire=false});addEventListener('pointercancel',()=>tfire=false);
$('tr').onclick=()=>mode=='play'&&reload();$('tm').onpointerdown=()=>mode=='play'&&melee();$('tu').onclick=()=>mode=='play'&&use();$('tw').onclick=()=>mode=='play'&&cyc(1);$('tg').onclick=()=>openGear(0);$('gclose').onclick=go;$('craft').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=CRAFT[+b.dataset.cr];if(!can(c[2]))return;if(!c[3]()){$('gsub').textContent='이미 가득 찼다.';return}for(const k in c[2])INV.mat[k]-=c[2][k];sfx('forge');gearUI()};$('mclose').onclick=go;$('mzin').onclick=()=>mapZoom(1.3);$('mzout').onclick=()=>mapZoom(1/1.3);$('mfit').onclick=()=>{mapFit();drawChapters()};$('mcur').onclick=()=>{mapFocus();drawChapters()};
{const pm=$('pmap'),pts=new Map();let pd=0;const dp=()=>devicePixelRatio||1;
 pm.addEventListener('wheel',e=>{e.preventDefault();const r=pm.getBoundingClientRect();mapZoom(e.deltaY<0?1.15:1/1.15,(e.clientX-r.left)*dp(),(e.clientY-r.top)*dp())},{passive:false});
 pm.addEventListener('pointerdown',e=>{pm.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==2){const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 pm.addEventListener('pointermove',e=>{const q=pts.get(e.pointerId);if(!q)return;if(pts.size==1){MX+=(e.clientX-q[0])*dp();MY+=(e.clientY-q[1])*dp();pts.set(e.pointerId,[e.clientX,e.clientY]);drawChapters()}else{pts.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=pm.getBoundingClientRect();if(pd)mapZoom(d/pd,((a[0]+b[0])/2-r.left)*dp(),((a[1]+b[1])/2-r.top)*dp());pd=d}});
 for(const n of['pointerup','pointercancel'])pm.addEventListener(n,e=>{pts.delete(e.pointerId);pd=0});
 addEventListener('resize',()=>{if(mode=='map'&&mapSize()){mapFocus();drawChapters()}})}
$('glist').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=b.dataset.eq,u=b.dataset.up;
 if(q){const i=INV.eq.indexOf(q);if(i>=0)INV.eq.splice(i,1);else if(INV.eq.length<(INV.slots||5))INV.eq.push(q);else{$('gsub').textContent='슬롯이 가득 찼다. 먼저 하나를 해제하라.';return}applyGear();sfx('item')}
 if(u){const c=cost(u);if(!can(c))return;for(const k in c)INV.mat[k]-=c[k];INV.own[u]++;applyGear();sfx('forge')}gearUI()};$('tp').onclick=pause;

const cam=()=>{const k=calm?0:P.shk;return{x:P.x,y:P.y,a:P.a+rnd(-1,1)*k*.025,bob:P.bob+rnd(-1,1)*k*7}};
let last=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(mode=='pause'||mode=='gear'||mode=='map')return;
 if(mode=='title'){time+=dt;for(const e of ents)if(e.E)e.ph+=calm?0:dt*.6;render({x:P.x,y:P.y,a:-PI/2+(calm?0:Math.sin(time*.3)*.05)+(W<H?.45:0),bob:W<H?-H*.24:0});return}
 if(mode=='play'){if(slow>0){slow-=dt;tick(dt*.15)}else tick(dt);if(mode=='play'||mode=='dead'){render(cam());viewmodel();if(showMap)minimap()}hud()}
 else if(mode=='dead'){P.dt+=dt;P.bob=-P.dt*30;render(P);hud();if(P.dt>1.3){mode='deadend';$('eh').textContent='수압에 짓눌렸다';$('ep').textContent='부활 캡슐이 다시 숨을 불어넣는다. 마지막 체크포인트에서 깨어난다.';$('es').innerHTML=`<dt>처치</dt><dd>${stats.k} / ${stats.kt}</dd>`;$('next').textContent='다시 도전';show('end')}}}
function start(){title();hud();requestAnimationFrame(loop)}
start();
}
