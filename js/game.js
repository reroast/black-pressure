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
T[18]=tex('#3a1410',x=>{box(x,'#5a2018',2,2,60,60);for(let i=0;i<8;i++)poly(x,i%2?'#1a1a1a':'#e9bd6c',i*8,0,i*8+8,0,i*8,8);for(let i=0;i<8;i++)poly(x,i%2?'#1a1a1a':'#e9bd6c',i*8,56,i*8+8,56,i*8,64);box(x,'#2a0c08',10,14,44,36);ell(x,32,32,10,10,'#0a0404');ell(x,32,32,7,7,'#ff3a2a');ell(x,30,30,2.5,2.5,'#ffd0c0');for(let i=0;i<4;i++)box(x,'#8a2a1a',14,18+i*8,8,3)},260);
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
S.x=frames(200,170,(x,p,at,G)=>{const hy=at?18:74;
 if(G){for(let i=0;i<4;i++){x.globalAlpha=.55;ell(x,58+i*28,50,10,6,'#ff7a2a');x.globalAlpha=1;ell(x,58+i*28,50,5,2.6,'#ffd080')}for(const s of[-1,1])glare(x,100+s*13,90,4,s*.3,'#ffb030');if(at){x.globalAlpha=.5;ell(x,170,hy+16,16,14,'#ff7a2a');x.globalAlpha=1}return}
 for(const s of[-1,1])for(let i=0;i<4;i++){const k=p*(i%2?1:-1)*s*5;limb(x,'#170a06','#4a2818',13-i*1.5,100+s*42,120,100+s*(66+i*11),98+k,100+s*(76+i*11),167);poly(x,'#2a160e',100+s*(64+i*11),96+k,100+s*(70+i*11),84+k,100+s*(72+i*11),100+k)}
 ell(x,100,104,74,40,'#0c0604');const g=x.createLinearGradient(30,40,170,140);g.addColorStop(0,'#7a5a40');g.addColorStop(.5,'#4a3424');g.addColorStop(1,'#120a06');x.fillStyle=g;x.beginPath();x.moveTo(26,112);x.bezierCurveTo(28,54,60,30,100,30);x.bezierCurveTo(140,30,172,54,174,112);x.quadraticCurveTo(100,128,26,112);x.fill();
 for(let r2=0;r2<3;r2++)for(let i=0;i<5;i++){const a=40+i*26+(r2%2)*12,b=60+r2*18;poly(x,'#3e2c1e',a,b,a+24,b-3,a+26,b+12,a+2,b+15);line(x,'#9a7a54',1.5,a,b,a+24,b-3);ell(x,a+4,b+3,1.6,1.6,'#c9a45c');ell(x,a+21,b+1,1.6,1.6,'#c9a45c')}
 for(let i=0;i<4;i++){ell(x,58+i*28,50,10,6,'#080302');for(let k=0;k<3;k++)box(x,'#2a1a10',50+i*28+k*6,47,2,7)}
 for(let i=0;i<9;i++)box(x,'#8a3a1a77',36+i*15,70+(i%3)*10,3,16);for(let i=0;i<12;i++)ell(x,40+((i*47)%120),58+((i*29)%46),2.8,2.2,'#a8a090');
 ell(x,100,100,30,16,'#0a0403');for(const s of[-1,1]){ell(x,100+s*13,90,7,6,'#050202')}for(let i=0;i<8;i++)fang(x,74+i*7.4,102,2.8,at?16:11,'#c8bc9c');drool(x,92,112,16,106,112,12);
 limb(x,'#2a120a','#6a3220',12,52,104,30,118,26,100);x.save();x.translate(24,96);x.rotate(-.3);orb(x,0,0,12,'#7a3e22','#200a06');poly(x,'#5a2214',-9,-3,-12,-22,-2,-26,0,-6);poly(x,'#40160c',9,-3,13,-20,6,-24,1,-5);x.restore();
 limb(x,'#2a120a','#6a3220',18,148,100,170,at?60:104,172,hy+30);x.save();x.translate(172,hy+20);x.rotate(at?-.25:.15);box(x,'#2a160e',-22,-18,44,34);box(x,'#6a4a30',-22,-18,44,6);for(let i=0;i<4;i++){poly(x,'#d8cfb4',-20+i*12,16,-14+i*12,16,-17+i*12,26)}for(let i=0;i<3;i++)ell(x,-14+i*14,-4,3,3,'#c9a45c');box(x,'#8a3a1a88',-16,-10,4,20);x.restore()},'#2a1408');
S.u=frames(180,170,(x,p,at,G)=>{const sq=at?.9:1,cy=70;
 if(G){const E=[[70,62,8],[100,56,9],[86,84,10],[112,82,8],[64,90,7],[94,40,7],[120,64,6]];for(const[a,b,r]of E){x.globalAlpha=at?.85:.5;ell(x,90+(a-90)*sq,cy+(b-70)*sq,r*.7,r*.7,'#d8ff60');x.globalAlpha=1;ell(x,90+(a-90)*sq-1,cy+(b-70)*sq-1,r*.25,r*.25,'#f8ffd0')}for(const[a,b]of[[80,118],[90,115],[100,118]])glare(x,a,b,2.6,0,'#c8ff40');if(at){x.globalAlpha=.5;ell(x,90,130,14,9,'#9aff40');x.globalAlpha=1}return}
 for(const s of[-1,1])for(let i=0;i<3;i++){const k=p*(i%2?1:-1)*s*6;limb(x,'#14120a','#3e3e22',6,90+s*20,118,90+s*(48+i*14),100+k-i*6,90+s*(56+i*14),167)}
 for(let i=0;i<6;i++)line(x,'#2a3018',3,64+i*10,110,62+i*10+p*3,130+(i%3)*8,66+i*10,146+(i%2)*6);
 const g=x.createRadialGradient(76,46,6,90,cy,62);g.addColorStop(0,'#8a9a5a');g.addColorStop(.6,'#3a4a24');g.addColorStop(1,'#0e1208');ell(x,90,cy,62*sq,54*sq,g);
 for(let i=0;i<8;i++)line(x,'#26301499',2,90,cy+40,40+i*14,cy-30+(i%3)*12);
 for(const[a,b,r]of[[70,62,8],[100,56,9],[86,84,10],[112,82,8],[64,90,7],[94,40,7],[120,64,6]]){const X=90+(a-90)*sq,Y=cy+(b-70)*sq;ell(x,X,Y,r,r,'#4a5a24');ell(x,X,Y,r*.75,r*.75,'#7a8a3a');ell(x,X-r*.3,Y-r*.3,r*.25,r*.25,'#c8d890')}
 ell(x,90,122,26,18,'#1e1c10');ell(x,90,116,22,8,'#3a3a20');for(const[a,b]of[[80,118],[90,115],[100,118],[74,122],[106,122]])ell(x,a,b,2.6,2.6,'#060602');
 ell(x,90,131,13,at?10:5,'#0a0404');for(let i=0;i<6;i++){poly(x,'#e8e0c0',80+i*3.6,127,82+i*3.6,127,81+i*3.6,132);poly(x,'#d0c8a8',80+i*3.6,135+(at?5:0),82+i*3.6,135+(at?5:0),81+i*3.6,131)}drool(x,86,136,16,96,136,12)},'#2a3412');
S.i=frames(190,210,(x,p,at,G)=>{const cy=74,bw=at?80:70,sw=p*3;
 if(G){x.globalAlpha=.55;ell(x,95,84,16,13,'#c8a8ff');x.globalAlpha=1;ell(x,95,84,7,7,'#f0e8ff');ell(x,95,84,2.5,5.5,'#ffffff');for(let i=0;i<7;i++){const a=41+i*18+sw,b=cy+50+(i%2)*12;ell(x,a+1,b-1,1.6,2.4,'#f4fbff')}if(at){x.globalAlpha=.4;ell(x,95,cy-6,bw*.8,28,'#e0d0ff');x.globalAlpha=1}return}
 for(let i=0;i<10;i++){const a=26+i*15.5;line(x,i%2?'#2c2e48':'#3e4064',i%3?3:4,a,cy+26,a+sw*2+Math.sin(i*1.7)*10,128+(i%3)*12,a-6+Math.sin(i*2.3)*14+sw*3,186+(i%4)*6)}
 for(let i=0;i<7;i++){const a=41+i*18+sw,b=cy+50+(i%2)*12;line(x,'#9aa0c0',1,a,cy+24,a,b-6);poly(x,'#d8deee',a-5,b,a,b-8,a+5,b,a,b+10);poly(x,'#62668a',a,b-8,a+5,b,a,b+10)}
 const g=x.createLinearGradient(95-bw,cy-50,95+bw,cy+30);g.addColorStop(0,'#f2f4fc');g.addColorStop(.3,'#8a8eae');g.addColorStop(.5,'#dfe2f0');g.addColorStop(.72,'#5a5e80');g.addColorStop(1,'#1e2034');
 x.fillStyle=g;x.beginPath();x.moveTo(95-bw,cy+28);x.bezierCurveTo(95-bw*1.02,cy-64,95+bw*1.02,cy-64,95+bw,cy+28);for(let i=7;i>=0;i--){const a=95-bw+i*bw/4;x.quadraticCurveTo(a+bw/8,cy+40,a,cy+28)}x.fill();
 for(const[a,b,c,d,e2,f2,col]of[[60,30,84,14,78,50,'#ffffff40'],[100,10,128,24,112,50,'#ffffff30'],[130,40,150,60,128,70,'#0000002a'],[40,60,66,56,52,86,'#ffffff22']])poly(x,col,a,b,c,d,e2,f2);
 line(x,'#ffffff80',2,95-bw*.7,cy-22,95-bw*.2,cy-46);for(let i=0;i<9;i++)ell(x,95-bw+6+i*bw/4.2,cy+30,5,3,'#24263a');
 ell(x,95,84,17,14,'#120e24');ell(x,95,84,12,10,'#4a3a88');ell(x,95,84,7,7,'#9a7ae8');ell(x,95,84,2.6,6,'#05030a')},'#22243a');
S.f=frames(240,150,(x,p,at,G)=>{const wy=p*8,cy=70;
 if(G){for(const s of[-1,1]){for(let i=0;i<3;i++){x.globalAlpha=.7;line(x,'#8ff8ff',3,120+s*(30+i*22),cy-6+i*4,120+s*(44+i*22),cy+2+wy*(i/3)+i*3,120+s*(52+i*22),cy-4+wy*(i/2))}x.globalAlpha=1;glare(x,120+s*30,cy+6,3.4,s*.3,'#9ffcff')}if(at){x.globalAlpha=.5;ell(x,120,cy+18,30,12,'#bff8ff');x.globalAlpha=1}line(x,'#dcffff',2,120,cy+30,124,cy+52,116,cy+70,122,cy+92);return}
 line(x,'#101624',5,120,cy+20,126,cy+48,114,cy+70,122,cy+96);
 for(const s of[-1,1]){const g=x.createLinearGradient(120,cy,120+s*118,cy);g.addColorStop(0,'#1c2a44');g.addColorStop(1,'#0a0e18');x.fillStyle=g;x.beginPath();x.moveTo(120,cy-24);x.quadraticCurveTo(120+s*60,cy-34+wy*.3,120+s*116,cy-6+wy);x.quadraticCurveTo(120+s*100,cy+10+wy,120+s*60,cy+18+wy*.4);x.quadraticCurveTo(120+s*30,cy+22,120,cy+20);x.fill();
  for(let i=0;i<3;i++)line(x,'#2e5a78',3,120+s*(30+i*22),cy-6+i*4,120+s*(44+i*22),cy+2+wy*(i/3)+i*3,120+s*(52+i*22),cy-4+wy*(i/2));
  ell(x,120+s*30,cy+6,7,5,'#05070c');for(let i=0;i<5;i++)ell(x,120+s*(46+i*13),cy-12+wy*(i/5),2,2,'#5a7aa0')}
 ell(x,120,cy+4,34,20,'#22304c');ell(x,120,cy+12,26,10,'#c8d4dc');for(const s of[-1,1])poly(x,'#162036',120+s*14,cy+12,120+s*26,cy+34,120+s*18,cy+38,120+s*8,cy+16);
 ell(x,120,cy+18,16,at?9:4,'#04060a');for(let i=0;i<5;i++)line(x,'#3a4a68',1.5,108+i*6,cy+14,108+i*6,cy+20)},'#0e1424');
S.m=frames(190,190,(x,p,at,G)=>{const ay=at?-26:0,ext=at?30:0;
 if(G){for(const s of[-1,1]){ell(x,95+s*16+p*s,28,6,4,'#9affe0');ell(x,95+s*16+p*s,28,2,3.5,'#ffffff')}if(at)for(const s of[-1,1]){x.globalAlpha=.55;ell(x,95+s*(46+ext*.3),96+ay,14,12,'#ffd070');x.globalAlpha=1;ell(x,95+s*(46+ext*.3),96+ay,6,6,'#fff0c0')}return}
 for(const s of[-1,1])for(let i=0;i<3;i++){const k=p*(i%2?1:-1)*s*5;limb(x,'#2a1408','#7a3a18',6,95+s*14,150,95+s*(30+i*10),168+k,95+s*(34+i*12),188)}
 const C1=['#1a6a5a','#2a8a5a','#5a9a3a','#c08a2a','#c05a2a','#a02a3a'],C2=['#3ac8a0','#5ad88a','#a8d860','#f0c050','#f08a4a','#e04a5a'];
 for(let i=5;i>=0;i--){const yy=60+i*16,ww=30-Math.abs(i-2)*3,g=x.createLinearGradient(95-ww,0,95+ww,0);g.addColorStop(0,C1[i]);g.addColorStop(.5,C2[i]);g.addColorStop(1,'#120806');ell(x,95,yy,ww,10,g);line(x,'#05030288',1.5,95-ww+3,yy+7,95+ww-3,yy+7)}
 for(let i=-2;i<=2;i++)poly(x,'#8a2a3a',95,148,95+i*14-6,176,95+i*14+6,178);
 ell(x,95,48,22,14,'#2a8a78');for(const s of[-1,1]){line(x,'#1a5a50',5,95+s*6,42,95+s*16+p*s,28);ell(x,95+s*16+p*s,28,8,6,'#0e1a18');ell(x,95+s*16+p*s,28,6,4,'#3a6a8a')}
 for(const s of[-1,1])line(x,'#d8a040',2,95+s*8,54,95+s*44,24+p*3,95+s*60,40);
 for(const s of[-1,1]){limb(x,'#5a1a10','#c04a2a',11,95+s*22,72,95+s*(44+ext*.3),90+ay*.5,95+s*(46+ext*.3),96+ay);orb(x,95+s*(46+ext*.3),96+ay,11,'#ff9a50','#5a1a08')}
 ell(x,95,64,10,at?6:3,'#05020a')},'#2a120a');
S.d=frames(220,210,(x,p,at,G)=>{const mo=at?30:14,ly=p*4;
 if(G){x.globalAlpha=.5;ell(x,110+ly,22,16,16,'#ffe9a0');x.globalAlpha=1;ell(x,110+ly,22,8,8,'#fff8d8');ell(x,110+ly,22,3,3,'#ffffff');for(const s of[-1,1])ell(x,110+s*44,86,4,3,'#d0f0e8');return}
 line(x,'#2a2418',4,110,64,104,30,110+ly,22);
 for(let i=0;i<7;i++){const a=60+i*16.6;poly(x,'#1a120e',a-6,70,a,30+Math.abs(i-3)*8,a+6,70);line(x,'#6a5038',1.5,a,36+Math.abs(i-3)*8,a,66)}
 for(const s of[-1,1])poly(x,'#1a1210',110+s*84,104,110+s*108,74,110+s*104,140);
 const g=x.createRadialGradient(96,90,10,110,110,96);g.addColorStop(0,'#4a3a34');g.addColorStop(.6,'#22180f');g.addColorStop(1,'#080504');ell(x,110,112,92,74,g);
 for(let i=0;i<14;i++)ell(x,40+((i*53)%140),70+((i*37)%80),3,2,'#5a4a3a');
 ell(x,110,126+mo*.3,70,22+mo,'#0a0204');ell(x,110,128+mo*.3,58,14+mo*.8,'#3a0a10');
 for(let i=0;i<11;i++){const a=48+i*12.4,l=10+((i*7)%5)*3;fang(x,a,106,3,l+(at?6:0),'#e0d8c0')}
 for(let i=0;i<10;i++){const a=54+i*12.4,l=8+((i*5)%4)*3,b=146+mo*1.2;poly(x,'#d8d0b0',a-2.5,b,a+2.5,b,a,b-l)}
 for(const s of[-1,1]){ell(x,110+s*44,86,7,6,'#0a0806');ell(x,110+s*44,86,4,3,'#8a9a90')}drool(x,90,148+mo,14,128,148+mo,18)},'#100a06');
const colos=op=>frames(220,240,(x,p,at,G)=>{const ay=at?-40:0,hx=110,hy=62;
 if(G){if(op){x.globalAlpha=.6;ell(x,hx,hy,26,24,'#ff8a3a');x.globalAlpha=1;ell(x,hx,hy,16,15,'#ffd080');for(let i=0;i<6;i++){const a=i*1.05;line(x,'#ff5a20',2,hx,hy,hx+Math.cos(a)*14,hy+Math.sin(a)*13)}ell(x,hx,hy,5,5,'#fff0d0')}else for(let i=0;i<3;i++)box(x,'#ffb060',hx-14,hy-6+i*6,28,1.6);for(const s of[-1,1]){x.globalAlpha=.5;ell(x,hx+s*36,hy+4,5,5,'#ff9a40');x.globalAlpha=1}return}
 for(const s of[-1,1]){const k=p*s*4;box(x,'#2a2014',hx+s*30-16,170+k*.2,32,52);box(x,'#5a4026',hx+s*30-16,170,32,4);ell(x,hx+s*30,226+k*.5,24,12,'#1a1208');box(x,'#8a3a1a66',hx+s*30-8,180,4,30)}
 const g=x.createLinearGradient(40,90,180,170);g.addColorStop(0,'#8a6a40');g.addColorStop(.5,'#4a3622');g.addColorStop(1,'#140c06');x.fillStyle=g;x.beginPath();x.moveTo(50,100);x.quadraticCurveTo(110,76,170,100);x.lineTo(160,176);x.quadraticCurveTo(110,190,60,176);x.fill();
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)ell(x,64+i*23,108+j*26,2.2,2.2,'#c9a45c');for(let i=0;i<10;i++)box(x,'#8a3a1a88',56+i*11,104+(i%3)*14,3,18+(i%2)*10);box(x,'#3a2a18',70,140,80,14);box(x,'#c99a55',70,140,80,3);
 for(const s of[-1,1]){const a=s==1?ay:0;limb(x,'#3a2a18','#8a6a40',22,hx+s*58,104,hx+s*82,140+a*.4,hx+s*84,176+a);ell(x,hx+s*84,182+a,18,15,'#2a1c10');ell(x,hx+s*84,180+a,13,10,'#6a4a28')}
 line(x,'#1a1a1a',5,hx+84,182+ay,hx+84,214+ay);poly(x,'#2a2a2a',hx+66,206+ay,hx+84,226+ay,hx+102,206+ay,hx+96,206+ay,hx+84,218+ay,hx+72,206+ay);
 orb(x,hx,hy,46,'#e0b060','#5a3a14');box(x,'#6a4a20',hx-40,hy+28,80,12);for(const s of[-1,1]){ell(x,hx+s*36,hy+4,9,9,'#2a1a0a');ell(x,hx+s*36,hy+4,6,6,'#3a3020')}
 for(let i=0;i<8;i++){const a=i/8*PI*2;ell(x,hx+Math.cos(a)*30,hy+Math.sin(a)*28,2,2,'#f0d8a0')}
 if(op){ell(x,hx,hy,26,24,'#1a0a04');for(let i=0;i<7;i++)line(x,'#5a1a10',3,hx+Math.cos(i)*8,hy+Math.sin(i)*8,hx+Math.cos(i+.5)*20,hy+Math.sin(i+.5)*18);poly(x,'#c99a55',hx+22,hy-22,hx+52,hy-40,hx+56,hy-30,hx+28,hy-12)}
 else{ell(x,hx,hy,24,22,'#3a3020');ell(x,hx,hy,20,18,'#1a140c');for(let i=0;i<3;i++)box(x,'#a8884a',hx-20,hy-8+i*6,40,2)}},'#1a1006');
S.g=colos(0);S.g2=colos(1);
S.o=frames(170,200,(x,p,at,G)=>{const sw=p*3;
 if(G){for(const[a,b,r]of[[78,92,4],[94,100,5],[86,112,3.5],[100,86,3]]){ell(x,a,b,r,r,'#c8ff70');ell(x,a,b,r*.4,r*.4,'#ffffff')}return}
 for(const s of[-1,1])limb(x,'#3a3a34','#8a8a7a',9,85+s*16,170,85+s*20+sw*s,186,85+s*18,198);
 for(const s of[-1,1]){const a=at?-20:0;limb(x,'#4a4a40','#9a9a88',8,85+s*34,74,85+s*46,118+a,85+s*40+sw,150+a);for(let i=0;i<4;i++)line(x,'#bcbca8',2,85+s*40+sw,150+a,85+s*(36+i*4)+sw,160+a)}
 const g=x.createRadialGradient(80,96,8,85,110,62);g.addColorStop(0,'#c8c8b0');g.addColorStop(.5,'#7a7a68');g.addColorStop(1,'#2a2a22');ell(x,85,112,50,60,g);rag(x,'#2a3a3a',40,130,90,40);
 ell(x,90,100,24,30,'#3a0a10');ell(x,90,100,18,24,'#6a1a20');for(let i=0;i<6;i++)line(x,'#d8c0a0',2.5,72+i*6,74+(i%2)*4,70+i*7,128);
 for(const[a,b,r]of[[78,92,6],[94,100,7],[86,112,5],[100,86,4.5]]){ell(x,a,b,r,r,'#e8e0c8');ell(x,a,b,r*.55,r*.55,'#2a4a10')}
 for(let i=0;i<5;i++)line(x,'#8a3a4a',3,90,110,90+Math.cos(i*1.3)*30+sw*2,110+Math.sin(i*1.3)*26+(at?-10:0));
 x.save();x.translate(60,58);x.rotate(-.5+sw*.03);ell(x,0,0,18,20,'#9a9a86');ell(x,-6,-2,4,5,'#1a1a14');ell(x,6,-1,4,5,'#1a1a14');ell(x,0,10,6,at?6:3,'#140806');x.restore();drool(x,58,74,16)},'#22221a');
S.w=frames(170,170,(x,p,at,G)=>{const E=[[85,70,16],[60,60,10],[110,58,11],[70,92,9],[104,94,10],[85,40,8],[50,84,7],[124,80,7],[88,108,7]];
 if(G){for(const[a,b,r]of E){x.globalAlpha=at?.9:.5;ell(x,a,b+p,r*.42,r*.42,'#ff5a4a');x.globalAlpha=1;ell(x,a,b+p,r*.15,r*.15,'#fff0d0')}return}
 for(let i=0;i<8;i++)line(x,'#5a1a2a',2.5,60+i*7,110,58+i*7+p*4,136+(i%3)*8,62+i*7+Math.sin(i)*6,160);
 const g=x.createRadialGradient(80,62,8,85,75,58);g.addColorStop(0,'#c87a7a');g.addColorStop(.6,'#6a2a34');g.addColorStop(1,'#1e080c');ell(x,85,75,56,48,g);
 for(let i=0;i<10;i++)line(x,'#3a0a1477',1.5,85,75,85+Math.cos(i*.63)*52,75+Math.sin(i*.63)*44);
 for(const[a,b,r]of E){ell(x,a,b+p,r+2,r+2,'#3a0e16');ell(x,a,b+p,r,r,'#ece2d0');ell(x,a,b+p,r*.55,r*.55,'#8a2a1a');ell(x,a,b+p,r*.28,r*.28,'#050202')}},'#2a0c12');
S.o7=mk(32,32,x=>{x.globalAlpha=.4;ell(x,16,16,13,13,'#c8b0ff');x.globalAlpha=1;poly(x,'#e8e0ff',16,2,23,16,16,30,9,16);poly(x,'#ffffff',16,2,23,16,16,16);ell(x,16,16,3,3,'#ffffff')});
S.o8=mk(32,32,x=>{x.globalAlpha=.4;ell(x,16,16,14,14,'#7ff5ff');x.globalAlpha=1;line(x,'#bfffff',3,8,4,18,13,12,18,24,28);line(x,'#ffffff',1.2,8,4,18,13,12,18,24,28)});
S.o9=mk(32,32,x=>{x.globalAlpha=.35;ell(x,16,17,13,12,'#c8ff60');x.globalAlpha=1;ell(x,16,18,8,9,'#a8d040');poly(x,'#a8d040',10,15,16,3,22,15);ell(x,14,16,3,3,'#f8ffd0')});
S.o10=mk(32,32,x=>{ell(x,16,16,13,13,'#e8fbff66');ell(x,16,16,10,10,'#bfeaff');ell(x,16,16,8,8,'#2a6a8a88');ell(x,12,12,3,3,'#ffffff')});
for(const k of'cvlqpnj')S[k+'*']=S[k].map(fr=>mk(fr.w,fr.h,x=>{x.drawImage(fr.c,0,0);x.globalCompositeOperation='source-atop';box(x,'rgba(90,10,70,.3)',0,0,fr.w,fr.h);let sd=k.charCodeAt(0)*97;const rr=()=>(sd=(sd*9301+49297)%233280)/233280;
 for(let i=0;i<14;i++)orb(x,fr.w*(.25+rr()*.5),fr.h*(.2+rr()*.5),2+rr()*fr.w*.035,'#e8a0c0','#4a0a2a');for(let i=0;i<5;i++){const a=fr.w*(.3+rr()*.4),b=fr.h*(.25+rr()*.35),r=2+rr()*3;ell(x,a,b,r,r,'#f8f0c0');ell(x,a,b,r*.5,r*.6,'#3a0a0a')}x.globalCompositeOperation='source-over'}));
S.o6=mk(32,32,x=>{poly(x,'#3a2418',4,14,12,4,26,8,28,20,18,28,6,24);poly(x,'#6a4a30',8,14,13,8,22,10,20,18);ell(x,16,16,4,4,'#ff8a3a');ell(x,16,16,2,2,'#ffe0a0')});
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
 twin:(P,Q)=>{P(2,3,9,3,'#8a9e98');P(2,3,9,1,'#e8f0ec');P(1,3,3,6,'#c14a35');P(5,9,9,3,'#3a464c');P(5,9,9,1,'#8a9e98');P(11,9,3,6,'#1a2228');Q(12,4,'#ff8a6a');Q(3,10,'#ff3a4a');P(3,7,2,3,'#6a3220')},
 ballast:(P,Q,D)=>{P(7,1,2,3,'#c9b48a');D(8,9,5.4,'#3a464c');D(7.4,8.4,4.4,'#6a7a80');P(3,8,10,2,'#c99a55');P(5,5,2,2,'#c8d8dc');P(6,13,4,2,'#2a3236')},
 w1:(P,Q)=>{P(3,5,11,4,'#8a9e98');P(3,5,11,1,'#d8e8e0');P(13,6,2,2,'#2a3232');P(1,4,4,6,'#c14a35');P(1,4,4,1,'#ff8a70');P(3,9,3,5,'#6a3220');P(7,9,3,4,'#e9bd6c');P(8,9,1,4,'#8a6020');Q(6,3,'#c99a55');Q(6,4,'#c99a55')},
 w2:(P,Q)=>{P(4,4,10,2,'#8a9e98');P(4,4,10,1,'#e8f0ec');P(4,8,10,2,'#8a9e98');P(4,8,10,1,'#e8f0ec');P(14,3,1,4,'#e9bd6c');P(14,7,1,4,'#e9bd6c');P(1,4,4,6,'#8d3a28');P(1,4,4,1,'#ff8a70');P(6,6,4,2,'#c99a55');P(3,10,3,4,'#6a3220')},
 w3:(P,Q)=>{P(4,5,8,5,'#1d6a6b');P(4,5,8,1,'#6fe8dc');P(12,4,2,2,'#c99a55');P(12,9,2,2,'#c99a55');Q(14,6,'#ffffff');Q(13,7,'#7ff5ff');Q(14,8,'#ffffff');P(1,4,4,7,'#3a4644');P(1,4,4,1,'#8a9e98');P(3,11,3,3,'#6a3220');for(let i=0;i<3;i++)P(6+i*2,7,1,2,'#bfffff')},
 kf:(P,Q,D)=>{P(3,6,6,3,'#c99a55');D(4,7,3,'#c99a55');D(4,7,1.4,'#1a1410');P(9,6,4,2,'#8a6020');P(11,8,1,2,'#8a6020');P(6,9,1,3,'#6fe8dc');P(2,10,3,1,'#6fe8dc');Q(4,6,'#f0e0b0')},
 skey:(P,Q,D)=>{D(5,8,4,'#c99a55');D(5,8,2,'#1a1410');P(8,7,7,2,'#c99a55');P(12,9,1,3,'#c99a55');P(14,9,1,2,'#c99a55');P(8,7,7,1,'#f0e0b0');Q(3,6,'#f0e0b0');P(1,13,3,2,'#5a8a3a');P(12,2,3,2,'#5a8a3a')},
 gh:(P,Q,D,N)=>{N(2,14,11,5,'#c9b48a');N(3,14,12,5,'#8a7a5a');P(10,2,5,2,'#d8dee0');P(12,2,1,6,'#d8dee0');N(10,4,8,7,'#a9bdb6');N(14,4,15,7,'#a9bdb6');P(1,12,4,3,'#3a4644');Q(2,12,'#6fe8dc')},
 phantom:(P,Q,D)=>{D(9,7,4.5,'#4a5a7a');P(5,7,9,7,'#4a5a7a');D(7,7,4.5,'#c8e8ff');P(3,7,9,7,'#c8e8ff');for(let i=0;i<3;i++)P(3+i*3,13,2,1,'#c8e8ff');Q(5,7,'#1a2a3a');Q(8,7,'#1a2a3a');P(4,4,2,1,'#ffffff')},
 berserk:(P,Q,D,N)=>{D(5.5,6,3.2,'#c14a35');D(10.5,6,3.2,'#c14a35');P(3,7,10,3,'#c14a35');P(4,10,8,2,'#c14a35');P(6,12,4,1,'#c14a35');P(7,13,2,1,'#c14a35');Q(4,5,'#ffb0a0');N(8,4,7,8,'#3a0a06');N(7,8,9,11,'#3a0a06');Q(1,2,'#ffd38a');Q(14,2,'#ffd38a');Q(1,9,'#ffd38a');Q(14,9,'#ffd38a')},
 colossus:(P,Q,D)=>{D(8,8,6.5,'#6a4a1a');D(8,8,5.5,'#c99a55');D(8,8,2.8,'#1a1410');D(8,8,1.6,'#ff8a3a');Q(3,8,'#1a1410');Q(12,8,'#1a1410');Q(8,2,'#f0e0b0');Q(4,4,'#f0e0b0');Q(12,4,'#f0e0b0');P(3,13,10,2,'#6a4a20')},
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
Object.assign(IC,{ skull:(P,Q)=>{P(3,2,10,8,'#f1ece0');P(2,4,12,4,'#f1ece0');P(4,1,8,1,'#f1ece0');P(4,5,3,3,'#8a1410');P(9,5,3,3,'#8a1410');Q(5,6,'#ff5a3a');Q(10,6,'#ff5a3a');P(7,8,2,2,'#3a1410');P(4,11,8,3,'#d0c8b8');for(const x of[5,7,9])P(x,11,1,3,'#3a1410')},
 fexec:(P,Q,D)=>{D(8,8,6,'#8a6020');D(8,8,4.6,'#0c2428');D(8,8,3,'#c14a35');P(7,1,2,14,'#e9bd6c');P(1,7,14,2,'#e9bd6c');P(7,7,2,2,'#fffbe0');Q(5,5,'#ff8a70')},
 fsaw:(P,Q,D)=>{D(8,8,6.4,'#8a9e98');D(8,8,4.6,'#3a464c');for(const[x,y]of[[7,0],[13,3],[14,8],[11,13],[5,14],[1,10],[1,4]])P(x,y,2,2,'#e8f0ec');D(8,8,2,'#c14a35');Q(7,7,'#ffd0b8')},
 fheart:(P,Q)=>{P(3,3,4,2,'#ff6a52');P(9,3,4,2,'#ff6a52');P(2,5,12,4,'#e0402a');P(3,9,10,2,'#c02a1c');P(5,11,6,2,'#8a1410');P(7,13,2,1,'#6a0a08');P(4,5,2,2,'#ffd0b8');P(7,2,2,11,'#ffe08a');P(6,6,4,2,'#fffbe0')},
 fhot:(P,Q)=>{P(3,1,4,13,'#8a6020');P(4,1,2,13,'#e9bd6c');P(9,3,4,11,'#8a6020');P(10,3,2,11,'#ffd98a');P(3,1,4,2,'#d8dee0');P(9,3,4,2,'#d8dee0');P(1,12,14,2,'#c14a35');P(7,5,2,2,'#ff9a30');P(7,8,2,2,'#ff5a30')},
 fshell:(P,Q,D)=>{D(8,8,6,'#5a2a20');D(8,7,5,'#b85a40');P(7,2,2,11,'#7a3426');for(const[x,y]of[[1,2],[13,2],[0,8],[14,8],[3,13],[11,13]])P(x,y,2,2,'#fff0d0');P(4,5,2,2,'#ffb090');P(10,5,2,2,'#e08a68')},
 fpull:(P,Q)=>{P(2,2,4,8,'#c14a35');P(10,2,4,8,'#3a8a9a');P(3,9,10,4,'#5a3a6a');P(2,2,4,2,'#f1ece0');P(10,2,4,2,'#f1ece0');P(7,4,2,2,'#ffe08a');Q(7,1,'#ffe08a');Q(8,8,'#ffe08a');P(5,11,6,1,'#9a6aaa')},
 farc:(P,Q)=>{P(7,1,2,13,'#8a9e98');P(5,3,6,2,'#e8f0ec');P(6,1,4,2,'#ffffff');P(1,5,3,1,'#7ff5ff');P(3,6,1,3,'#7ff5ff');P(3,9,3,1,'#d0fbff');P(12,6,3,1,'#7ff5ff');P(12,7,1,3,'#7ff5ff');P(10,10,3,1,'#d0fbff');P(5,13,6,2,'#c99a55')},
 fdash:(P,Q)=>{P(8,2,6,3,'#2f9a94');P(5,5,9,3,'#5fd8cc');P(3,8,9,3,'#2f9a94');P(6,11,5,3,'#1d6a6b');P(8,2,6,1,'#d8fff8');P(0,4,3,1,'#ffb45c');P(0,7,2,1,'#ff8a3a');P(0,10,3,1,'#ffb45c')},
 lock:(P,Q)=>{P(4,2,8,2,'#8a9e98');P(4,2,2,6,'#8a9e98');P(10,2,2,6,'#5a6a68');P(2,7,12,8,'#c99a55');P(2,7,12,1,'#ffe0a0');P(2,13,12,2,'#7a5020');P(7,9,2,4,'#1a0e04')},
});
Object.assign(IC,{ autol:(P,Q)=>{P(2,3,8,11,'#3a464c');P(2,3,8,1,'#8a9e98');for(let i=0;i<3;i++){P(4,5+i*3,4,2,'#e9bd6c');P(4,5+i*3,1,2,'#fff0b0')}P(11,4,3,2,'#6fe8dc');P(13,4,1,8,'#6fe8dc');P(11,11,3,1,'#6fe8dc');P(11,10,1,3,'#6fe8dc');P(2,13,8,1,'#1a2226')},
 bubble:(P,Q,D)=>{D(8,8,6.6,'#5fd8cc');D(8,8,5.2,'#123a40');D(8,8,3,'#1d6a6b');P(4,4,3,1,'#ffffff');P(4,4,1,3,'#ffffff');Q(11,11,'#d8fff8');Q(10,12,'#8ff0e4');P(13,2,2,2,'#8ff0e4');Q(2,13,'#8ff0e4')},
 buoy:(P,Q,D)=>{D(8,8,6.6,'#e0402a');D(8,8,2.8,'#0c2428');P(7,1,2,4,'#f1ece0');P(7,11,2,4,'#f1ece0');P(1,7,4,2,'#f1ece0');P(11,7,4,2,'#f1ece0');P(4,3,2,1,'#ff9a85');Q(3,4,'#ff9a85')},
 blast:(P,Q,D)=>{D(8,8,3,'#ffffff');D(8,8,2,'#8ff0e4');for(const[x,y,w,h]of[[7,0,2,3],[7,13,2,3],[0,7,3,2],[13,7,3,2]])P(x,y,w,h,'#5fd8cc');for(const[x,y]of[[2,2],[12,2],[2,12],[12,12]])P(x,y,2,2,'#e9bd6c');for(const[x,y]of[[4,4],[11,4],[4,11],[11,11]])Q(x,y,'#fff0b0')},
 brine:(P,Q)=>{P(6,2,4,2,'#d8dee0');P(5,4,6,7,'#e9bd6c');P(5,4,2,7,'#fff0b0');P(5,11,6,3,'#8a6020');P(1,4,3,1,'#8ff0ff');P(2,3,1,3,'#8ff0ff');P(12,8,3,1,'#8ff0ff');P(13,7,1,3,'#8ff0ff');P(12,2,2,2,'#c8f8ff');P(2,11,2,2,'#c8f8ff')},
});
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
 put:{'@':'3,19',D:'8,19 13,19 17,13 12,9 22,17 22,9 34,16 30,18 34,24 33,29 25,33 9,34 20,36',K:'24,9',R:'17,5 27,17',S:'4,16',Z:'30,39',G:'38,14',O:'10,20',x:'36,34',u:'20,38',K2:'5,36',n:'33,21 33,26 12,32 22,35 28,38',p:'31,17 36,20 35,31 19,40',v:'29,22 32,27 16,33 20,31',q:'33,33 22,38',T:'27,30 40,35 10,31 24,35 12,37 31,40',Y:'40,30 27,35 17,31 3,33 24,37 31,37',C2:'30,32 37,32',L2:'18,34',J2:'16,38 26,39',I2:'41,33 3,40 11,35 13,40 26,33 8,40',t:'16,16 19,19 5,8 20,11 36,13 39,22 31,26',y:'16,19 19,16 14,7 6,17 15,1 26,20 29,16 28,23 39,28',
 c:'11,18 20,15 15,10 6,11 10,8 18,2 25,15',l:'20,20 19,8 5,9 19,3',a:'7,21 12,20 21,14 14,12 10,12 15,4 39,19',h:'2,21 21,21 13,6 28,19',H:'24,20 11,7',A:'3,14 9,5',M:'9,6',X3:'5,2 9,2',Y2:'5,5',s:'5,14 24,14 26,14 20,4',2:'25,18',r:'4,12',b:'21,18 20,6 7,7 14,2'}},
{n:'B2 · 열수 정제소',arena:{room:4,waves:['c,q,l','p,p,n,v','j,q,n,c'],loot:'H,s,e',gear:'oxygen'},w:46,h:41,gear:'5,8,fin 44,11,mag 9,30,harp 34,36,scav 34,4,crit',amb:[.31,.24,.23],fog:[30,16,16],
 rooms:[[2,2,5,5,1,1],[8,3,6,3,2,1],[15,2,10,9,2,0],[26,3,5,8,5,0],[12,12,14,8,3,2],[3,12,8,7,3,2],[27,13,4,7,4,0],[16,21,5,2,1,1],[13,24,11,3,5,1],[3,8,3,2,3,2],[5,20,3,3,4,0,1],[32,15,5,2,1,1],[38,10,7,8,5,0],[36,19,9,7,4,1],[30,27,15,6,1,1],[16,29,13,5,3,2],[3,28,12,8,4,0,1],[17,35,18,5,5,1],[32,3,4,4,5,0]],vault:[{m1:8,m2:6,m3:1}],
 deco:{4:'3,1 18,1 22,1 14,27 18,27 22,27',5:'10,2 20,11 1,4'},
 put:{'@':'3,4',D:'7,4 14,4 25,6 19,11 26,16 18,23 6,19 37,15 40,18 40,26 29,31 15,31 24,34',K:'6,21',B:'11,15 31,16',R:'18,20',S:'4,7',Z:'33,38',K2:'4,29',O:'10,5',x:'41,16',u:'39,30',q:'41,13 39,23 37,29 25,37',n:'43,12 37,21 42,31 20,36 30,36',p:'35,16 41,22 33,30 28,39',v:'40,15 38,24 18,32 27,32 22,38',T:'30,27 44,32 16,29 14,35 17,35 34,39',Y:'37,27 28,33 3,35 34,35 17,39',C2:'31,28 44,28',L2:'25,30',J2:'20,31',I2:'35,32 40,32 22,33 14,28 9,35 19,39',U:'2,4',t:'17,4 22,8 15,15 22,17 5,14 20,24 38,10 36,25',y:'22,4 17,8 22,14 15,18 8,17 28,9 30,14 2,2 11,3 44,17 44,19 33,15',
 c:'10,5 12,3 20,3 16,9 13,13 24,13 20,18 4,17 6,13 19,21 22,25',l:'21,6 24,9 29,4 28,15 14,17 9,13 16,25',j:'19,6 24,18 4,13 15,25',a:'6,6 13,5 15,2 30,10 13,19 17,22 36,19',s:'2,6 24,2 26,10 25,12 10,18 23,24',h:'6,2 24,10 12,12 25,19 20,22',H:'30,3 3,18 4,9',A:'27,19 5,9 35,3',M:'31,5',X3:'32,3 35,6',e:'27,14 30,18 25,14 3,12 23,26 3,9 44,14',3:'29,17',k:'30,7',r:'3,15',b:'18,10 21,10 13,16 24,15 9,18 17,26'}},
{n:'B3 · 여왕의 둥지',arena:{room:3,waves:['q,c,c,v','n,n,p,p','j,q,q,v,c'],loot:'H,e,A',gear:'absorb'},w:45,h:42,gear:'2,8,coil 9,37,cutter 38,38,echo',amb:[.38,.3,.42],fog:[46,18,40],
 rooms:[[13,25,4,4,1,0],[10,19,10,5,3,1],[2,17,7,9,3,2],[21,17,7,9,2,0],[12,15,6,3,5,0],[5,3,20,11,3,2],[2,7,2,3,4,0],[4,27,3,2,4,0,1],[29,20,5,2,2,0],[35,15,8,7,3,2],[35,23,8,6,2,1],[29,30,14,6,2,1],[12,31,16,5,3,2],[2,32,9,7,4,0,1],[14,37,14,4,3,2],[35,37,6,3,3,2]],vault:[{m1:10,m2:8,m3:2}],
 deco:{4:'12,27 17,27 12,18 17,18',5:'20,23'},
 put:{'@':'14,27',D:'14,24 9,21 20,21 5,26 28,21 34,21 38,22 39,29 28,33 11,33 20,36',K:'5,28',R:'14,18',B:'14,14',S:'4,8',X:'14,2',U:'13,27',K2:'3,33',O:'17,23',x:'37,33',u:'19,32',q:'39,18 37,26 35,32 18,38 23,39',n:'41,19 40,34 25,37',p:'36,17 40,25 31,31 16,40',v:'30,21 38,27 38,31 21,37',T:'29,30 42,35 12,35 2,38 14,37 27,40',Y:'42,30 29,35 27,31 10,38 27,37 14,40',C2:'13,31 26,35',L2:'20,34',J2:'16,33 24,32',I2:'33,35 36,30 18,31 10,32 6,38 15,38',t:'9,6 20,10 11,20 4,19 23,23 35,15 42,28',y:'20,6 9,10 18,22 6,23 25,19 16,16 12,15 42,15 35,28 31,20',
 c:'12,20 17,20 3,18 7,18 5,24 23,18 26,24 24,21',l:'15,19 3,21 26,18 22,24 17,15',j:'5,20 25,22',W:'14,5',a:'16,28 10,23 27,25 12,17 5,13 24,3 42,21',s:'13,28 19,23 2,25 17,17 24,13 5,3 2,9',e:'21,17 8,25 12,16 5,8 24,8 2,7 36,23',h:'13,25 8,17 27,17 5,10 24,10',H:'19,19 17,16 3,7 22,13',A:'10,19 3,9 40,37',M:'38,36',X3:'36,37 40,39',r:'2,17',k:'26,39',b:'7,24 22,18 27,24 7,5 22,5 7,12 22,11'}}];
const WN=['렌치','리벳건','쌍작살포','전류 절단기'],AN=['','리벳','작살','전지'],AK=['','a','s','e'],MAX={a:72,s:20,e:40};
LV.push({n:'하수구',sewer:1,w:47,h:27,amb:[.16,.25,.14],fog:[10,24,8],
 rooms:[[2,3,6,6,3,2],[7,6,16,2,2,1],[22,2,12,12,3,2],[33,6,8,2,2,1],[40,3,6,6,3,2],[27,13,2,9,2,1],[22,21,12,5,3,2],[35,22,5,3,4,0]],vault:[{m1:12,m2:12,m3:3}],deco:{},
 put:{'@':'27,8',O:'3,4 44,4 31,24',N:'24,4 31,4 24,11 31,11',y:'2,3 45,3 22,13 33,2 22,25 33,25 36,24',M:'34,23',V:'38,23',X3:'36,22 39,24',t:'27,2',c:'26,8 30,7',v:'12,6',p:'36,6',l:'25,23',j:'29,9',a:'6,8 41,8',h:'7,3',s:'23,24',e:'32,21'},
 gear:'5,7,ripper 43,7,heart'});
const MAGB=[0,12,4,8],RTB=[0,1.05,1.35,1.5];let MAG=[...MAGB],RT=[...RTB],HPM=50;
const EN={x:{n:'철갑 집게왕',hp:650,sp:1.15,r:.55,h:.99,dmg:18,cd:2.2,boss:1},u:{n:'산란 어미',hp:360,sp:.9,r:.45,h:.95,z:.05,dmg:10,cd:4.2,boss:1,sh:1},p:{n:'가시복어',hp:40,sp:1.6,r:.34,h:.62,z:.32,dmg:16,cd:1},n:{n:'익사 잠수부',hp:90,sp:1.3,r:.32,h:.98,dmg:13,cd:2.4,sh:1,o:'o4',v:9},v:{n:'굴착 장어',hp:55,sp:3.2,r:.34,h:.5,dmg:9,cd:.9},q:{n:'방패게',hp:170,sp:1,r:.46,h:.86,dmg:15,cd:1.8},c:{n:'집게꾼',hp:48,sp:2.6,r:.4,h:.8,dmg:11,cd:1},l:{n:'초롱잡이',hp:65,sp:1.6,r:.34,h:.98,dmg:11,cd:1.9,sh:1,o:'o1',v:5.5},j:{n:'종해파리',hp:130,sp:1.2,r:.38,h:.9,z:.05,dmg:11,cd:2.4,sh:3,o:'o2',v:4.6},W:{n:'여왕',hp:1100,sp:1.35,r:.75,h:.99,dmg:13,cd:1.6,sh:7,o:'o3',v:5}};
Object.assign(EN,{i:{n:'거울 해파리',hp:900,sp:1.1,r:.5,h:1.2,z:.18,dmg:11,cd:2.4,boss:1,main:1,sh:3,o:'o7',v:6},f:{n:'방전 가오리',hp:1000,sp:1.7,r:.6,h:.82,z:.32,dmg:11,cd:2.2,boss:1,main:1,sh:3,o:'o8',v:6.6},
 m:{n:'갯가재 투사',hp:950,sp:2.4,r:.45,h:1,dmg:15,cd:1.5,boss:1,sec:1,gear:'phantom'},d:{n:'아귀 여제',hp:1150,sp:1.5,r:.6,h:1.15,z:.04,dmg:17,cd:2,boss:1,sec:1,sh:3,o:'o9',v:6,gear:'berserk'},
 g:{n:'녹슨 거신',hp:1500,sp:.9,r:.6,h:1.35,dmg:20,cd:2.4,boss:1,sec:1,gear:'colossus'},o:{n:'기생 숙주',hp:140,sp:.85,r:.4,h:1.02,dmg:15,cd:1.6},w:{n:'눈알 군체',hp:110,sp:1.1,r:.42,h:.82,z:.38,dmg:9,cd:2.6,sh:5,o:'o9',v:4.2}});
{const A=(i,o)=>{const m=LV[i];m.w=o.w;for(const r of m.rooms)if(r[0]==o.uncp[0]&&r[1]==o.uncp[1])r.length=6;m.rooms.push(...o.rooms);for(const k in o.add)m.put[k]=(m.put[k]?m.put[k]+' ':'')+o.add[k];Object.assign(m.put,o.set)};
 A(0,{w:58,uncp:[3,33],rooms:[[41,17,9,9,5,1],[43,27,14,11,3,2],[51,19,4,3,4,0,1],[41,7,12,9,2,2,0,1],[51,23,4,3,4,1],[44,39,6,2,2,0]],
  add:{D:'40,21 47,26 42,32 50,20',c:'44,19 47,23',l:'48,18 45,24',T:'41,17 56,37 41,7',Y:'49,25 43,37 52,15 56,27',I2:'52,8 42,14 55,36',A:'53,24',H:'47,40',X3:'45,40 48,39 52,25',b:'47,36'},set:{K2:'53,20',i:'50,32',m:'47,11',CR:'45,16',SW:'49,23',GT:'50,24',RB:'46,38'}});
 A(1,{w:62,uncp:[3,28],rooms:[[46,12,10,10,2,0],[46,23,13,12,5,1],[57,13,4,3,4,0,1],[46,2,12,9,3,2,0,1],[57,17,4,4,4,1]],
  add:{D:'45,15 45,20 50,22 45,30 56,14',T:'46,12 58,34 46,2',Y:'55,21 46,34 57,10',I2:'56,4 47,9 57,33',c:'52,15',A:'59,19',X3:'58,20 60,18 57,17'},set:{ED:'56,18',K2:'59,14',f:'52,29',d:'51,6',CR:'51,11',o:'49,18 53,19 20,13 42,24'}});
 A(2,{w:60,uncp:[2,32],rooms:[[44,17,10,10,3,2],[44,28,12,9,2,1],[55,19,4,3,4,0,1],[44,4,13,12,3,2,0,1],[57,29,2,5,3,2],[55,23,4,3,4,1]],
  add:{D:'43,19 43,25 43,33 48,27 54,20',T:'44,17 55,36 44,4',Y:'53,26 44,36 56,15',I2:'54,6 45,14 54,34',H:'58,30 57,24',X3:'57,33 58,32 58,25',A:'57,31'},set:{DS:'53,35',RB:'56,31',ED:'54,24',K2:'57,20',g:'50,9',CR:'49,16',w:'48,21 51,31 6,22 26,20 47,33',o:'52,34 46,24 6,36 26,38 50,20'}});
 LV[3].put.O='2,4 45,4 31,25';LV[2].arena.waves=['q,c,c,v','n,w,p,o','j,q,w,v,o']}
LV[0].put.O='39,26';LV[1].put.O='44,22';LV[2].put.O='42,32';
LV[0].put.F='5,36 51,23';LV[1].put.F='14,26';LV[0].put.GH='8,10';
const KBD={fw:'KeyW',bk:'KeyS',lf:'KeyA',rt:'KeyD',run:'ShiftLeft',use:'KeyE',rl:'KeyR',mel:'KeyF',hook:'KeyQ',inv:'KeyI',map:'KeyM',mini:'Tab'};
const KBN={fw:'앞으로',bk:'뒤로',lf:'왼쪽',rt:'오른쪽',run:'달리기',use:'상호작용',rl:'재장전',mel:'근접',hook:'갈고리 작살',inv:'인벤토리',map:'지도',mini:'미니맵'};
let KB={...KBD},HK=null,REB=null;
const KN=c=>c?c.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Arrow/,'↑').replace('ShiftLeft','L Shift').replace('ShiftRight','R Shift').replace('ControlLeft','L Ctrl').replace('AltLeft','L Alt').replace('Space','Space'):'—';
/* ---------- v18: B4, deep sewer, true-ending room ---------- */
Object.assign(EN,{st:{n:'굳은 잠수부',hp:150,sp:4.3,r:.36,h:1,dmg:17,cd:1.1},mw:{n:'턱벌레',hp:120,sp:3.2,r:.42,h:.8,dmg:16,cd:1.2},cl:{n:'위장 갑오징어',hp:120,sp:3.5,r:.38,h:.82,z:.1,dmg:15,cd:1.3},
 ax:{n:'닻 끄는 자',hp:950,sp:1.15,r:.55,h:1.25,dmg:18,cd:2.2,boss:1,mid:1},sn:{n:'딱총새우',hp:900,sp:2,r:.48,h:1.12,dmg:15,cd:1.1,boss:1,mid:1,sh:1,o:'o14',v:8.6},ht:{n:'심해의 심장',hp:1700,sp:0,r:.85,h:1.45,z:.06,dmg:12,cd:9,boss:1,main:1,o:'o12',v:5.5},va:{n:'동맥',hp:95,sp:0,r:.36,h:1,dmg:0,cd:99},
 tw:{n:'또 하나의 나',hp:1350,sp:2.6,r:.42,h:1.02,dmg:15,cd:1.5,boss:1,sec:1,sh:1,o:'o13',v:10,gear:'twin'}});
delete LV[2].put.X;delete LV[0].put.GH;LV[2].put.GH='41,24';LV[2].put.Z='14,3';
LV[0].rooms.push([2,23,7,8,6,3]);Object.assign(LV[0].put,{TG:'4,22',TL:'5,28'});LV[0].put.T+=' 2,23 8,23 2,30 8,30';LV[0].nof=[24];
{const m=LV[3];m.h=40;m.rooms.push([26,26,2,4,7,3],[20,30,14,8,7,3],[35,32,4,4,6,2]);m.put.O+=' 27,37';m.put.N+=' 22,32 31,32';m.put.S='34,33';m.put.y+=' 20,30 33,30 20,37 33,37 38,35';m.put.s+=' 21,34';m.put.e+=' 32,35';m.put.X3+=' 37,33 37,34';m.put.H='36,32';m.put.mw='25,33';m.put.cl='29,34'}
LV.push({n:'B4 · 무광층',arena:{room:4,waves:['st,mw,o','cl,cl,w,c','st,st,mw,v,o','cl,mw,w,st,q'],loot:'H,e,A',gear:'ballast'},w:62,h:45,amb:[.36,.33,.44],fog:[16,14,34],nof:[9,13],
 rooms:[[3,20,6,6,6,3],[3,27,5,4,4,0,1],[10,21,5,3,7,3],[16,17,12,11,6,3],[17,7,11,9,7,2],[16,29,12,8,6,2],[29,30,7,6,7,3],[29,18,9,8,8,3],[39,16,10,12,6,2],[39,6,10,9,2,1],[50,7,5,6,5,0],[50,19,5,4,4,0,1],[39,29,10,7,7,3],[50,25,11,14,8,2],[53,40,5,3,1,0],[12,9,4,4,6,3],[41,37,5,3,7,3],[3,33,12,9,7,3,0,1],[30,11,6,6,5,1],[29,37,6,4,6,1]],
 vault:[{m1:12,m2:10,m3:4}],deco:{},
 put:{'@':'5,23',U:'3,21',K:'3,30',K2:'54,22',D:'9,22 5,26 15,22 22,16 21,28 28,22 43,15 49,20 43,28 49,32 55,39',R:'38,21',r:'34,32',S:'16,10 43,36',CR:'15,34',ED:'32,17',M:'31,36',VG:'28,32',PG:'49,9',X:'55,43',O:'39,34',
  VL:'25,36 17,30 26,30',PL:'46,12',DS:'39,9',
  mw:'12,22 19,26 20,33 24,32 44,22 45,31',st:'21,19 25,25 22,35 41,18 47,26 44,10 34,13',cl:'24,20 32,31 42,25 42,32 33,39',w:'19,21 42,12 47,8',o:'46,18 22,31',ax:'34,22',u:'44,33',ht:'55,31',tw:'8,37',
  t:'3,25 27,17 16,27 27,7 16,29 37,18 48,16 39,27 50,25 60,38 53,42 12,12 3,33 14,41 35,16 34,40',y:'8,20 10,23 16,17 17,15 27,36 35,35 29,25 39,16 48,27 48,6 39,14 54,7 50,22 48,29 60,25 50,38 45,39 41,37 14,33 3,41 30,11 29,37 7,27',
  a:'7,24 23,27 30,24 40,20 41,7 52,20 51,34',s:'14,23 27,22 47,13 40,30 58,36',e:'6,21 18,8 35,24 45,27 47,31 52,37',h:'4,24 18,18 31,19 40,24 46,30',H:'26,14 52,12 13,10 59,27',A:'14,9 54,12 31,15',M3:'0,0',X3:'15,12 51,11 53,8 42,38 44,38 34,15 30,40 33,38'},
 gear:'13,12,oxygen'});delete LV[4].put.M3;
const PACK=(i,o)=>{const m=LV[i];m.w=o.w;m.h=o.h;m.rooms.push(...o.rooms);if(o.drop){const d=new Set(o.drop.split(' '));m.put.D=m.put.D.split(' ').filter(c=>!d.has(c)).join(' ')}for(const k in o.add)m.put[k]=(m.put[k]?m.put[k]+' ':'')+o.add[k];for(const k of['sc','hw','n0','hid','skip','plaza','maze'])m[k]=o[k];m.nof=[...(m.nof||[]),...o.plaza,...o.maze]};
PACK(0,{"w":58,"h":43,"rooms":[[29,5,11,7,1,0],[24,25,5,4,3,2],[33,37,9,5,2,0],[41,1,9,5,1,2],[32,1,8,3,3,1],[51,1,6,5,1,0],[22,1,9,3,5,2],[54,7,3,6,2,1],[9,14,4,3,1,0],[54,14,3,4,3,2],[10,22,3,5,1,1],[14,23,9,7,5,0]],"add":{"BL":"54,27","HS":"22,26","H":"26,26","X3":"25,27 26,27 27,27","A":"27,26 46,2 33,1 35,3 56,4 51,3 53,2 56,12 10,15 54,14 12,25","T":"24,25 29,11 39,11 41,41 41,1 32,3 56,1 30,1 12,14 12,26 22,23","PZ":"34,8","h":"31,6 37,6 40,39 47,4 27,3 27,1 9,15 54,17 18,24","a":"37,10 36,37 41,40 48,5 54,9 12,15 17,29 16,29","m1":"31,10 35,2 23,2 24,3 25,2 55,7 55,14","Y":"33,41 49,5 32,1 51,5 22,3 54,7 56,17 22,29","l":"34,37 55,4 54,10 11,14","c":"36,40 42,5 39,1 55,3 11,25 14,27 20,25 22,24","b":"35,39 43,3 52,4","v":"42,2 56,15","m2":"11,22 10,26","D":"37,12 32,39 40,5 37,4 50,1 29,4 56,6 9,13 55,13 11,21 13,23"},"drop":"47,26","sc":[[47,26,0,18,19],[54,18,2,34,20],[15,30,0,36,14],[21,1,1,5,31],[9,17,0,33,1]],"hw":[29,27],"n0":25,"hid":[7,21,26],"skip":[24],"plaza":[25],"maze":[]});
PACK(1,{"w":68,"h":50,"rooms":[[4,37,12,8,1,0],[32,10,5,4,3,2],[25,41,9,8,2,2],[17,41,7,8,3,1],[35,41,10,8,1,0],[36,34,9,6,5,2],[46,36,10,7,2,1],[46,44,9,5,2,0],[6,46,10,3,3,2],[25,21,10,5,1,1],[57,36,10,7,5,0],[59,44,8,5,2,2],[60,27,7,8,2,1],[8,7,6,4,3,0],[62,18,5,8,1,2],[1,46,4,3,5,1],[62,10,5,7,2,0],[59,1,8,8,2,2],[3,24,9,3,3,1],[1,20,3,3,1,0]],"add":{"BL":"58,30","HS":"25,23","H":"34,11 1,21","X3":"33,12 34,12 35,12 54,41","A":"35,11 19,46 40,43 57,37 63,38 66,21","T":"32,10 25,48 23,48 23,41 44,48 36,39 46,36 54,44 15,48 25,21 34,21 66,42 66,48 60,27 13,7 66,25 1,48 66,16 59,1 66,1 1,22","PZ":"10,41","Y":"4,37 4,44 15,44 33,48 17,48 35,48 44,34 55,36 55,42 46,44 15,46 25,25 57,42 66,36 59,44 66,34 66,27 13,10 62,25 66,10 66,8 11,24","h":"6,38 13,38 28,44 39,43 36,35 8,46 2,46 63,14 61,3 3,22","a":"13,43 28,46 30,48 20,42 17,45 18,48 39,39 49,39 48,39 32,23 66,46 65,28 62,30 8,7 65,22 4,46 4,47 3,47 64,14 64,16 62,1","m1":"6,43 43,39 50,48 49,44 52,47 9,48 9,47 34,24 32,24 62,41 62,45 64,29 62,7 64,3 11,25 7,24 10,25","s":"31,41 27,45 41,35 28,21 12,8 60,5","b":"29,46 41,47 43,36 53,45 65,37 61,29 64,23","m2":"19,42 38,45 40,39 8,47 9,46 29,22 59,48 2,22","n":"40,45 42,44 64,46 65,14","l":"35,44 35,43 61,30 65,30 65,13","c":"47,42 47,37 10,9","j":"51,36 54,40","v":"51,46 65,39 66,38","p":"46,48 64,41 66,37 61,45 63,20 63,19 8,25","q":"63,32 2,20","e":"9,8 65,20 4,48","D":"6,36 16,37 26,40 16,41 34,41 43,40 45,39 52,43 12,45 30,20 56,39 63,43 61,35 9,11 64,26 5,47 63,17 63,9 12,26 3,23"},"drop":"45,15 50,22","sc":[[45,15,0,12,19],[50,22,0,19,20],[57,35,2,20,34],[61,13,0,21,40],[6,23,1,10,42],[4,27,0,42,16],[9,6,0,1,37],[34,26,0,33,14],[37,33,1,14,29]],"hw":[31,13],"n0":24,"hid":[9,22,25],"skip":[],"plaza":[24],"maze":[]});
PACK(2,{"w":78,"h":57,"rooms":[[1,42,4,3,3,2],[6,42,4,3,3,2],[11,42,4,3,3,2],[16,42,4,3,3,2],[21,42,4,3,3,2],[1,46,4,3,3,2],[6,46,4,3,3,2],[11,46,4,3,3,2],[16,46,4,3,3,2],[21,46,4,3,3,2],[1,50,4,3,3,2],[6,50,4,3,3,2],[11,50,4,3,3,2],[16,50,4,3,3,2],[21,50,4,3,3,2],[26,42,13,8,2,1],[40,48,11,8,2,1],[29,37,5,4,5,2],[28,51,11,5,5,2],[52,49,10,7,3,1],[63,48,9,8,2,2],[29,23,5,6,3,2],[40,41,10,6,5,1],[18,27,10,3,3,2],[73,49,4,7,2,2],[68,40,9,7,3,1],[67,31,10,8,5,2],[66,22,11,8,3,2],[66,14,11,7,2,1],[69,5,8,8,3,2],[58,1,10,8,5,2],[69,1,8,3,3,1],[58,10,7,8,2,2],[60,19,5,7,3,2],[60,27,5,8,5,1],[1,11,3,5,3,2],[57,36,9,8,2,2],[51,38,5,8,3,1],[57,45,5,3,5,2],[8,27,3,4,3,2]],"add":{"H":"2,51 31,38 75,51 74,24","X3":"3,51 4,52 30,39 31,39 32,39 68,20","A":"3,52 32,38 35,51 67,49 60,17","BL":"24,9","HS":"57,38","T":"29,37 38,42 26,49 28,55 61,55 71,48 33,23 49,46 18,29 76,49 76,46 68,40 76,38 66,22 66,14 76,5 67,8 76,3 58,10 64,19 64,34 1,15 65,43 55,38 10,27","Y":"1,42 50,48 40,55 28,51 38,55 52,49 63,55 33,28 40,46 40,41 27,29 76,55 76,40 67,38 67,31 66,29 66,20 76,14 76,12 58,8 58,1 76,1 64,17 60,25 60,27 65,36 57,43 51,38 57,47","p":"3,43 8,47 18,47 22,51 30,53 33,25 24,28 64,14 64,16 10,29","c":"13,47 29,24 71,33 74,37 70,8 70,11","PZ":"32,46 45,52","h":"28,43 36,43 42,49 48,49 31,23 45,45 71,40 68,37 72,25 75,14 70,10 72,2 62,10 60,19 64,27 3,11 59,42 53,38 55,40","a":"36,48 48,54 32,51 29,54 60,55 63,51 31,25 46,44 42,43 23,28 19,29 73,55 69,40 70,44 67,37 73,31 69,15 64,1 67,4 69,2 71,1 62,19 60,22 63,32 1,12 53,44 54,39 58,45 59,46 8,28 8,30","m1":"28,48 42,54 21,27 70,28 70,5 69,10 65,3 65,1 61,29 57,45","w":"35,52 36,53 56,51 59,52","v":"61,51 58,52 66,53 64,55 61,20","m2":"54,51 58,49 32,25 75,49 73,27 73,1 3,15 59,40 51,41","l":"64,50 64,54 73,49 58,16 60,23 65,41 58,42","e":"68,51 66,23 75,3 9,30","b":"32,27 62,28 59,38","j":"40,42 41,46 69,45 66,16 70,20 62,30 60,42 63,40","o":"46,45 67,14 74,20 58,47","q":"24,27 74,32 73,37 71,5","n":"76,44 71,43 61,30 1,13","s":"62,1 60,11 64,42","D":"8,49 18,45 5,51 10,47 20,43 15,47 10,51 20,47 20,51 12,45 12,49 22,49 15,51 5,43 8,45 18,49 2,45 22,45 2,49 5,47 15,43 10,43 19,41 26,41 39,49 39,52 51,54 62,49 29,22 39,44 17,27 72,54 69,47 74,39 76,30 76,21 69,13 68,5 68,3 64,9 61,18 62,26 3,16 61,35 50,44 61,44 9,31"},"drop":"43,33 43,19","sc":[[43,33,0,11,17],[43,19,0,9,16],[4,11,2,57,5],[58,18,0,54,18],[24,30,1,45,12],[7,27,0,7,61],[65,24,0,55,49],[53,37,0,17,59],[59,31,1,20,56],[56,45,0,59,60],[60,48,0,60,41]],"hw":[32,36],"n0":22,"hid":[6,19,39],"skip":[],"plaza":[37,38],"maze":[22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]});
PACK(4,{"w":90,"h":65,"rooms":[[38,41,14,9,6,3],[24,42,13,8,6,3],[50,14,5,4,8,3],[1,11,10,8,6,3],[1,3,10,7,7,2],[10,25,5,7,5,3],[12,1,11,5,8,3],[24,1,12,5,6,2],[37,1,12,4,6,3],[50,1,9,5,7,3],[60,1,12,6,5,2],[56,8,12,8,8,3],[56,17,12,7,6,3],[73,1,11,6,6,2],[69,8,9,8,7,3],[69,17,8,8,5,3],[79,8,10,8,8,2],[78,17,11,7,6,3],[85,1,4,6,6,3],[29,7,9,3,7,2],[78,25,11,8,5,3],[78,34,11,7,8,3],[80,42,9,7,6,2],[16,38,7,8,6,3],[12,14,3,6,7,3],[24,38,4,3,5,2],[66,26,11,8,8,3],[80,50,9,8,6,3],[77,59,12,5,6,2],[67,35,10,7,7,3],[67,43,12,8,5,3],[67,52,12,6,8,2],[66,59,10,5,6,3],[54,58,11,6,6,3],[56,51,10,6,7,2],[56,44,10,6,5,3],[62,35,4,8,8,3],[42,58,11,6,6,2],[46,51,9,6,6,3],[29,57,12,7,7,3],[34,51,11,5,5,2],[19,57,9,7,8,3],[25,51,8,5,6,3],[8,57,10,7,6,2],[1,57,6,7,7,3],[1,50,12,6,5,3],[7,43,8,6,8,2],[1,43,5,6,6,3],[14,51,10,5,6,3],[16,47,7,3,7,2],[62,25,3,5,5,3],[62,31,3,3,8,3],[36,37,4,3,6,2]],"add":{"BL":"57,25","HS":"6,50","H":"52,15 5,11 14,14 37,38","X3":"51,16 52,16 53,16 83,14 33,7 73,27 69,43","A":"53,15 58,2 86,5 29,8 79,38 88,53 68,46 67,60 49,54 26,57","T":"50,14 24,42 36,42 10,11 1,11 1,3 10,31 12,1 35,1 24,1 37,1 50,1 60,6 56,15 67,8 67,17 73,6 83,6 69,15 76,24 76,17 88,8 78,23 78,17 88,6 37,9 78,25 88,40 78,40 80,42 22,38 27,38 66,33 88,50 88,63 67,35 76,41 67,50 78,52 66,63 64,58 54,63 56,56 56,49 62,42 52,63 54,51 29,57 40,63 44,55 27,63 25,51 17,63 1,63 12,50 1,50 14,48 1,43 23,51 16,47 62,31","PZ":"45,45 30,46","Y":"51,49 1,18 10,3 1,9 14,25 22,5 22,1 24,5 48,1 58,5 71,6 56,8 67,23 56,23 83,1 69,8 69,17 88,15 79,8 88,17 85,1 37,7 78,32 78,34 88,42 88,48 12,14 66,26 76,33 88,57 88,59 77,63 76,35 78,50 78,43 67,57 75,63 64,63 65,56 56,51 65,49 65,35 42,63 46,56 29,63 44,51 34,51 19,63 32,55 8,63 6,63 12,55 14,43 1,48 14,55 23,55 22,47 62,29 36,37","h":"40,42 49,42 26,43 34,43 14,30 15,5 32,1 69,5 58,12 66,10 59,22 80,2 73,8 75,19 69,22 88,10 87,20 87,6 30,9 81,32 79,36 13,15 12,17 68,28 82,50 77,43 69,60 75,62 58,63 58,53 59,53 62,54 56,46 36,60 22,57 20,59 7,44 11,46 13,48 63,28 62,33 64,31","a":"49,48 34,48 5,7 14,26 21,5 20,2 45,3 53,3 50,3 70,4 58,13 57,13 66,18 73,1 74,15 86,4 33,8 84,27 82,47 13,18 12,16 26,38 26,40 76,28 74,33 88,51 85,53 87,62 69,62 63,60 65,39 64,39 51,61 46,53 33,57 34,58 35,57 40,61 40,53 28,53 13,57 8,57 4,61 3,62 2,62 10,55 11,52 9,54 10,48 21,52 17,47 19,47 63,26 62,28 63,32 38,38 37,37 39,37","m1":"40,48 26,48 10,28 60,17 73,4 78,18 84,18 34,7 20,38 19,39 24,38 67,26 86,54 68,40 75,36 70,56 70,61 64,44 64,38 65,37 46,61 49,51 32,53 13,61 1,47 17,51 38,39","n":"6,12 4,12 10,29 71,17 87,9 79,12 85,18 86,22 78,36","o":"8,18 26,4 73,18 75,18 80,10 24,39 77,46 74,44 73,49 72,45 61,44 58,48 46,52 24,62 21,57 1,53","m2":"2,11 3,13 44,1 47,3 55,2 67,5 63,9 80,1 74,13 86,60 74,37 29,53 26,53 7,43","b":"6,16 11,26 30,2 68,2 63,12 59,18 82,4 86,20 85,61 68,36 76,48 56,60 44,60 41,54 25,58 10,45 22,53","st":"2,4 5,6 42,4 61,3 77,10 85,29 80,29 85,48 81,44 19,44 16,41 73,37 76,37 75,40 49,58 46,59 2,47 17,55 20,49 64,25 64,32","cl":"1,4 10,26 83,19 61,54 62,56 64,53 51,51 5,50 2,50","s":"7,5 56,3 74,2 72,23 84,45 83,47 88,61 63,45 43,52 36,55 5,63 4,48 3,47","e":"8,8 28,4 29,3 86,10 88,31 84,37 18,38 76,55 75,53 55,63 63,41 44,63 30,51 6,62 21,53 19,48","mw":"17,4 21,4 34,5 29,2 39,3 62,21 58,17 73,12 76,11 81,28 83,32 80,45 83,60 86,61 81,62 70,55 72,52 52,60 38,54 15,63","q":"69,6 70,3 86,1 81,36 84,36 62,59 62,61 56,63 57,45 24,60 8,62 11,57 21,55","w":"66,22 65,19 77,56 42,51","D":"52,41 37,49 3,19 6,10 12,24 11,5 23,3 36,4 49,3 59,2 62,7 61,16 72,2 76,7 73,16 78,14 77,20 85,7 29,6 88,24 87,33 83,41 23,44 11,18 26,41 71,25 81,49 80,58 72,34 68,42 77,58 74,58 65,60 66,52 59,50 65,43 53,58 46,50 41,59 37,56 28,59 30,50 18,58 7,58 4,56 15,45 6,43 13,52 23,49 65,29 64,30 38,40"},"drop":"","sc":[[61,37,2,13,56],[55,20,0,11,32],[68,20,1,32,35],[38,50,0,20,60],[17,37,0,5,43],[8,49,0,66,65],[74,51,1,50,51],[39,5,0,28,9],[54,57,0,58,53],[33,10,0,39,18],[63,34,1,71,56],[27,56,0,62,61]],"hw":[49,17],"n0":20,"hid":[15,16,17,22],"skip":[],"plaza":[20,21],"maze":[]});
/* ---------- v20: calmer opening, true door behind the B1 boss, levers behind bosses, wide shortcuts ---------- */
{const m=LV[0];m.h=52;m.rooms[24]=[48,43,9,8,6,3];m.skip=[24,m.rooms.length];m.rooms.push([53,39,3,4,6,3]);m.put.TG='54,38';m.put.TL='52,48';m.put.T=m.put.T.replace(' 2,23 8,23 2,30 8,30',' 48,43 56,43 48,50 56,50');
 m.nof.push(m.rooms.length);m.rooms.push([2,23,6,6,1,1]);m.put['@']='4,27';m.put.D+=' 4,22';m.put.T+=' 2,23 7,28';m.put.GUN='5,19';m.put.HS='49,40'}
LV[1].put.HS='47,34';
{const m=LV[2];m.rooms.push([26,1,3,3,3,2]);m.put.D+=' 25,3';m.put.y+=' 28,1';m.put.HS='28,3'}
LV[4].put.HS='57,42';
/* a shortcut takes up to three wall cells, so the opened gap reads as one joined room */
const cel=t=>t?t.split(' ').map(q=>q.split(',').map(Number)):[];
for(const m of LV){if(!m.sc)continue;const w=m.w,F=new Int16Array(w*m.h).fill(-1),no=new Set(),sol=new Set();m.rooms.forEach((r,n)=>{for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++)F[y*w+x]=n});
 for(const k of['D','R','B','S','CR','ED','RB','GT','VG','PG','TG','M','X'])for(const[x,y]of cel(m.put[k]))no.add(y*w+x);if(m.hw)no.add(m.hw[1]*w+m.hw[0]);for(const s of m.sc)no.add(s[1]*w+s[0]);
 for(const k in m.put)if(!no.has(k)&&/^(T|Y|Y2|t|y|K|K2|G|O|U|Z|DS|VL|PZ|BL|HS|TL|SW|PL|N)$/.test(k))for(const[x,y]of cel(m.put[k]))sol.add(y*w+x);
 for(const s of m.sc){const c=s[1]*w+s[0],o=F[c-1]>=0&&F[c+1]>=0?1:w,al=o==1?w:1,a=F[c-o],b=F[c+o],cs=[c];for(const d of[al,-al]){const q=c+d;if(F[q]<0&&F[q-o]==a&&F[q+o]==b&&!no.has(q)&&!no.has(q+d)&&!sol.has(q-o)&&!sol.has(q+o)){cs.push(q);no.add(q)}}s[5]=cs.map(q=>[q%w,q/w|0])}}
/* ---------- v25: the ladder waits behind the boss, fusion room on B2 ---------- */
{const cut=(m,x0,y0,x1,y1)=>{for(const k in m.put)if(k!='Z'){m.put[k]=m.put[k].split(' ').filter(q=>{const[x,y]=q.split(',').map(Number);return!(x>=x0&&x<=x1&&y>=y0&&y<=y1)}).join(' ');if(!m.put[k])delete m.put[k]}};
 /* B1: the lever room behind the boss */
 let m=LV[0];delete m.put.RB;m.put.Z='44,40';m.bg={gate:[[44,38]],walls:[],free:[[44,39],[45,39]]};m.put.X3=(m.put.X3?m.put.X3+' ':'')+'30,39 29,40';
 /* B2, B3: a vault built into the boss room */
 const vault=(m,x0,y0,x1,y1,gy,wx,z)=>{const g=[],w=[],f=[];for(let x=x0;x<=x1;x++){g.push([x,gy]);for(let y=y0;y<=y1;y++)f.push([x,y]);f.push([x,gy+(gy>y1?1:-1)])}for(let y=Math.min(y0,gy);y<=Math.max(y1,gy);y++)w.push([wx,y]);cut(m,Math.min(x0,wx),Math.min(y0,gy)-(gy<y0?1:0),Math.max(x1,wx),Math.max(y1,gy)+(gy>y1?1:0));m.put.Z=z;m.bg={gate:g,walls:w,free:f}};
 vault(LV[1],56,23,58,24,25,55,'57,23');vault(LV[2],22,12,24,13,11,21,'23,13');
 m=LV[1];m.nof=[...(m.nof||[]),m.rooms.length];m.rooms.push([38,4,6,5,5,1]);m.put.D+=' 40,9';m.put.FU='40,5';m.put.T=(m.put.T?m.put.T+' ':'')+'38,4 43,4';m.put.X3=(m.put.X3?m.put.X3+' ':'')+'43,8'}
const MAINK=['i','f','W','ht'];
const mainPos=i=>{const m=LV[i];if(!m||m.sewer)return null;for(const k of MAINK)if(m.put[k]){const[x,y]=m.put[k].split(' ')[0].split(',').map(Number);return[x+.5,y+.5,k]}return null};
const mainDead=i=>{const C=CH[i];return!!C&&(C.pz.has('BG')||[...C.dead].some(id=>MAINK.includes(id.split(':')[0])))};
const mainUp=i=>!!mainPos(i)&&!mainDead(i);
/* anyone who already went further down keeps the way open */
const bgOpen=i=>mainDead(i)||!!CH[i==2?4:i+1]&&i<3;
function bossGate(i,m,a,op){const g=m.bg;if(!g)return;const w=m.w;for(const[x,y]of g.free)a[y*w+x]=0;for(const[x,y]of g.walls)a[y*w+x]=2;for(const[x,y]of g.gate)a[y*w+x]=op?0:38}
/* v31: boss health, tuned with a bot that plays the real code */
for(const[k,h]of Object.entries({i:1650,f:2600,W:2150,ht:2300,m:1380,d:2000,g:2100,tw:2100,x:760,u:470,ax:1200}))EN[k].hp=h;
/* v33: B1 arena, B1 mid-boss room, B1 workbench; a spare in the B2 arena */
LV[0].put.F='17,17 17,9 34,21';LV[1].put.F='18,15';
const TH=[{hp:1,dm:1,sub:{n:'l',p:'v',j:'l',o:'c',w:'l'}},{hp:1.25,dm:1.15,sub:{w:'j'}},{hp:1.45,dm:1.2,mut:.55,sub:{x:'sn'}},{hp:1.5,dm:1.3},{hp:1.75,dm:1.6,mut:.7}];
/* ---------- v37: four sewers, one under each floor. own map, own dwellers, own finds; no way across between them ---------- */
for(const[k,c]of Object.entries({"st": "55,1 14,19 13,14 65,39 6,61", "cl": "57,5 67,11 78,1 29,9 68,26 67,63 74,63 25,53 13,48", "q": "56,9 74,28 39,63", "w": "61,13 73,5 80,53 30,63 1,57", "o": "82,5 34,59", "mw": "36,7 84,57 84,50 31,54", "n": "67,33 62,41 8,46"}))LV[4].put[k]=(LV[4].put[k]?LV[4].put[k]+' ':'')+c;
const SWL={0:3,1:5,2:6,4:7},SWF=[['c','v'],['l','p'],['o','w'],0,['mw','cl']];
{const B=(fl,o)=>{LV[SWL[fl]]={n:`B${fl==4?4:fl+1} 하수구`,sewer:1,fl,deco:{},nof:[],...o}};
 /* B1: one long canal with chambers on both banks */
 B(0,{w:46,h:26,amb:[.17,.27,.15],fog:[10,26,8],
  rooms:[[2,10,6,6,1,1],[7,12,32,2,2,1],[12,2,10,8,3,1],[16,9,2,4,2,1],[24,16,12,8,3,1],[29,13,2,4,2,1],[38,9,6,8,2,1],[12,16,8,6,2,1],[15,13,2,4,2,1],[23,4,6,4,4,0],[39,18,5,4,1,1]],vault:[{m1:10,m2:8,m3:1}],
  put:{'@':'4,12',O:'2,12',N:'13,3 20,3 25,22 34,17 42,10',M:'22,5',S:'41,17',X3:'27,4 27,7 40,21 42,21',m1:'13,8 25,17 33,22 13,20 24,5 39,15',m2:'20,8 34,21 18,17 24,6 43,15',H:'26,5',A:'26,6',a:'5,14 21,12 35,23 13,17',s:'18,20 42,14',h:'4,10 19,6',e:'33,17',y:'2,10 2,15 12,2 21,9 24,23 35,16 43,9 38,16 12,21 23,7',t:'19,16 28,4 39,18',
   c:'16,5 20,12 31,20',v:'29,19 35,13 41,12'},gear:'41,20,ripper'});
 /* B2: a hot main with six side basins */
 B(1,{w:52,h:32,amb:[.36,.23,.13],fog:[32,15,6],
  rooms:[[22,24,7,6,1,0],[24,16,3,9,5,0],[4,14,44,3,2,0],[4,3,8,9,1,0],[7,11,2,4,2,0],[15,3,9,8,5,0],[18,10,2,5,2,0],[28,3,9,8,1,0],[31,10,2,5,2,0],[40,3,8,9,5,0],[43,11,2,4,2,0],[5,19,10,9,1,0],[9,16,2,4,2,0],[36,19,10,9,1,0],[40,16,2,4,2,0],[31,20,4,5,4,0],[16,21,4,4,1,0]],vault:[{m1:12,m2:12,m3:3}],
  put:{'@':'25,27',O:'25,29',N:'5,4 22,4 35,4 46,4 6,26 44,26',M:'35,22',S:'15,22',V:'32,22',X3:'33,21 33,23 17,22 18,23 45,20',m1:'10,4 16,9 29,9 41,10 13,20 37,26 18,22',m2:'10,10 23,9 36,9 46,10 13,27 45,24 23,25',a:'22,28 5,15 46,15 30,4',s:'41,4 14,26 28,26',e:'16,4 6,20 17,24',h:'28,24 47,14 37,20',H:'18,21',t:'22,24 28,29 4,3 23,3 28,3 47,3 4,11 47,11 5,27 45,27 36,19 4,14 47,16 16,21',y:'31,24 14,19 15,14',
   l:'8,8 33,7 40,23',p:'19,6 43,7 10,23 14,15 36,15'}});
 /* B3: a brood nest, chamber after chamber */
 B(2,{w:56,h:40,amb:[.34,.17,.33],fog:[34,9,30],
  rooms:[[2,2,7,7,3,2],[8,4,8,2,3,2],[15,2,12,11,3,2],[19,12,2,6,3,2],[12,17,14,9,3,2],[6,20,7,2,3,2],[2,16,5,10,7,2],[25,20,8,2,3,2],[32,14,13,13,3,2],[37,8,2,7,3,2],[32,2,14,7,7,2],[44,19,6,2,3,2],[49,15,5,10,3,2],[18,25,2,6,3,2],[12,30,16,8,7,2],[49,26,5,5,4,2],[29,31,5,5,3,2]],vault:[{m1:14,m2:12,m3:4}],
  put:{'@':'4,5',O:'2,5',N:'25,3 13,24 43,25 44,3 13,36 3,17',M:'51,25',S:'28,33',X3:'50,28 52,28 50,30 52,30 32,32 32,34 3,24 45,7',m1:'16,11 24,18 33,25 33,7 50,16 14,31 4,24',m2:'25,11 13,18 43,15 44,7 53,24 26,37 5,17',a:'7,7 25,25 33,3 25,31',s:'16,3 44,20 13,33',e:'5,19 34,15 51,28 20,37',h:'7,3 24,24 52,16 26,36',H:'51,29',A:'33,33',t:'2,2 26,2 12,17 44,14 32,2 53,15 27,30 29,31',y:'2,8 15,12 25,17 32,26 45,8 49,24 12,37 2,25 49,30',
   o:'21,7 18,21 38,20',w:'23,22 39,5 51,20 20,34'},gear:'31,33,heart'});
 /* B4: a black ring of halls with one way in */
 B(4,{w:62,h:46,amb:[.17,.2,.31],fog:[6,8,20],
  rooms:[[2,2,12,8,7,3],[22,2,14,8,6,3],[44,2,14,8,8,3],[2,18,12,10,8,3],[22,18,14,10,7,3],[44,18,14,10,6,3],[2,36,12,8,6,3],[22,36,14,8,8,3],[44,36,14,8,7,3],[13,5,10,2,7,3],[35,5,3,2,7,3],[13,22,10,2,7,3],[35,39,10,2,7,3],[7,9,2,10,7,3],[50,9,2,10,7,3],[7,27,2,10,7,3],[50,27,2,10,7,3],[28,27,2,10,7,3],[28,9,2,3,7,3],[15,37,6,6,4,3],[38,8,5,5,6,3],[37,5,8,2,7,3]],vault:[{m1:16,m2:14,m3:6}],
  put:{'@':'4,40',O:'2,40',N:'3,3 34,3 56,3 3,26 34,26 56,26 23,42 56,42',M:'21,39',S:'43,8',X3:'16,38 18,38 16,41 18,41 39,9 41,9 39,11 41,11 29,10 57,37',m1:'12,3 23,9 45,3 12,19 23,19 45,27 34,42 45,42',m2:'12,8 34,8 57,8 12,26 23,26 57,19 34,37 45,37',a:'12,42 24,3 46,8 24,24 55,23',s:'4,20 45,19 35,41 17,42',e:'12,37 33,20 56,37 17,38 40,12',h:'5,42 3,8 46,26 33,42 24,37',H:'17,39 40,10',A:'17,40',t:'2,2 35,9 57,2 13,18 22,27 44,27 13,36 35,36 57,43 15,37 38,8',y:'2,43 13,9 22,2 44,9 2,18 35,18 57,18 22,36 44,36 20,42 50,14 7,14',
   mw:'9,22 28,5 51,23 29,40',cl:'8,6 50,6 28,22 51,40'}})}
/* v45: the presses */
LV[1].put.WU='27,21';LV[2].put.WU='33,42';
/* the state a floor starts with */
const newCH=n=>({seen:new Uint8Array(LV[n].w*LV[n].h),got:new Set(),unl:new Set(),sec:new Set(),dead:new Set(),keys:{},brk:new Set(),pz:new Set(),lit:new Set(),jb:new Set()});
/* saves from when all floors shared one sewer: that map is gone, the key and whoever stood in it are not */
function sewOld(s){const o=s.ch[3];s={...s,ch:s.ch.slice()};if(!o)return s;s.ch[3]=null;s.inv={...s.inv,skey:1};if(s.lv==3){const j=SWL[o.j]!=null?o.j:0;s.lv=SWL[j];s.via='sew'+j;s.ch[s.lv]={seen:'0'.repeat(LV[s.lv].w*LV[s.lv].h),got:[],unl:[],sec:[],dead:[],keys:{}}}return s}
let SWJ=0,SWK=null,DK=0,DKT=0,CRC=[],CRK={};
const hsh=e=>(((e.x|0)*7+(e.y|0)*13)%20)/20;
/* the room something belongs to; a spot in a doorway counts for the room beside it */
const safeAt=(x,y)=>{if(M.sewer||!RID)return false;const r=RID[(y|0)*M.w+(x|0)];return r>=0&&!!M.rooms[r][6]};
/* ---------- v35: the water film. a room that still has foes keeps a sheet of water in its doorways. you can look through it,
   but nothing goes through either way, so a fight only happens inside ---------- */
let FR=new Set(),FCL=[],FMT=0,RPL=[];
const BODY=.23;
/* is the diver wholly inside room r, clear of the doorway? */
const inR=(r,x=P.x,y=P.y)=>{if(r<0||RID[(y|0)*M.w+(x|0)]!=r)return false;const[a,b,w,h]=M.rooms[r];return x>=a+BODY&&x<=a+w-BODY&&y>=b+BODY&&y<=b+h-BODY};
const fenced=e=>!!e.E&&!M.sewer&&e.home>=0&&FR.has(e.home)&&!inR(e.home);
function filmTick(dt){for(const q of RPL)q.t+=dt;if(RPL.length)RPL=RPL.filter(q=>q.t<.9);if((FMT-=dt)>0)return;FMT=.12;FR=new Set();FCL=[];if(M.sewer||!RID||mode=="title"||!CH[lv])return;const w=M.w,has=new Set();
 for(const e of ents)if(e.E&&e.hp>0&&!e.gone&&!e.ill&&e.st!='dead'){const r=RID[(e.y|0)*w+(e.x|0)];if(r>=0)has.add(r)}
 if(SEAL.on)has.delete(SEAL.r);if(AR&&AR.on)has.delete(AR.room);if(!has.size)return;
 const cs=[];for(const c in door)if(L[c]>9&&L[c]<14)cs.push(+c);for(const q of M.sc||[])for(const c of scC(q))if(!L[c])cs.push(c);if(M.put.CR)for(const[u,v]of cells(M.put.CR))if(!L[v*w+u])cs.push(v*w+u);if(M.hw&&!L[M.hw[1]*w+M.hw[0]])cs.push(M.hw[1]*w+M.hw[0]);
 for(const c of cs)for(const[d,nx,ny]of[[1,1,0],[-1,-1,0],[w,0,1],[-w,0,-1]]){const r=RID[c+d];if(r>=0&&has.has(r)&&!L[c+d]){FR.add(r);const u=c%w,v=c/w|0;FCL.push({c,r,nx,ny,x:u+.5+nx*.5,y:v+.5+ny*.5})}}}
/* how far a shot of yours gets before a film stops it */
function filmD(dx,dy,bd){if(!FR.size)return bd;const n=Math.min(40,bd),w=M.w;for(let t=0;t<n;t+=.06){const r=RID[((P.y+dy*t)|0)*w+((P.x+dx*t)|0)];if(r>=0&&FR.has(r)&&!inR(r))return t}return bd}
function ripple(x,y,z=.5,q=0){let b=null,bd=1.2;for(const f of FCL){const d=Math.hypot(f.x-x,f.y-y);if(d<bd){bd=d;b=f}}if(b){RPL.push({c:b.c,r:b.r,s:clamp((x-b.x)*-b.ny+(y-b.y)*b.nx,-.45,.45),z,t:0});if(RPL.length>14)RPL.shift()}
 burst(x,y,0xffe8f0a0,q?3:6,z,1.4);if(!q||R()<.4)sfx('drip',{x,y});if(!CH[lv].fl1&&!q){CH[lv].fl1=1;say('물막')}}
/* a flying shot that belongs to one side of a film ends at it */
function shotFilm(o){if(!FR.size)return false;const r=RID[(o.y|0)*M.w+(o.x|0)];if(o.rm===undefined){o.rm=o.mine?(FCL.find(f=>inR(f.r))||{r:-1}).r:r}
 if(r>=0&&FR.has(r)&&o.rm!=r&&!inR(r)||!o.mine&&o.rm>=0&&o.rm!=r&&FR.has(o.rm)&&!inR(o.rm)){ripple(o.x,o.y);return true}return false}
function drawFilm(f,C,hor,qx,qy,dx,dy,fog){const{nx,ny}=f,wx=C.x-f.x,wy=C.y-f.y,a0=wx*nx+wy*ny,s0=wx*-ny+wy*nx,rp=RPL.filter(q=>q.c==f.c&&q.r==f.r);
 for(let x=0;x<W;x++){const k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k,ra=rx*nx+ry*ny;if(a0*ra>=0)continue;const t=-a0/ra;if(t<.04||t>=zb[x]||t>24)continue;const s=s0+(rx*-ny+ry*nx)*t;if(s<=-.5||s>=.5)continue;
  const sc=FL/t,y0=hor-sc*.5,y1=hor+sc*.5,u=(s+.5)*40|0,vis=FOG[Math.min(2047,t*32|0)],ed=u<2||u>37?.2:0,a=Math.max(0,Math.ceil(y0)),b=Math.min(H,y1);
  for(let y=a;y<b;y++){const z=(y1-y-.5)/sc,v=z*40|0;let g=Math.sin(u*.55+Math.sin(v*.22+time*2.1)*1.5+time*.7)*Math.sin(v*.31+time*4.2+Math.sin(u*.7)*1.1);let al=ed+(v>37||v<1?.2:0)+(g>.72?.34:g>.4?.16:g>0?.06:0);
   for(const q of rp){const d=Math.hypot((u+.5)/40-.5-q.s,(v+.5)/40-q.z),e=Math.abs(d-q.t*.8);if(e<.035)al+=.6*(1-q.t/.9)}
   if(al>.85)al=.85;al*=vis;const i=y*W+x,p=buf[i],n=1-al,k0=.28,k1=.72*vis;buf[i]=(0xff000000|(((p>>>16&255)*k0+96*k1)*n+226*al)<<16|(((p>>>8&255)*k0+92*k1)*n+232*al)<<8|(((p&255)*k0+26*k1)*n+96*al))>>>0}}}
function homeOf(x,y){const w=M.w,u=x|0,v=y|0;let r=RID[v*w+u];if(r>=0)return r;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){r=RID[(v+b)*w+u+a];if(r>=0&&!(M.rooms[r]||[])[6])return r}return -1}
/* whatever moved it, a leap, a dodge, a blast, it stays at home. the sewer has no such borders */
function keepIn(e){if(M.sewer||e.home==null||e.home<0)return;const c=(e.y|0)*M.w+(e.x|0);if(RID[c]==e.home){e.ox=e.x;e.oy=e.y;return}if(e.ox!=null&&!solid(e.ox,e.oy)){e.x=e.ox;e.y=e.oy;if(e.st=='leap')e.t=9;e.dg=0}}
function foe(e,sum){let k=e.k;const th=TH[M&&M.sewer?SWJ:lv]||TH[0];
 if(!sum&&M&&M.sewer&&SWK&&!EN[k].boss)k=SWK[((e.x|0)+(e.y|0))%SWK.length];else if(!(M&&M.sewer)&&th.sub&&th.sub[k])k=th.sub[k];
 const E0=EN[k];const big=E0.main||E0.sec||k=='W';let hp=E0.hp*(big?BHP[lv]||1:th.hp),dm=big?1+(BHP[lv]-1||0)*.5:th.dm;e.k=k;e.tier=tierOf(k);{const q=!(M&&M.sewer)&&!sum&&BXH[lv];if(q&&q[k])hp=q[k]}
 if(th.mut&&!sum&&!E0.boss&&'cvlqpnj'.includes(k)&&hsh(e)<th.mut){e.mut=1;hp*=1.3;dm*=1.15}
 if(sum){e.sum=1;hp*=.7}
 if(HC)hp*=k=='ht'?1.03:big||E0.boss?1.08:1.25;/* the last fight is long: its shots, not its bulk, decide it */if(HC&&k=='ht')dm*=.8;
 e.E=dm==1&&!e.mut?E0:{...E0,dmg:E0.dmg*dm,n:(e.mut?'변이 ':'')+E0.n};e.hp=e.mx=hp;if(RID&&e.home==null&&!M.sewer)e.home=homeOf(e.x,e.y);e.h=E0.h*(e.mut?1.1:1)*(1+.03*e.tier);e.r=E0.r;return e}
function furnish(i,m,a){const w=m.w,ex=new Set(),mk2=(x,y)=>{for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)ex.add((y+v)*w+x+u)},bossR=new Set(),cl=t=>t.split(' ').map(q=>q.split(',').map(Number));
 const ex0=new Set();for(const k in m.put)for(const[x,y]of cl(m.put[k])){ex0.add(y*w+x);if(/^(D|R|B|S|M|GT|ED|CR|RB|O|Z|U|X|K|K2|G|DS|SW|N|@)$/.test(k))for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)ex0.add((y+v)*w+x+u)}
 for(const k in m.put)for(const[x,y]of cl(m.put[k])){mk2(x,y);if(EN[k]&&EN[k].boss||k=='W')m.rooms.forEach((r,n)=>{if(x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3])bossR.add(n)})}
 if(m.gear)for(const t of m.gear.split(' ')){const q=t.split(',');mk2(+q[0],+q[1])}
 m.rooms.forEach((r,n)=>{const[x,y,rw,rh,t,f,cp]=r;if(cp||rw<5||rh<5||(m.nof&&m.nof.includes(n))||(m.arena&&m.arena.room==n))return;
  const X0=x+1,Y0=y+1,X1=x+rw-2,Y1=y+rh-2,iw=X1-X0+1,ih=Y1-Y0+1,cs=[],P2=(u,v,tt)=>{if(u>=X0&&u<=X1&&v>=Y0&&v<=Y1)cs.push([u,v,tt])};
  let pat=bossR.has(n)?0:(i*7+n*5+(n>>2))%9;if(!bossR.has(n)){if(rw>=7&&rh>=6&&(n+i)%2==1)pat=8;else if(rw>=7&&rh>=5&&(n+i)%3==0)pat=7;else if(pat>6)pat=(n+i)%6}const T1=t,T2=[4,5,3][n%3];
  if(pat==1&&(iw<6||ih<3))pat=0;if(pat==2&&iw<7)pat=3;if(pat==3&&(ih<3||iw<5))pat=0;if(pat==4&&(iw<6||ih<5))pat=6;if(pat==6&&(iw<5||ih<4))pat=0;
  if(pat==0){for(let v=Y0+1;v<Y1;v+=3)for(let u=X0+1;u<X1;u+=3)P2(u,v,T2);if(!cs.length)P2(x+(rw>>1),y+(rh>>1),T2)}
  else if(pat==1){const bw=Math.min(iw-4,6),bh=Math.min(ih-2,4),u0=X0+((iw-bw)>>1),v0=Y0+((ih-bh)>>1);for(let v=v0;v<v0+Math.max(1,bh);v++)for(let u=u0;u<u0+bw;u++)P2(u,v,T1)}
  else if(pat==2){[X0+(iw/3|0),X0+(2*iw/3|0)].forEach((u,k)=>{const g=k?Y0:Y1-1;for(let v=Y0;v<=Y1;v++)if(v!=g&&v!=g+1)P2(u,v,T1)})}
  else if(pat==3){const v=Y0+(ih>>1),c=X0+(iw>>1);for(let u=X0+1;u<X1;u++)if(Math.abs(u-c)>1)P2(u,v,T1)}
  else if(pat==4){const u0=X0+1,u1=X1-1,v0=Y0+1,v1=Y1-1,cu=(u0+u1)>>1,cv=(v0+v1)>>1;for(let u=u0;u<=u1;u++)for(const v of[v0,v1])if(u!=cu)P2(u,v,T1);for(let v=v0+1;v<v1;v++)for(const u of[u0,u1])if(v!=cv)P2(u,v,T1)}
  else if(pat==5){for(let v=Y0+1;v<Y1;v+=2)for(let u=X0+1;u<X1;u+=2)if((((u-X0-1)+(v-Y0-1))>>1)%2==0)P2(u,v,T2)}
  else if(pat==7||pat==8){const pil=(u,v,pw,ph)=>{const g=[];for(let q=v;q<v+ph;q++)for(let p=u;p<u+pw;p++){const L0=p==u,R0=p==u+pw-1,T0=q==v,B0=q==v+ph-1;g.push([p,q,pw>1&&ph>1&&T0&&L0?27:pw>1&&ph>1&&T0&&R0?26:pw>1&&ph>1&&B0&&L0?25:pw>1&&ph>1&&B0&&R0?24:1])}if(g.every(([p,q])=>p>=X0&&p<=X1&&q>=Y0&&q<=Y1&&!ex0.has(q*w+p)&&!a[q*w+p]))for(const c of g)cs.push([...c,1])};
   if(pat==7){const pw=Math.max(2,Math.min(4,iw-4)),ph=Math.max(2,Math.min(3,ih-2));pil(X0+((iw-pw)>>1),Y0+((ih-ph)>>1),pw,ph)}
   else{const SH=[[2,2],[3,2],[3,3],[2,3]];let k=n;for(let v=Y0+1;v+1<Y1;v+=4)for(let u=X0+1;u+1<X1;u+=5){const[pw,ph]=SH[k++%4];if(u+pw-1<X1&&v+ph-1<Y1)pil(u,v,pw,ph);else pil(u,v,2,2)}}}
  else{for(const[cx,cy,sx,sy]of[[X0,Y0,1,1],[X1,Y0,-1,1],[X0,Y1,1,-1],[X1,Y1,-1,-1]]){P2(cx+sx,cy+sy,T1);P2(cx+2*sx,cy+sy,T1);P2(cx+sx,cy+2*sy,T1)}}
  const put=[];for(const[u,v,tt,gd]of cs){const c=v*w+u;if(gd?a[c]:(ex.has(c)||a[c]))continue;a[c]=tt;put.push(c)}if(!put.length)return;
  let tot=0,st=-1;for(let v=y;v<y+rh;v++)for(let u=x;u<x+rw;u++)if(!a[v*w+u]){tot++;if(st<0)st=v*w+u}
  const sn=new Set([st]),q=[st];while(q.length){const c=q.pop();for(const d of[1,-1,w,-w]){const nn=c+d,u=nn%w,v=nn/w|0;if(u<x||u>=x+rw||v<y||v>=y+rh||a[nn]||sn.has(nn))continue;sn.add(nn);q.push(nn)}}
  if(sn.size!=tot)for(const c of put)a[c]=0})}
function keepOld(CH){CH.forEach((C,i)=>{const m=LV[i];if(!C||m.n0==null)return;const ok=new Uint8Array(m.w*m.h);m.rooms.slice(0,m.n0).forEach(([x,y,a,b])=>{for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++)ok[v*m.w+u]=1});const f=c=>ok[c],fi=q=>ok[+q.slice(q.lastIndexOf(':')+1)];C.seen=C.seen.map((v,c)=>v&&ok[c]?1:0);for(const k of['unl','sec','brk'])C[k]=new Set([...C[k]].filter(f));for(const k of['got','dead'])C[k]=new Set([...C[k]].filter(fi));for(const k of['lit','jb'])C[k]=new Set([...(C[k]||[])].filter(n=>n<m.n0))})}
function mig(CH,sv){const od=sv?[[58,43],[62,41],[60,42],[47,27]]:[[44,43],[46,41],[45,42],[47,27]];CH.forEach((C,i)=>{if(!C||!od[i])return;const[ow,oh]=od[i],nw=LV[i].w;if(C.seen.length!=ow*oh&&C.seen.length!=nw*LV[i].h)return;const f=c=>(c/ow|0)*nw+c%ow,fi=id=>{const j=id.lastIndexOf(':');return id.slice(0,j+1)+f(+id.slice(j+1))},S2=(q,g)=>new Set([...(q||[])].map(g));const sn=new Uint8Array(nw*LV[i].h);C.seen.forEach((v,c)=>{if(v)sn[f(c)]=1});C.seen=sn;for(const k of['unl','sec','brk'])C[k]=S2(C[k],f);for(const k of['got','dead'])C[k]=S2(C[k],fi);C.pz=S2(C.pz,q=>/:/.test(q)?fi(q):q)})}


let INV={own:{},eq:[],mat:{m1:0,m2:0,m3:0}},GBENCH=0;
const GEAR={lens:{n:'조준 렌즈',v:[.12,.22,.34],d:l=>`총 피해 +${[12,22,34][l]}%`,p:'m2',s:'m1'},armor:{n:'압력 장갑판',v:[.1,.16,.24],d:l=>`받는 피해 -${[10,16,24][l]}%`,p:'m1',s:'m2'},
 wrench:{n:'강화 렌치 헤드',v:[.25,.45,.7],d:l=>`근접 피해 +${[25,45,70][l]}%`,p:'m1',s:'m2'},magnet:{n:'부산물 자석',v:[.3,.55,.8],d:l=>`부산물 +${[30,55,80][l]}%`,p:'m2',s:'m1'},
 reload:{n:'빠른 장전기',v:[.18,.3,.42],d:l=>`재장전 시간 -${[18,30,42][l]}%`,p:'m1',s:'m2'},fin:{n:'추진 핀',v:[.08,.14,.2],d:l=>`이동 속도 +${[8,14,20][l]}%`,p:'m2',s:'m1'},
 mag:{n:'확장 탄창',v:[.25,.5,.75],d:l=>`탄창 +${[25,50,75][l]}%`,p:'m1',s:'m2'},oxygen:{n:'산소 재순환기',v:[10,20,30],d:l=>`최대 체력 +${[10,20,30][l]}`,p:'m2',s:'m1'},
 absorb:{n:'흡수 필터',v:[4,8,12],d:l=>`근접 처치 체력 +${[4,8,12][l]}`,p:'m2',s:'m1'},thorn:{n:'가시 갑옷',v:[8,14,20],d:l=>`반사 피해 ${[8,14,20][l]}`,p:'m1',s:'m2'},scav:{n:'탄약 회수기',v:[.2,.35,.5],d:l=>`탄창 드랍 +${[20,35,50][l]}%`,p:'m1',s:'m2'},
 lure:{n:'야간 투시경',v:[.15,.3,.45],d:l=>`시야 밝기 +${[15,30,45][l]}%`,p:'m2',s:'m1'},ripper:{n:'톱니 날',v:[.1,.17,.25],d:l=>`비틀거림 +${[10,17,25][l]}%p`,p:'m1',s:'m1'},
 cutter:{n:'과충전 코일',v:[.25,.45,.7],d:l=>`절단기 범위 +${[25,45,70][l]}%`,p:'m2',s:'m2'},heart:{n:'심장 펌프',v:[1,1.6,2.4],d:l=>`위기 시 초당 +${[1,1.6,2.4][l]}`,p:'m2',s:'m1'},
 harp:{n:'작살 가속기',v:[.15,.28,.4],d:l=>`쌍작살포 피해 +${[15,28,40][l]}%`,p:'m1',s:'m2'},
 vamp:{n:'흡혈 탄두',v:[2,3,5],d:l=>`총 처치 체력 +${[2,3,5][l]}`,p:'m2',s:'m1'},crit:{n:'약점 분석기',v:[.4,.7,1],d:l=>`비틀 적 피해 +${[40,70,100][l]}%`,p:'m1',s:'m2'},echo:{n:'음파 탐지기',v:[8,11,15],d:l=>`적 탐지 ${[8,11,15][l]}칸`,p:'m2',s:'m1'},
 twin:{n:'쌍둥이 방아쇠',v:[.15,.25,.35],d:l=>`탄 소모 없음 ${[15,25,35][l]}%`,p:'m1',s:'m2'},ballast:{n:'밸러스트',v:[.6,1.2,2],d:l=>`갈고리 피해 +${[60,120,200][l]}%`,p:'m1',s:'m2'},phantom:{n:'잔상 막',v:[.12,.18,.25],d:l=>`회피 ${[12,18,25][l]}%`,p:'m2',s:'m1'},berserk:{n:'광폭 심장',v:[.2,.35,.5],d:l=>`위기 시 피해 +${[20,35,50][l]}%`,p:'m1',s:'m2'},colossus:{n:'거신의 심장',v:[15,25,35],d:l=>`최대 체력 +${[15,25,35][l]}`,p:'m1',s:'m2'},
 coil:{n:'반응 코일',v:[.15,.3,.45],d:l=>`무적 +${[.15,.3,.45][l]}초`,p:'m1',s:'m2'}};
/* ---------- v28: five more pieces of gear ---------- */
Object.assign(GEAR,{autol:{n:'자동 급탄기',v:[4,3,2],d:l=>`보관 총 장전 ${[4,3,2][l]}초`,p:'m1',s:'m2'},bubble:{n:'기포 방패',v:[16,12,8],d:l=>`피해 1회 무효 · ${[16,12,8][l]}초`,p:'m2',s:'m1'},buoy:{n:'구명 부표',v:[10,18,28],d:l=>`치명상 생존 체력 ${[10,18,28][l]} · 캡슐 충전`,p:'m2',s:'m1'},blast:{n:'수압 방출기',v:[20,32,45],d:l=>`근접 처치 충격파 ${[20,32,45][l]}`,p:'m1',s:'m2'},brine:{n:'염수 탄두',v:[.2,.3,.4],d:l=>`총 명중 감속 ${[20,30,40][l]}%`,p:'m1',s:'m2'}});
for(const[i,g]of[[0,'21,28,autol'],[1,'26,24,bubble'],[2,'61,41,buoy'],[4,'20,54,blast 2,61,brine']])LV[i].gear+=' '+g;
function gearTick(dt){const a=gb('autol');if(a){P.alt=(P.alt||0)+dt;if(P.alt>=a){P.alt=0;for(let i=1;i<4;i++)if(P.own[i]&&i!=P.w&&P.mag[i]<MAG[i]&&P.am[AK[i]]>0){P.mag[i]++;P.am[AK[i]]--}}}
 const b=gb('bubble');if(b&&(P.bub||0)<1){P.bub=(P.bub||0)+dt/b;if(P.bub>=1){P.bub=1;sfx('drip')}}else if(!b)P.bub=0}
function blastWave(e){const d=gb('blast');parts.push({x:e.x,y:e.y,boom:1.5,l:.35,m:.35,vx:0,vy:0,z:.1,vz:0});burst(e.x,e.y,0xffffe8b0,26,.4,4.5);sfx('slam',e);P.shk=Math.max(P.shk,.5);for(const o of[...ents])if(o!=e&&o.E&&o.hp>0&&!o.gone&&!o.ill&&o.st!='dead'){const q=Math.hypot(o.x-e.x,o.y-e.y);if(q<2.4&&sees(e,o)){hurtE(o,d);if(!o.E.boss&&o.k!='W'&&q>.01)move(o,(o.x-e.x)/q*.5,(o.y-e.y)/q*.5,.3)}}}
function bubbleDraw(){if(HZ.length)hzFeet();if(!(P.bub>=1)||!gb('bubble'))return;cx.globalAlpha=.35+.12*Math.sin(time*3);cx.fillStyle='#8ff0e4';const m=5,l=Math.round(W*.07);for(const[a,b,s,t]of[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]])for(let i=0;i<l;i+=2){const q=Math.round(l*.5*(1-Math.sqrt(1-(1-i/l)**2)));cx.fillRect(a+s*i,b+t*q,2,2);cx.fillRect(a+s*q,b+t*i,2,2)}cx.globalAlpha=1}
const CRAFT=[['리벳 탄창 ×2','리벳 +24',{m1:2},()=>P.am.a<MAX.a&&(P.am.a=Math.min(MAX.a,P.am.a+24),1)],['작살 묶음','작살 +8',{m1:3,m2:1},()=>P.am.s<MAX.s&&(P.am.s=Math.min(MAX.s,P.am.s+8),1)],['전지 팩','전지 +16',{m2:3},()=>P.am.e<MAX.e&&(P.am.e=Math.min(MAX.e,P.am.e+16),1)],['구급 상자','체력 +25',{m2:2,m1:1},()=>P.hp<HPM&&heal(25)],['잠수 장갑판','방호 +25',{m1:3},()=>P.ar<50&&(P.ar=Math.min(50,P.ar+25),1)],['결정 정제','심해 결정 +1',{m1:4,m2:4},()=>(INV.mat.m3++,1)]];
const MATS=[['m1','키틴 조각','#c9523a'],['m2','발광액','#5fd8cc'],['m3','심해 결정','#b880ff']];
/* hardcore: gear keeps this share of its worth. healing gear is cut by heal() itself, timers get longer, eyes and ears stay */
const HH=.5,HGR=new Set(['oxygen','colossus','buoy','thorn','blast','echo','absorb','vamp']);
const gm=()=>HC?.6:.75,gmul=id=>id=='lure'?1:id=='autol'||id=='bubble'?1/gm():id=='absorb'||id=='vamp'?.75:id=='heart'?HC?.4:.75:id=='echo'?.8:gm();
const hg=(id,v)=>v?id=='vamp'?Math.floor(v*.75):HGR.has(id)?Math.max(1,Math.round(v*gmul(id))):v*gmul(id):v;
const hl=n=>HC?Math.max(1,Math.round(n*HH)):n;
for(const id in GEAR){const g=GEAR[id],d=g.d;if(g.fu)continue;g.d=l=>id=='lure'?d(l):d(l).replace(/\d+(\.\d+)?(?![\d.]*회)/g,n=>id=='absorb'||id=='vamp'?hl(hg(id,+n)):HGR.has(id)?hg(id,+n):+(n*gmul(id)).toFixed(id=='heart'||n.includes('.')?2:id=='autol'||id=='bubble'?1:0))}
function gb(id){const l=INV.eq.includes(id)?INV.own[id]:null;let v=l==null?0:GEAR[id].v[l];for(const q of INV.eq){const f=GEAR[q]&&GEAR[q].fx;if(f&&f[id])v+=f[id]}return hg(id,v)}
function applyGear(cl=1){HPM=50+2*(lvl()-1)+gb('oxygen')+gb('colossus');BR=cfg.bri/100*(1+gb('lure'));MAG=MAGB.map(m=>Math.round(m*(1+gb('mag'))));RT=RTB.map(t=>t*(1-gb('reload')));if(cl&&P&&P.mag){P.hp=Math.min(P.hp,HPM);for(let i=1;i<4;i++)P.mag[i]=Math.min(P.mag[i],MAG[i])}}
function addGear(id,quiet){if(INV.own[id]!=null)return;$('banner').style.setProperty('--gi',`url(${ICON[id]})`);INV.own[id]=0;if(INV.eq.length<(INV.slots||5))INV.eq.push(id);applyGear();sfx('key');if(!quiet)banner(GEAR[id].n,GEAR[id].d(0)+'',1)}
const cost=id=>{const g=GEAR[id],l=INV.own[id],c={};const add=(k,n)=>c[k]=(c[k]||0)+n;if(l==0){add(g.p,4);add(g.s,2)}else{add(g.p,6);add(g.s,4);add('m3',2)}return c};
const costHtml=c=>Object.entries(c).map(([k,n])=>`<span class="ci"><img class="mi" src="${ICON[k]}" alt="">${MATS.find(m=>m[0]==k)[1]} ${n}</span>`).join(' ');
const can=c=>Object.entries(c).every(([k,n])=>INV.mat[k]>=n),costTxt=c=>Object.entries(c).map(([k,n])=>MATS.find(m=>m[0]==k)[1]+' '+n).join(' · ');
const mat=(k,e)=>({k,x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),item:1,h:.3});
function matDrop(e,ml){const t={c:'m1',q:'m1',v:'m1',l:'m2',j:'m2',p:'m2'}[e.k]||(R()<.5?'m1':'m2');let n=ml?2:R()<.65?1:0;if(R()<gb('magnet'))n++;for(let i=0;i<n;i++)ents.push(mat(t,e));if(R()<(e.k=='q'||e.k=='n'?.3:.08)+(ml?.1:0))ents.push(mat('m3',e))}
let HC=false,SEAL={on:0},MD={},AR=null,CH=[],SNAP=null,deaths=0,playT=0,curRoom=-1,RID,bT=0;
let L,G,M,block,door,seen,lm,LW,bfs,ents=[],shots=[],parts=[],P,lv=0,diff=1,mode='title',stats,time=0,check=null,bossE=null;
const LS=6;
const cells=s=>s.split(' ').map(a=>a.split(',').map(Number));
function load(i,title,via){if(!title)scMend(i);
 lv=i;M=LV[i];MD={};FMT=0;FR=new Set();FCL=[];RPL=[];if(FB){FB=null;undeaf();fbDraw()}HZ=[];RF=[];SEAL={on:0};LIFT={};LN=0;HK=null;if(P)P.yk=null;CRC=[];CRK={};RBC=[];GTC=[];VGC=[];PGC=[];VLN=0;gateTex();DK=DKT=0;if(M.sewer){SWJ=M.fl;SWK=SWF[SWJ]}const{w,h}=M,C=title?null:CH[i];L=new Uint8Array(w*h).fill(1);G={f:new Uint8Array(w*h)};block=new Uint8Array(w*h);seen=C?C.seen:new Uint8Array(w*h);RID=new Int8Array(w*h).fill(-1);setRoom(-1);door={};ents=[];shots=[];parts=[];bossE=null;stats={k:0,kt:0,s:0,st:0,t:0};
 for(const[x,y,a,b,t]of M.rooms)for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++)L[v*w+u]=t;
 M.rooms.forEach(([x,y,a,b,t,f],n)=>{for(let v=y;v<y+b;v++)for(let u=x;u<x+a;u++){L[v*w+u]=0;G.f[v*w+u]=f;RID[v*w+u]=n}})
 furnish(i,M,L);bossGate(i,M,L,!title&&bgOpen(i));
 for(const t in M.deco)for(const[x,y]of cells(M.deco[t]))if(L[y*w+x])L[y*w+x]=+t;
 const lamps=[];
 const ALIAS={K2:'K',T:'t',Y:'y',Y2:'y',C2:'c',L2:'l',J2:'j',X3:'m3'},LOOT='HaseAh';for(const k0 in M.put){let ix=0,iq=0,oc=0,mi=0,ix2=0;for(const[x,y]of cells(M.put[k0])){const k=k0=='I2'?LOOT[iq++%LOOT.length]:ALIAS[k0]||k0,c=y*w+x;if('hHa'.includes(k)&&ix++%2&&diff)continue;
  if(k=='M'){MD[c]=M.vault[mi++];if(C&&C.unl.has(c)){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else L[c]=17}
  else if(k.length==1&&'DRBS'.includes(k)){if(k=='S'){stats.st++}L[c]={D:10,R:11,B:12,S:13}[k];door[c]={o:0,go:0,t:0,x,y,lock:k=='R'?'r':k=='B'?'k':'',s:k=='S',tx:k=='S'?(L[c-1]||L[c-w]):0};if(C&&C.unl.has(c))door[c].lock='';if(C&&C.sec.has(c)){door[c].o=1;door[c].go=1}}
  else if(k=='CR'){stats.st++;if(C&&C.brk.has(c))L[c]=0;else{L[c]=19;CRC.push(c)}}else if(k=='RB'){if(C&&C.brk.has(c))L[c]=0;else{L[c]=23;RBC.push(c)}}else if(k=='GT'){if(C&&C.pz.has('SW')){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else{L[c]=20;GTC.push(c)}}else if(k=='ED'){if(C&&C.pz.has('ED:'+c)){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else L[c]=21}
  else if(k=='TG'){if(C&&C.pz.has('TG')){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else L[c]=28;lamps.push([x+.5,y-1.2,[1.1,.85,.45]])}else if(k=='VG'||k=='PG'){if(C&&C.pz.has(k=='VG'?'VL':'PL')){L[c]=10;door[c]={o:0,go:0,t:0,x,y,lock:'',s:false,tx:0}}else{L[c]=k=='VG'?29:30;(k=='VG'?VGC:PGC).push(c)}}
  else if(k=='X')L[c]=9;
  else if(k=='@'){if(P){P.x=x+.5;P.y=y+.5}}
  else{const e={k,x:x+.5,y:y+.5,id:k+':'+c};
   if(k=='SW'){block[c]=1;e.solid=1;e.sw=1;e.hp=1e9;e.r=.3;e.h=.72;if(C&&C.pz.has('SW'))e.k='SW1'}else if(k=='VL'){block[c]=1;e.solid=1;e.vl=ix2=(ix2||0)+1;e.on=C&&C.pz.has('VL')?1:0;e.k='VL'+e.vl+(e.on?'o':'');e.hp=1e9;e.r=.3;e.h=.86;lamps.push([x+.5,y+.5,[.9,.7,.4]])}else if(k=='PL'){e.pl=1;e.h=.2;if(C&&C.pz.has('PL')){e.k='PL1';e.h=.7;block[c]=1}lamps.push([x+.5,y+.5,[1,.8,.35]])}else if(k=='BL'||k=='HS'){block[c]=1;e.solid=1;e.lev=k;e.hp=1e9;e.r=.3;e.h=.74;if(C&&(k=='HS'?C.pz.has('HS'):M.sc.some(q=>q[2]==2&&C.pz.has('SC:'+(q[1]*w+q[0])))))e.k=k+'1';if(C&&C.pz.has(k=='HS'?'HP':'BP'))e.k=k+'1'}else if(k=='PZ'){block[c]=1;e.solid=1;e.h=1.1;lamps.push([x+.5,y+.5,[1,.85,.5]])}else if(k=='TL'){block[c]=1;e.solid=1;e.h=.99;lamps.push([x+.5,y+.5,[.6,.5,.3]])}
   else if(k=='DS'){block[c]=1;e.solid=1;e.disp=1;e.h=.95;const op=[c+1,c-1,c+w,c-w].find(n=>!L[n]);e.sp=[op%w+.5,(op/w|0)+.5];lamps.push([x+.5,y+.5,[1,.6,.25]])}
   else if(k=='WU'){block[c]=1;e.solid=1;e.press=1;e.h=.98;lamps.push([x+.5,y+.9,[1.4,.75,.25]])}
   else if(k=='FU'){block[c]=1;e.solid=1;e.fuse=1;e.h=.99;lamps.push([x+.5,y+.9,[1,.6,1.35]])}
   else if(k=='G'){block[c]=1;e.solid=1;e.bench=1;e.h=.72;lamps.push([x+.5,y+.5,[1,.7,.35]])}
   else if(k=='K'){block[c]=1;e.solid=1;e.cp=1;e.h=.98;lamps.push([x+.5,y+.5,[.3,1,.95]]);capMount(e,c)}
   else if(k=='Z'||k=='U'||k=='O'){block[c]=1;e.solid=1;e.lad=k;e.h=k=='U'?.98:k=='O'?.86:.82;if(k=='O'){e.oi=oc++;for(const[d,ox,oy]of[[1,1,0],[-1,-1,0],[w,0,1],[-w,0,-1]])if(L[c+d]&&!(L[c+d]>9&&L[c+d]<14)){e.wq=[-ox,-oy,x+.5,y+.5];e.x+=ox*.38;e.y+=oy*.38;break}}lamps.push([x+.5,y+.5,k=='O'?[.45,1,.3]:[.35,.9,.85]])}
   else if(k=='N'){block[c]=1;e.solid=1;e.nest=1;e.h=.78;lamps.push([x+.5,y+.5,[.5,1,.35]])}
   else if(k=='t'||k=='y'){block[c]=1;e.solid=1;e.h=.98;lamps.push([x+.5,y+.5,k=='t'?[1.15,.62,.42]:[.4,.95,.95]])}
   else if(k=='b'){block[c]=1;e.hp=20;e.h=.62;e.r=.28}
   else if(EN[k]){if(title||(C&&C.dead.has(e.id)))continue;Object.assign(e,{E:EN[k],hp:EN[k].hp*[.8,1,1.25][diff],st:'idle',t:0,cd:R()*1.5,ph:R()*9,h:EN[k].h,r:EN[k].r});stats.kt++;foe(e);if(k=='W')bossE=e}
   else{if(C&&C.got.has(e.id)||k=='V'&&INV.slots>5||k=='GUN'&&P&&P.own[1]&&!title||k=='F'&&(title||kfDone()))continue;e.item=1;e.h=k=='2'||k=='3'?.34:.36}
   ents.push(e)}}}

 for(const q of M.sc||[]){const op=C&&C.pz.has('SC:'+(q[1]*w+q[0]));for(const c of scC(q))L[c]=op?0:[31,34,37][q[2]]}
 if(M.hw&&C&&C.pz.has('HS'))L[M.hw[1]*w+M.hw[0]]=0;
 bossRoom();if(!title){jbPlace(C);scPlace();scTick()}
 // baked coloured light
 if(M.gear&&!title)for(const t of M.gear.split(' ')){const[x,y,gid]=t.split(','),c=+y*w+ +x,id='Q:'+c;if(C&&C.got.has(id)||M.sewer&&INV.own[gid]!=null||M.sewer&&(INV.fz||[]).includes(gid))continue;ents.push({k:'Q',x:+x+.5,y:+y+.5,item:1,id,gid,h:.42})}
 {const q=M.bg&&M.bg.gate,z=mainPos(i);if(q){const g=q[q.length>>1],f=M.bg.free.map(c=>c).concat([[g[0],g[1]-1]]);const s=[[0,-1],[0,1]].map(o=>[g[0]+o[0],g[1]+o[1]]).filter(c=>!L[c[1]*w+c[0]]);for(const c of s)lamps.push([c[0]+.5,c[1]+.5,[1.1,.4,.3]])}if(z&&!M.sewer&&!title){const n=RID[(z[1]|0)*w+(z[0]|0)],r=M.rooms[n];if(r)for(const c in door){const D=door[c],u=D.x,v=D.y;if(L[c]!=10||u<r[0]-1||u>r[0]+r[2]||v<r[1]-1||v>r[1]+r[3])continue;for(const o of[1,-1,w,-w])if(!L[+c+o])lamps.push([(+c+o)%w+.5,((+c+o)/w|0)+.5,[1,.3,.22]])}}}
 LW=w*LS;lm=new Float32Array(LW*h*LS*3);
 for(let o=0;o<lm.length;o+=3){lm[o]=M.amb[0];lm[o+1]=M.amb[1];lm[o+2]=M.amb[2]}
 WL=new Float32Array(LW*h*LS);for(const[a,c,q]of lamps)for(let y=Math.max(0,(c-6.5)*LS|0);y<Math.min(h*LS,(c+6.5)*LS);y++)for(let x=Math.max(0,(a-6.5)*LS|0);x<Math.min(LW,(a+6.5)*LS);x++){const u=(x+.5)/LS,v=(y+.5)/LS,t=L[(v|0)*w+(u|0)];if(t&&t<10)continue;const dx=u-a,dy=v-c,d=dx*dx+dy*dy;const vis=d<42?lampVis(u,v,a,c):0;if(vis<1&&d<26&&RID[(v|0)*w+(u|0)]>=0&&RID[(v|0)*w+(u|0)]==RID[(c|0)*w+(a|0)]){const z=y*LW+x,k=.5*(1-d/26)*(1-vis);if(k>WL[z])WL[z]=k}if(vis){const s=1.5/(1+d*.45)*(1-d/42)*vis,o=(y*LW+x)*3;lm[o]+=q[0]*s;lm[o+1]+=q[1]*s;lm[o+2]+=q[2]*s}}
 wsAll();lmB=lm.slice();lit=[];if(!title&&C){if(!C.jb)C.jb=new Set();ROOMF=roomsWithFoes();for(const n of C.lit)lightRoom(n,.35);for(const n of C.jb)lightRoom(n,.6)}else ROOMF=new Set();AR=title||!M.arena?null:{...M.arena,on:0,wave:0,t:0,done:C&&C.arena};
 if(P&&!title&&via){const w2=M.w;let a=null;if(via=='up')a=ents.find(e=>e.lad=='Z');if(via=='sewo')a=ents.find(e=>e.lad=='O');else if(via&&String(via).startsWith('sew')){a=ents.find(e=>e.lad=='O')}
  if(via&&String(via).startsWith('cp')){const rr=+String(via).slice(2);a=ents.find(e=>e.cp&&RID[(e.y|0)*w2+(e.x|0)]==rr)||ents.find(e=>e.cp)}if(a){const c=(a.y|0)*w2+(a.x|0);const cq=a.cp&&a.cn!=null?capCell(a,a.cn):null;for(const n of cq?[(cq.y|0)*w2+(cq.x|0)]:[c+1,c-1,c+w2,c-w2])if(!L[n]&&!block[n]){P.x=n%w2+.5;P.y=(n/w2|0)+.5;P.a=Math.atan2(P.y-a.y,P.x-a.x);break}}
  else{const u=ents.find(e=>e.lad=='U');P.a=u?Math.atan2(P.y-u.y,P.x-u.x):i==2||!i?-PI/2:0}}
 bfs=new Int16Array(w*h);flood();if(P&&!title){const r0=RID[(P.y|0)*w+(P.x|0)];if(r0>=0){setRoom(r0);const[x,y,a,b]=M.rooms[r0];for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++)seen[v*w+u]=1}}}
function clear(a,b,c,d){const w=M.w,dx=c-a,dy=d-b,sx=dx<0?-1:1,sy=dy<0?-1:1,ax=Math.abs(1/(dx||1e-9)),ay=Math.abs(1/(dy||1e-9));let x=a|0,y=b|0,tx=(dx<0?a-x:x+1-a)*ax,ty=(dy<0?b-y:y+1-b)*ay,t0=0;
 for(let i=0;i<60;i++){const t1=Math.min(tx,ty,1),t=L[y*w+x];if(t){if(t<24||t>27)return false;const p=t0+1e-4,q=t1-1e-4;if(dsol(t,a+dx*p-x,b+dy*p-y)||dsol(t,a+dx*q-x,b+dy*q-y))return false}if(t1>=1)return true;t0=t1;if(tx<ty){tx+=ax;x+=sx}else{ty+=ay;y+=sy}}return false}
/* a light sample that falls inside the solid half of a slanted wall is taken just in front of it instead */
function litAt(u,v){const x=u|0,y=v|0,t=L[y*M.w+x];if(!(t>23&&t<28))return[u,v];const k=t==24||t==27,s=t==24||t==25?1:-1;/* unit normal towards the open side */const nx=.7071*(k?s:-s),ny=.7071*s,h=k?(u-x+v-y-1)*.7071*s:((v-y)-(u-x))*.7071*s;const g=.05-h;return g>0?[clamp(u+nx*g,x+.002,x+.998),clamp(v+ny*g,y+.002,y+.998)]:[u,v]}
/* a lamp has some width, so the edge of its shade is soft */
const LJ=[[0,0],[.17,.07],[-.07,.17],[-.17,-.07],[.07,-.17]],TJ=[[0,0],[.045,-.045],[-.045,.045],[-.045,-.045],[.045,.045]];
function lampVis(u,v,a,c){let n=0;for(let i=0;i<5;i++){const[p,q]=litAt(u+TJ[i][0],v+TJ[i][1]);if(clear(a+LJ[i][0],c+LJ[i][1],p,q))n++}return n/5}
function flood(){if(!P)return;bfs.fill(-1);const q=[(P.y|0)*M.w+(P.x|0)];P.cell=q[0];bfs[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i];for(const n of[c-1,c+1,c-M.w,c+M.w])if(bfs[n]<0&&!block[n]&&(!L[n]||door[n]&&!door[n].lock&&!door[n].bar&&(!door[n].s||door[n].o))){bfs[n]=bfs[c]+1;q.push(n)}}}
let lmB,lit=[];
const GL={x:[.9,.45,.15,2.6,.6],u:[.6,.9,.25,2.6,.6],p:[.7,.8,.25,2,.5],n:[.3,.8,.4,2.2,.6],v:[.6,.2,.6,1.6,.5],q:[.9,.4,.15,2.2,.5],c:[.5,.15,.05,1.5,.5],l:[.14,.55,.52,2.8,.86],j:[.6,.08,.18,2.2,.5],W:[.85,.15,.3,4,.55]},SL={o6:[1.2,.6,.2],o4:[1.4,.6,.4],o5:[1,1,.6],o1:[.4,1.3,1.2],o2:[1.3,.3,.5],o3:[1.5,.7,.3],arc:[.4,1.2,1.5]};
function lights(){for(const[a,b,w]of lit)for(let y=b[0];y<b[1];y++){const o=(y*LW+a[0])*3;lm.set(lmB.subarray(o,o+w*3),o)}lit=[];
 const q=[];for(const e of ents)if(e.E&&e.hp>0&&!e.ill&&!e.dig&&!(e.vis<.35)){const g=e.tier&&GL[e.k]?[...TGL[e.tier],GL[e.k][3],GL[e.k][4]]:GL[e.k],d=Math.hypot(e.x-P.x,e.y-P.y);if(d<13)q.push([e.x,e.y,g,g[3],(e.st=='wind'?1.7:1)*(.85+.15*Math.sin(time*9+e.ph*3)),d])}for(const o of shots)q.push([o.x,o.y,SL[o.o],2.4,1,Math.hypot(o.x-P.x,o.y-P.y)]);
 q.sort((a,b)=>a[5]-b[5]);for(const[x,y,c,rad,k]of q.slice(0,9)){const x0=Math.max(0,(x-rad)*LS|0),x1=Math.min(LW,(x+rad)*LS+1|0),y0=Math.max(0,(y-rad)*LS|0),y1=Math.min(M.h*LS,(y+rad)*LS+1|0);lit.push([[x0],[y0,y1],x1-x0]);
  for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++){const[a,b]=litAt((u+.5)/LS,(v+.5)/LS),d=Math.hypot(a-x,b-y),tl=L[(b|0)*M.w+(a|0)];if(d>=rad||tl&&(tl<24||tl>27)||!clear(x,y,a,b))continue;const f=k*(1-d/rad)**2,o=(v*LW+u)*3;lm[o]+=c[0]*f;lm[o+1]+=c[1]*f;lm[o+2]+=c[2]*f}}}
const halo=c=>mk(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,c+'88');g.addColorStop(.35,c+'2e');g.addColorStop(1,c+'00');box(x,g,0,0,64,64)}).c;
const HL={x:halo('#ff9a30'),u:halo('#c8ff40'),p:halo('#d8ff60'),n:halo('#7dff9a'),v:halo('#ff5ad8'),q:halo('#ffaa40'),c:halo('#ff5a24'),l:halo('#4fe0d4'),j:halo('#ff2f5c'),W:halo('#ff3f6a')},HP={x:[0,.48,.9],u:[0,.5,1.1],p:[0,.62,.7],n:[0,.84,.6],v:[.25,.55,.5],q:[0,.55,.8],c:[0,.58,.75],l:[.3,.86,.8],j:[0,.54,.9],W:[0,.6,1.5]};
Object.assign(GL,{i:[.75,.6,1.15,3.4,.7],f:[.3,.9,1.1,3.2,.7],m:[.4,.9,.7,2.2,.5],d:[1,.85,.45,3.6,.75],g:[1,.5,.2,2.8,.55],o:[.5,.8,.3,1.8,.45],w:[.9,.3,.25,2,.5]});
Object.assign(SL,{o7:[1.1,.9,1.5],o8:[.4,1.3,1.6],o9:[.9,1.3,.3],o10:[.6,1,1.4]});
Object.assign(HL,{i:halo('#c8a8ff'),f:halo('#7ff5ff'),m:halo('#9affe0'),d:halo('#ffe9a0'),g:halo('#ff9a40'),o:halo('#c8ff70'),w:halo('#ff5a4a'),fs:mk(64,64,x=>{const g=x.createRadialGradient(32,32,16,32,32,32);g.addColorStop(0,'#7ff5ff00');g.addColorStop(.7,'#7ff5ff55');g.addColorStop(.88,'#dfffffaa');g.addColorStop(1,'#7ff5ff00');box(x,g,0,0,64,64)}).c});
Object.assign(HP,{i:[0,.6,1.3],f:[0,.55,1.2],m:[0,.85,.7],d:[0,.9,.9],g:[0,.75,1.1],o:[0,.48,.7],w:[0,.55,.9]});
S.O=mk(64,64,x=>{ell(x,32,34,30,30,'#241a10');ell(x,32,34,27,27,'#7a5a34');ell(x,32,34,23,23,'#4a3420');ell(x,32,35,19,19,'#0a0806');ell(x,32,37,15,15,'#020302');for(let i=0;i<10;i++){const a=i/10*PI*2;ell(x,32+Math.cos(a)*25,34+Math.sin(a)*25,1.8,1.8,'#c9a45c')}
 for(let i=0;i<5;i++)box(x,'#5a8a3a',19+i*6,48,3,8+i%3*4);box(x,'#8a3a1a88',8,26,3,16);box(x,'#8a3a1a88',52,30,3,12);ell(x,32,58,16,4,'#3a5a24');ell(x,30,56,4,2,'#c8ff90')});
const lever=dn=>mk(48,64,x=>{box(x,'#1a1e20',14,20,20,44);box(x,'#3a4644',16,22,16,30);box(x,'#c99a55',14,58,20,6);for(let i=0;i<4;i++)box(x,i%2?'#1a1a10':'#e9bd6c',14+i*5,54,5,4);ell(x,24,30,5,5,dn?'#5aff8a':'#ff3a2a');ell(x,24,30,2,2,'#ffffff');
 x.save();x.translate(24,40);x.rotate(dn?2.3:-.8);box(x,'#8a9e98',-2,-22,4,22);ell(x,0,-22,5,5,'#c14a35');x.restore()});
S.SW=lever(0);S.SW1=lever(1);
S.DS=mk(64,64,x=>{box(x,'#1e2426',8,6,48,58);box(x,'#3a4644',10,8,44,20);for(let i=0;i<8;i++)poly(x,i%2?'#1a1a10':'#e9bd6c',8+i*6,58,14+i*6,58,10+i*6,64,4+i*6,64);box(x,'#0a0c0c',18,30,28,22);box(x,'#c14a35',18,30,28,3);
 ell(x,22,16,3,3,'#ffd060');ell(x,32,16,3,3,'#ff6a2a');ell(x,42,16,3,3,'#ffd060');for(let i=0;i<3;i++)box(x,'#5a6a68',12,40+i*5,4,2)});
T[19]=tex('#253534',x=>{plate(x);for(const[a,b,c,d,e,f]of[[30,0,26,20,34,34],[34,34,18,48,22,64],[34,34,52,44,48,64],[26,20,10,26,0,22]]){line(x,'#05100f',3,a,b,c,d,e,f);line(x,'#7affd8',1,a+1,b,c+1,d,e+1,f)}for(let i=0;i<9;i++)ell(x,22+((i*17)%24),8+((i*23)%50),1.4,1.4,'#dffff4')},380);
T[20]=tex('#0b0f10',x=>{for(let i=0;i<6;i++){box(x,'#3a3420',3+i*10.5,0,6,64);box(x,'#c9a45c',4+i*10.5,0,2,64)}for(const y of[8,52]){for(let i=0;i<8;i++)box(x,i%2?'#1a1a10':'#e9bd6c',i*8,y,8,6)}box(x,'#2a2a24',24,22,16,20);box(x,'#ff3a2a',30,26,4,12);box(x,'#ffd0c0',31,27,2,3)},260);
T[21]=tex('#101a20',x=>{box(x,'#1e2e36',4,4,56,56);box(x,'#0a1216',8,8,48,48);for(const y of[12,48])for(let i=0;i<6;i++)ell(x,12+i*8,y,2.5,2.5,'#c99a55');poly(x,'#5ff0ff',36,14,22,34,32,34,26,52,44,28,34,28,40,14);poly(x,'#e8ffff',34,18,27,31,33,31,30,44,39,29,33,29);for(const a of[6,58])for(let i=0;i<5;i++)box(x,'#7ff5ff',a-1,14+i*8,2,4)},300);
T[23]=tex('#2a241c',x=>{const rs=[[6,40,12,9],[22,48,14,10],[44,44,13,11],[12,22,11,9],[34,26,14,10],[52,20,9,8],[26,6,12,8],[6,6,9,7],[46,4,12,8],[18,58,10,6],[40,60,12,5]];for(const[a,b,w,h]of rs){ell(x,a,b,w,h,'#4a3e2e');ell(x,a-2,b-3,w*.7,h*.6,'#6a5a44');ell(x,a+2,b+3,w*.6,h*.4,'#1e1a14')}for(let i=0;i<4;i++)box(x,'#8a8a80',8+i*14,30+i%2*10,10,2);line(x,'#e9bd6c',3,18,18,46,46);line(x,'#e9bd6c',3,46,18,18,46)},300);

const solid=(x,y)=>{const c=(y|0)*M.w+(x|0),t0=L[c];if(LN&&liftBlock(c))return true;if(t0>23&&t0<28)return dsol(t0,x-(x|0),y-(y|0));return L[c]?!(door[c]&&!door[c].bar&&door[c].o>.85):block[c]};
function move(e,dx,dy,r){const t=(x,y)=>solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r);let ok=1;if(!t(e.x+dx,e.y))e.x+=dx;else ok=0;if(!t(e.x,e.y+dy))e.y+=dy;else ok=0;return ok}

/* ---------- raycaster ---------- */
let hc,hs,hu;
function ray(px,py,dx,dy,mark){let mx=px|0,my=py|0;const ax=Math.abs(1/(dx||1e-9)),ay=Math.abs(1/(dy||1e-9)),sx=dx<0?-1:1,sy=dy<0?-1:1,w=M.w;let tx=(dx<0?px-mx:mx+1-px)*ax,ty=(dy<0?py-my:my+1-py)*ay;{const t0=L[my*w+mx];if(t0>23&&t0<28){const r0=dgHit(t0,mx,my,px,py,dx,dy,0,Math.min(tx,ty));if(r0>=0)return r0}}
 for(let i=0;i<90;i++){if(tx<ty){tx+=ax;mx+=sx;hs=0}else{ty+=ay;my+=sy;hs=1}const c=my*w+mx;let t=L[c];if(mark&&canSee(c))seen[c]=1;if(mark&&LN){const lf=LIFT[c];if(lf){if(!LH.c){const d=hs?ty-ay:tx-ax;let u=hs?px+d*dx:py+d*dy;u-=Math.floor(u);if(hs?dy<0:dx>0)u=1-u;LH.c=c;LH.d=d;LH.e=Math.min(tx,ty);LH.u=u;LH.s=hs}t=lf.un}}
  if(t>9&&t<14){const D=door[c],d=hs?ty-ay/2:tx-ax/2,p=hs?px+d*dx-mx:py+d*dy-my;if(p>=D.o&&p<1){hc=c;hu=p-D.o;return d}}
  else if(t>23&&t<28){const r2=dgHit(t,mx,my,px,py,dx,dy,hs?ty-ay:tx-ax,Math.min(tx,ty));if(r2>=0)return r2}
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
function render(C){if(DK<.01)return render0(C);const b=BR,fg=M.fog;BR=b*(1-DK*.86);M.fog=fg.map(v=>v*(1-DK*.9));try{render0(C)}finally{BR=b;M.fog=fg}}
const WC=[0,0,0];
function wallLit(X,Y,rx,ry){const w=M.w,t=L[hc],hx=hc%w,hy=hc/w|0;let ax,ay,ux,uy,q;/* first sample, step to the next, blend */
 const fx=X-hx,fy=Y-hy,k=t==24||t==27;
 if(t>23&&t<28&&Math.abs(k?fx+fy-1:fx-fy)<.02){const o=(t==24||t==25?1:-1)*.05;q=fx*LS-.5;const i=Math.floor(q);q-=i;ax=hx+(i+.5)/LS;ay=k?hy+1-(i+.5)/LS:hy+(i+.5)/LS;ux=1/LS;uy=k?-ux:ux;ax+=k?o:-o;ay+=o}
 else if(hs){q=X*LS-.5;const i=Math.floor(q);q-=i;ax=(i+.5)/LS;ay=Y-(ry>0?.06:-.06);ux=1/LS;uy=0}
 else{q=Y*LS-.5;const i=Math.floor(q);q-=i;ay=(i+.5)/LS;ax=X-(rx>0?.06:-.06);ux=0;uy=1/LS}
 const at=(x,y)=>{const u=x|0,v=y|0;if(x<0||y<0||u>=w||v>=M.h)return-1;const z=L[v*w+u];if(z&&(z<10||z>13&&z<24||z>27))return-1;return((y*LS|0)*LW+(x*LS|0))*3};
 let a=at(ax,ay),b=at(ax+ux,ay+uy);if(a<0)a=b;if(b<0)b=a;if(a<0)a=b=(clamp((Y-ry*.06)*LS|0,0,M.h*LS-1)*LW+clamp((X-rx*.06)*LS|0,0,LW-1))*3;
 q=Math.round(q*4)/4;for(let i=0;i<3;i++)WC[i]=lm[a+i]*(1-q)+lm[b+i]*q}
function render0(C){
 lights();
 const dx=Math.cos(C.a),dy=Math.sin(C.a),pl=W/2/FL,qx=-dy*pl,qy=dx*pl,hor=H/2+(C.bob||0)|0,fog=M.fog,w=M.w,mxX=LW-1,mxY=M.h*LS-1;
 const lon=LN&&mode!='title',lset={};if(lon&&ovc.length!=W){ovc=new Int32Array(W);ovd=new Float32Array(W);ove=new Float32Array(W);ovu=new Float32Array(W);ovs=new Uint8Array(W)}
 for(let x=0;x<W;x++){const k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k;LH.c=0;const d=Math.max(.02,ray(C.x,C.y,rx,ry,mode!='title'));zb[x]=d;if(lon){ovc[x]=LH.c;if(LH.c){ovd[x]=LH.d;ove[x]=LH.e;ovu[x]=LH.u;ovs[x]=LH.s;const q=lset[LH.c]||(lset[LH.c]=[0,0]);q[0]+=LH.d;q[1]++}}const lh=FL/d,y0=hor-lh/2,y1=hor+lh/2,a=Math.max(0,Math.ceil(y0)),b=Math.min(H,Math.ceil(y1));top_[x]=a;bot_[x]=b;
  const t=lon&&LIFT[hc]?LIFT[hc].un:L[hc],D=door[hc],tx=T[D&&(D.s||D.bs&&t==10)?D.tx:t]||T[1],u=Math.min(63,hu*64|0),f=FOG[Math.min(2047,d*32|0)],n=1-f,fl=(wallLit(C.x+rx*d,C.y+ry*d,rx,ry),flash*2/(1+d*.7)),sd=hs?.82:1.05,lr=(WC[0]+fl)*sd,lg=(WC[1]+fl*.8)*sd,lb=(WC[2]+fl*.55)*sd,r0=fog[0]*n,g0=fog[1]*n,b0=fog[2]*n,st=64/lh;let v=(a-y0)*st;
  for(let y=a,i=a*W+x;y<b;y++,i+=W,v+=st)buf[i]=px3(tx[(v&63)<<6|u],lr,lg,lb,f,r0,g0,b0)}
 for(let y=0;y<H;y++){const p=y+.5-hor,fl0=p>0,d=.5*FL/Math.abs(p);const f=FOG[Math.min(2047,d*32|0)],n=1-f,r0=fog[0]*n,g0=fog[1]*n,b0=fog[2]*n,fl=flash*2/(1+d*.7),sx=2*qx*d/W,sy=2*qy*d/W,set=fl0?F:CE;let wx=C.x+(dx-qx)*d+sx/2,wy=C.y+(dy-qy)*d+sy/2;
  for(let x=0,i=y*W;x<W;x++,i++,wx+=sx,wy+=sy){if(fl0?y<bot_[x]:y>=top_[x])continue;const mx=wx|0,my=wy|0;if(wx<0||wy<0||mx>=w||my>=M.h){buf[i]=0xff000000;continue}const o=((wy*LS|0)*LW+(wx*LS|0))*3,k=WS[(wy*WR|0)*w*WR+(wx*WR|0)];buf[i]=px3(set[G.f[my*w+mx]][((wy-my)*64|0)<<6|(wx-mx)*64|0],(lm[o]+fl)*k,(lm[o+1]+fl*.8)*k,(lm[o+2]+fl*.55)*k,f,r0,g0,b0)}}
 const list=[];const add=(e,s,h,z)=>{const ex=e.x-C.x,ey=e.y-C.y,dp=ex*dx+ey*dy;if(dp>.15)list.push({dp,sx:W/2+(ex*-dy+ey*dx)*FL/dp,s,h,z,e})};
 for(const e of ents){if(e.gone)continue;if(P.cap&&P.cap.e==e&&mode!='title'&&Math.hypot(C.x-e.x,C.y-e.y)<CR0+.04)continue;if(e.wq){const dp=(e.x-C.x)*dx+(e.y-C.y)*dy;if(dp>-1&&dp<26)list.push({qd:1,dp:Math.max(dp,.1),e:{},w:e});continue}if(e.E){if(e.vis<.03&&e.hp>0)continue;let s=e.tier&&!e.spr?tspr(e.mut?e.k+'*':e.k,e.tier):S[e.spr||(e.mut?e.k+'*':e.k)];let i;if(e.st=='dead')i=Math.min(7,5+(e.t/.13|0));else if(e.st=='pain')i=4;else if(e.st=='stun')i=(time*7|0)&1?8:3;else if(e.st=='wind'||e.st=='leap'||e.st=='cast'||e.st=='guard')i=3;else if(e.st=='vent'){if(e.k=='g')s=S.g2;i=1}else i=e.st=='idle'?1:[0,1,2,1][(e.ph*7|0)&3];if(e.dig&&e.st!='dead'){s=S.mwd;i=0}if(e.open>0&&e.k=='ht'&&e.st!='dead')s=S.ht2;const al=e.st!='dead',tw=al&&e.k=='l'&&Math.sin(time*1.7+e.x*5)>.93?Math.sin(time*70)*.03:0;add(tw?{...e,x:e.x-dy*tw,y:e.y+dx*tw}:e,s[i],e.h*(e.dig&&al?.3:1)*(al&&!e.frz?1+.018*Math.sin(time*2.1+e.x*3)+(e.pul||0)*.35:1),al?(e.E.z||0)*(1+.5*Math.sin(e.ph*2)):0)}else add(e,S[e.gid?'Q_'+e.gid:e.k],e.h,e.item?.04+.03*Math.sin(time*3+e.x):e.z||0)}
 if(HZ.length||RF.length)hzDraw(add);if(HK)add(HK,S.hk,.2,.42);for(const s of shots)add(s,S[s.o],s.sz||.28,.36);
 for(const p of parts)p.boom?add(p,S.boom[Math.min(3,(1-p.l/p.m)*4|0)],p.boom,.1):add(p,null,p.s,p.z);
 for(const f of FCL){const dp=(f.x-C.x)*dx+(f.y-C.y)*dy;if(dp>-.6&&dp<24&&Math.hypot(f.x-C.x,f.y-C.y)<24)list.push({fm:f,dp:Math.max(dp,.05),e:{}})}for(const c in lset)list.push({ov:+c,dp:lset[c][0]/lset[c][1],e:{}});list.sort((a,b)=>b.dp-a.dp);
 for(const q of list){if(q.fm){drawFilm(q.fm,C,hor,qx,qy,dx,dy,fog);continue}if(q.qd){wallQ(q.w,C,hor,qx,qy,dx,dy,mxX,mxY,fog);continue}if(q.ov){drawLift(q.ov,C,hor,0,qx,qy,dx,dy,mxX,mxY,fog);continue}const sc=FL/q.dp,yb=hor+sc*.5-q.z*sc,hh=q.h*sc,f=FOG[Math.min(2047,q.dp*32|0)],n=1-f,e=q.e,o=(clamp(e.y*LS|0,0,mxY)*LW+clamp(e.x*LS|0,0,mxX))*3,fl=(e.E?.2:.34)+flash*2/(1+q.dp*.7),dk=e.E&&e.st=='idle'?.4:1,lr=(lm[o]+fl)*dk,lg=(lm[o+1]+fl)*dk,lb=(lm[o+2]+fl)*dk;
  if(!q.s){const r=Math.max(1,hh/2),c=e.c;for(let x=Math.max(0,q.sx-r|0);x<Math.min(W,q.sx+r);x++)if(q.dp<zb[x])for(let y=Math.max(0,yb-r|0);y<Math.min(H,yb+r);y++)buf[y*W+x]=c;continue}
  const ww=hh*q.s.w/q.s.h,x0=q.sx-ww/2,y0=yb-hh,xa=Math.max(0,Math.ceil(x0)),xb=Math.min(W,x0+ww),ya=Math.max(0,Math.ceil(y0)),yc=Math.min(H,yb),D=q.s.d,sw=q.s.w,kx=sw/ww,ky=q.s.h/hh;
  const hz=e.haze||0;if(e.E&&e.st=='dead'){const dd=(e.t-ROT0)/(ROT1-ROT0),sh=q.s.h;for(let x=xa;x<xb;x++){if(q.dp>=zb[x])continue;const u=(x-x0)*kx|0;for(let y=ya;y<yc;y++){const v=(y-y0)*ky|0,c=D[v*sw+u];if(c>>>24>127&&(dd<=0||melt(u,v+(dd*sh*.12|0))>dd))buf[y*W+x]=pxD(c,lr,lg,lb,f,fog[0]*n,fog[1]*n,fog[2]*n)}}}else if(e.E&&e.vis<.97){/* half there: grain by grain, and where it is not yet, the room bends a little */const vs=e.vis,em=e.emg>0,sh=q.s.h;for(let x=xa;x<xb;x++){if(q.dp>=zb[x])continue;const u=(x-x0)*kx|0;for(let y=ya;y<yc;y++){const v=(y-y0)*ky|0,c=D[v*sw+u];if(c>>>24<=127)continue;const o2=y*W+x,t=em?(1-v/sh)*.8+((u>>2)*37+(v>>2)*57&15)/80:((u>>2)*37+(v>>2)*57+(u>>2)*(v>>2)*13&63)/64;if(t<vs)buf[o2]=em&&t>vs-.09?0xfff0ffd8:px3(c,lr,lg,lb,f,fog[0]*n,fog[1]*n,fog[2]*n);else if(!em){const b2=buf[o2+(x<W-4?3:-3)],r2=Math.min(255,(b2&255)+5),g2=Math.min(255,(b2>>8&255)+9),l2=Math.min(255,(b2>>16&255)+9);buf[o2]=(0xff000000|l2<<16|g2<<8|r2)>>>0}}}}else if(hz>.03){const sh=q.s.h,jx=hz*sw*.1,jy=hz*sh*.06,fa=1-hz*.5,mr=fog[0]*n+hz*40,mg=fog[1]*n+hz*46,mb=fog[2]*n+hz*56;for(let x=xa;x<xb;x++){if(q.dp>=zb[x])continue;for(let y=ya;y<yc;y++){if(R()<hz*.6)continue;const u=clamp((x-x0)*kx+(R()-.5)*2*jx|0,0,sw-1),vv=clamp((y-y0)*ky+(R()-.5)*2*jy|0,0,sh-1),c=D[vv*sw+u];if(c>>>24>127){const o2=y*W+x,a=px3(c,lr,lg,lb,f*fa,mr,mg,mb),b2=buf[o2];buf[o2]=0xff000000|(((a>>16&255)+(b2>>16&255))>>1)<<16|(((a>>8&255)+(b2>>8&255))>>1)<<8|((a&255)+(b2&255))>>1}}}}else for(let x=xa;x<xb;x++){if(q.dp>=zb[x])continue;const u=(x-x0)*kx|0;for(let y=ya;y<yc;y++){const c=D[((y-y0)*ky|0)*sw+u];if(c>>>24>127)buf[y*W+x]=px3(c,lr,lg,lb,f,fog[0]*n,fog[1]*n,fog[2]*n)}}}
 if(P.cap&&mode!='title')capShell(C,hor,qx,qy,dx,dy);
 cx.putImageData(img,0,0);cx.globalCompositeOperation='lighter';cx.imageSmoothingEnabled=true;for(const q of list){const e=q.e;if(!e.E||e.hp<=0||e.st=='dead'||e.dig)continue;const sc=FL/q.dp,h=HP[e.k],X=q.sx+h[0]*q.h*sc*.95,c=X|0;if(c<0||c>=W||q.dp>=zb[c])continue;const Y=hor+sc*.5-(q.z+q.h*h[1])*sc,z=h[2]*sc*(e.st=='wind'||e.st=='cast'||e.st=='guard'?1.35:e.st=='vent'?1.7:1)*(1+((e.pn||1)-1)*.18)*(.92+.08*Math.sin(time*8+e.x));cx.globalAlpha=Math.min(1,.35+q.dp*.12)*Math.exp(-q.dp*.05)*(1-(e.haze||0)*.7)*(e.vis==null?1:e.vis);cx.drawImage(e.tier?THL[e.tier]:HL[e.k],X-z/2,Y-z/2,z,z);if(e.shield>0){const z2=q.h*sc*1.5*(1+.05*Math.sin(time*31));cx.globalAlpha=.55+.3*Math.sin(time*17);cx.drawImage(HL.fs,q.sx-z2/2,hor+sc*.5-(q.z+q.h*.5)*sc-z2/2,z2,z2)}}cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.imageSmoothingEnabled=false}
const MG=[null,mk(40,50,x=>{box(x,'#132a2b',8,8,24,40);box(x,'#c14a35',10,10,20,36);box(x,'#e57558',11,10,5,36);for(let i=0;i<4;i++)box(x,'#e9bd6c',18,14+i*8,10,4);box(x,'#d8d2c0',14,3,12,7)}),mk(40,50,x=>{for(const a of[8,22]){box(x,'#8d3a28',a,18,11,28);box(x,'#e9bd6c',a,40,11,6);poly(x,'#e8f0ec',a,18,a+5.5,3,a+11,18)}}),mk(40,50,x=>{box(x,'#12393b',8,8,24,40);box(x,'#e8fffb',12,13,16,14);box(x,'#36cfc0',12,27,16,17);box(x,'#c99a55',12,3,6,6);box(x,'#c99a55',22,3,6,6)})];
function viewmodel(){if(P.cap){capDraw();return}bubbleDraw();rope();const s=H/240*Math.min(1,W/220),i=P.w,b=P.walk,kick=P.kick,ml=P.mel>0?1-P.mel/.46:-1,rl=P.rl>0?1-P.rl/RT[i]:-1;const x=W/2+Math.sin(b)*6*s,dip=rl>=0?Math.min(1,Math.sin(PI*rl)*1.5):0;let y=H+34*s+Math.abs(Math.cos(b))*5*s+Math.max(P.sw,ml>=0?1:0)*130*s+kick*16*s;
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
function gains(){if(ac){for(const b of[sg,mg])b.gain.cancelScheduledValues(ac.currentTime);sg.gain.value=cfg.vol/100*.6;mg.gain.value=cfg.mus/100*.34}}
function tone(ty,a,b,d,v,t=0,out=sg){const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(out);o.start(n);o.stop(n+d)}
function nz(a,b,d,v,t=0,out=sg,ty='lowpass'){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime+t;s.buffer=nb;f.type=ty;f.frequency.setValueAtTime(a,n);f.frequency.exponentialRampToValueAtTime(b,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(f).connect(g).connect(out);s.start(n,R()*.5);s.stop(n+d)}
const SF={w0:v=>nz(900,200,.15,.3*v),w1:v=>{nz(5000,500,.1,.6*v);tone('square',240,70,.08,.3*v)},w2:v=>{nz(3500,120,.4,1*v);tone('sawtooth',130,35,.28,.5*v);nz(2500,1500,.07,.3*v,.45)},w3:v=>{tone('sawtooth',1400,160,.22,.3*v);tone('square',700,90,.2,.2*v)},
 rl0:v=>{tone('square',300,140,.06,.3*v);nz(3000,600,.1,.35*v)},rl1:v=>{nz(2200,500,.08,.6*v);tone('triangle',210,320,.09,.5*v)},exec:v=>{nz(1200,70,.45,1*v);tone('sawtooth',110,30,.4,.8*v);tone('triangle',660,880,.25,.3*v,.1)},heart:v=>{tone('sine',70,40,.13,.9*v);tone('sine',62,36,.15,.7*v,.2)},slam:v=>{nz(700,60,.3,.8*v)},groan:v=>{const f=rnd(48,80);tone('sawtooth',f,f*.6,2.4,.12*v);tone('sine',f*2.02,f*1.3,2.6,.2*v);nz(260,70,2.4,.25*v)},drip:v=>{const f=rnd(900,1500);tone('sine',f,f*1.7,.07,.1*v);tone('sine',f*.8,f*1.4,.06,.05*v,.16)},clang:v=>{tone('triangle',620,430,.2,.4*v);nz(4000,900,.08,.4*v)},empty:v=>tone('square',160,120,.05,.2*v),boom:v=>{nz(1600,50,.8,1.2*v);tone('sine',110,25,.6,.9*v)},door:v=>{nz(500,1400,.45,.3*v);tone('sawtooth',55,80,.4,.15*v)},
 item:v=>{tone('triangle',520,540,.08,.3*v);tone('triangle',780,800,.12,.3*v,.07)},key:v=>[440,660,990].forEach((f,i)=>tone('triangle',f,f,.18,.35*v,i*.09)),hurt:v=>{tone('sawtooth',210,90,.2,.4*v);nz(900,200,.15,.4*v)},lock:v=>{tone('square',110,90,.12,.3*v);tone('square',110,80,.14,.3*v,.15)},
 c:v=>{for(let i=0;i<6;i++)nz(2600,700,.04,.5*v,i*.06);tone('sawtooth',150,45,.55,.6*v)},l:v=>{tone('sawtooth',95,38,1,.7*v);tone('square',310,120,.7,.14*v);nz(900,150,.9,.5*v)},j:v=>{tone('sine',196,180,1.5,.6*v);tone('sine',277,262,1.2,.35*v);tone('sawtooth',58,40,1,.4*v)},W:v=>{tone('sawtooth',75,32,1.2,.8*v);nz(500,80,1,.6*v)},spit:v=>tone('sine',260,720,.18,.3*v),die:v=>{nz(1400,150,.4,.6*v);tone('sawtooth',180,40,.4,.35*v)},p:v=>{tone('sine',120,520,.6,.35*v);nz(3000,800,.5,.2*v)},n:v=>{tone('sawtooth',60,40,1.2,.5*v);nz(700,120,1.2,.5*v);tone('sine',300,280,.8,.15*v)},v:v=>{for(let i=0;i<8;i++)nz(4000,1500,.03,.35*v,i*.04);tone('square',240,90,.4,.2*v)},q:v=>{nz(400,60,1,.8*v);tone('sawtooth',48,30,1.1,.6*v);tone('triangle',180,90,.3,.3*v,.3)},x:v=>{tone('sawtooth',52,28,1.6,.9*v);nz(380,50,1.5,.9*v);tone('square',104,52,1,.25*v,.15)},u:v=>{for(let i=0;i<4;i++)tone('sine',90+i*30,60,.5,.3*v,i*.12);nz(900,200,1,.4*v)},forge:v=>{tone('triangle',880,860,.3,.3*v);nz(6000,2000,.15,.4*v);tone('triangle',1320,1300,.4,.2*v,.1)},secret:v=>[330,392,494,587].forEach((f,i)=>tone('sine',f,f,.3,.3*v,i*.12))};
Object.assign(SF,{i:v=>{tone('sine',880,1320,.6,.18*v);tone('sine',1320,660,.8,.14*v,.1);nz(5000,3000,.5,.1*v)},ill:v=>{tone('triangle',1600,700,.25,.16*v);tone('sine',2400,1800,.2,.08*v,.05)},
 f:v=>{nz(4000,800,.4,.4*v);tone('sawtooth',180,90,.4,.2*v)},zap:v=>{nz(8000,2000,.18,.5*v);tone('square',1200,300,.15,.15*v)},m:v=>{tone('square',260,520,.08,.25*v);nz(2000,400,.12,.4*v,.06)},
 d:v=>{tone('sine',60,30,1.4,.5*v);tone('sawtooth',90,45,1.2,.15*v);nz(300,80,1,.3*v)},g:v=>{tone('sawtooth',55,40,.9,.35*v);nz(500,100,.8,.4*v);tone('triangle',110,80,.6,.2*v,.2)},
 o:v=>{nz(600,150,.5,.4*v);tone('sine',140,60,.5,.25*v)},w:v=>{tone('sine',300,240,.5,.12*v);tone('sine',305,250,.5,.12*v);nz(1500,600,.3,.15*v)},crack:v=>{nz(1800,300,.15,.5*v);tone('triangle',180,120,.12,.25*v)}});
S.O=mk(64,72,x=>{ell(x,32,30,28,28,'#241a10');ell(x,32,30,25,25,'#7a5a34');ell(x,32,30,21,21,'#4a3420');ell(x,32,31,17,17,'#0a0806');ell(x,32,33,13,13,'#020302');for(let i=0;i<10;i++){const a=i/10*PI*2;ell(x,32+Math.cos(a)*23,30+Math.sin(a)*23,1.6,1.6,'#c9a45c')}
 box(x,'#8a3a1a88',9,22,3,14);box(x,'#8a3a1a88',52,26,3,10);
 const g=x.createLinearGradient(0,44,0,70);g.addColorStop(0,'#6a9a4acc');g.addColorStop(1,'#4a7a3a88');x.fillStyle=g;x.beginPath();x.moveTo(24,44);x.quadraticCurveTo(26,58,22,70);x.lineTo(42,70);x.quadraticCurveTo(38,58,40,44);x.fill();
 for(let i=0;i<4;i++)box(x,'#c8ffb066',27+i*3,48+i*5,1,7);ell(x,32,70,28,2.4,'#3a5a24');ell(x,32,69.5,20,1.6,'#7ab05a');ell(x,26,69,4,1,'#d8ffc0')});
const jbox=on=>mk(48,48,x=>{box(x,'#0e1414',8,6,32,38);box(x,on?'#3a4644':'#2a3232',10,8,28,34);box(x,'#c99a55',8,6,32,3);for(let i=0;i<4;i++)box(x,i%2?'#1a1a10':'#e9bd6c',8+i*8,41,8,3);
 if(on){box(x,'#1a2020',14,12,20,16);for(let i=0;i<3;i++)box(x,'#6fe8dc',16+i*6,15,4,10);ell(x,34,34,3,3,'#8aff6a');ell(x,34,34,1.4,1.4,'#ffffff');ell(x,14,34,3,3,'#ffd38a')}
 else{box(x,'#0a0c0c',13,11,22,18);line(x,'#c14a35',2,16,14,22,22,18,28);line(x,'#e9bd6c',2,30,13,26,20,31,27);box(x,'#3a4644',30,6,14,6);ell(x,34,34,3,3,'#ff3a2a');line(x,'#6a6a60',2,20,44,18,48);line(x,'#6a6a60',2,28,44,31,48)}});
S.JB=jbox(0);S.JB1=jbox(1);
S.hk=mk(32,32,x=>{line(x,'#c9b48a',2,16,30,16,14);poly(x,'#d8dee0',16,2,21,12,16,10,11,12);line(x,'#a9bdb6',2.5,11,16,7,22);line(x,'#a9bdb6',2.5,21,16,25,22);ell(x,16,9,1.4,1.4,'#ffffff')});
S.F=icS('kf');S.GUN=icS('w1');S.GH=icS('gh');T[24]=T[25]=T[26]=T[27]=T[1];
SF.ping=v=>{tone('sine',1180,1150,1.4,.22*v);tone('sine',590,575,1.6,.08*v,.02)};
/* ---------- v25 art ---------- */
{const skull=(x,cx,cy,k,a='#d8cfb8',e='#ff3a20',d='#1a0806')=>{const b=(c,u,v,w,h)=>box(x,c,cx+u*k,cy+v*k,w*k,h*k);b(d,-6,-7,12,14);b(a,-5,-6,10,7);b(a,-4,-7,8,1);b(a,-3,1,6,4);b(d,-4,-3,3,3);b(d,1,-3,3,3);b(e,-3,-2,1,1);b(e,2,-2,1,1);b(d,-1,0,2,2);for(const u of[-2,0,2])b(d,u-.5,3,1,2)};
 T[38]=tex('#1c0c0c',x=>{box(x,'#3a1614',2,2,60,60);for(let i=0;i<4;i++){box(x,'#22100f',4+i*15,4,12,56);box(x,'#5a2620',4+i*15,4,2,56)}for(const y of[2,58])for(let i=0;i<8;i++)box(x,i%2?'#1a1212':'#d8423a',i*8,y,8,4);box(x,'#120606',12,12,40,40);box(x,'#6a2a20',12,12,40,2);box(x,'#6a2a20',12,50,40,2);skull(x,32,33,2.6);riv(x,7,10,57,10,7,54,57,54)},200);
 T[39]=tex('#2a1614',x=>{box(x,'#4a2420',3,0,58,64);box(x,'#5e302a',5,0,24,64);box(x,'#5e302a',35,0,24,64);box(x,'#160a0a',30,0,4,64);for(const y of[4,56])box(x,'#c99a55',4,y,56,4);box(x,'#120606',14,14,36,34);box(x,'#c99a55',14,14,36,2);box(x,'#c99a55',14,46,36,2);skull(x,32,31,2.2);ell(x,10,31,3,3,'#ff3a20');ell(x,54,31,3,3,'#ff3a20');ell(x,10,31,1.2,1.2,'#ffe0d0');ell(x,54,31,1.2,1.2,'#ffe0d0')},220);
 T[40]=tex('#2a3a3a',x=>{plate(x);box(x,'#0a1010aa',0,0,64,64);skull(x,32,30,2.7,'#8a2a1c','#1a0806','#2a0c08');for(const[a,b,h]of[[18,42,14],[31,46,16],[44,41,10]])box(x,'#8a2a1c',a,b,2,h)},420);
 /* sewer pipe: a mouth, its dark body for the thickness, and the grate */
 S.OB=mk(64,72,x=>{ell(x,32,30,28,28,'#1a120a');ell(x,32,30,26,26,'#4a3420');for(let i=0;i<8;i++){const a=i/8*PI*2;ell(x,32+Math.cos(a)*25,30+Math.sin(a)*25,2,2,'#2a1c10')}});
 S.OG=mk(64,72,x=>{x.save();x.beginPath();x.arc(32,30,23,0,7);x.clip();for(let i=0;i<6;i++){box(x,'#0a0c0c',10+i*8.4,4,5,54);box(x,'#6a7674',11+i*8.4,4,3,54);box(x,'#a9b8b4',11+i*8.4,4,1,54)}for(const y of[17,41]){box(x,'#0a0c0c',6,y,54,6);box(x,'#5a6664',6,y+1,54,4);box(x,'#8a9a96',6,y+1,54,1)}x.restore();
  for(const s of[-1,1]){line(x,'#0a0806',6,32,32,32+s*20,18);line(x,'#8a8a80',2.6,32,32,32+s*20,18);line(x,'#0a0806',6,32,34,32+s*20,46);line(x,'#8a8a80',2.6,32,34,32+s*20,46)}
  box(x,'#120a04',23,20,18,14);box(x,'#b8c4c0',25,20,14,3);box(x,'#b8c4c0',25,20,3,12);box(x,'#7a8886',36,20,3,12);box(x,'#120a04',19,29,26,21);box(x,'#c99a55',21,31,22,17);box(x,'#ffe0a0',21,31,22,3);box(x,'#7a5020',21,45,22,3);box(x,'#120a04',30,36,4,8);ell(x,32,36.5,3,3,'#120a04')});
 S.KO=mk(56,110,x=>{box(x,'#17302f',40,58,14,20);box(x,'#ffe9a0',42,61,10,6);box(x,'#bffff6',42,69,10,5);box(x,'#1a2a2a',4,96,48,14);box(x,'#c99a55',4,96,48,4);box(x,'#1a2a2a',4,0,48,12);box(x,'#c99a55',4,8,48,4);box(x,'#0a2426',9,12,38,84);box(x,'#0f3a3c',13,12,30,84);box(x,'#5fd8cc',9,12,4,84);box(x,'#5fd8cc',43,12,4,84);box(x,'#e8fffb',10,12,1,84);box(x,'#bffff6',16,14,24,3);for(let i=0;i<4;i++)box(x,'#1d6a6b',18,26+i*16,20,3);box(x,'#2a6a6a',14,90,28,6)});
 S.FU=mk(96,112,x=>{box(x,'#0c0a12',6,94,84,18);box(x,'#3a3048',8,94,80,6);for(let i=0;i<10;i++)poly(x,i%2?'#1a1420':'#c99a55',8+i*8,104,16+i*8,104,12+i*8,112,4+i*8,112);
  for(const s of[0,1]){const a=s?66:4;box(x,'#120e1a',a,24,26,72);box(x,'#4a3f5c',a+2,26,22,68);box(x,'#6a5c80',a+2,26,4,68);box(x,'#0a0610',a+5,36,16,26);box(x,s?'#c9523a':'#5fd8cc',a+7,38,12,22);box(x,'#ffffff',a+8,39,3,20);box(x,'#c99a55',a+2,68,22,3);for(let i=0;i<3;i++)ell(x,a+6+i*6,80,2,2,i==1?'#ffe08a':'#8a7aa0');line(x,'#120e1a',7,a+13,26,48+(s?8:-8),12);line(x,'#8a6ab0',3,a+13,26,48+(s?8:-8),12)}
  box(x,'#120e1a',30,4,36,14);box(x,'#c99a55',32,6,32,3);box(x,'#5a4c70',32,9,32,7);ell(x,48,56,19,26,'#120a1e');ell(x,48,56,16,23,'#3a1a5a');ell(x,48,56,11,17,'#8a4ad0');ell(x,48,56,6,11,'#d8a8ff');ell(x,48,55,3,6,'#ffffff');box(x,'#c99a55',30,80,36,5);box(x,'#7a5020',30,85,36,9);box(x,'#0a0610',38,86,20,6);for(let i=0;i<4;i++)box(x,'#d8a8ff',40+i*5,88,3,2)})}
const MIC={gun:mk(13,11,x=>{box(x,'#020b0c',0,0,13,11);box(x,'#ffc83a',1,2,11,3);box(x,'#ffc83a',2,5,3,4);box(x,'#fff0b0',1,2,11,1);box(x,'#ffc83a',6,5,2,2)}).c,kf:mk(11,11,x=>{box(x,'#020b0c',0,1,11,9);for(const[a,b,w,h]of[[1,2,4,1],[1,6,4,1],[1,2,1,5],[4,2,1,5],[5,4,5,1],[7,5,1,2],[9,5,1,2]])box(x,'#9aff6a',a,b,w,h)}).c,
 lad:mk(11,11,x=>{box(x,'#020b0c',1,0,9,11);box(x,'#ffd38a',2,0,2,11);box(x,'#ffd38a',7,0,2,11);for(const y of[1,4,7])box(x,'#ffd38a',2,y,7,2)}).c,
 boss:mk(13,13,x=>{box(x,'#020b0c',0,1,13,11);box(x,'#ff4a34',1,2,11,6);box(x,'#ff4a34',2,1,9,1);box(x,'#ff4a34',3,8,7,3);box(x,'#020b0c',3,4,2,3);box(x,'#020b0c',8,4,2,3);for(const u of[4,6,8])box(x,'#020b0c',u,9,1,2)}).c,
 fu:mk(11,11,x=>{box(x,'#020b0c',0,0,11,11);box(x,'#c9523a',1,1,4,9);box(x,'#5fd8cc',6,1,4,9);box(x,'#d8a8ff',3,3,5,5)}).c};
const micon=(x,k,a,b,s=1)=>{const c=MIC[k],sm=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;x.drawImage(c,Math.round(a-c.width*s/2),Math.round(b-c.height*s/2),c.width*s,c.height*s);x.imageSmoothingEnabled=sm};
{const st=document.documentElement.style;st.setProperty('--sk',`url(${ICON.skull})`)}
/* v18 sprites: all original creatures for B4 */
S.st=frames(170,200,(x,p,at,G)=>{const a=at?-34:0;
 if(G){for(const s of[-1,1]){x.globalAlpha=at?1:.6;line(x,'#ff5a4a',1.6,85+s*6,50,85+s*13,62,85+s*9,74);x.globalAlpha=1}ell(x,85,60,at?6:3,at?6:3,'#ff7a5a');ell(x,85,60,1.6,1.6,'#fff0d0');return}
 for(const s of[-1,1]){limb(x,'#3a3a3e','#8a8a88',17,85+s*16,130,85+s*18+p*s*3,160,85+s*19,190);ell(x,85+s*20,193,15,7,'#2a2a2e')}
 const g=x.createLinearGradient(45,70,125,150);g.addColorStop(0,'#b0aea4');g.addColorStop(.5,'#74746e');g.addColorStop(1,'#2a2a2c');x.fillStyle=g;x.beginPath();x.moveTo(48,88);x.quadraticCurveTo(85,70,122,88);x.lineTo(116,146);x.quadraticCurveTo(85,156,54,146);x.fill();
 for(const s of[-1,1]){limb(x,'#4a4a4c','#9a9a94',14,85+s*36,92,85+s*50,116+a*.7,85+s*(at?30:44),138+a*1.6);for(let i=0;i<4;i++)line(x,'#c8c4b8',3,85+s*(at?30:44),138+a*1.6,85+s*(at?22:38)+i*4*s,152+a*1.7)}
 orb(x,85,52,30,'#c4c2b8','#3a3a3c');ell(x,85,54,19,18,'#1a1a1e');ell(x,85,54,15,14,'#0a0a0e');for(let i=0;i<8;i++){const t=i/8*PI*2;ell(x,85+Math.cos(t)*24,53+Math.sin(t)*23,2.4,2.4,'#e0dcd0')}
 for(const s of[-1,1]){ell(x,85+s*6,50,3.4,4.6,'#d8d4c8');line(x,'#5a1a1a',2,85+s*6,54,85+s*12,64,85+s*9,74)}ell(x,85,63,at?7:3,at?8:3,'#3a0a0a');
 for(const q of[[60,90,72,112,66,132],[104,84,98,108,108,140],[78,34,88,44,84,56],[92,120,84,136,90,150]])line(x,'#1a1a1c',2,...q);for(let i=0;i<9;i++)ell(x,54+((i*37)%64),92+((i*23)%52),3,2,'#5a6a4a');rag(x,'#3a4a3a',56,140,58,26)},'#4a4a48');
S.mw=frames(190,160,(x,p,at,G)=>{const op=at?26:12,by=at?52:66;
 if(G){for(let i=0;i<5;i++){ell(x,58+i*18,by+4+(i%2)*4,3.4,3.4,'#c8ff60');ell(x,58+i*18,by+4+(i%2)*4,1.2,1.2,'#fff')}x.globalAlpha=.5;ell(x,95,by+30,24,10,'#ff6a3a');x.globalAlpha=1;return}
 for(let i=5;i>=0;i--){const yy=154-i*13,ww=54-i*4,k=Math.sin(i*1.2+p)*6;const g=x.createLinearGradient(95-ww,0,95+ww,0);g.addColorStop(0,'#2a1420');g.addColorStop(.45,'#8a4a5e');g.addColorStop(1,'#1a0a12');ell(x,95+k,yy,ww,15,g);line(x,'#120610',2,95+k-ww+4,yy+8,95+k+ww-4,yy+8);for(let j=0;j<5;j++)poly(x,'#d8c8a8',95+k-ww+10+j*ww*.42,yy-6,95+k-ww+16+j*ww*.42,yy-6,95+k-ww+13+j*ww*.42,yy-15)}
 ell(x,95,by+14,60,34,'#4a2030');ell(x,95,by+10,54,28,'#7a3a4a');ell(x,95,by+18+op*.3,44,16+op*.6,'#0c0206');ell(x,95,by+22+op*.4,30,8+op*.4,'#5a1018');
 for(let i=0;i<9;i++)fang(x,58+i*9.2,by+6,3.6,13+(i%3)*4+(at?6:0),'#e8dcc0');for(let i=0;i<8;i++){const a=63+i*9.2,b=by+34+op;poly(x,'#d8c8a8',a-3.4,b,a+3.4,b,a,b-13-(i%2)*4)}
 for(const s of[-1,1]){limb(x,'#2a0e16','#7a3040',10,95+s*50,by+20,95+s*78,by+4-(at?16:0),95+s*70,by+36-(at?20:0));poly(x,'#e0d0b0',95+s*76,by+34-(at?20:0),95+s*62,by+34-(at?20:0),95+s*60,by+56-(at?20:0))}
 for(let i=0;i<5;i++)ell(x,58+i*18,by+4+(i%2)*4,5,5,'#1a0a10');drool(x,76,by+40+op,14,112,by+40+op,20)},'#2a101a');
S.mwd=Array(9).fill(mk(190,60,x=>{ell(x,95,48,78,12,'#0a060c');for(let i=0;i<16;i++){const a=22+i*9.6,h=12+((i*13)%5)*5;poly(x,i%2?'#3a3040':'#241c2a',a-9,52,a,52-h,a+9,52);poly(x,'#5a4a60',a-3,52-h*.6,a,52-h,a+3,52-h*.6)}for(let i=0;i<4;i++)poly(x,'#e0d0b0',74+i*12,40,80+i*12,40,77+i*12,24)}));
S.cl=frames(190,150,(x,p,at,G)=>{const cy=64,sw=p*3;
 if(G){for(const s of[-1,1]){x.globalAlpha=.55;ell(x,95+s*25,cy+18,11,8,'#7dffe0');x.globalAlpha=1;ell(x,95+s*25,cy+18,6,4,'#e8fff4')}for(let i=0;i<7;i++){x.globalAlpha=.5;ell(x,62+i*11,cy-22+Math.abs(i-3)*4,2.4,1.6,'#5fe8ff')}x.globalAlpha=1;return}
 for(let i=0;i<8;i++){const a=60+i*10,l=i%2?52:40;limb(x,'#1a2a30','#5f8a88',6,a,cy+30,a+(i-3.5)*3+sw,cy+44,a+(i-3.5)*(at?-1:5)-sw,cy+30+l)}
 for(const s of[-1,1]){const ex=95+s*(at?20:62),ey=at?132:104+sw*s;limb(x,'#1a2a30','#7aa8a0',6,95+s*20,cy+30,95+s*(at?46:58),cy+50,ex,ey);ell(x,ex,ey+3,10,8,'#22383c');for(let i=0;i<4;i++)ell(x,ex-6+i*4,ey+4,1.8,1.8,'#c8d8c0');poly(x,'#d8cfb0',ex-3,ey+8,ex+4,ey+8,ex+s*2,ey+18)}
 for(const s of[-1,1]){x.fillStyle='#29444a';x.beginPath();x.moveTo(95,cy-54);for(let i=0;i<=6;i++)x.lineTo(95+s*(38+Math.sin(i*1.05)*22+(i%2)*6+sw),cy-48+i*13);x.lineTo(95,cy+28);x.fill()}
 const g=x.createRadialGradient(80,cy-30,6,95,cy-4,62);g.addColorStop(0,'#a8c8b8');g.addColorStop(.45,'#4f7470');g.addColorStop(1,'#101c20');x.fillStyle=g;x.beginPath();x.moveTo(95,cy-60);x.bezierCurveTo(140,cy-50,144,cy,128,cy+30);x.quadraticCurveTo(95,cy+44,62,cy+30);x.bezierCurveTo(46,cy,50,cy-50,95,cy-60);x.fill();
 for(let i=0;i<9;i++)line(x,i%2?'#16282c':'#c8d8b888',i%2?3:1.4,58+Math.abs(i-4)*3,cy-42+i*8,80,cy-46+i*8,110,cy-38+i*8,132-Math.abs(i-4)*3,cy-44+i*8);
 for(const s of[-1,1]){ell(x,95+s*25,cy+18,15,11,'#0e181a');ell(x,95+s*25,cy+18,11,8,'#c8b050');line(x,'#050a0a',4,95+s*25-8,cy+15,95+s*25-4,cy+21,95+s*25,cy+16,95+s*25+4,cy+21,95+s*25+8,cy+15)}
 ell(x,95,cy+36,10,at?9:4,'#0a0405');poly(x,'#d0c098',88,cy+31,102,cy+31,95,cy+(at?44:39))},'#12282a');
S['cl*']=S.cl;
S.ax=frames(230,230,(x,p,at,G)=>{const ay=at?-54:0;
 if(G){for(const s of[-1,1]){ell(x,112+s*9,58,4,5,'#6affea');ell(x,112+s*9,58,1.6,2.4,'#fff')}x.globalAlpha=.5;for(let i=0;i<4;i++)ell(x,92+i*13,118+(i%2)*10,5,5,'#3ad8c0');x.globalAlpha=1;return}
 for(const s of[-1,1]){limb(x,'#1e2a2e','#4a6268',26,112+s*22,160,112+s*30+p*s*4,190,112+s*28,216);ell(x,112+s*30,220,22,9,'#0e1618')}
 const g=x.createLinearGradient(50,80,180,170);g.addColorStop(0,'#7a9a98');g.addColorStop(.5,'#3a5458');g.addColorStop(1,'#0c1416');x.fillStyle=g;x.beginPath();x.moveTo(42,106);x.quadraticCurveTo(70,70,112,76);x.quadraticCurveTo(156,70,184,106);x.lineTo(160,176);x.quadraticCurveTo(112,192,66,176);x.fill();
 for(let i=0;i<5;i++)line(x,'#c8c0a0',5,78,108+i*13,112,102+i*13,146,108+i*13);line(x,'#e0d8b8',7,112,96,112,164);
 for(let i=0;i<9;i++){const t=i/8;ell(x,54+t*116,98+Math.sin(t*3.1)*44,7,5,'#1a1410');ell(x,54+t*116,98+Math.sin(t*3.1)*44,4,2.4,'#8a7a5a')}
 ell(x,112,58,25,29,'#c8c4ac');ell(x,112,50,22,20,'#e4e0c8');for(const s of[-1,1]){ell(x,112+s*9,58,7,8,'#0a0c0c');line(x,'#8a8468',2,112+s*14,42,112+s*20,30)}poly(x,'#1a1a16',108,68,116,68,112,76);for(let i=0;i<6;i++)box(x,'#f0ecd4',98+i*5,78,3,at?10:7);poly(x,'#22363a',84,40,112,14,140,40,136,30,112,4,88,30);
 limb(x,'#24363a','#6a8a88',22,50,110,30,142,36,174);for(let i=0;i<4;i++)line(x,'#d8d0b0',4,36,174,24+i*8,192);
 limb(x,'#24363a','#6a8a88',24,176,110,200,134+ay*.6,190,160+ay);
 const X=190,Y=150+ay;line(x,'#14100c',10,X,Y-34,X,Y+34);line(x,'#8a6a4a',5,X-1,Y-34,X-1,Y+34);line(x,'#14100c',9,X-20,Y-22,X+20,Y-22);line(x,'#8a6a4a',4,X-20,Y-23,X+20,Y-23);x.strokeStyle='#14100c';x.lineWidth=11;x.beginPath();x.arc(X,Y+8,28,.1,PI-.1);x.stroke();x.strokeStyle='#8a6a4a';x.lineWidth=5;x.stroke();poly(x,'#a88a60',X-36,Y+16,X-20,Y+12,X-26,Y-4);poly(x,'#a88a60',X+36,Y+16,X+20,Y+12,X+26,Y-4);rag(x,'#1e3034',62,168,100,40)},'#142022');
const hart=op=>frames(240,250,(x,p,at,G)=>{const k=1+p*.02;
 if(G){if(op){x.globalAlpha=.6;ell(x,120,140,44,50,'#ff6a4a');x.globalAlpha=1;ell(x,120,140,24,30,'#ffd080');ell(x,120,140,9,14,'#fff8e0')}else for(const[a,b,c,d]of[[80,100,104,150],[160,96,140,156],[100,190,132,176]]){x.globalAlpha=.7;line(x,'#ff5a5a',2.4,a,b,(a+c)/2+8,(b+d)/2,c,d);x.globalAlpha=1}return}
 for(const[a,b,c,d,w]of[[70,70,30,14,26],[104,56,96,2,30],[146,56,160,4,28],[176,76,220,26,24]]){limb(x,'#2a0610','#8a2a3a',w,120,110,(120+a)/2+(a-120)*.2,(b+90)/2,a,b,c,d);ell(x,c,d,w*.56,w*.4,'#12020a');ell(x,c,d,w*.36,w*.24,'#5a1424')}
 const g=x.createRadialGradient(92,98,12,120,140,112);g.addColorStop(0,'#e87a74');g.addColorStop(.4,'#a02a38');g.addColorStop(1,'#260410');x.fillStyle=g;x.beginPath();x.moveTo(120,246);x.bezierCurveTo(48*k,206,18,140,40,92);x.bezierCurveTo(56,52,104,54,120,82);x.bezierCurveTo(140,50,192,56,204,98);x.bezierCurveTo(220,146,180,212,120,246);x.fill();
 for(const v of[[60,92,74,130,66,166],[74,130,100,150,96,196],[186,96,168,134,176,170],[168,134,140,158,146,204],[104,74,112,110,104,130],[150,70,140,104,150,124]]){line(x,'#3a0612',7,...v);line(x,'#c8485a',2.4,...v.map(q=>q-1))}
 for(const[a,b,r]of[[62,122,9],[184,120,10],[82,180,8],[160,186,9],[120,214,8]]){ell(x,a,b,r+2,r+2,'#2a0410');ell(x,a,b,r,r,'#efe4cc');ell(x,a,b,r*.5,r*.6,'#1a5a5a');ell(x,a,b,r*.2,r*.4,'#040404')}
 if(op){ell(x,120,142,46,54,'#1a0208');for(let i=0;i<8;i++)poly(x,'#e8d8b8',84+i*10,i%2?98:94,92+i*10,i%2?98:94,88+i*10,116);for(let i=0;i<8;i++)poly(x,'#d8c4a0',84+i*10,190,92+i*10,190,88+i*10,172);ell(x,120,142,26,32,'#8a1a1a')}
 else{ell(x,120,144,10,46,'#1a0208');for(let i=0;i<6;i++)line(x,'#d8c8a0',3,106,108+i*14,134,112+i*14)}},'#300610');
S.ht=hart(0);S.ht2=hart(1);
S.va=frames(120,190,(x,p,at,G)=>{if(G){for(let i=0;i<4;i++){x.globalAlpha=.6;ell(x,60+Math.sin(i)*6,50+i*30,9,7,'#ff5a4a');x.globalAlpha=1;ell(x,60+Math.sin(i)*6,50+i*30,3.4,3,'#ffe0b0')}return}
 for(let i=0;i<7;i++)limb(x,'#1e0610','#6a2030',9,60,168,60+(i-3)*12,178,60+(i-3)*18,188);limb(x,'#3a0a16','#b03a48',34,60,176,52+p*2,128,68-p*2,80,58,30);for(let i=0;i<4;i++){ell(x,60+Math.sin(i)*6,50+i*30,15,11,'#2a0610');ell(x,60+Math.sin(i)*6,50+i*30,11,8,'#7a1a28')}
 ell(x,58,24,24,15,'#2a0610');ell(x,58,22,20,11,'#c05060');ell(x,58,22,11,6,'#12020a');for(let i=0;i<6;i++)line(x,'#d86a70',2.6,58+(i-2.5)*7,16,58+(i-2.5)*12+p*3,2)},'#2a0610');
S.tw=frames(180,210,(x,p,at,G)=>{const a=at?-26:0;
 if(G){ell(x,90,48,14,12,'#ff3a4a');x.globalAlpha=.5;ell(x,90,48,22,19,'#ff3a4a');x.globalAlpha=1;ell(x,85,45,5,3.4,'#ffd8d0');if(at){ell(x,150,100+a,9,9,'#ff8a6a');ell(x,150,100+a,4,4,'#fff')}return}
 for(const s of[-1,1]){limb(x,'#050608','#1e262c',20,90+s*16,136,90+s*20+p*s*6,166,90+s*18,196);ell(x,90+s*20,200,17,7,'#030405')}
 const g=x.createLinearGradient(50,70,130,150);g.addColorStop(0,'#2e3a42');g.addColorStop(.5,'#12181c');g.addColorStop(1,'#030405');x.fillStyle=g;x.beginPath();x.moveTo(50,86);x.quadraticCurveTo(90,68,130,86);x.lineTo(122,150);x.quadraticCurveTo(90,160,58,150);x.fill();box(x,'#1a2228',66,96,48,30);for(let i=0;i<3;i++)ell(x,76+i*14,106,4,4,'#5a1a20');line(x,'#5a4a30',4,56,140,124,140);
 limb(x,'#050608','#222c32',16,54,92,38,120,56,136);limb(x,'#050608','#222c32',16,126,92,142,108+a*.5,144,106+a);
 box(x,'#0a0c0e',128,96+a,40,15);box(x,'#3a464c',128,96+a,40,4);box(x,'#0a0c0e',134,108+a,9,16);
 orb(x,90,48,32,'#3a464e','#050608');ell(x,90,49,20,18,'#000');ell(x,90,49,17,15,'#2a060a');for(let i=0;i<8;i++){const t=i/8*PI*2+.4;ell(x,90+Math.cos(t)*26,48+Math.sin(t)*25,2.2,2.2,'#6a7a80')}line(x,'#0a0c0e',7,64,60,46,84,54,120);
 for(let i=0;i<9;i++)line(x,'#0a0c10aa',5,58+i*8,156,54+i*9+p*3,182+(i%3)*8)},'#08090c');
S.o11=mk(40,40,x=>{line(x,'#14100c',7,20,3,20,32);line(x,'#a88a60',3,20,3,20,32);line(x,'#14100c',6,10,9,30,9);line(x,'#a88a60',2.4,10,9,30,9);x.strokeStyle='#14100c';x.lineWidth=7;x.beginPath();x.arc(20,20,14,.2,PI-.2);x.stroke();x.strokeStyle='#a88a60';x.lineWidth=3;x.stroke()});
S.o12=mk(32,32,x=>{x.globalAlpha=.4;ell(x,16,16,14,14,'#ff4a4a');x.globalAlpha=1;ell(x,16,16,9,9,'#c02030');ell(x,14,13,4,3,'#ffc0a0');ell(x,18,19,3,3,'#5a0810')});
S.o13=mk(32,32,x=>{x.globalAlpha=.45;ell(x,16,16,13,13,'#ff3a4a');x.globalAlpha=1;ell(x,16,16,8,8,'#0a0406');ell(x,16,16,4,4,'#ff8a7a')});
const wheel=(n,on)=>mk(56,72,x=>{box(x,'#1a2022',22,34,12,38);box(x,'#4a5a5a',24,34,4,38);box(x,'#c99a55',16,66,24,6);const c=on?'#5aff8a':'#d8523a',d=on?'#1a7a3a':'#7a1c10';for(const[q,w]of[['#0a0c0c',11],[d,8],[c,4]]){x.strokeStyle=q;x.lineWidth=w;x.beginPath();x.arc(28,24,17,0,7);x.stroke()}x.save();x.translate(28,24);x.rotate(on?.78:0);for(const r of[0,PI/2]){x.rotate(r);box(x,d,-16,-3,32,6);box(x,c,-16,-3,32,2)}x.restore();ell(x,28,24,6,6,'#e8c070');for(let i=0;i<n;i++){box(x,'#020608',28-n*7+i*14+1,45,12,16);box(x,on?'#c8ffd8':'#ffe9a0',28-n*7+i*14+3,47,8,12)}});
for(const n of[1,2,3]){S['VL'+n]=wheel(n,0);S['VL'+n+'o']=wheel(n,1)}S.VL=S.VL1;
const pad=x=>{ell(x,40,16,38,14,'#0a0c0c');ell(x,40,13,35,12,'#8a6a2a');ell(x,40,12,31,10,'#e9bd6c');ell(x,40,12,24,7,'#3a2a10');for(let i=0;i<6;i++)box(x,i%2?'#e9bd6c':'#3a2a10',22+i*6,10,6,4)};
S.PL=mk(80,30,pad);S.PL1=mk(80,70,x=>{x.save();x.translate(0,40);pad(x);x.restore();x.drawImage(S.b.c,18,0,44,56)});
S.TL=mk(120,150,x=>{line(x,'#3a3020',5,60,0,60,24);const g=x.createLinearGradient(20,0,100,0);g.addColorStop(0,'#f0d088');g.addColorStop(.35,'#c08a3a');g.addColorStop(1,'#4a2c0c');x.fillStyle=g;x.beginPath();x.moveTo(18,138);x.lineTo(22,64);x.quadraticCurveTo(26,20,60,18);x.quadraticCurveTo(94,20,98,64);x.lineTo(102,138);x.fill();box(x,'#5a3a14',12,134,96,12);box(x,'#e8c070',12,134,96,3);box(x,'#8a5a20',20,58,80,5);for(let i=0;i<7;i++)ell(x,26+i*11.4,60,2,2,'#fff0c0');x.fillStyle='#2a1a08';x.beginPath();x.arc(60,88,25,PI,0);x.lineTo(85,132);x.lineTo(35,132);x.fill();x.fillStyle='#fff4c8';x.beginPath();x.arc(60,90,20,PI,0);x.lineTo(80,132);x.lineTo(40,132);x.fill();box(x,'#ffd880',40,112,40,20);box(x,'#fffbe8',56,78,8,54);for(const s of[-1,1]){ell(x,60+s*30,42,6,6,'#3a240a');ell(x,60+s*30,42,4,4,'#8ff0e4')}});
/* walls */
T[6]=tex('#2a2630',x=>{for(let i=0;i<4;i++){const a=i*16;box(x,'#6a6258',a+2,0,10,64);box(x,'#a89c86',a+3,0,4,64);box(x,'#3a342e',a+10,0,3,64);for(let j=0;j<4;j++){box(x,'#c8bca2',a+1,j*16+4,12,5);box(x,'#4a4238',a+1,j*16+9,12,2)}}for(let i=0;i<5;i++)ell(x,R()*64,R()*64,4,3,'#1a1420')},500,.25);
T[7]=tex('#2a1a2c',x=>{for(let i=0;i<26;i++)orb(x,(i*23)%64,(i*37)%64,5+(i%4)*2,'#5a3658','#1a0c1e');for(const v of[[0,20,18,26,30,14,50,24,64,18],[6,64,14,44,34,48,44,34,64,42],[20,0,26,14,22,30]]){line(x,'#0a2a30',4,...v);line(x,'#4ad8c8',1.5,...v)}},420,.2);
T[8]=tex('#3a1018',x=>{for(let i=0;i<9;i++){box(x,'#7a2430',i*7.2,0,5,64);box(x,'#b04a50',i*7.2+1,0,1,64)}for(let j=0;j<3;j++)for(let i=0;i<8;i++)poly(x,'#e0d0b0',i*8+1,j*22+6,i*8+7,j*22+6,i*8+4,j*22+17);for(let j=0;j<3;j++)box(x,'#4a0c14',0,j*22+2,64,4)},420,.24);
F.push(tex('#2a2530',x=>{for(let i=0;i<34;i++){const a=(i*29)%64,b=(i*17)%64;ell(x,a,b,5+(i%3),3,'#3c3442');line(x,'#5a5060',1,a-4,b-1,a+3,b-2)}for(let i=0;i<7;i++)line(x,'#8a8070',2,(i*19)%60,(i*31)%60,(i*19)%60+7,(i*31)%60+3)},600,.28));CE.push(tex('#1c1826',x=>{for(let i=0;i<4;i++){box(x,'#4a4250',0,i*16+3,64,6);box(x,'#6a6070',0,i*16+3,64,2)}for(let i=0;i<8;i++)line(x,'#120c18',3,i*9,0,i*9+4,64)}));
const TG=Array.from({length:16},(_,b)=>tex('#14181c',x=>{box(x,'#4a3a1c',2,2,60,60);box(x,'#c99a55',2,2,60,3);box(x,'#1e2a30',6,7,52,50);line(x,'#c99a55',2,32,8,32,57);[['#9affe0',18,20],['#ffe9a0',46,20],['#ff9a40',18,44],['#ff4a5a',46,44]].forEach(([c,a,d],i)=>{ell(x,a,d,9,9,'#c99a55');ell(x,a,d,7,7,'#0a0c10');if(b>>i&1){ell(x,a,d,6,6,c);ell(x,a-2,d-2,2,2,'#ffffff')}else{line(x,'#2a3a40',2,a-3,d-3,a+3,d+3);line(x,'#2a3a40',2,a+3,d-3,a-3,d+3)}})},160,.12));
T[28]=TG[0];
T[29]=tex('#0b1416',x=>{for(let i=0;i<5;i++){box(x,'#1d5254',3+i*12.4,0,8,64);box(x,'#6fe8dc',4+i*12.4,0,2,64)}for(let i=0;i<3;i++){box(x,'#020608',10+i*16,24,12,16);box(x,'#ffe9a0',13+i*16,27,6,10)}},260);
T[30]=tex('#14100b',x=>{for(let i=0;i<6;i++){box(x,'#5a4420',3+i*10.5,0,6,64);box(x,'#e9bd6c',4+i*10.5,0,2,64)}ell(x,32,32,15,15,'#020608');ell(x,32,32,11,11,'#e9bd6c');box(x,'#3a2a10',25,30,14,5)},260);
Object.assign(GL,{st:[.5,.2,.18,1.6,.35],mw:[.6,.8,.3,1.8,.45],cl:[.2,.8,.7,1.8,.45],ax:[.3,1,.9,2.6,.6],ht:[1.4,.3,.25,5,.8],va:[1,.25,.2,2,.6],tw:[1.1,.2,.25,2.4,.6]});
Object.assign(SL,{o11:[.5,.4,.2],o12:[1.5,.3,.3],o13:[1.5,.3,.4]});
Object.assign(HL,{st:halo('#ff5a4a'),mw:halo('#c8ff60'),cl:halo('#e070ff'),ax:halo('#6affea'),ht:halo('#ff4a3a'),va:halo('#ff5a4a'),tw:halo('#ff3a4a')});
Object.assign(HP,{st:[0,.7,.5],mw:[0,.6,.8],cl:[0,.45,.8],ax:[0,.76,.6],ht:[0,.45,1.5],va:[0,.55,.7],tw:[0,.78,.8]});
Object.assign(SF,{st:v=>{nz(1400,200,.25,.35*v);tone('triangle',90,60,.3,.3*v)},mw:v=>{nz(500,80,.6,.7*v);tone('sawtooth',70,40,.5,.25*v)},cl:v=>{tone('sine',300,90,.3,.3*v);nz(900,300,.25,.3*v);tone('sine',200,60,.35,.25*v,.08)},ax:v=>{tone('sawtooth',62,44,.8,.35*v);nz(2400,500,.4,.3*v);tone('triangle',420,180,.5,.15*v,.1)},ht:v=>{tone('sine',58,34,.18,.9*v);tone('sine',50,30,.22,.7*v,.22)},va:v=>nz(600,200,.2,.2*v),tw:v=>{tone('sawtooth',140,46,.7,.25*v);nz(3000,200,.5,.35*v)}});
const shut=(n,c,d,paid)=>tex('#0e1416',x=>{for(let i=0;i<8;i++){box(x,i%2?'#2a3638':'#3a4a4c',2,2+i*7.6,60,7);box(x,'#5a6e70',2,2+i*7.6,60,1)}box(x,'#0a0e10',0,0,3,64);box(x,'#0a0e10',61,0,3,64);poly(x,c,8,46,22,32,8,18,16,18,30,32,16,46);poly(x,c,30,46,44,32,30,18,38,18,52,32,38,46);for(let i=0;i<2;i++){ell(x,22+i*20,8,5,5,'#04080a');ell(x,22+i*20,8,3.6,3.6,i<n?'#8aff6a':'#4a1a14');if(i<n)ell(x,21+i*20,7,1.4,1.4,'#ffffff')}if(paid){box(x,'#04080a',22,48,20,13);poly(x,'#e8a070',26,58,32,50,38,58)}},200,.18);
for(let n=0;n<3;n++){T[31+n]=shut(n,'#e0a040','#7a4a10',0);T[34+n]=shut(n,'#5fc8bc','#1a5a5a',1)}T[37]=shut(0,'#d8423a','#5a1410',0);
const lev2=(dn,c)=>mk(48,64,x=>{box(x,'#0a0e10',12,18,24,46);box(x,'#3a4244',14,20,20,40);box(x,c,12,58,24,6);box(x,c,12,18,24,3);for(let i=0;i<3;i++)ell(x,18+i*6,27,2,2,dn?'#8aff6a':'#ff4a3a');x.save();x.translate(24,42);x.rotate(dn?2.3:-.8);box(x,'#9aaca8',-2,-24,4,24);ell(x,0,-24,6,6,c);x.restore()});
S.BL=lev2(0,'#d8423a');S.BL1=lev2(1,'#d8423a');S.HS=lev2(0,'#b0a890');S.HS1=lev2(1,'#b0a890');
/* plaza landmark: a sunken ship's screw on a plinth */
S.PZ=mk(130,150,x=>{ell(x,65,142,56,8,'#0a0e10');box(x,'#2a3436',26,122,78,20);box(x,'#4a5a5c',26,122,78,4);box(x,'#1a2224',18,136,94,10);for(let i=0;i<4;i++){x.save();x.translate(65,66);x.rotate(i*PI/2+.35);x.fillStyle='#5a3a14';x.beginPath();x.moveTo(-7,0);x.bezierCurveTo(-32,-22,-26,-58,6,-60);x.bezierCurveTo(26,-50,18,-18,7,0);x.fill();x.fillStyle='#b8863a';x.beginPath();x.moveTo(-4,-4);x.bezierCurveTo(-24,-24,-20,-52,4,-55);x.bezierCurveTo(18,-46,12,-18,4,-4);x.fill();line(x,'#e8c070',2,-2,-10,-12,-30,-2,-50);line(x,'#3a7a6a',3,6,-16,11,-32);x.restore()}orb(x,65,66,16,'#f0d088','#5a3a14');ell(x,65,66,5,5,'#2a1a08');box(x,'#5a3a14',58,82,14,42);box(x,'#8a6020',58,82,5,42)});
SF.none=()=>{};
Object.assign(SF,{shut:v=>{for(let i=0;i<4;i++)nz(3200,900,.05,.4*v,i*.07);nz(900,120,.3,.9*v,.36);tone('square',95,44,.28,.5*v,.36);tone('triangle',420,180,.25,.2*v,.37)},
 shutup:v=>{for(let i=0;i<9;i++){nz(2400,800,.04,.3*v,i*.095);tone('square',150+i*9,130+i*9,.04,.12*v,i*.095)}nz(700,200,.2,.4*v,.9)},
 sink:v=>{tone('sawtooth',46,31,2.2,.42*v);tone('triangle',62,38,2.2,.4*v);nz(260,90,2.2,1*v);for(let i=0;i<7;i++)nz(1500,300,.09,.35*v,.2+i*.28+R()*.1)},thud:v=>{tone('sine',70,28,.5,1*v);nz(500,70,.45,.9*v)}});
const sfx=(n,e)=>{if(ac&&ac.state=='running')SF[n](e?1/(1+.22*Math.hypot(e.x-P.x,e.y-P.y)):1)};
function music(){if(!ac||ac.state!='running'||!(mode=='play'||mode=='gear'||mode=='map'))return;const now=ac.currentTime,k=mode=='map'&&MOOD?MOOD:mood();if(k!=MOOD){if(MOOD)swell(MOOD,0,k=='fight'||k=='boss'?.25:.9);swell(k,1,k=='fight'||k=='boss'?.12:1);MOOD=k;step=0;nt=now+.06}if(nt<now)nt=now+.05;const[d,f]=SCORE[k],o=bus(k);while(nt<now+.3){f(nt-now,step,o);step++;nt+=d()}}
setInterval(music,90);

/* ---------- game rules ---------- */
let msgT=0;const say=s=>{$('msg').textContent=s;msgT=3};
const IT={h:['체력 +6',()=>P.hp<HPM&&heal(6)],H:['체력 +20',()=>P.hp<HPM&&heal(20)],A:['방호 +25',()=>P.ar<50&&(P.ar=Math.min(50,P.ar+25))],
 a:['리벳 +8',()=>ammo('a',8)],s:['작살 +2',()=>ammo('s',2)],e:['전지 +5',()=>ammo('e',5)],Q:['',()=>1],F:['',()=>{INV.kf=Math.min(3,(INV.kf||0)+1);if(INV.kf>2)for(const e of ents)if(e.k=='F')e.gone=1;$('banner').style.setProperty('--gi',`url(${ICON.kf})`);banner('하수구 열쇠 조각',`${INV.kf} / 3`,1);return 1}],GH:['',()=>{INV.gh=1;$('banner').style.setProperty('--gi',`url(${ICON.gh})`);banner('갈고리 작살',`[${KN(KB.hook)}]`,1);return 1}],V:['기어 슬롯 +1',()=>{INV.slots=6;return 1}],m1:['키틴 조각 +1',()=>{INV.mat.m1++;return 1}],m2:['발광액 +1',()=>{INV.mat.m2++;return 1}],m3:['심해 결정 +1',()=>{INV.mat.m3++;return 1}],r:['산호 열쇠',()=>P.keys.r=1],k:['청색 열쇠',()=>P.keys.k=1],GUN:['',()=>{P.own[1]=1;P.mag[1]=MAG[1];P.am.a=Math.max(P.am.a,24);sel(1);$('banner').style.setProperty('--gi',`url(${ICON.w1})`);banner('리벳건','',1);return 1}],2:['쌍작살포',()=>gun(2,'s',4)],3:['전류 절단기',()=>gun(3,'e',8)]};
const ammo=(k,n)=>P.am[k]<MAX[k]&&(P.am[k]=Math.min(MAX[k],P.am[k]+n));
const heal=n=>{P.hp=Math.min(HPM,P.hp+hl(n));return 1};
const gun=(i,k,n)=>{if(!P.own[i])P.mag[i]=MAG[i];P.own[i]=1;P.am[k]=Math.min(MAX[k],P.am[k]+n);sel(i);return 1};
function sel(i){if(P.own[i]&&i!=P.w&&P.nw==null){P.nw=i;P.rl=0}}
function burst(x,y,c,n,z=.5,v=2){for(let i=0;i<n;i++){const l=rnd(.3,.8);parts.push({x,y,z,c,s:rnd(.02,.05),l,m:l,vx:rnd(-v,v),vy:rnd(-v,v),vz:rnd(0,3)})}}
const RED=0xff5a5ae8,TEAL=0xffb8d030,SPARK=0xff8ce0ff,PINK=0xff8a50e0;
function hurtE(e,d,ml){if(e.hp<=0||e.gone)return;if(d<9000&&(fenced(e)||e.emg>0))return;if(e.k=='cl')e.rv=1.2;if(e.ill){e.haze=1;P.hit=.1;sfx('ill',e);burst(e.x,e.y,0xfff8e8f0,8,.6,1.5);return}if(e.imm>time){if(R()<.35)sfx('clang',e);burst(e.x,e.y,SPARK,3,.6,1.6);return}if(e.lev){if(!ml)burst(e.x,e.y,SPARK,3);else if(e.lev=='BL')bossLever(e);else wallLever(e);return}if(e.vl){if(ml)valve(e);else burst(e.x,e.y,SPARK,3);return}if(e.k=='mw'&&e.dig){burst(e.x,e.y,0xff5a5068,5,.1,1.2);return}if(e.k=='st'&&e.frz&&e.st!='stun'){d*=ml?1.4:.35;if(!ml&&R()<.4)sfx('clang',e)}if(e.k=='ht'&&e.st!='stun'&&!(e.open>0)){burst(e.x,e.y,0xff3a2ae0,4,.7,1.4);if(R()<.4)sfx('clang',e);return}if(e.sw){if(ml)pull(e);else burst(e.x,e.y,SPARK,3);return}if(e.k=='b'&&ml){block[(e.y|0)*M.w+(e.x|0)]=0;e.vx=Math.cos(P.a)*6.5;e.vy=Math.sin(P.a)*6.5;sfx('clang',e);burst(e.x,e.y,SPARK,4);flood();return}if(e.k=='f'&&e.shield>0){if(ml){e.shield=0;e.st='stun';e.t=0;P.shk=.6;sfx('zap',e);burst(e.x,e.y,0xffffe080,30,.5,4);say('전하막 파괴');return}if((e.rf||0)<time){e.rf=time+.3;const a=Math.atan2(P.y-e.y,P.x-e.x);shots.push({x:e.x+Math.cos(a)*.6,y:e.y+Math.sin(a)*.6,vx:Math.cos(a)*8,vy:Math.sin(a)*8,o:'o8',d:6});sfx('zap',e)}burst(e.x,e.y,0xffffe080,4);if(!e.fs){e.fs=1;say('튕김!')}return}if(e.k=='m'&&e.st=='guard'){counter(e);return}if((e.k=='ax'||e.k=='sn')&&e.st=='vent')d*=1.4;if(e.k=='sn'&&ml&&e.fr>0&&e.st!='stun'){e.fr=0;e.cx=0;HZ=HZ.filter(h=>h.e!=e);e.st='stun';e.t=0;e.imm=0;P.shk=.7;sfx('exec');say('기습!')}if(e.k=='g'&&e.st!='stun'){d*=e.st=='vent'?2:.15;if(e.st!='vent'&&R()<.5)sfx('clang',e)}if(e.k=='d'&&e.bo>0&&!ml)d*=2;if(e.k=='i'&&!e.ill){e.dac=(e.dac||0)+d;if(e.dac>80&&ents.some(o=>o.ill&&o.par==e&&!o.gone)){e.ilg++;e.dac=0;say('허상 파괴');sfx('ill',e)}}d*=xDmg();if(P&&P.hp<=HPM*.5)d*=1+gb('berserk');if(e.k=='q'&&!ml&&e.st!='wind'&&e.st!='leap'&&e.st!='stun'){d*=.3;if(R()<.4)sfx('clang',e)}e.hp-=d;P.hit=.1;if(!ml&&e.E&&gb('brine'))e.slw=2;if(e.E&&(e.E.main||e.E.sec||e.E.mid)&&e.hp>0){const pn=e.hp<e.mx*.3?3:e.hp<e.mx*.6?2:1;if(pn>(e.pn||1))phase(e,pn)}
 if(e.k=='b'){burst(e.x,e.y,SPARK,4);if(e.hp<=0){e.gone=1;block[(e.y|0)*M.w+(e.x|0)]=0;explode(e.x,e.y,95,2.4);flood()}return}
 burst(e.x,e.y,e.k=='c'||e.k=='l'?TEAL:PINK,5);
 if(e.hp<=0&&e.k=='p'&&e.st=='wind'){pop(e);return}
 if(e.hp<=0){e.st='dead';e.t=0;stats.k++;xKill(e);if(e.id&&CH[lv])CH[lv].dead.add(e.id);sfx('die',e);if(e.k!='W'){reward(e,ml||EXG);if(!e.sum)matDrop(e,ml);if(e.k=='o')larvae(e);if(e.E.boss){for(let i=0;i<2;i++)ents.push(mat('m3',e));for(let i=0;i<4;i++)ents.push(mat(R()<.5?'m1':'m2',e));ents.push({k:'H',x:e.x,y:e.y,item:1,h:.36});bossDown(e);sfx('secret');if(e.kids)e.kids.forEach(k=>k.hp>0&&k.st!='dead'&&hurtE(k,999))}}else for(let i=0;i<5;i++)ents.push(mat('m3',e));burst(e.x,e.y,e.k=='c'||e.k=='l'?TEAL:PINK,16);if(e.k=='W'){banner('심연의 여왕 처치','');openBG();for(const o of ents)if(o.E&&o.hp>0&&(o.sum||o.home===e.home))hurtE(o,999)}return}
 if(e.st=='idle')wake(e);const lim=e.k=='W'||e.E.boss?.75-.25*(e.stn||0):e.stn?0:.45+gb('ripper');if(e.hp<e.mx*lim){e.stn=(e.stn||0)+1;e.st='stun';e.t=0;e.imm=0;P.shk=Math.max(P.shk,.3);return}if(e.st=='stun'||e.st=='leap'||e.st=='cast'||e.st=='guard'||e.st=='vent')return;if(R()<(e.k=='W'||e.E.boss?.03:e.k=='j'?.25:.45)){e.st='pain';e.t=0}}
function pop(e){if(e.st=='dead')return;e.hp=0;e.st='dead';e.t=0;stats.k++;xKill(e);if(e.id&&CH[lv])CH[lv].dead.add(e.id);sfx('boom',e);burst(e.x,e.y,0xffa0f0d0,24,.4,4);parts.push({x:e.x,y:e.y,boom:1.2,l:.4,m:.4,vx:0,vy:0,z:.3,vz:0});
 for(let i=0;i<10;i++){const a=i/10*PI*2;shots.push({x:e.x+Math.cos(a)*.3,y:e.y+Math.sin(a)*.3,vx:Math.cos(a)*5.5,vy:Math.sin(a)*5.5,o:'o5',d:6,sz:.18})}
 const d=Math.hypot(P.x-e.x,P.y-e.y);if(d<2.2&&sees(e,P))hurtP(16*(1-d/2.2*.6),e);for(const o of ents)if(o!=e&&o.E&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<2)hurtE(o,30)}
function slam(e){sfx('boom',e);P.shk=Math.max(P.shk,1);burst(e.x,e.y,0xff3a5a8a,26,.1,3);parts.push({x:e.x,y:e.y,boom:1.4,l:.4,m:.4,vx:0,vy:0,z:0,vz:0});for(let i=0;i<14;i++){const a=i/14*PI*2;shots.push({x:e.x+Math.cos(a)*.6,y:e.y+Math.sin(a)*.6,vx:Math.cos(a)*4.2,vy:Math.sin(a)*4.2,o:'o6',d:9,sz:.22})}const d=Math.hypot(P.x-e.x,P.y-e.y);if(d<2&&sees(e,P))hurtP(e.E.dmg,e)}
function brood(e){e.kids=(e.kids||[]).filter(k=>k.hp>0&&k.st!='dead');const n=Math.min(2,5-e.kids.length),w=M.w;for(let i=0;i<n;i++){let px=e.x,py=e.y;for(let t=0;t<20;t++){const a=R()*7,r=rnd(.9,1.8),qx=e.x+Math.cos(a)*r,qy=e.y+Math.sin(a)*r,c=(qy|0)*w+(qx|0);if(!L[c]&&!block[c]){px=qx;py=qy;break}}
  const k='cvpc'[R()*4|0],E=EN[k],m={k,x:px,y:py,E,hp:E.hp*[.7,.85,1][diff],st:'chase',t:0,cd:1+R(),ph:R()*9,h:E.h,r:E.r};foe(m,1);ents.push(m);e.kids.push(m);burst(px,py,0xff60ffb0,14);parts.push({x:px,y:py,boom:.8,l:.3,m:.3,vx:0,vy:0,z:.1,vz:0})}
 if(e.kids.length&&R()<.6)spawnShot({...e,E:{...e.E,o:'o2',v:5,dmg:8}},3,.2);else sfx('u',e)}
function wake(e){if(e.st=='idle'&&!e.ill&&isBig(e))bossCard(e);else if(e.st=='idle'&&e.E&&e.E.boss&&!e.ill)banner('중간 보스',e.E.n);if(e.st=='idle'){e.st='chase';alarm(e);sfx(e.k,e);const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<9)P.shk=Math.max(P.shk,e.k=='W'?1:.35)}}
function drop(e){const g=[1,2,3].filter(i=>P.own[i]).sort((a,b)=>(P.am[AK[a]]/MAX[AK[a]]+R()*.5)-(P.am[AK[b]]/MAX[AK[b]]+R()*.5))[0];ents.push({k:g?AK[g]:'h',x:e.x,y:e.y,item:1,h:.36})}
function reward(e,ml){if(ml&&!EXG&&gb('blast'))blastWave(e);if(!ml){if(gb('vamp'))heal(gb('vamp'));if(R()<.3+gb('scav'))drop(e);return}const full=P.hp>=HPM;if(full)P.ar=Math.min(50,P.ar+8);else heal((e.k=='j'?18:12)+gb('absorb'));say(full?'방호 +8':'체력 회복');drop(e);P.gain=.5;slow=.16;sfx('exec')}
let slow=0,amb=3;
function target(){let b=null,bs=9;for(const e of ents)if(e.hp>0&&!e.gone&&!fenced(e)&&!(e.emg>0)){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)-(e.k=='W'?.5:0),st=e.st=='stun';let a=Math.atan2(dy,dx)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<(st?2.4:1.5)&&a<(d<.8?1:.6)&&sees(P,e)){const s=d+a+(st?-2:0)+(e.k=='b'?3:0);if(s<bs){bs=s;b=e}}}return b}
function melee(){setTimeout(pzKeep,0);if(P.mel>0||P.cap)return;P.mel=.46;P.rl=0;sfx('w0');if(parry())return;const e=target();if(!e&&cutChain())return;if(!e){const c=Math.cos(P.a),q=Math.sin(P.a),f0=filmD(c,q,1.2);if(f0<1.2&&ray(P.x,P.y,c,q)>f0){ripple(P.x+c*f0,P.y+q*f0);return}const d=ray(P.x,P.y,c,q);if(d<1.2){crack(hc,34*(1+gb('wrench')));if(L[hc]==21&&!CRK.e21){CRK.e21=1;say('전기 잠금')}sfx('clang');burst(P.x+c*(d-.05),P.y+q*(d-.05),SPARK,4,.5,1)}return}
 const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1,v=Math.max(0,d-.8)*9;P.vx+=dx/d*v;P.vy+=dy/d*v;P.shk=Math.max(P.shk,.35);
 if(e.st=='stun'){P.inv=Math.max(P.inv,.7);if(e.k=='W'||e.E.boss){const n0=e.stn;hurtE(e,110*wm(0)*(1+gb('wrench')),1);if(e.hp>0&&e.st=='stun'&&e.stn==n0)e.st='chase';if(e.hp>0)drop(e);slow=.2;say((e.k=='W'?'여왕':e.E.n)+' 치명타');sfx('exec')}else hurtE(e,e.hp+1,1)}else{sfx('slam');hurtE(e,rnd(28,36)*wm(0)*(1+gb('wrench')),1);if(e.hp>0&&e.E&&!E0big(e)&&e.st!='stun'){e.st='pain';e.t=0}}cleave(e)}
function reload(){if(P.cap)return;const w=P.w,k=AK[w];if(!w||P.rl>0||P.nw!=null||P.mel>0||P.mag[w]>=MAG[w])return;if(P.am[k]<1){sfx('empty');return}P.rl=RT[w];P.rh=0;sfx('rl0')}
function explode(x,y,d,r){sfx('boom',{x,y});for(const c of[...CRC]){const[u,v]=cxy(c);if(Math.hypot(u-x,v-y)<r+.6)crack(c,d)}rubble(x,y,r);flash=Math.max(flash,.5);parts.push({x,y,boom:1.1,l:.4,m:.4,vx:0,vy:0,z:0,vz:0});burst(x,y,SPARK,14,.5,4);
 for(const e of ents)if(e.hp>0&&!e.gone){const q=Math.hypot(e.x-x,e.y-y);if(q<r&&q>=0&&(q<.1||sees({x,y},e)))hurtE(e,d*(1-q/r*.7))}
 const q=Math.hypot(P.x-x,P.y-y);if(q<r&&(q<.1||sees({x,y},P)))hurtP(d*.45*(1-q/r*.7),{x,y})}
function hurtP(d,s){if(!live()||P.inv>0||P.cap||s&&fenced(s)||s&&(s.E||s.o)&&safeAt(P.x,P.y))return;if(gb('bubble')&&P.bub>=1){P.bub=0;P.inv=.6;P.shk=Math.max(P.shk,.3);sfx('ill');sfx('drip');burst(P.x+Math.cos(P.a)*.4,P.y+Math.sin(P.a)*.4,0xffe4f08f,16,.6,2.4);return}if(gb('phantom')&&R()<gb('phantom')){P.inv=.4;burst(P.x+Math.cos(P.a)*.4,P.y+Math.sin(P.a)*.4,0xffffe8d0,10,.6,2);sfx('ill');say('회피');return}d=Math.min(HC?36:30,d*[.6,1,1.2][diff])*(1-gb('armor'));P.inv=[.75,.5,.45][diff]+gb('coil');P.shk=.8;const a=Math.min(P.ar,d*.5);P.ar-=a;P.hp-=d-a;knockBy(s);if(gb('thorn'))for(const o of ents)if(o.E&&o.hp>0&&o.st!='dead'&&Math.hypot(o.x-P.x,o.y-P.y)<(gb('fshell')?3:1.8)&&sees(P,o)){hurtE(o,gb('thorn'),1);if(gb('fshell')){burst(o.x,o.y,SPARK,6,.5,2);if(o.hp>0&&!o.E.boss&&o.k!='W'){o.st='pain';o.t=0}}}P.pain=Math.min(1,P.pain+d/25);sfx('hurt');if(P.hp<=0&&gb('buoy')&&!P.byu){P.byu=1;P.hp=gb('buoy');P.inv=1.6;flash=1;P.shk=1;sfx('secret');sfx('exec');say('구명 부표');return}if(P.hp<=0){P.hp=0;if(mode=='gear')show('');mode='dead';P.dt=0;unlock();if(HC){store.set('ch',null);SNAP=null}}}
function fire(){if(P.cap||P.cd>0||P.nw!=null||P.rl>0||P.mel>0)return;const w=P.w;if(!w){melee();return}
 if(P.mag[w]<1){if(P.am[AK[w]]>0){reload();return}sfx('empty');P.cd=.4;const b=[3,2,1].find(i=>P.own[i]&&P.mag[i]+P.am[AK[i]]>0);say(b?'':'탄 없음');sel(b??0);return}
 if(R()>=gb('twin'))P.mag[w]--;P.cd=[0,.16,.7,.34][w]/(P.hot>0?1+.6*gm():1);P.kick=1;P.mf=w;flash=w==2?1:.7;P.shk=Math.max(P.shk,w==2?.35:.08);sfx('w'+w);
 for(const e of ents)if(e.st=='idle'&&!fenced(e)){const b=bfs[(e.y|0)*M.w+(e.x|0)];if(b>=0&&b<9)wake(e)}
 if(w==3){shots.push({x:P.x+Math.cos(P.a)*.3,y:P.y+Math.sin(P.a)*.3,vx:Math.cos(P.a)*13,vy:Math.sin(P.a)*13,o:'arc',mine:1,d:42*wm(3)*(1+gb('lens')),sz:.22});return}
 let CHN=null;for(let i=0;i<(w==2?9:1);i++){const a=P.a+(w==2?rnd(-.11,.11):w?rnd(-.015,.015):0),dx=Math.cos(a),dy=Math.sin(a);let bd=ray(P.x,P.y,dx,dy),h=null;const hc0=hc,fd=filmD(dx,dy,bd),fm=fd<bd;hc=hc0;if(fm)bd=fd;if(!w)bd=Math.min(bd,1.35);
  for(const e of ents)if(e.hp>0&&!e.gone){const ex=e.x-P.x,ey=e.y-P.y,t=ex*dx+ey*dy;if(t>0&&t<bd+(w?0:.3)&&Math.abs(ex*dy-ey*dx)<e.r*(w?1:1.5)){bd=t;h=e}}
  if(h){EXG=w&&h.st=='stun'&&gb('fexec')?1:0;if(w==2&&!CHN)CHN=h;hurtE(h,(w==0?rnd(26,38):w==1?rnd(13,19):rnd(6,10))*wm(w)*(w?1+gb('lens'):1)*(w==2?1+gb('harp'):1)*(w&&h.st=='stun'?1+gb('crit'):1));EXG=0;if(!w)sfx('clang')}else if(fm){if(w||fd<1.3)ripple(P.x+dx*fd,P.y+dy*fd,rnd(.42,.56),i)}else if(w||bd<1.3){const hh=hc;if(L[hh]==19)crack(hh,w==2?5:14);else if(L[hh]==21&&w<3&&!CRK.e21){CRK.e21=1;say('전기 잠금')}if(!w)sfx('clang');burst(P.x+dx*(bd-.05),P.y+dy*(bd-.05),SPARK,w==2?2:4,.5,1)}}if(CHN)chain(CHN)}
function capsule(){for(const e of ents)if(e.cp){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.7&&a<.8)return e}return null}
function bench(){for(const e of ents)if(e.bench){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.7&&a<.8)return e}return null}
function ladder(){for(const e of ents)if(e.lad){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.45&&a<.75)return e}return null}
const roomFoes=r=>ents.filter(e=>e.E&&e.hp>0&&!e.gone&&!e.ill&&e.st!='dead'&&RID[(e.y|0)*M.w+(e.x|0)]==r);
/* the weapon still lying in a room, if any */
const WPK=['GUN','2','3','GH','F'],mustT=r=>{const e=roomGun(r);return e&&e.k=='F'?'열쇠 조각을 집으세요':'무기를 집으세요'},roomGun=r=>ents.find(e=>WPK.includes(e.k)&&e.item&&!e.gone&&RID[(e.y|0)*M.w+(e.x|0)]==r);
function sealTick(){if(M.sewer||!RID||!live())return;if(SEAL.on){SEAL.n=roomFoes(SEAL.r).length;SEAL.w=!SEAL.n&&!!roomGun(SEAL.r);if(!SEAL.n&&!SEAL.w){for(const c of SEAL.g||[]){L[c]=0;liftAdd(c,'rise',0,18)}for(const c in door){const D=door[c];if(D.bar==2){L[c]=D.pt;D.bar=0;liftAdd(c,'rise',D.pt,18)}}SEAL={on:0};flood();say('봉쇄 해제');sfx('shutup');sfx('secret')}return}
 const rid=RID[(P.y|0)*M.w+(P.x|0)];if(rid<0||M.rooms[rid][6]||(AR&&rid==AR.room&&!AR.done))return;const[x,y,w,h]=M.rooms[rid];if(!inR(rid))return;
 const f=roomFoes(rid);if(!f.length&&!roomGun(rid))return;let any=0;const gp=[];for(const q of M.sc||[])if(q[3]==rid||q[4]==rid)for(const c of scC(q))if(!L[c]&&!ents.some(e=>e.E&&e.hp>0&&!e.gone&&((e.y|0)*M.w+(e.x|0))==c)){L[c]=18;liftAdd(c,'drop',0,18);gp.push(c);any=1}for(const[u,v]of[...(M.put.CR?cells(M.put.CR):[]),...(M.hw?[M.hw]:[])]){const c=v*M.w+u;if(L[c]||u<x-1||u>x+w||v<y-1||v>y+h||ents.some(e=>e.E&&e.hp>0&&!e.gone&&((e.y|0)*M.w+(e.x|0))==c))continue;L[c]=18;liftAdd(c,'drop',0,18);gp.push(c);any=1}for(const c in door){const D=door[c];if(D.s||D.bar)continue;const u=c%M.w,v=c/M.w|0;if(u>=x-1&&u<=x+w&&v>=y-1&&v<=y+h){D.pt=L[c];L[c]=18;liftAdd(c,'drop',D.o>.35?0:D.pt,18);D.bar=2;D.o=0;D.go=0;any=1}}
 if(!any)return;SEAL={on:1,r:rid,n:f.length,g:gp};flood();sfx('shut');P.shk=Math.max(P.shk,.4);say(f.length?`봉쇄!`:mustT(rid))}
function arenaIn(){return inR(AR.room)}
function arenaFoes(){return ents.filter(e=>e.E&&e.hp>0&&!e.gone&&e.st!='dead'&&RID[(e.y|0)*M.w+(e.x|0)]==AR.room)}
function arenaStart(){const[x,y,w,h]=M.rooms[AR.room];AR.on=1;AR.wave=0;AR.t=1;for(const c in door){const D=door[c],u=c%M.w,v=c/M.w|0;if(u>=x-1&&u<=x+w&&v>=y-1&&v<=y+h){D.pt=L[c];L[c]=16;liftAdd(c,'drop',D.o>.35?0:D.pt,16);D.bar=1;D.o=0;D.go=0}}
 for(const e of arenaFoes())if(e.st=='idle')e.st='chase';flood();sfx('shut');sfx('W');P.shk=1;banner('아레나','')}
function arenaSpawn(list){const[x,y,w,h]=M.rooms[AR.room];for(const k of list.split(',')){let px,py,n=0;do{px=x+.5+((R()*w)|0);py=y+.5+((R()*h)|0)}while(++n<60&&(block[(py|0)*M.w+(px|0)]||L[(py|0)*M.w+(px|0)]||Math.hypot(px-P.x,py-P.y)<3.5));
  const E=EN[k],e={k,x:px,y:py,E,hp:E.hp*[.8,1,1.25][diff],st:'chase',t:0,cd:1+R(),ph:R()*9,h:E.h,r:E.r};foe(e);ents.push(e);burst(px,py,PINK,16);parts.push({x:px,y:py,boom:1,l:.4,m:.4,vx:0,vy:0,z:.2,vz:0})}sfx('W');P.shk=Math.max(P.shk,.7)}
function arenaTick(dt){if(!AR||AR.done)return;if(!AR.on){if(RID[(P.y|0)*M.w+(P.x|0)]==AR.room&&arenaIn())arenaStart();return}
 if(arenaFoes().length)return;AR.t-=dt;if(AR.t>0)return;
 if(AR.wave<AR.waves.length){arenaSpawn(AR.waves[AR.wave]);AR.wave++;AR.t=1.2;if(AR.wave>1)say(`웨이브 ${AR.wave} / ${AR.waves.length}`);return}
 if(roomGun(AR.room)){if(!AR.w){AR.w=1;say(mustT(AR.room));sfx('ping')}return}
 AR.on=0;AR.w=0;AR.done=1;CH[lv].arena=1;for(const c in door){const D=door[c];if(D.bar){L[c]=D.pt;D.bar=0;liftAdd(c,'rise',D.pt,16);if(!D.lock)open(D)}}flood();sfx('shutup');
 const[x,y,w,h]=M.rooms[AR.room];AR.loot.split(',').forEach((k,i)=>ents.push({k,x:x+w/2+(i-1)*.7,y:y+h/2,item:1,h:.36}));for(let i=0;i<2;i++)ents.push(mat('m3',{x:x+w/2,y:y+h/2+.6}));const ng=AR.gear&&INV.own[AR.gear]==null;if(ng)addGear(AR.gear,1);sfx('secret');P.shk=.5;banner('아레나 돌파',ng?`${GEAR[AR.gear].n}`:'')}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const live=()=>mode=='play'||mode=='gear';let GMK='';
function openGear(b){if(mode!='play')return;GSW=null;if(P.cap){if(P.cap.ph=='stay'){P.cap.ph='use';b=2}else if(b!=2)return}mode='gear';for(const k in K)K[k]=0;firing=tfire=false;tmx=tmy=0;mdx=0;GBENCH=b;if(b==3)GTAB=2;if(b==4)GTAB=3;gearUI();show('gear');unlock()}
let GSEL=null,GTAB=0,GSW=null,GCL=[0,''];
const pip=l=>[0,1,2].map(i=>`<span class="pp3${i<=l?' f':''}"></span>`).join('');
function gearUI(){const b=GBENCH;if(!b||GTAB==2&&b!=3||GTAB==3&&b!=4||GTAB==1&&b>2)GTAB=0;const ids=gids(),own=ids.filter(id=>INV.own[id]!=null),ns=INV.slots||5;
 $('gh').textContent=b==1?'작업대':b==2?'제작기':b==3?'합성실':b==4?'무기 개조':'기어';$('glv').innerHTML=`Lv ${lvl()}<i>체력 ${HPM}</i><i>공격 +${Math.round((xDmg()-1)*100)}%</i>`;$('gsub').textContent=GSW?'교체할 슬롯':'';
 $('mats').innerHTML=MATS.map(([k,n])=>`<span class="mat" title="${n}"><img class="ic" src="${ICON[k]}" alt="${n}">${INV.mat[k]}</span>`).join('');
 $('gtabs').innerHTML=b==4?`<button data-tab="3" class="${GTAB?'on':''}">무기</button><button data-tab="0" class="${GTAB?'':'on'}">기어</button>`:b==3?`<button data-tab="2" class="${GTAB?'on':''}">합성</button><button data-tab="0" class="${GTAB?'':'on'}">기어</button>`:b?`<button data-tab="0" class="${GTAB?'':'on'}">기어</button><button data-tab="1" class="${GTAB?'on':''}">제작</button>`:'';
 $('gpane').hidden=!!GTAB;$('csb').hidden=!GTAB;
 if(GTAB==3){$('craft').innerHTML=wuUI();sbUpd($('csb'));return}
 if(GTAB==2){$('craft').innerHTML=fuseUI();sbUpd($('csb'));return}
 if(GTAB){$('craft').innerHTML='<div class="crow">'+CRAFT.map((c,i)=>!crOk(i)?`<button class="lk" disabled><img class="ic" src="${ICON.lock}" alt=""><span>${WN[CRG[i]].replace(/[^ ]/g,'?')}</span></button>`:`<button data-cr="${i}" ${can(c[2])?'':'disabled'}><img class="ic" src="${ICON['c'+i]}" alt=""><span>${c[0]}<small>${c[1]}</small><span class="cost">${costHtml(c[2])}</span></span></button>`).join('')+(b==1?skBtn():'')+'</div>';sbUpd($('csb'));return}
 if(!GSEL||!ids.includes(GSEL))GSEL=INV.eq[0]||own[0]||ids[0];
 $('slots').innerHTML=Array.from({length:ns},(_,i)=>{const id=INV.eq[i];return`<button class="slot${id?' on':''}${id&&id==GSEL?' sel':''}${GSW?' swap':''}" data-slot="${i}" aria-label="${id?GEAR[id].n:'빈 슬롯'}">${id?`<img class="ic" src="${ICON[id]}" alt="">`:`<small>${i+1}</small>`}</button>`}).join('');
 $('glist').innerHTML='<div class="gg">'+ids.map(id=>{if(INV.own[id]==null)return`<button class="gt lk${id==GSEL?' sel':''}" data-g="${id}" aria-label="미발견">?</button>`;const on=INV.eq.includes(id);return`<button class="gt${on?' on':''}${id==GSEL?' sel':''}" data-g="${id}" aria-label="${GEAR[id].n}"><img src="${ICON[id]}" alt=""><i>${pip(INV.own[id])}</i></button>`}).join('')+'</div>';
 const id=GSEL,dv=$('gdet');
 if(INV.own[id]==null)dv.innerHTML='<div class="gbig">?</div><h3>미발견</h3>';
 else{const g=GEAR[id],l=INV.own[id],on=INV.eq.includes(id),c=l<2?cost(id):null;dv.innerHTML=`<img class="gbig" src="${ICON[id]}" alt=""><h3>${g.n}</h3><span class="pips">${pip(l)}</span><p class="gd">${g.d(l)}</p>${l<2?`<p class="nx">> ${g.d(l+1)}</p>`:''}<div class="btns"><button class="hot" data-eq="${id}">${on?'해제':'장착'}</button>${(b==1||b==3)&&c?`<button data-up="${id}" ${can(c)?'':'disabled'}>강화 ${costHtml(c)}</button>`:''}</div>`}
 sbUpd($('gsb'))}
function toggleEq(id){if(INV.own[id]==null)return;const i=INV.eq.indexOf(id);if(i>=0){INV.eq.splice(i,1);GSW=null}else if(INV.eq.length<(INV.slots||5))INV.eq.push(id);else{GSW=GSW==id?null:id;sfx('drip');gearUI();return}applyGear();sfx('item');gearUI()}
function sbInit(root){if(root.sbi)return;root.sbi=1;const v=root.querySelector('.sbv'),r=document.createElement('div');r.className='sbr';r.innerHTML='<button class="sbu" aria-label="위로">▲</button><div class="sbt"><i class="sbh"></i></div><button class="sbd" aria-label="아래로">▼</button>';root.append(r);
 const t=r.querySelector('.sbt'),h=r.querySelector('.sbh'),mv=d=>{v.scrollTop+=d;sbUpd(root)};
 root.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();mv(e.deltaY*(e.deltaMode?40:1)*.8)},{passive:false});
 r.querySelector('.sbu').onclick=()=>mv(-90);r.querySelector('.sbd').onclick=()=>mv(90);
 t.addEventListener('pointerdown',e=>{if(e.target==h)return;const q=h.getBoundingClientRect();mv((e.clientY<q.top?-1:1)*v.clientHeight*.85)});
 h.addEventListener('pointerdown',e=>{e.preventDefault();h.setPointerCapture(e.pointerId);h.classList.add('dn');const y0=e.clientY,s0=v.scrollTop,k=(v.scrollHeight-v.clientHeight)/Math.max(1,t.clientHeight-h.offsetHeight),m=ev=>{v.scrollTop=s0+(ev.clientY-y0)*k;sbUpd(root)},up=()=>{h.classList.remove('dn');h.removeEventListener('pointermove',m);h.removeEventListener('pointerup',up)};h.addEventListener('pointermove',m);h.addEventListener('pointerup',up)});
 let ty=null;v.addEventListener('pointerdown',e=>{if(e.pointerType=='touch')ty=e.clientY});v.addEventListener('pointermove',e=>{if(ty!=null&&e.pointerType=='touch'){mv(ty-e.clientY);ty=e.clientY}});addEventListener('pointerup',()=>ty=null);
 new ResizeObserver(()=>sbUpd(root)).observe(v)}
function sbUpd(root){sbInit(root);const v=root.querySelector('.sbv'),t=root.querySelector('.sbt'),h=root.querySelector('.sbh'),ov=v.scrollHeight-v.clientHeight;root.classList.toggle('ovf',ov>2);if(ov<=2)return;const th=Math.max(30,t.clientHeight*v.clientHeight/v.scrollHeight);h.style.height=th+'px';h.style.transform=`translateY(${(t.clientHeight-th)*v.scrollTop/ov}px)`}

let SWT=2;
function sewTick(dt){if((SWT-=dt)>0)return;SWT=rnd(2.6,4.4)*[1,1,1.8,1,1.6][SWJ];ents=ents.filter(e=>!(e.E&&e.st=='dead'&&e.t>3));if(ents.filter(e=>e.E&&e.hp>0&&e.st!='dead').length>=[9,9,7,9,8][SWJ])return;
 const ns=ents.filter(e=>e.nest&&Math.hypot(e.x-P.x,e.y-P.y)>4.5);if(!ns.length)return;const n=ns[R()*ns.length|0],w=M.w,c=(n.y|0)*w+(n.x|0),op=[c+1,c-1,c+w,c-w].filter(q=>!L[q]&&!block[q]);if(!op.length)return;const q=op[R()*op.length|0];
 const k=(SWK||['c'])[R()*(SWK||['c']).length|0],E=EN[k],e={k,x:q%w+.5,y:(q/w|0)+.5,E,hp:E.hp*[.8,1,1.25][diff],st:'chase',t:0,cd:1+R(),ph:R()*9,h:E.h,r:E.r};foe(e);ents.push(e);burst(e.x,e.y,0xff60ff90,14);sfx(k,e)}
function checkpoint(){SNAP=snapshot('cp'+curRoom);store.set('ch',SNAP);sfx('secret');banner('체크포인트','저장')}
const ladBoss=()=>CH[lv==2?4:lv+1]?null:ents.find(o=>o.E&&(o.E.main||o.k=='W')&&o.hp>0&&!o.ill&&o.st!='dead');
function climb(e){if(fadeing)return;if(e.lad=='O'&&!M.sewer&&lockedO(e)){if(hasSK())unlockO(e);else{say(`잠김 · 열쇠 조각 ${INV.kf||0}/3`);sfx('lock');sfx('clang',e);P.shk=Math.max(P.shk,.15)}return}if(e.gr>.35)return;if(e.lad=='Z'){const b=ladBoss();if(b){say('보스 처치 필요');sfx('lock');return}}let n=e.lad=='Z'?(lv==2?4:lv+1):lv==4?2:lv-1,via=e.lad=='Z'?'down':'up';if(e.lad=='O'){if(M.sewer){n=M.fl;via='sewo'}else{n=SWL[lv];via='sew'+lv}}fadeing=1;sfx('door');$('fade').style.opacity=1;const P0=P;setTimeout(()=>{if(P==P0&&P.hp>0&&mode!='title')enter(n,via);fadeing=0;$('fade').style.opacity=0},380)}
function enter(n,via){if(CH[lv]&&mode!='title'&&L){CH[lv].keys=P.keys;CH[lv].L=L}const first=!CH[n];if(first)CH[n]=newCH(n);P.keys=CH[n].keys;P.cap=null;BGT=0;if(via=='sewo')CH[n].pz.add('OU');shots=[];load(n,false,via);
 banner(LV[n].n,LV[n].sewer?(first?'':''):via=='sewo'?'':via=='up'?'':first&&n?'':via=='down'?'':'');SNAP=snapshot(via);store.set('ch',SNAP)}
function front(){const d=ray(P.x,P.y,Math.cos(P.a),Math.sin(P.a));return d<1.6?hc:-1}
function use(){setTimeout(pzKeep,0);if(P.cap){capExit();return}if(scBox()){scBoxUse(scBox());return}{const q=handle();if(q){hurtE(q,1,1);return}}if(lift()){trueEnd();return}{const jb=junction();if(jb&&!ladder()&&!bench()&&!capsule()&&!fuser()&&!press()){repair(jb);return}}if(bench()){openGear(1);return}if(capsule()){capIn(capsule());return}if(fuser()){openGear(3);return}if(press()){openGear(4);return}const ld=ladder();if(ld){climb(ld);return}const c=front(),D=door[c];if(c<0)return;if(L[c]==17){const cost=MD[c];if(!can(cost)){say('봉인 '+costTxt(cost));sfx('lock');return}for(const k in cost)INV.mat[k]-=cost[k];sinkGate(c);CH[lv].unl.add(c);sfx('forge');P.shk=.5;banner('봉인 해제','');flood();return}
 if(L[c]==18){say(SEAL.w?mustT(SEAL.r):`봉쇄 ${SEAL.n||0}`);sfx('lock');return}
 if(L[c]==16){say('철창');sfx('lock');return}if(L[c]==28){truthGate(c);return}if(L[c]==29||L[c]==30||L[c]==38){sfx('lock');return}if(L[c]>30&&L[c]<38){scUse(c);return}if(L[c]==9){if(ents.some(o=>o.E&&o.E.main&&o.hp>0&&o.st!='dead')){say('해치 잠김');sfx('lock')}else finish();return}
 if(D&&!D.go){if(D.lock){if(!P.keys[D.lock]){say((D.lock=='r'?'산호':'청색')+' 열쇠 필요');sfx('lock');return}D.lock='';CH[lv].unl.add(c);say('잠금 해제')}if(D.s){stats.s++;CH[lv].sec.add(c);say('비밀 발견');sfx('secret')}open(D)}}
function open(D){if(D.bar)return;if(D.go<0)D.go=1;if(!D.go){D.go=1;sfx('door',{x:D.x+.5,y:D.y+.5});setTimeout(flood,0)}D.t=4}
function spawnShot(e,n,sp){const E=e.E,a=leadA(e,E.v);sfx('spit',e);for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*sp,v=E.v*[.85,1,1.06][diff];shots.push({x:e.x+Math.cos(b)*.3,y:e.y+Math.sin(b)*.3,vx:Math.cos(b)*v,vy:Math.sin(b)*v,o:E.o,d:E.dmg*rnd(.8,1.2)})}}
const minion=(x,y)=>{stats.kt++;burst(x,y,PINK,10);return foe({k:'c',x,y,E:EN.c,hp:48,mx:48,st:'chase',t:0,cd:1,ph:R()*9,h:EN.c.h,r:EN.c.r},1)};
function ai(e,dt){const E=e.E;e.t+=dt;if(e.gone)return;if(e.st=='dead'){if(e.t>ROT1)e.gone=1;return}if(e.emg>0)return;e.ph+=dt;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||.01;if(e.ill){illAI(e,dt,d,dx,dy);return}
 if(e.k=='p'&&e.st=='wind'){if(e.t>.85)pop(e);return}
 if(e.k=='u'&&e.st=='wind'){if(e.t>.9){e.st='chase';e.t=0;e.cd=E.cd*[1.2,1,.8][diff];brood(e)}return}
 if(e.k=='x'&&e.st=='wind'&&!e.lp){if(e.t>.75){e.st='chase';e.t=0;e.cd=E.cd*[1.2,1,.8][diff];slam(e)}return}
 if((e.st=='idle'||e.st=='chase')&&fenced(e)){e.al=0;return}
 if(e.st=='idle'){if(d<11&&sees(e,P)||e.al>0&&(e.al-=dt)<=0)wake(e);return}
 if(e.st=='stun'){if(e.t>(e.k=='W'?3.2:2.8)){e.st='chase';e.cd=.3}return}
 if(e.st=='leap'){move(e,e.lx*dt,e.ly*dt,.3);if(d<.95&&!e.hitp&&sees(e,P)){e.hitp=1;hurtP(E.dmg*1.2,e)}if(e.t>(e.ld||('qx'.includes(e.k)?.7:.42))){e.st='chase';e.t=0;e.cd=1.3;hitRun(e);sfx('slam',e);if(e.k=='f')ring(e,6+4*(e.pn||1),'o8',4.2,8);if(e.k=='m')spawnShot({...e,E:{...e.E,o:'o10',v:6.5,dmg:12}},(e.pn||1)>2?3:1,.25);e.ld=0}return}
 if(e.st=='pain'){if(e.t>.22)e.st='chase';return}
 if(BAI[e.k]&&BAI[e.k](e,dt,d,d<60&&sees(e,P),dx,dy))return;
 if(e.st=='wind'){if(E.sh&&d<4.6&&DPT()>1&&!E0big(e))flee(e,(e.k=='w'?1.7:2.3)*dt,Math.min(e.r*.8,.45));if(e.t>(e.lp?(e.wd||('qx'.includes(e.k)?.8:.5)):e.k=='c'?.3:e.k=='n'?.85:.42)){if(e.lp){e.lp=0;e.st='leap';e.t=0;e.hitp=0;const lv2=e.lv||(e.k=='v'?10:e.k=='q'?7:e.k=='x'?7.5:8);e.lx=dx/d*lv2;e.ly=dy/d*lv2;sfx('c',e);return}e.st='chase';e.t=0;e.cd=E.cd*rnd(.7,1.3)*[1.2,1,.88][diff];if(!E.sh||d<1.35){if(d<1.55&&sees(e,P))hurtP(E.dmg*rnd(.8,1.2),e);hitRun(e)}else if(e.k=='W'){R()<.5?spawnShot(e,7,.2):spawnShot(e,3,.07)}else spawnShot(e,E.sh,.22)}return}
 e.cd-=dt;const los=d<60&&sees(e,P);
 if(e.k=='W'){const q=e.hp/e.mx,n=q<.33?2:q<.66?1:0;if(n>(e.sp||0)){e.sp=n;sfx('W',e);say('증원');for(const[x,y]of[[6.5,11.5],[18.5,11.5],[12.5,4.5],[17.5,4.5]].slice(0,2+n)){ents.push(minion(x,y))}}}
 if(e.k=='W'){e.tm=(e.tm||0)+dt;if(e.tm>13){e.tm=0;if(ents.filter(o=>o.k=='c'&&o.hp>0).length<3)ents.push(minion(R()<.5?6.5:18.5,11.5))}}
 if(e.k=='u'&&los&&e.cd<=0&&d<13){e.st='wind';e.t=0;sfx('u',e);return}
 if(e.k=='x'&&los&&e.cd<=0){if(d<2.4){e.st='wind';e.t=0;sfx('x',e);return}if(d>3&&d<8){e.st='wind';e.lp=1;e.t=0;sfx('x',e);return}}
 if('cvq'.includes(e.k)&&los&&e.cd<=0&&e.tok!==0&&d>2&&d<(e.k=='q'?7:5)){e.st='wind';e.lp=1;e.t=0;return}
 if(e.k=='p'&&d<2.1){e.st='wind';e.t=0;sfx('p',e);return}
 if(los&&e.cd<=0&&d<(E.sh?13:1.2)){e.st='wind';e.t=0;return}
 steer(e,dt,d,los,dx,dy)}


/* ---------- v14: bosses, phases, illusions, puzzles, breakable walls ---------- */
const ring=(e,n,o,v,d)=>{const a0=R()*7;for(let i=0;i<n;i++){const a=a0+i/n*PI*2;shots.push({x:e.x+Math.cos(a)*.5,y:e.y+Math.sin(a)*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,o,d,sz:.24})}};
function phase(e,pn){e.pn=pn;e.imm=time+1.1;const E=e.E;e.E={...E,sh:E.sh?E.sh+2:0,sp:E.sp*1.18,cd:E.cd*.8,dmg:E.dmg*1.1};e.st='chase';e.t=0;e.cd=.8;
 banner(`${E.n} ${'I'.repeat(pn)}`,'');sfx(e.k,e);sfx('boom',e);P.shk=1;flash=Math.max(flash,.8);burst(e.x,e.y,0xff6a8aff,30,.6,4);parts.push({x:e.x,y:e.y,boom:1.6,l:.45,m:.45,vx:0,vy:0,z:.3,vz:0});
 ring(e,10+pn*4,E.o||'o6',4,7);if(e.k=='i')e.ilg=(e.ilg||0)+1,e.mc=1.5;if(e.k=='f')e.sc=.5;if(e.k=='d')e.bc=1;if(e.k=='g'&&pn==3)for(let i=0;i<2;i++)rust(e)}
function rust(e){const a=R()*7,x=e.x+Math.cos(a)*1.4,y=e.y+Math.sin(a)*1.4,c=(y|0)*M.w+(x|0);if(L[c]||block[c])return;const m=foe({k:'q',x,y,st:'chase',t:0,cd:1+R(),ph:R()*9},1);ents.push(m);burst(x,y,0xff3a6aa0,16)}
function mirage(e){e.ilg=(e.ilg||0)+1;e.dac=0;const n=[3,5,7][(e.pn||1)-1],offs=[0,-.42,.42,-.84,.84,-1.26,1.26].slice(0,n),real=R()*n|0,r0=clamp(Math.hypot(P.x-e.x,P.y-e.y),3.2,6.2);
 offs.forEach((o,k)=>{let x=0,y=0,ok=0;const rs=[];for(let r=r0;r<7.2;r+=.4)rs.push(r);for(let r=r0-.4;r>2.1;r-=.4)rs.push(r);
  for(const da of[0,.1,-.1,.2,-.2]){const a=P.a+o+da;for(const r of rs){x=P.x+Math.cos(a)*r;y=P.y+Math.sin(a)*r;const c=(y|0)*M.w+(x|0);if(!L[c]&&!block[c]&&clear(P.x,P.y,x,y)&&!ents.some(q=>q.ill&&!q.gone&&q.g==e.ilg&&Math.hypot(q.x-x,q.y-y)<.9)){ok=1;break}}if(ok)break}
  if(!ok)return;burst(x,y,0xffffd8e8,16,.8,2.5);parts.push({x,y,boom:.9,l:.3,m:.3,vx:0,vy:0,z:.4,vz:0});
  if(k==real){e.x=x;e.y=y;e.st='chase';e.cd=rnd(.8,1.6)}else ents.push({k:'i',ill:1,par:e,g:e.ilg,x,y,E:e.E,hp:1e9,mx:1e9,st:'chase',t:0,cd:rnd(.8,2),ph:R()*9,h:e.h,r:e.r,haze:0,life:16,pn:e.pn})});
 flash=Math.max(flash,.6);P.shk=Math.max(P.shk,.4)}
function illAI(e,dt,d,dx,dy){const p=e.par;e.haze=Math.max(0,e.haze-dt*.42);e.life-=dt;
 if(!p||p.hp<=0||p.st=='dead'||p.st=='stun'||e.life<=0||p.ilg!=e.g){e.gone=1;e.hp=0;burst(e.x,e.y,0xfff0d8c8,14,.6,2);return}
 if(e.st=='pain'&&e.t>.22)e.st='chase';
 if(e.st=='wind'){if(e.t>.42){e.st='chase';e.t=0;e.cd=rnd(1.6,2.6);const a=Math.atan2(dy,dx),n=p.E.sh||3;for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*.22;shots.push({x:e.x,y:e.y,vx:Math.cos(b)*6,vy:Math.sin(b)*6,o:'o7',d:0,fake:1})}sfx('spit',e)}return}
 e.cd-=dt;if(e.cd<=0&&d<14&&sees(e,P)){e.st='wind';e.t=0;return}
 const s=Math.sin(e.ph*.9+e.x)>0?1:-1,f=d<3?-.6:d>6?.8:.1,tx=dx/d,ty=dy/d,sp=e.E.sp*dt;move(e,(tx*f-ty*s*.8)*sp,(ty*f+tx*s*.8)*sp,.4)}
const BAI={
 i(e,dt,d,los){e.mc=(e.mc??3)-dt;if(e.st=='cast'){if(e.t>1.05){e.st='chase';e.t=0;mirage(e);e.mc=rnd(7.5,9.5)-((e.pn||1)-1)*1.5}return 1}
  if(e.mc<=0&&los&&d<15&&e.st=='chase'){e.st='cast';e.t=0;sfx('ill',e);return 1}return 0},
 f(e,dt,d,los){e.sc=(e.sc??6)-dt;if(e.shield>0)e.shield-=dt;e.c2=(e.c2??3)-dt;
  if(e.st=='cast'){if(e.t>.9){e.st='chase';e.t=0;e.shield=5+(e.pn||1);sfx('zap',e);burst(e.x,e.y,0xffffe080,18,.6,3)}return 1}
  if(e.st!='chase')return 0;
  if(e.sc<=0&&!(e.shield>0)&&los){e.st='cast';e.t=0;e.sc=rnd(10,12)-(e.pn||1);sfx('f',e);return 1}
  if(e.c2<=0&&los&&d>2.5&&d<10){e.st='wind';e.lp=1;e.wd=.55;e.ld=.6;e.lv=9.5;e.t=0;e.c2=rnd(4,6)-(e.pn||1)*.6;sfx('f',e);return 1}return 0},
 m(e,dt,d,los){e.gc=(e.gc??4)-dt;
  if(e.st=='guard'){if(e.t>1.7-(e.pn||1)*.2){e.st='chase';e.t=0;e.cd=.4}return 1}
  if(e.st!='chase')return 0;
  if(e.gc<=0&&los&&d<9){e.st='guard';e.t=0;e.gc=rnd(4.5,6.5)-(e.pn||1)*.6;sfx('m',e);return 1}
  if(los&&e.cd<=0&&d>1.8&&d<7){e.st='wind';e.lp=1;e.wd=.35-(e.pn||1)*.05;e.ld=.32;e.lv=12;e.t=0;return 1}return 0},
 d(e,dt,d,los,dx,dy){e.bc=(e.bc??5)-dt;
  if(e.bo>0){e.bo-=dt;DKT=1;if(e.bo<=0)0}
  else if(e.bc<=0&&los&&e.st=='chase'){e.bo=3+1.5*(e.pn||1);e.bc=rnd(11,13);sfx('d',e);P.shk=.5;say('암전')}
  if(e.st!='chase')return 0;
  if(e.cd<=0&&los&&d>1.4&&d<(e.bo>0?7:5)){e.st='wind';e.lp=1;e.wd=e.bo>0?.25:.5;e.ld=.45;e.lv=9.5;e.t=0;e.cd=e.bo>0?1.3:2;return 1}
  if(e.bo>0){e.cd-=dt;if(d>1)move(e,dx/d*2.6*dt,dy/d*2.6*dt,.45);if(d<1.3&&e.cd<=0&&sees(e,P)){e.cd=1;hurtP(e.E.dmg,e);sfx('d',e)}return 1}return 0},
 g(e,dt,d,los){if(e.st=='vent'){if(e.s2>0&&(e.s2-=dt)<=0)slam(e);if(e.t>2.8-(e.pn||1)*.3){e.st='chase';e.t=0;e.cd=1.2;sfx('clang',e)}if(R()<dt*16)parts.push({x:e.x+rnd(-.2,.2),y:e.y+rnd(-.2,.2),z:1.1,c:0xffd8dce0,s:.06,l:.9,m:.9,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:.6,up:1});return 1}
  if(e.st=='wind'&&!e.lp){if(e.t>1){e.st='vent';e.t=0;slam(e);if((e.pn||1)>1)e.s2=.35;if(e.pn==3)rust(e);sfx('g',e);if(!e.vs){e.vs=1;say('투구 개방')}}return 1}
  if(e.st!='chase')return 0;
  if(los&&e.cd<=0){if(d<2.6){e.st='wind';e.t=0;sfx('g',e);return 1}if(d>3.5&&d<8){e.st='wind';e.lp=1;e.wd=.8;e.ld=.8;e.lv=6.5;e.t=0;sfx('g',e);return 1}}return 0}};
function counter(e){const a=Math.atan2(P.y-e.y,P.x-e.x);e.st='leap';e.t=0;e.hitp=0;e.ld=.3;e.lx=Math.cos(a)*14;e.ly=Math.sin(a)*14;e.gc=rnd(4,6);sfx('m',e);sfx('slam',e);P.shk=.8;burst(e.x,e.y,0xffffffff,20,.6,3);
 spawnShot({...e,E:{...e.E,o:'o10',v:8,dmg:12}},(e.pn||1)>2?3:1,.25);say('반격!')}
function bossDown(e){const E=e.E;gateTex();if(e.k=='ht')for(const o of ents)if(o.E&&o!=e&&o.hp>0&&o.st!='dead'&&(o.sum||o.k=='va'||o.home===e.home))setTimeout(()=>hurtE(o,9999),0);for(const o of ents)if(o.ill)o.gone=1,o.hp=0;
 if(E.main){for(let i=0;i<3;i++)ents.push(mat('m3',e));banner(E.n+' 처치',lv==4?'해치 개방':'');openBG()}
 else if(E.sec){const g=E.gear,ng=g&&INV.own[g]!=null?0:1;if(ng)addGear(g,1);ents.push(mat('m3',e));banner(''+E.n,`봉인 ${sealN()} / 4`+(ng?' · '+GEAR[g].n:''),ng)}
 else banner(E.n+' 처치','')}
function larvae(e){sfx('o',e);burst(e.x,e.y,0xff60c0a0,26,.4,3);for(let i=0;i<3;i++){const a=i*2.1+R(),x=e.x+Math.cos(a)*.5,y=e.y+Math.sin(a)*.5,c=(y|0)*M.w+(x|0);if(L[c]||block[c])continue;const m=foe({k:'v',x,y,st:'chase',t:0,cd:.6+R(),ph:R()*9},1);m.hp=m.mx=24;m.h*=.75;ents.push(m)}}
/* walls you have to break */
const cxy=c=>[c%M.w+.5,(c/M.w|0)+.5];
function crack(c,dmg){if(L[c]!=19)return;CRK[c]=(CRK[c]??70)-dmg;const[u,v]=cxy(c),ax=clamp(P.x,u-.55,u+.55),ay=clamp(P.y,v-.55,v+.55);burst(ax,ay,0xff6a8a90,6,.5,1.5);sfx('crack',{x:u,y:v});P.shk=Math.max(P.shk,.12);
 if(CRK[c]>0){if(!CRK['s'+c]){CRK['s'+c]=1;0}return}
 L[c]=0;seen[c]=1;CH[lv].brk.add(c);stats.s++;CRC=CRC.filter(q=>q!=c);for(let i=0;i<3;i++)burst(u,v,0xff4a5a60,14,.5,3);parts.push({x:u,y:v,boom:1.2,l:.4,m:.4,vx:0,vy:0,z:.3,vz:0});sfx('boom',{x:u,y:v});sfx('secret');P.shk=.7;banner('무너진 벽','');flood()}
function rubble(x,y,r){for(const c of[...RBC]){const[u,v]=cxy(c);const rd=Math.hypot(u-x,v-y),rk=Math.min(1,.76/(rd||1));if(rd>r+.6||!clear(x,y,u+(x-u)*rk,v+(y-v)*rk))continue;L[c]=0;CH[lv].brk.add(c);RBC=RBC.filter(q=>q!=c);for(let i=0;i<4;i++)burst(u,v,0xff3a5a7a,16,.4,3.5);sfx('crack',{x:u,y:v});say('잔해 제거');sfx('secret');flood()}}
function shock(c){if(L[c]!=21)return;const[u,v]=cxy(c);sinkGate(c);CH[lv].pz.add('ED:'+c);burst(u,v,0xffffe080,30,.5,3);flash=Math.max(flash,.7);sfx('zap',{x:u,y:v});sfx('secret');say('잠금 해제');flood()}
function pull(e){if(e.k=='SW1'){0;sfx('clang');return}e.k='SW1';CH[lv].pz.add('SW');sfx('clang');sfx('lock');P.shk=.3;for(const c of GTC){sinkGate(c);const[u,v]=cxy(c);burst(u,v,SPARK,12,.5,2)}GTC=[];say('철문 개방');flood()}
let BBT=0,RBC=[],GTC=[];
function bub(dt){for(const e of ents){if(e.k=='b'&&!e.gone&&(e.vx||e.vy)){const ok=move(e,e.vx*dt,e.vy*dt,.26);const f=Math.max(0,1-dt*2.4);e.vx*=f;e.vy*=f;if(!ok||Math.hypot(e.vx,e.vy)<.25)e.vx=e.vy=0}
  if(e.disp&&(e.dt=(e.dt??1)-dt)<=0){e.dt=5;const[sx,sy]=e.sp;if(!ents.some(o=>o.k=='b'&&!o.gone&&Math.hypot(o.x-sx,o.y-sy)<1.2)){ents.push({k:'b',x:sx,y:sy,hp:20,h:.62,r:.28});burst(sx,sy,0xff60d0ff,12,.6,2);sfx('forge',{x:sx,y:sy})}}}
 if((BBT-=dt)>0)return;BBT=.12;for(const c of CRC){const u=c%M.w,v=c/M.w|0;if(Math.hypot(u+.5-P.x,v+.5-P.y)>8)continue;for(const n of[c+1,c-1,c+M.w,c-M.w])if(!L[n]&&R()<.55){const nx=n%M.w+.5-(u+.5),ny=(n/M.w|0)+.5-(v+.5),o=rnd(-.42,.42);parts.push({x:u+.5+nx*.52+ny*o,y:v+.5+ny*.52+nx*o,z:rnd(.05,.3),c:0xfff8ecc8,s:rnd(.025,.05),l:1.1,m:1.1,vx:nx*.12,vy:ny*.12,vz:rnd(.4,.7),up:1});break}}}
function hidRooms(m,lay){const o=[];if(!m.put.CR)return o;for(const[cx,cy]of cells(m.put.CR)){const c=cy*m.w+cx;if(!lay||lay[c]!=19)continue;const r=m.rooms.find(r=>r[7]&&cx>=r[0]-1&&cx<=r[0]+r[2]&&cy>=r[1]-1&&cy<=r[1]+r[3]);if(r)o.push([c,r])}return o}
const hidCells=(c,r,w,sn,f)=>{f(r[0],r[1],r[2],r[3]);for(let v=r[1]-1;v<=r[1]+r[3];v++)for(let u=r[0]-1;u<=r[0]+r[2];u++){if(u>=r[0]&&u<r[0]+r[2]&&v>=r[1]&&v<r[1]+r[3])continue;const q=v*w+u;if(q==c||!sn[q])f(u,v,1,1)}};
function hidMap(x,m,C,lay,X,Y,s){for(const[c,r]of hidRooms(m,lay)){if(!C.seen[c])continue;x.fillStyle='#0a2629';hidCells(c,r,m.w,C.seen,(u,v,a,b)=>x.fillRect(X+u*s,Y+v*s,a*s,b*s));x.fillStyle='#071c1f';for(let k=0;k<r[2];k+=2)x.fillRect(X+(r[0]+k)*s,Y+r[1]*s,s,r[3]*s)}}


/* ---------- v15: 45-degree walls, junction boxes, sewer key, grapple, menus ---------- */
Object.assign(KB,cfg.keys||{});
const dsol=(t,fx,fy)=>t==24?fx+fy<1:t==25?fy<fx:t==26?fy>fx:fx+fy>1;
function dgHit(t,mx,my,px,py,dx,dy,de,dex){const c=my*M.w+mx;
 if(de>0){const ex=clamp(px+dx*de-mx,.001,.999),ey=clamp(py+dy*de-my,.001,.999);if(dsol(t,ex,ey)){hc=c;hu=hs?ex:ey;if(hs?dy<0:dx>0)hu=1-hu;return de}}
 const k=t==24||t==27,dn=k?dx+dy:dx-dy;if(Math.abs(dn)<1e-9)return -1;const dd=k?(mx+my+1-px-py)/dn:(mx-my-px+py)/dn;
 if(dd>=Math.max(0,de)-1e-6&&dd<=dex+1e-6){hc=c;hu=clamp(px+dx*dd-mx,0,.999);hs=k?1:0;return Math.max(.02,dd)}return -1}
function dgTri(x,t,X,Y,s,fl,wl){x.fillStyle=fl;x.fillRect(X,Y,s,s);const p={24:[0,0,1,0,0,1],25:[0,0,1,0,1,1],26:[0,0,0,1,1,1],27:[1,0,1,1,0,1]}[t];x.fillStyle=wl;x.beginPath();x.moveTo(X+p[0]*s,Y+p[1]*s);x.lineTo(X+p[2]*s,Y+p[3]*s);x.lineTo(X+p[4]*s,Y+p[5]*s);x.fill()}
/* map: only the room you stand in gets revealed by sight */
let CRB=null;
function setRoom(n){curRoom=n;if(n<0){CRB=null;return}const[x,y,a,b]=M.rooms[n];CRB=[x-1,y-1,x+a,y+b]}
function canSee(c){if(!CRB)return 0;const u=c%M.w,v=c/M.w|0;return u>=CRB[0]&&u<=CRB[2]&&v>=CRB[1]&&v<=CRB[3]}
/* junction boxes */
function jbPlace(C){if(M.sewer)return;const w=M.w,occ=new Set(ents.map(e=>(e.y|0)*w+(e.x|0)));M.rooms.forEach((r,n)=>{const[x,y,rw,rh,t,f,cp]=r;if(cp||rw*rh<12||rw<3||rh<3||(n*7+lv*3)%4!=1)return;
 const row=(v,dy)=>{for(let k=0;k<rw-2;k++){const u=x+1+((k*5+n*3)%(rw-2)),c=v*w+u,wc=c+dy*w;if(L[c]||occ.has(c)||!(L[wc]>0&&L[wc]<9))continue;if([c-1,c+1,wc-1,wc+1].some(q=>L[q]>9)||M.hw&&Math.hypot(u-M.hw[0],v+dy-M.hw[1])<2)continue;return[u,v,dy]}return null};
 const p=row(y,-1)||row(y+rh-1,1);if(!p)return;const[u,v,dy]=p;ents.push({k:C&&C.jb&&C.jb.has(n)?'JB1':'JB',jb:n,wq:[0,-dy,u+.5,v+.5],x:u+.5,y:v+.5+dy*.4,h:.42,z:.34});occ.add(v*w+u)})}
function lightRoom(n,k=1){const[x,y,rw,rh]=M.rooms[n],e=ents.find(o=>o.jb==n),bx=e?e.x:x+rw/2,by=e?e.y:y+rh/2;
 for(let v=Math.max(0,(y-1)*LS);v<Math.min(M.h*LS,(y+rh+1)*LS);v++)for(let u=Math.max(0,(x-1)*LS);u<Math.min(LW,(x+rw+1)*LS);u++){const cx2=(u+.5)/LS,cy2=(v+.5)/LS,t=L[(cy2|0)*M.w+(cx2|0)];if(t&&t<10)continue;const d=Math.hypot(cx2-bx,cy2-by),q=k*(.3+.55/(1+d*d*.05)),o=(v*LW+u)*3;for(const a of[lm,lmB]){a[o]+=.44*q;a[o+1]+=.38*q;a[o+2]+=.27*q}}}
function junction(){for(const e of ents)if(e.jb!=null){const d=Math.hypot(e.x-P.x,e.y-P.y);let a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<1.6&&a<.8)return e}return null}
function repair(e){if(e.k=='JB1'){0;return}const n=roomFoes(e.jb).length;if(n){say(`남은 적 ${n}`);sfx('lock');return}
 e.k='JB1';CH[lv].jb.add(e.jb);INV.mat.m2++;const m0=M;[.2,-.2,.35,-.1,.35].forEach((k,j)=>setTimeout(()=>{if(M==m0)lightRoom(e.jb,k)},j*110));sfx('forge');sfx('zap',e);burst(e.x,e.y,0xff8af0ff,14,.5,2);say('수리 완료 · 발광액 +1')}
let ROOMF=new Set(),CLT=0;
function roomsWithFoes(){const o=new Set();if(M.sewer)return o;for(const k in M.put){if(!EN[k]&&!(ALIASF[k]&&EN[ALIASF[k]]))continue;for(const[x,y]of cells(M.put[k])){const r=RID[y*M.w+x];if(r>=0)o.add(r)}}if(AR)o.add(AR.room);return o}
const ALIASF={C2:'c',L2:'l',J2:'j'};
function clearTick(dt){if((CLT-=dt)>0||M.sewer||!CH[lv])return;CLT=.3;scTick();levTick();pzKeep();mapDone();const C=CH[lv];for(const n of ROOMF){if(C.lit.has(n)||(AR&&AR.room==n&&!AR.done)||roomFoes(n).length)continue;C.lit.add(n);if(n==curRoom){const m0=M;[.2,-.2,.35].forEach((k,j)=>setTimeout(()=>{if(M==m0)lightRoom(n,k)},j*120));sfx('zap');0}else lightRoom(n,.35)}}
function jbTick(dt){for(const e of ents)if(e.k=='JB'&&R()<dt*1.6&&Math.hypot(e.x-P.x,e.y-P.y)<7)burst(e.x,e.y,R()<.5?0xff80e0ff:0xffffffff,4,.55,1.2)}
/* sewer key */
const SKC={m1:4,m2:3};
const hasSK=()=>INV.skey;
/* once the key is made, or three pieces are in hand, no more are needed */
const kfDone=()=>hasSK()||(INV.kf||0)>=3;
const canSK=()=>!hasSK()&&(INV.kf||0)>=3&&can(SKC);
function skBtn(){return`<button data-sk="1" ${canSK()?'':'disabled'}><img class="ic" src="${ICON.skey}" alt=""><span><b>하수구 열쇠</b><small>${hasSK()?'보유 중':'토관 개방'}</small><small class="cost"><span class="ci"><img class="mi" src="${ICON.kf}" alt="">조각 ${INV.kf||0}/3</span>${costHtml(SKC)}</small></span></button>`}
/* grapple harpoon */
const HEAT=.3;function heatUp(k){P.heat=Math.min(1,(P.heat||0)+k);if(P.heat>=1&&!P.ovl){P.ovl=1;sfx('zap');sfx('p');P.shk=Math.max(P.shk,.3);say('과부하')}}
function fireHook(){if(P.cap||mode!='play'||!INV.gh)return;if(HK){if(HK.ph=='stuck'){HK.ph='pull';HK.t=0;HK.st=0;heatUp(HEAT);sfx('rl1');sfx('w0')}return}if(P.ovl){sfx('empty');return}if((P.hkc||0)>0)return;heatUp(.06);const c=Math.cos(P.a),q=Math.sin(P.a);let bd=Math.min(13,ray(P.x,P.y,c,q)),h=null;const fd=filmD(c,q,bd),fm=fd<bd;if(fm){bd=fd;ripple(P.x+c*fd,P.y+q*fd)}
 for(const e of ents)if(e.E&&e.hp>0&&!e.gone&&e.st!='dead'){const ex=e.x-P.x,ey=e.y-P.y,t=ex*c+ey*q;if(t>0&&t<bd&&Math.abs(ex*q-ey*c)<e.r*1.2){bd=t;h=e}}
 const wall=!h&&!fm&&bd<13;HK={x:P.x+c*.3,y:P.y+q*.3,tx:P.x+c*(bd-.05),ty:P.y+q*(bd-.05),e:h,wall,ph:'out',t:0,c,q};sfx('w3');P.kick=.6}
function hookTick(dt){P.hkc=Math.max(0,(P.hkc||0)-dt);if(P.ovl){P.heat=Math.max(0,P.heat-dt*.2);if(R()<dt*12)parts.push({x:P.x+Math.cos(P.a-.5)*.45,y:P.y+Math.sin(P.a-.5)*.45,z:.28,c:0xffd8e0e0,s:.03,l:.6,m:.6,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:.8,up:1});if(!P.heat){P.ovl=0;sfx('rl1')}}else if(!HK)P.heat=Math.max(0,(P.heat||0)-dt*.11);if(!HK)return;const H2=HK;H2.t+=dt;
 if(H2.ph=='out'){const dx=H2.tx-H2.x,dy=H2.ty-H2.y,d=Math.hypot(dx,dy),st=30*dt;if(d>st){H2.x+=dx/d*st;H2.y+=dy/d*st;if(H2.e&&H2.e.hp>0){H2.tx=H2.e.x;H2.ty=H2.e.y}return}
  H2.x=H2.tx;H2.y=H2.ty;if(H2.e&&H2.e.hp>0){hurtE(H2.e,8*wm(4));if(H2.e.ill){H2.ph='back';return}sfx('slam',H2.e)}else if(H2.wall){sfx('clang');burst(H2.x,H2.y,SPARK,6,.5,1.5)}else{H2.ph='back';return}H2.ph='stuck';H2.t=0;return}
 if(H2.ph=='stuck'){if(H2.e){if(H2.e.hp>0&&!H2.e.gone&&H2.e.st!='dead'){H2.x=H2.e.x;H2.y=H2.e.y}else{H2.ph='back';return}}if(H2.t>5||Math.hypot(H2.x-P.x,H2.y-P.y)>15||(H2.t>.2&&!sees(P,{x:H2.x-H2.c*.3,y:H2.y-H2.q*.3})))H2.ph='back';return}
 if(H2.ph=='pull'){const tgt=H2.e&&H2.e.hp>0&&!H2.e.gone?H2.e:null;if(tgt){H2.x=tgt.x;H2.y=tgt.y}const gx=tgt?tgt.x:H2.x-H2.c*.4,gy=tgt?tgt.y:H2.y-H2.q*.4,dx=gx-P.x,dy=gy-P.y,d=Math.hypot(dx,dy),stop=tgt?tgt.r+.5:.25;
  if(d<stop||H2.t>1.3||H2.st>.18){if(tgt&&d<stop+.4){hurtE(tgt,10*wm(4)*(1+gb('ballast')));P.shk=Math.max(P.shk,.4);sfx('slam',tgt)}H2.ph='back';P.vx*=.3;P.vy*=.3;return}
  const sp=Math.min(11,3+H2.t*24);P.vx=dx/d*sp;P.vy=dy/d*sp;return}
 const dx=P.x-H2.x,dy=P.y-H2.y,d=Math.hypot(dx,dy),st=34*dt;if(d<st+.2){HK=null;P.hkc=.45;sfx('rl1');return}H2.x+=dx/d*st;H2.y+=dy/d*st}
function rope(){if(!HK)return;const s=H/240*Math.min(1,W/220),dx=Math.cos(P.a),dy=Math.sin(P.a),ex=HK.x-P.x,ey=HK.y-P.y,dp=ex*dx+ey*dy,hx=W*.22,hy=H+4;let sx,sy;
 if(dp>.08){sx=W/2+(ex*-dy+ey*dx)*FL/dp;sy=H/2+(P.bob||0)+FL/dp*(.5-.45)}else{sx=W/2;sy=H*.55}
 cx.strokeStyle='#2a1a10';cx.lineWidth=Math.max(2,3.2*s);cx.beginPath();cx.moveTo(hx,hy);cx.quadraticCurveTo((hx+sx)/2,(hy+sy)/2+(HK.ph=='out'?18*s:4*s),sx,sy);cx.stroke();cx.strokeStyle='#c9b48a';cx.lineWidth=Math.max(1,1.4*s);cx.stroke();
 cx.fillStyle='#3a4644';cx.fillRect(hx-26*s,H-30*s,46*s,34*s);cx.fillStyle='#c99a55';cx.fillRect(hx-26*s,H-30*s,46*s,5*s);cx.fillStyle='#6fe8dc';cx.fillRect(hx+8*s,H-20*s,6*s,6*s)}
/* intro */
/* pause / settings */
let PT=0;
function pauseUI(){const t=PT=='title';$('pfl').textContent=t?'설정':LV[lv].n;$('pst').textContent=t?'':`${pct(lv)}%  ${fmt(playT)}${HC?'  하드코어':''}`;
 $('resume').firstChild.textContent=t?'뒤로':'계속';for(const i of['pomap','poinv','quit'])$(i).hidden=t;$('retry').hidden=t||HC;$('pkm').textContent=KN(KB.map);$('pki').textContent=KN(KB.inv);
 for(const i of['sens','vol','mus','bri'])$('o'+i).textContent=cfg[i]+'%';
 $('kbl').innerHTML=Object.keys(KBD).map(a=>`<button class="kb${REB==a?' wait':''}" data-kb="${a}"><span>${KBN[a]}</span><b>${REB==a?'_':KN(KB[a])}</b></button>`).join('');}
function openOpts(){PT='title';mode='pause';show('pause');pauseUI()}
/* ---------- v18 logic ---------- */
const lookA=e=>{const a=Math.atan2(e.y-P.y,e.x-P.x)-P.a;return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))};
const freeC=(x,y)=>{const c=(y|0)*M.w+(x|0);return !L[c]&&!block[c]};
Object.assign(BAI,{
 st(e,dt,d,los){e.frz=los&&lookA(e)<.78&&d<18;if(e.frz){e.ph-=dt;if(e.st=='wind')e.t-=dt;if(!e.f0){e.f0=1;sfx('clang',e)}return 1}if(e.f0){e.f0=0;sfx('st',e)}return 0},
 mw(e,dt,d,los){if(e.up>0){e.up-=dt;if(e.up<=0){e.dig=1;burst(e.x,e.y,0xff3a4a5a,16,.1,1.6);sfx('mw',e)}return 0}
  e.dig=1;if(R()<dt*14)parts.push({x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),z:.04,c:0xff5a5068,s:.05,l:.5,m:.5,vx:rnd(-.6,.6),vy:rnd(-.6,.6),vz:1.4});
  if(los&&d<1.8){e.dig=0;e.up=2.8;e.st='wind';e.t=0;P.shk=Math.max(P.shk,.4);burst(e.x,e.y,0xff4a4058,24,.2,2.6);sfx('mw',e);return 1}return 0},
 cl(e,dt,d,los){if(e.st=='chase'&&los&&e.cd<=0&&!(e.rt>0)&&d>1.5&&d<3.4){e.st='wind';e.lp=1;e.wd=.36;e.lv=9;e.t=0;sfx('cl',e);return 1}return 0},
 va(){return 1},
 ax(e,dt,d,los,dx,dy){if(e.st=='vent'){if(e.t>1.7){e.st='chase';e.t=0;e.cd=.6;sfx('clang',e)}return 1}if(e.st=='cast'){if(e.t>.7){e.st='chase';e.t=0;e.cd=2.1-.25*(e.pn||1);const v=11;shots.push({x:e.x+dx/d*.6,y:e.y+dy/d*.6,vx:dx/d*v,vy:dy/d*v,o:'o11',d:8,sz:.42,pull:e});sfx('clang',e);sfx('w2',e)}return 1}
  if(e.st=='wind'){if(e.t>.75){e.st='chase';e.t=0;e.cd=1.6;slam(e)}return 1}if(e.st!='chase')return 0;
  if(los&&e.cd<=0){e.t=0;sfx('ax',e);e.st=d<2.5?'wind':d<13?'cast':'chase';return e.st!='chase'}return 0},
 ht(e,dt,d,los){const pn=e.pn||1;if(!e.init){e.init=1;arteries(e)}const live=ents.filter(o=>o.k=='va'&&o.hp>0&&!o.gone&&o.st!='dead');
  if(e.open>0){e.open-=dt;if(e.open<=0){e.open=0;arteries(e);sfx('ht',e);P.shk=.5}}else if(!live.length&&e.st=='chase'){e.open=7.5;sfx('exec');P.shk=.8;flash=.5;say('심장 노출');burst(e.x,e.y,0xff4a3aff,40,.8,4)}
  e.bt=(e.bt??1.2)-dt;if(e.bt<=0){e.bn=(e.bn||0)+1;e.bt=(e.open>0?2:1.55)-(pn-1)*.22;e.pul=.25;sfx('ht',e);P.shk=Math.max(P.shk,d<10?.3:.1);
   for(const o of live)for(let i=0;i<5;i++)parts.push({x:o.x,y:o.y,z:.5,c:0xff3a2ae0,s:.06,l:.7,m:.7,vx:(e.x-o.x)/.7*(.6+i*.1),vy:(e.y-o.y)/.7*(.6+i*.1),vz:.2,up:1});
   if(los){if(e.bn%3==0)spawnShot(e,3+pn*2,.16);else ring(e,9+pn*3,'o12',3.4+pn*.3,9)}
   if(pn>1&&e.bn%7==0&&ents.filter(o=>o.sum&&o.k!='va'&&o.hp>0&&o.st!='dead').length<3)for(let i=0;i<pn-1;i++){const a=R()*7,x=e.x+Math.cos(a)*1.8,y=e.y+Math.sin(a)*1.8;if(freeC(x,y)){const m=foe({k:'cl',x,y,st:'chase',t:0,cd:1,ph:R()*9},1);m.hp=m.mx=60;ents.push(m);burst(x,y,PINK,14)}}}
  e.pul=Math.max(0,(e.pul||0)-dt);return 1},
 tw(e,dt,d,los,dx,dy){const pn=e.pn||1,w=P.nw??P.w;e.bl=(e.bl??4)-dt;
  if(e.st=='cast'){if(e.t>.42){e.st='chase';e.t=0;e.cd=[1,.9,1.6,1.5][w]*(1-.12*(pn-1));
    if(w==0){e.st='leap';e.hitp=0;e.ld=.34;e.lx=dx/d*11;e.ly=dy/d*11;sfx('c',e)}else if(w==1)spawnShot(e,2+pn,.06);else if(w==2){spawnShot({...e,E:{...e.E,v:8.5,dmg:9}},5+pn*2,.13);sfx('w2',e)}else{ring(e,8+pn*2,'o13',5,9);spawnShot(e,1,0);sfx('zap',e)}}return 1}
  if(e.st!='chase')return 0;
  if(e.bl<=0&&d<16&&lookA(e)>.8){const a=P.a+PI,x=P.x+Math.cos(a)*1.7,y=P.y+Math.sin(a)*1.7;if(freeC(x,y)&&clear(P.x,P.y,x,y)){burst(e.x,e.y,0xff281c18,26,.6,2.5);e.x=x;e.y=y;burst(x,y,0xff281c18,26,.6,2.5);e.st='wind';e.t=0;e.bl=5.5-pn;sfx('tw',e);return 1}}
  if(los&&e.cd<=0&&d<14){if(d<1.3){e.st='wind';e.t=0}else{e.st='cast';e.t=0}return 1}return 0}});
function arteries(e){const n=2+(e.pn||1);for(let i=0;i<n;i++){let ok=0;for(let k=0;k<14&&!ok;k++){const a=i/n*PI*2+(e.pn||1)*.4+rnd(-.3,.3),r=4.3-k*.16,x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r;if(freeC(x,y)&&RID[(y|0)*M.w+(x|0)]==RID[(e.y|0)*M.w+(e.x|0)]){ents.push(foe({k:'va',x:(x|0)+.5,y:(y|0)+.5,st:'chase',t:0,cd:9,ph:R()*9},1));burst(x,y,0xff3a2ae0,16,.4,2);ok=1}}}}

/* puzzles: three numbered valves, a weight plate */
let VLN=0,VGC=[],PGC=[];
function openT(cs){for(const c of cs){sinkGate(c);const[u,v]=cxy(c);burst(u,v,SPARK,12,.5,2)}flood();sfx('secret')}
function valve(e){if(e.on){sfx('clang');return}if(e.vl==VLN+1){VLN++;e.on=1;e.k='VL'+e.vl+'o';sfx('forge');P.shk=.25;burst(e.x,e.y,0xffe0ffb0,14,.7,1.8);if(VLN==3){CH[lv].pz.add('VL');openT(VGC);VGC=[];say('수문 개방')}}
 else{VLN=0;for(const o of ents)if(o.vl){o.on=0;o.k='VL'+o.vl}sfx('lock');sfx('p',e);for(let i=0;i<26;i++)parts.push({x:e.x,y:e.y,z:.6,c:0xffe8f0f0,s:.07,l:.8,m:.8,vx:rnd(-2,2),vy:rnd(-2,2),vz:rnd(0,1),up:1});hurtP(7,e)}}
function plateTick(){for(const e of ents)if(e.pl&&e.k=='PL'){const b=ents.find(o=>o.k=='b'&&!o.gone&&Math.hypot(o.x-e.x,o.y-e.y)<.62);if(!b)continue;b.gone=1;b.hp=0;const c=(b.y|0)*M.w+(b.x|0);block[c]=0;block[(e.y|0)*M.w+(e.x|0)]=1;e.k='PL1';e.h=.7;CH[lv].pz.add('PL');sfx('slam',e);P.shk=.4;openT(PGC);PGC=[];say('철문 개방')}}
/* four seals -> the door in the first room */
const SEALS=[['m',0],['d',1],['g',2],['tw',4]];
const seals=()=>SEALS.map(([k,i])=>!!(CH[i]&&[...CH[i].dead].some(id=>id.startsWith(k+':'))));
const sealN=()=>seals().filter(Boolean).length;
function gateTex(){T[28]=TG[seals().reduce((a,b,i)=>a|(b?1<<i:0),0)]}
function truthGate(c){if(sealN()<4){say(`봉인 ${sealN()} / 4`);sfx('lock');P.shk=.2;return}CH[lv].pz.add('TG');sfx('forge');P.shk=1;flash=.6;openT([c]);banner('봉인 해제','')}
function lift(){for(const e of ents)if(e.k=='TL'&&Math.hypot(e.x-P.x,e.y-P.y)<1.9&&lookA(e)<.8)return e;return null}
/* the way back up */
function ascent(done){mode='intro';show('');$('touch').style.display='none';$('hud').style.visibility='hidden';const el=$('intro'),x=$('ic').getContext('2d');el.hidden=false;el.style.opacity=1;let fin=0,t0=performance.now(),raf=0,pk=9;const DUR=calm?1:9000,bb=Array.from({length:40},()=>[R()*240,R()*135,1+(R()*2|0),.6+R()]);
 const end=()=>{if(fin)return;fin=1;cancelAnimationFrame(raf);removeEventListener('keydown',sk,true);el.removeEventListener('pointerdown',end);el.style.opacity=0;setTimeout(()=>el.hidden=true,650);done()},sk=e=>{e.preventDefault();e.stopImmediatePropagation();end()};addEventListener('keydown',sk,true);el.addEventListener('pointerdown',end);
 const C=['#ffe9b0','#ffc070','#e88a60','#8ad0d0','#3aa0a6','#1d7078','#0f484e','#083036','#041c22','#010508'],F2=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
 const fr=now=>{if(fin)return;const p=Math.min(1,(now-t0)/DUR),z=Math.min(1,p/.72),e=z*z*(3-2*z),dep=Math.round(4000*(1-e)),q=Math.ceil(dep/1000);if(q!=pk){pk=q;sfx('ping')}const wy=Math.round(-60+e*138);
  for(let y=0;y<135;y++){const v=y<wy?Math.max(0,(y/Math.max(1,wy))*2.3):3+(1-e)*6+(y-wy)/135*1.6,n=Math.floor(v),f=v-n;for(let i=0;i<4;i++){F2(C[Math.min(9,n+(f>[.2,.7,.45,.95][(i+y*2)%4]?1:0))],0,0,0,0);for(let u=i;u<240;u+=4)x.fillRect(u,y,1,1)}}
  if(wy>8){const sy=wy-10+Math.round((1-Math.min(1,(p-.6)/.35))*14);for(let j=-13;j<=13;j++)for(let i=-13;i<=13;i++)if(i*i+j*j<=170&&sy+j<wy)F2(i*i+j*j<110?'#fffbe0':'#ffe08a',160+i,sy+j,1,1);for(let i=0;i<9;i++)F2('#fff0b0',150+(i%2)*4,wy+3+i*4,20-i*2,1);for(let u=0;u<240;u+=6)F2('#f8fff0',u+(now/200|0)%6,wy+((u/6|0)%2),3,1);for(const[u,v]of[[52,18],[70,26],[206,14]]){const k=(now/260+u|0)%2;F2('#2a4a50',u,v+wy-70,3,1);F2('#2a4a50',u+4,v+wy-70,3,1);F2('#2a4a50',u+3,v+wy-69+(k?0:-1),1,1)}}
  for(const b of bb){b[1]-=b[3]*(.5+e);if(b[1]<Math.max(wy,-3)){b[1]=138;b[0]=R()*240}F2('#c8f4ec',b[0]|0,b[1]|0,b[2],b[2])}
  const sx=92,sy=Math.max(40,Math.min(58,wy-12))+Math.round(Math.sin(now/420)*2),B=(c,a,b,w,h)=>F2(c,sx+a,sy+b,w,h);if(wy<sy){B('#3a3020',14,-90,2,90)}B('#6a4414',4,2,22,26);B('#b07a30',5,2,18,25);B('#d8a850',6,3,8,22);B('#f0d088',7,3,2,20);B('#4a2c0c',2,26,26,4);B('#e8c070',2,26,26,1);B('#3a240a',9,8,12,10);B('#fff0b0',10,9,10,8);B('#1a2a2e',13,11,4,6);B('#c99a55',10,-3,10,5);
  if(dep>0){const[icx,icy]=icrop();let a=14+icx;for(const ch of String(dep)){x.drawImage(dig(ch,'ar'),a,8+icy);a+=8}x.drawImage(ptxt('M','"G7"',8,'#c99a55'),a+2,9+icy)}
  if(p>=1){end();return}raf=requestAnimationFrame(fr)};fr(t0)}
function trueEnd(){ascent(()=>{store.set('true',1);finish(1)})}
/* ---------- v19: map rules — shortcuts, boss lever, falling wall, secrets count ---------- */
const SCT=0,SCP=1,SCB=2;
const roomSeen=(n,C=CH[lv],m=M)=>{const r=m.rooms[n];return!!C.seen[(r[1]+1)*m.w+r[0]+1]};
const roomDone=n=>roomSeen(n)&&(!ROOMF.has(n)||CH[lv].lit.has(n))&&!(AR&&AR.room==n&&!AR.done);
const scC=(s,m=M)=>(s[5]||[s]).map(q=>q[1]*m.w+q[0]);
const scAt=c=>(M.sc||[]).find(s=>scC(s).includes(c));
/* the wall itself is gone: no door, the two rooms are one */
function scOpen(s){const cs=scC(s);CH[lv].pz.add(scKey(s[1]*M.w+s[0]));for(const c of cs){liftAdd(c,'sink',0,L[c]);L[c]=0;seen[c]=1}const[u,v]=cxy(cs[0]);flood();sfx('sink',{x:u,y:v});sfx('secret');say('지름길 개통')}
const scKey=c=>'SC:'+c;
/* tiles: 31-33 power shutter with 0-2 lamps, 34-36 the same for a paid one, 37 waits for the boss lever */
function scTick(){if(!M.sc||!CH[lv])return;for(const s of M.sc){const c=s[1]*M.w+s[0];if(L[c]<31||L[c]>36)continue;const n=scLamps(s);for(const q of scC(s))L[q]=(s[2]==SCP?34:31)+n}}
function scUse(c){const s=scAt(c);if(!s)return;if(s[2]==SCB){sfx('lock');say('보스 레버 잠금');return}scNudge(s)}
const scHint=c=>{const s=scAt(c);return s&&s[2]==SCB?'레버 필요':''};
const bossUp=()=>ents.some(o=>o.E&&(o.E.main||o.k=='W')&&o.hp>0&&!o.ill&&o.st!='dead');
/* secrets: counted, never listed. the map total leaves them out, so 100% with a gap left over means something */
const secN=i=>{const m=LV[i],C=CH[i];return[C?(m.hid||[]).filter(n=>roomSeen(n,C,m)).length:0,(m.hid||[]).length]};
const isX=(m,n)=>(m.hid||[]).includes(n)||(m.skip||[]).includes(n);
function mapDone(){const C=CH[lv];if(!C||M.sewer||C.pz.has('MAP')||pct(lv)<100)return;C.pz.add('MAP');const[a,b]=secN(lv);sfx('secret');banner('지도 완성',b>a?`비밀 ${a} / ${b}`:'')}
/* doors that lead somewhere new stand out on the map */
const newDoor=(lay,sn,c,w)=>{for(const o of[1,w])if(!lay[c-o]&&!lay[c+o]&&(!sn[c-o]||!sn[c+o]))return 1;return 0};
/* ---------- v20: never stuck, corpses melt, music follows the room ---------- */
const boxed=(x,y,r=.2)=>solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r);
function unstick(){if(P.cap||!boxed(P.x,P.y))return;for(const[u,v]of[[0,0],[.2,.2],[-.2,.2],[.2,-.2],[-.2,-.2]]){const D=door[((P.y+v)|0)*M.w+((P.x+u)|0)];if(D&&!D.bar&&!D.lock){D.o=1;D.go=1;D.t=2}}if(!boxed(P.x,P.y))return;
 let b=null,bd=99;const px=P.x|0,py=P.y|0;for(let v=py-4;v<=py+4;v++)for(let u=px-4;u<=px+4;u++){if(u<1||v<1||u>=M.w-1||v>=M.h-1)continue;const c=v*M.w+u;if(L[c]||block[c])continue;const d=Math.hypot(u+.5-P.x,v+.5-P.y)+(RID[c]==curRoom?0:1.5);if(d<bd){bd=d;b=[u+.5,v+.5]}}if(b){P.x=b[0];P.y=b[1];P.vx=P.vy=0}}
/* the rubble on B1 needs a barrel: never run out of them */
let RBT=0;function rubbleTick(dt){if((RBT-=dt)>0)return;RBT=6;if(!RBC.length||M.put.DS||!M.put.b)return;const[u,v]=cxy(RBC[0]),q=cells(M.put.b).map(([x,y])=>[x+.5,y+.5]).sort((a,b)=>Math.hypot(a[0]-u,a[1]-v)-Math.hypot(b[0]-u,b[1]-v))[0];if(ents.some(e=>e.k=='b'&&!e.gone&&Math.hypot(e.x-u,e.y-v)<8)||Math.hypot(q[0]-P.x,q[1]-P.y)<2)return;const c=(q[1]|0)*M.w+(q[0]|0);if(L[c])return;ents.push({k:'b',x:q[0],y:q[1],hp:20,h:.62,r:.28});burst(q[0],q[1],0xff60d0ff,12,.6,2)}
/* corpses: plain lighting, no glow, then they dissolve */
const pxD=(c,r,g,b,f,R0,G0,B0)=>{let a=c&255,d=c>>8&255,e=c>>16&255;const l=a*.3+d*.5+e*.2;r=r>1.1?1.1:r;g=g>1.1?1.1:g;b=b>1.1?1.1:b;a=(a*.8+l*.3)*r*BR*f+R0;d=(d*.8+l*.3)*g*BR*f+G0;e=(e*.8+l*.3)*b*BR*f+B0;return(0xff000000|(e>255?255:e)<<16|(d>255?255:d)<<8|(a>255?255:a))>>>0};
const melt=(u,v)=>{let h=Math.imul((u>>1)+7,374761393)^Math.imul((v>>1)+3,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0&1023)/1023};
const ROT0=10,ROT1=15;
/* ---------- v25: a shortcut never opens by itself. wiring on both sides, or a machine that has to be fed ---------- */
const SCS={};
/* the machine stands on the side you can only reach later, so it opens the way back and never the way ahead */
function scSides(i){if(SCS[i])return SCS[i];const sv=CH;CH=[];const a=buildL(i);CH=sv;const m=LV[i],w=m.w,[sx,sy]=(m.put.U||m.put['@']).split(' ')[0].split(',').map(Number),run=all=>{const d=new Int32Array(a.length).fill(-1),q=[sy*w+sx];d[q[0]]=0;for(let h=0;h<q.length;h++)for(const o of[1,-1,w,-w]){const c=q[h]+o,t=a[c];if(d[c]>=0||!(t==0||t==10||t>23&&t<28||all&&t>9&&t<31||all&&t==38))continue;d[c]=d[q[h]]+1;q.push(c)}return d},d0=run(0),d1=run(1),rd=(d,n)=>{const r=m.rooms[n];let b=1e9;for(let y=r[1];y<r[1]+r[3];y++)for(let x=r[0];x<r[0]+r[2];x++){const v=d[y*w+x];if(v>=0&&v<b)b=v}return b};
 return SCS[i]=(m.sc||[]).map(s=>{const[A,B]=[s[3],s[4]],a0=rd(d0,A),b0=rd(d0,B);if((a0<1e9)!=(b0<1e9))return a0<1e9?B:A;if(a0<1e9)return a0>=b0?A:B;return rd(d1,A)>=rd(d1,B)?A:B})}
const smNeed=()=>lv>1?2:1;
const smState=c=>{const z=CH[lv].pz;let a=0;while(z.has('SM:'+c+':m1:'+a))a++;return[a,z.has('SM:'+c+':m2:0')?1:0]};
function scPlace(){if(!M.sc||!CH[lv])return;const w=M.w,occ=new Set(ents.map(e=>(e.y|0)*w+(e.x|0)));for(const e of ents)if(e.wq)occ.add((e.wq[3]|0)*w+(e.wq[2]|0));const sd=scSides(lv);
 M.sc.forEach((s,k)=>{if(s[2]==SCB)return;const cs=scC(s),c0=cs[0];if(!L[c0])return;const vert=RID[c0-1]>=0&&RID[c0+1]>=0,al=vert?w:1,pr=vert?1:w;
  for(const n of s[2]==SCT?[s[3],s[4]]:[sd[k]]){const sg=RID[c0+pr]==n?1:-1,lo=Math.min(...cs),hi=Math.max(...cs);let at=null;const ok=(wc,fc)=>L[wc]>0&&(L[wc]<9||L[wc]==40)&&!L[fc]&&RID[fc]==n&&!occ.has(fc)&&!block[fc];
   for(let j=1;j<7&&!at;j++)for(const wc of[hi+al*j,lo-al*j]){const fc=wc+pr*sg;if(ok(wc,fc)){at=[fc,-pr*sg];break}}
   if(!at){const[x,y,rw,rh]=M.rooms[n];let bd=1e9;for(let v=y;v<y+rh;v++)for(let u=x;u<x+rw;u++)for(const o of[1,-1,w,-w]){const fc=v*w+u;if(!ok(fc+o,fc))continue;const d=Math.hypot(u-s[0],v-s[1]);if(d<bd){bd=d;at=[fc,o]}}}
   if(!at)continue;const[fc,o]=at,ox=o==1?1:o==-1?-1:0,oy=o==w?1:o==-w?-1:0,x=fc%w+.5,y=(fc/w|0)+.5,e={wq:[-ox,-oy,x,y],x:x+ox*.4,y:y+oy*.4,sc:s};occ.add(fc);
   if(s[2]==SCT){const on=CH[lv].pz.has('SJ:'+c0+':'+n);Object.assign(e,{k:on?'SJ1':'SJ',sj:n,h:.46,z:.32})}else{Object.assign(e,{sm:1,h:.66,z:.16});smSkin(e)}ents.push(e)}})}
function scBox(){let b=null,bd=1.65;for(const e of ents)if(e.sj!=null||e.sm){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd&&lookA(e)<.75&&L[scC(e.sc)[0]]){bd=d;b=e}}return b}
const scLamps=s=>{const c=scC(s)[0];if(s[2]==SCT)return[s[3],s[4]].filter(n=>CH[lv].pz.has('SJ:'+c+':'+n)).length;const[a,b]=smState(c),n=smNeed();return a>=n&&b?2:a+b?1:0};
function scBoxUse(e){const s=e.sc,c=scC(s)[0],z=CH[lv].pz;
 if(e.sm){const[a,b]=smState(c),n=smNeed(),k=a<n&&INV.mat.m1>0?'m1':!b&&INV.mat.m2>0?'m2':'';if(a>=n&&b)return;if(!k){sfx('lock');sfx('empty');e.bz=.5;P.shk=Math.max(P.shk,.12);return}INV.mat[k]--;z.add('SM:'+c+':'+k+':'+(k=='m1'?a:0));smSkin(e);sfx('rl1',e);sfx('clang',e);burst(e.x,e.y,k=='m1'?0xff3c52c9:0xffccd85f,10,.55,1.4);
  const q=smState(c);if(q[0]>=n&&q[1]){sfx('forge');P.shk=.35;const m0=M;setTimeout(()=>{if(M==m0&&L[c])scOpen(s)},450)}scTick();return}
 if(e.k=='SJ1')return;if(roomFoes(e.sj).length){sfx('lock');sfx('zap',e);return}z.add('SJ:'+c+':'+e.sj);e.k='SJ1';sfx('forge');sfx('zap',e);flash=Math.max(flash,.25);burst(e.x,e.y,0xff8af0ff,18,.5,2.2);const m0=M;if(scLamps(s)==2)setTimeout(()=>{if(M==m0&&L[c])scOpen(s)},450);scTick()}
/* touching the wall itself only makes the thing next to it spark */
function scNudge(s){sfx('lock');for(const e of ents)if(e.sc==s&&(e.sm||e.k=='SJ')){burst(e.x,e.y,e.sm?0xffccd85f:0xff8af0ff,12,.5,1.8);sfx('zap',e);e.bz=.6}}
function sjTick(dt){for(const e of ents)if(e.item&&!e.gone&&WPK.includes(e.k)&&Math.hypot(e.x-P.x,e.y-P.y)<14&&R()<dt*16){const a=R()*7;parts.push({x:e.x+Math.cos(a)*.22,y:e.y+Math.sin(a)*.22,z:rnd(.02,.4),c:R()<.5?0xff3ac8ff:0xffb0f0ff,s:rnd(.015,.035),l:.9,m:.9,vx:0,vy:0,vz:.7,up:1})}for(const e of ents){if(e.bz>0){e.bz-=dt;if(e.sm)smSkin(e)}if(e.k=='SJ'&&R()<dt*1.8&&Math.hypot(e.x-P.x,e.y-P.y)<8)burst(e.x,e.y,R()<.5?0xff8af0ff:0xff60d0ff,4,.5,1.2)}}
const sjbox=on=>mk(48,52,x=>{box(x,'#0a0c0c',4,4,40,44);box(x,'#c98a30',6,6,36,40);box(x,'#ffd38a',6,6,36,3);box(x,'#6a4414',6,43,36,3);box(x,'#0e1618',10,11,28,28);
 if(on){for(const[i,c]of[['#ff6a52'],['#6fe8dc'],['#ffe08a']].entries()){box(x,c[0],14+i*8,11,4,28);box(x,'#ffffff',14+i*8,11,1,28)}box(x,'#2a3436',12,22,24,6);ell(x,38,8,3,3,'#8aff6a')}
 else{for(const[i,c]of[['#ff6a52'],['#6fe8dc'],['#ffe08a']].entries()){box(x,c[0],14+i*8,11,4,6+i*2);box(x,c[0],14+i*8,33-i*2,4,6+i*2);line(x,'#e9bd6c',1.5,16+i*8,17+i*2,13+i*8,21+i*2);line(x,'#e9bd6c',1.5,16+i*8,33-i*2,19+i*8,29-i*2)}poly(x,'#ffffff',26,18,20,26,24,26,21,33,29,24,25,24,28,18);ell(x,38,8,3,3,'#ff3a2a')}
 box(x,'#8a3a1a',22,48,4,4)});
S.SJ=sjbox(0);S.SJ1=sjbox(1);
S.JBB=mk(48,48,x=>{box(x,'#0a0c0c',8,6,32,38);box(x,'#1c2626',9,7,30,36)});
S.SMB=mk(64,72,x=>{box(x,'#0a1214',2,2,60,68);box(x,'#1c2a2c',4,4,56,64)});
/* the machine: sockets show what is missing, filled ones glow */
function smSkin(e){const n=smNeed(),[a,b]=smState(scC(e.sc)[0]),hot=e.bz>0&&(e.bz*12|0)%2,k='SM'+n+a+b+(hot?'x':'');e.k=k;if(S[k])return;
 S[k]=mk(64,72,x=>{x.imageSmoothingEnabled=false;box(x,'#0a1214',2,2,60,68);box(x,'#3a5a5a',4,4,56,64);box(x,'#5f8784',4,4,56,3);box(x,'#1d3436',4,64,56,4);for(const[u,v]of[[7,9],[55,9],[7,61],[55,61]])box(x,'#c99a55',u,v,3,3);
  const full=a>=n&&b;box(x,'#0a1012',12,8,40,9);for(let i=0;i<3;i++)box(x,full?'#8aff6a':hot?'#ff3a2a':'#5a2018',16+i*12,11,8,3);
  const sl=[...Array(n)].map((_,i)=>['m1',i<a]).concat([['m2',b]]),w=17,x0=32-(sl.length*w-1)/2;sl.forEach(([m,on],i)=>{const u=Math.round(x0+i*w);box(x,hot&&!on?'#ff3a2a':on?'#ffe08a':'#c99a55',u-1,21,17,21);box(x,on?'#3a2a14':'#05090a',u+1,23,13,17);x.globalAlpha=on?1:.3;x.drawImage(ICV[m],u+1,25,13,13);x.globalAlpha=1});
  box(x,'#0a1012',14,46,36,5);box(x,'#6a7a78',16,48,32,1);box(x,'#1a2628',18,54,28,10);for(let i=0;i<4;i++)box(x,full?'#6fe8dc':'#2a4244',20+i*7,56,4,6)})}
/* ---------- v25: wall-mounted things are drawn flat on their wall, never through it ---------- */
const lockedO=e=>e.lad=='O'&&(!M.sewer&&mode!='title'&&!(CH[lv]&&CH[lv].pz.has('OU')));
/* ---------- v28: things on walls are real solids: a round pipe and closed boxes, from any angle ---------- */
const WBX={O:{d:.34},cp:{d:.5,hs:.231,hw:.27,z0:0,z1:.98,z:0,h:.98,c:3},sm:{d:.19,hs:.281,hw:.3,z0:.178,z1:.8,z:.16,h:.66,c:2},sj:{d:.15,hs:.175,hw:.21,z0:.355,z1:.745,z:.32,h:.46,c:1},jb:{d:.15,hs:.14,hw:.21,z0:.375,z1:.7075,z:.34,h:.42,c:0}};
/* side faces: plain metal with a dark edge, a seam and a few vents */
const boxSide=(c,u,v)=>{const e=u<.09||u>.91||v<.05||v>.95;if(c==3){if(v<.11||v>.875)return v>.075&&v<.11||v>.875&&v<.915?0xff559ac9:0xff2a2a1a;return u<.12||u>.88?0xff2f3017:u>.24&&u<.36?0xfffbffe8:u<.6?0xffb8c452:0xff8a9438}
 if(e)return 0xff141210;const ve=v>.3&&v<.72&&(v*(c==2?26:18)|0)%2&&u>.28&&u<.76;return ve?0xff1c1a12:c==2?(v<.1?0xff84875f:0xff52523a):c==1?(v<.12?0xff8ad3ff:0xff2f8ac0):(v<.12?0xff559ac9:0xff444a3a)};
const PZC=.5215,PRR=.327;
function wallQ(e,C,hor,qx,qy,dx,dy,mxX,mxY,fog){const[nx,ny,ax,ay]=e.wq,O=e.lad=='O',q=O?WBX.O:e.cp?WBX.cp:e.sm?WBX.sm:e.sj!=null?WBX.sj:WBX.jb,D=q.d,tx=-ny,ty=nx,wx=C.x-ax+nx*.5,wy=C.y-ay+ny*.5,a0=wx*nx+wy*ny,s0=wx*tx+wy*ty;if(a0<-7)return;
 const o=(clamp((ay+ny*.1)*LS|0,0,mxY)*LW+clamp((ax+nx*.1)*LS|0,0,mxX))*3,L0=lm[o],L1=lm[o+1],L2=lm[o+2],hs=O?PRR:q.hs;
 const put=(i,c,t,m)=>{const f=FOG[Math.min(2047,t*32|0)],n=1-f,fl=.3+flash*2/(1+t*.7);buf[i]=px3(c,(L0+fl)*m,(L1+fl)*m,(L2+fl)*m,f,fog[0]*n,fog[1]*n,fog[2]*n)};
 const quad=(x,sp,dep,hw,z,h,ra,rs,sh)=>{if(ra>=0||a0<=dep)return;const t=(dep-a0)/ra;if(t<.05||t>=zb[x]+.02||t>30)return;const s=s0+rs*t;if(s<=-hw||s>=hw)return;const u=(hw-s)/(2*hw)*sp.w|0,sc=FL/t,yb=hor+sc*(.5-z),hh=h*sc,y0=yb-hh,b=Math.min(H,yb);for(let y=Math.max(0,Math.ceil(y0));y<b;y++){const v=((y-y0)/hh+sh)*sp.h|0;if(v>=sp.h)break;const c=sp.d[v*sp.w+u];if(c>>>24>127)put(y*W+x,c,t,1)}};
 for(let x=0;x<W;x++){const k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k,ra=rx*nx+ry*ny,rs=rx*tx+ry*ty;
  if(O){const Cs=s0*s0+(.5-PZC)*(.5-PZC)-PRR*PRR;if(rs*rs>1e-7&&!(Cs>0&&s0*rs>0)){for(let y=0;y<H;y++){const vz=(hor-y-.5)/FL,A=rs*rs+vz*vz,B=s0*rs+(.5-PZC)*vz,di=B*B-A*Cs;if(di<0)continue;const t=(-B-Math.sqrt(di))/A;if(t<.05||t>=zb[x]+.02||t>30)continue;const a=a0+ra*t;if(a<0||a>D)continue;const z=(.5+vz*t-PZC)/PRR,s=(s0+rs*t)/PRR,g=(Math.atan2(z,s)*5.1+40)|0,fl2=a>D-.055||a<.045,ed=a>D-.055&&a<D-.045||a<.045&&a>.035,rv=fl2&&!ed&&g%2==0&&(a>D-.032&&a<D-.012||a>.01&&a<.026),ri=!fl2&&(a*30|0)%4==0;
     put(y*W+x,ed?0xff0a1016:rv?0xff9adcf0:fl2?0xff3a6a96:ri?0xff223650:((a*48|0)*7+g*13)%11==0?0xff264a78:0xff305072,t,.62+.34*z+.12*Math.abs(s))}}
    quad(x,S.O,D,.38,.02,.86,ra,rs,0);if(lockedO(e)||e.gr>0)quad(x,S.OG,D+.012,.38,.02,.86,ra,rs,e.gr>0?1-e.gr:0);continue}
  /* box: enter through a side face? */
  if(Math.abs(s0)>hs&&s0*rs<0){const sg=s0>0?1:-1,t=(sg*hs-s0)/rs,a=a0+ra*t;if(t>=.05&&t<zb[x]+.02&&t<30&&a>=0&&a<=D){const sc=FL/t,y0=hor+sc*(.5-q.z1),y1=hor+sc*(.5-q.z0),b=Math.min(H,y1);for(let y=Math.max(0,Math.ceil(y0));y<b;y++)put(y*W+x,boxSide(q.c,a/D,(y-y0)/(y1-y0)),t,.78)}}
  quad(x,S[e.k],D,q.hw,q.z,q.h,ra,rs,0)}}
function unlockO(e){CH[lv].pz.add('OU');e.gr=1;sfx('clang',e);sfx('forge');sfx('shutup');P.shk=.4;burst(e.x,e.y,SPARK,18,.45,2);say('하수구 개방')}
/* ---------- the gate behind the boss ---------- */
let BGT=0;
function openBG(){const C=CH[lv];if(!M.bg||!C)return;C.pz.add('BG');if(L[M.bg.gate[0][1]*M.w+M.bg.gate[0][0]]==38)BGT=1.3}
function bgTick(dt){if(!(BGT>0)||(BGT-=dt)>0)return;const w=M.w;for(const[x,y]of M.bg.gate){const c=y*w+x;if(L[c]!=38)continue;liftAdd(c,'sink',0,38);L[c]=0;seen[c]=1}for(const[x,y]of[...M.bg.free,...M.bg.walls])seen[y*w+x]=1;const[x,y]=M.bg.gate[0];sfx('sink',{x:x+.5,y:y+.5});sfx('secret');P.shk=.8;say('사다리 개방');flood()}
/* the way in shows what is inside: skull doors, stencilled walls */
let BRM=-1;
function bossRoom(){BRM=-1;const q=mainPos(lv);if(!q||M.sewer)return;const w=M.w,n=RID[(q[1]|0)*w+(q[0]|0)];if(n<0)return;BRM=n;const[x,y,rw,rh]=M.rooms[n];for(const c in door){const D=door[c],u=c%w,v=c/w|0;if(L[c]==10&&!D.s&&u>=x-1&&u<=x+rw&&v>=y-1&&v<=y+rh){D.bs=1;D.tx=39}}
 const hw=M.hw?M.hw[1]*w+M.hw[0]:-1;for(let u=x+1;u<x+rw-1;u+=4)for(const v of[y-1,y+rh]){const c=v*w+u;if(L[c]>0&&L[c]<9&&c!=hw)L[c]=40}for(let v=y+1;v<y+rh-1;v+=4)for(const u of[x-1,x+rw]){const c=v*w+u;if(L[c]>0&&L[c]<9&&c!=hw)L[c]=40}}
/* ---------- boss presence ---------- */
const EPI={i:'허상을 두른 자',f:'살아 있는 번개',W:'둥지의 주인',ht:'해구의 맥박',m:'눈먼 권투사',d:'빛을 삼킨 여왕',g:'가라앉은 갑옷',tw:'거울 속 잠수부'};
const AUC={i:0xffffb0d8,f:0xffffe67f,W:0xff6a3aff,ht:0xff3a2ae0,m:0xffd0ffa0,d:0xff80e0ff,g:0xff40a0ff,tw:0xff5a3aff};
const isBig=e=>e.E&&(e.E.main||e.E.sec||e.k=='W');
let BCT=0;
function bossCard(e){const el=$('bcard'),nm=e.k=='W'?'심연의 여왕':e.E.n;el.innerHTML=`<i></i><div><small>${e.E.sec?'비밀 보스':'보스'}</small><h2>${nm}</h2><p>${EPI[e.k]||''}</p></div><i></i>`;el.className=e.E.sec?'on sc':'on';BCT=2.6;slow=1.25;P.inv=Math.max(P.inv,.5);sfx('boom',e);P.shk=1}
function cardTick(dt){if(BCT>0&&(BCT-=dt)<=0)$('bcard').className='';if(mode!='play'&&mode!='gear'&&BCT>0){BCT=0;$('bcard').className=''}}
/* illusions carry it too, so it never gives the real one away */
function auraTick(dt){for(const e of ents){if(!e.E||!e.E.boss&&e.k!='W'||e.hp<=0||e.gone||e.st=='idle'||e.st=='dead')continue;const big=isBig(e),n=big?34:9;if(R()<dt*n){const a=R()*7,r=e.r*rnd(.8,1.9);parts.push({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,z:rnd(.02,.3),c:AUC[e.k]||0xff50a0ff,s:rnd(.02,big?.055:.035),l:rnd(.7,1.3),m:1.3,vx:0,vy:0,vz:rnd(.35,.9),up:1})}}}
/* ---------- v27: capsules you can sit in. free-standing ones are glass all round, wall ones have a back ---------- */
const CR0=.36,wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* a capsule next to a wall is mounted on it and faces the room */
function capMount(e,c){const w=M.w;let b=null,bl=0;for(const d of[1,-1,w,-w]){const t=L[c-d];if(!(t>0&&t<9)||L[c+d])continue;let n=0;while(!L[c+d*(n+1)]&&n<9)n++;if(n>bl){bl=n;b=d}}if(!b)return;const nx=b==1?1:b==-1?-1:0,ny=b==w?1:b==-w?-1:0;e.wq=[nx,ny,e.x,e.y];e.x-=nx*.2;e.y-=ny*.2;e.cn=Math.atan2(ny,nx)}
const capCell=(e,a)=>{const q=((Math.round(a/(PI/2))%4)+4)%4,w=M.w,x0=e.wq?e.wq[2]:e.x,y0=e.wq?e.wq[3]:e.y,x=x0+[1,0,-1,0][q],y=y0+[0,1,0,-1][q],c=(y|0)*w+(x|0);return L[c]||block[c]?null:{x,y,a:q*PI/2}};
/* where the diver would step out right now, if anywhere */
const capDir=()=>{const c=P.cap;if(!c||c.ph!='stay')return null;return c.e.cn!=null?Math.abs(wrapA(P.a-c.e.cn))<.95?capCell(c.e,c.e.cn):null:capCell(c.e,P.a)};
const capSide=e=>{if(e.cn!=null)return capCell(e,e.cn);const a=Math.atan2(P.y-e.y,P.x-e.x);for(const o of[0,.8,-.8,1.6,-1.6,PI]){const q=capCell(e,a+o);if(q)return q}return{x:P.x,y:P.y,a}};
function capIn(e){const s=capSide(e),f=e.cn!=null,a1=f?s.a:s.a+PI;P.cap={e,ph:'in',t:0,x0:P.x,y0:P.y,fx:e.x+Math.cos(s.a)*.72,fy:e.y+Math.sin(s.a)*.72,x1:s.x,y1:s.y,a0:P.a,da:s.a,tn:wrapA(a1-P.a),d:0,f:0,h0:P.hp};P.rl=0;P.mel=0;P.vx=P.vy=0;if(HK)HK=null;P.yk=null;e.k='KO';sfx('shutup')}
function capOut(){const e=ents.filter(o=>o.cp).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];if(!e||Math.hypot(e.x-P.x,e.y-P.y)>2)return;const s=capSide(e);e.k='KO';P.cap={e,ph:'stay',t:0,x1:s.x,y1:s.y,da:s.a,d:1,f:1,h0:P.hp};P.x=e.x;P.y=e.y;P.a=s.a}
function capExit(){const c=P.cap,q=capDir();if(!q){if(c&&c.ph=='stay'){sfx('lock');P.shk=Math.max(P.shk,.1)}return}c.ph='drain';c.t=0;c.b=0;c.x1=q.x;c.y1=q.y;c.da=q.a;sfx('p')}
function capTick(dt){const c=P.cap,e=c.e,z=q=>q<0?0:q>1?1:q*q*(3-2*q);c.t+=dt;P.vx=P.vy=0;P.inv=Math.max(P.inv,.1);
 if(c.ph=='in'){const p=z(c.t/.38),q=z((c.t-.34)/.42);P.x=c.x0+(c.fx-c.x0)*p;P.y=c.y0+(c.fy-c.y0)*p;P.x+=(e.x-P.x)*q;P.y+=(e.y-P.y)*q;P.a=c.a0+c.tn*z(c.t/(e.cn!=null?.55:.32));P.walk+=dt*7;if(c.t>=.78){P.x=e.x;P.y=e.y;c.a2=P.a;c.ph='turn';c.t=0}}
 else if(c.ph=='turn'){const f=e.cn!=null;if(!f)P.a=c.a2+PI*z(c.t/.55);c.d=z((c.t-(f?0:.25))/.35);if(c.t>=(f?.42:.62)){c.ph='heal';c.t=0;c.h0=P.hp;c.T=P.hp<HPM?1.25:.5;c.d=1;sfx('shut');sfx('p')}}
 else if(c.ph=='heal'){const p=Math.min(1,c.t/c.T);c.f=z(p*1.15);P.hp=c.h0+(capHP(c.h0)-c.h0)*p;if((c.b=(c.b||0)-dt)<0){c.b=.22;sfx('drip')}if(p>=1){P.hp=capHP(c.h0);P.gain=.6;P.byu=0;if(P.own[1])P.am.a=Math.max(P.am.a,24);if(P.own[2])P.am.s=Math.max(P.am.s,8);if(P.own[3])P.am.e=Math.max(P.am.e,16);SNAP=snapshot('cp'+curRoom);store.set('ch',SNAP);sfx('secret');c.ph='use';c.t=0;openGear(2)}}
 else if(c.ph=='use'){if(mode=='play'){c.ph='stay';c.t=0}}
 else if(c.ph=='drain'){c.f=1-z(c.t/.7);if((c.b=(c.b||0)-dt)<0){c.b=.12;sfx('drip')}if(c.t>=.7){c.f=0;c.ph='open';c.t=0;sfx('shutup')}}
 else if(c.ph=='stay'){P.x=e.x;P.y=e.y}
 else if(c.ph=='open'){c.d=1-z(c.t/.35);if(c.t>=.35){c.ph='out';c.t=0;c.d=0}}
 else{const p=z(c.t/.5);P.x=e.x+(c.x1-e.x)*p;P.y=e.y+(c.y1-e.y)*p;P.walk+=dt*7;if(c.t>=.5){P.cap=null;e.k='K';P.x=c.x1;P.y=c.y1;flood()}}}
/* the inside: a cylinder around the head. alpha 0 is open glass */
const CTW=720,CTH=120;
const capTex=wallT=>mk(CTW,CTH,x=>{const D=a=>((a%360)+360)%360*2,B=(c,a,v,w,h)=>{const u=Math.round(D(a));x.fillStyle=c;x.fillRect(u,v,w,h);if(u+w>CTW)x.fillRect(u-CTW,v,w,h)};
 if(!wallT){for(let q=0;q<4;q++){const a=45+q*90;B('#071416',a-7,0,28,CTH);B('#24474a',a-6,0,24,CTH);B('#3f7a78',a-6,0,5,CTH);B('#12282a',a+3,0,6,CTH);B('#c99a55',a-1.5,0,6,CTH);B('#7a5420',a+.5,0,2,CTH);for(let i=0;i<5;i++){B('#ffe0a0',a-5,18+i*20,3,3);B('#0a1a1c',a-5,21+i*20,3,1)}B('#020608',a+3.5,52,5,14);B(q%2?'#8aff6a':'#6fe8dc',a+4,54,3,4);B('#ff6a52',a+4,60,3,3);
   for(const o of[-30,-24,18]){x.globalAlpha=.3;B('#e8fffb',a+45+o,14,o==-24?2:5,92);x.globalAlpha=1}}}
 else{for(let a=52;a<308;a+=1)B('#17302f',a,0,2,CTH);
  for(let a=60;a<300;a+=20){B('#0a1a1c',a-.5,0,2,CTH);for(let v=14;v<104;v+=18){B('#0a1a1c',a,v,40,2);B('#2a4c4c',a+1,v+3,36,2);B('#1f3e3e',a+1,v+5,36,10);B('#122626',a+1,v+14,36,2);B('#c99a55',a+9.5,v+8,3,3)}}
  /* harness and cushion straight behind */
  for(let a=164;a<196;a+=1)B('#5a2a22',a,16,2,88);B('#8a4636',164,16,64,3);B('#36150f',164,101,64,3);for(let v=30;v<100;v+=18)B('#36150f',165,v,60,2);for(const a of[169,186]){B('#1a1412',a,16,10,88);B('#c99a55',a,54,10,8);B('#7a5420',a,60,10,2)}
  /* gauges on the right */
  for(const[a,v,c]of[[92,36,'#ff6a52'],[92,78,'#6fe8dc'],[108,57,'#ffe08a']]){const u=D(a);x.fillStyle='#020608';x.beginPath();x.arc(u,v,15,0,7);x.fill();x.fillStyle='#c99a55';x.beginPath();x.arc(u,v,13,0,7);x.fill();x.fillStyle='#f1ece0';x.beginPath();x.arc(u,v,10,0,7);x.fill();x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.moveTo(u,v);x.lineTo(u+6,v-6);x.stroke();x.fillStyle='#17302f';x.fillRect(u-1,v-1,3,3)}
  /* switch board on the left */
  B('#020608',244,28,56,60);B('#0f2426',245,30,52,56);for(let j=0;j<4;j++)for(let i=0;i<5;i++){const k=(i*3+j*5)%7;B(k==0?'#ff6a52':k<3?'#ffe08a':k<5?'#6fe8dc':'#1d4a4c',247+i*4.7,35+j*12,6,5)}
  /* pipes by the door */
  for(const s of[60,292]){for(const[o,c,h]of[[0,'#8a5a20','#e8c070'],[5,'#1d6a6b','#6fe8dc'],[10,'#7a2a1c','#d8705a']]){B('#050c0e',s+o-1,0,9,CTH);B(c,s+o-.5,0,7,CTH);B(h,s+o,0,2,CTH);B('#c9d8d0',s+o-1,26,9,5);B('#c9d8d0',s+o-1,88,9,5)}}
  for(const a of[50,306]){B('#071416',a,0,10,CTH);B('#c99a55',a+1,0,5,CTH);B('#7a5420',a+3,0,2,CTH)}for(const o of[-22,-17,20]){x.globalAlpha=.3;B('#e8fffb',o,14,o==-17?2:5,92);x.globalAlpha=1}}
 x.fillStyle='#071416';x.fillRect(0,0,CTW,14);x.fillRect(0,CTH-15,CTW,15);x.fillStyle='#24474a';x.fillRect(0,0,CTW,9);x.fillRect(0,CTH-9,CTW,9);x.fillStyle='#c99a55';x.fillRect(0,10,CTW,3);x.fillRect(0,CTH-13,CTW,3);x.fillStyle='#ffe0a0';x.fillRect(0,10,CTW,1);x.fillRect(0,CTH-13,CTW,1);for(let u=6;u<CTW;u+=30){x.fillStyle='#e8fffb';x.fillRect(u,3,14,3);x.fillStyle='#6fe8dc';x.fillRect(u+1,CTH-6,4,3)}});
const CTX=[capTex(0),capTex(1)];
function capShell(C,hor,qx,qy,dx,dy){const c=P.cap;if(!c||mode=='dead')return;const e=c.e,ox=C.x-e.x,oy=C.y-e.y,cc=ox*ox+oy*oy-CR0*CR0;if(cc>=-.002)return;const wl=e.cn!=null,D=CTX[wl?1:0].d,fr=wl?e.cn:0,A=wl?.84:.64,gap=A*(1-c.d),HS2=H*1.02;
 for(let x=0;x<W;x++){const k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k,a=rx*rx+ry*ry,b=ox*rx+oy*ry,t=(-b+Math.sqrt(b*b-a*cc))/a,px=ox+rx*t,py=oy+ry*t,th=Math.atan2(py,px),u=(((th-fr)/(2*PI)*CTW|0)+CTW*2)%CTW,fd=Math.abs(wrapA(th-c.da)),hole=fd<gap,edge=fd>=gap&&fd<A&&(c.d<1?fd<gap+.05:fd<.012),sh=.72+.28*Math.abs((px*rx+py*ry)/Math.sqrt(a)/CR0),st=t/(HS2*CR0)*CTH;let v=(0-hor)*st+CTH/2;
  for(let y=0,i=x;y<H;y++,i+=W,v+=st){const vv=v<0?0:v>=CTH?CTH-1:v|0,rim=vv<14||vv>=CTH-15;let q=D[vv*CTW+u];if(hole&&!rim)continue;const al=q>>>24;if(edge&&!rim)q=0xff94cc5f;
   if(al>200||edge){const m=sh*.95;buf[i]=(0xff000000|((q>>>16&255)*m|0)<<16|((q>>>8&255)*m|0)<<8|(q&255)*m|0)>>>0}
   else{const w=al>20?90:26,o=buf[i],n=256-w;buf[i]=(0xff000000|((o>>>16&255)*n+232*w>>8)<<16|((o>>>8&255)*n+240*w>>8)<<8|((o&255)*n+130*w>>8))>>>0}}}}
/* the fluid */
function capDraw(){const c=P.cap,B=(k,a,b,w,h)=>{cx.fillStyle=k;cx.fillRect(a|0,b|0,Math.ceil(w),Math.ceil(h))};
 if(c.f>0){const y=H-(H+8)*c.f,t=time*3;cx.globalAlpha=c.ph=='stay'||c.ph=='use'?.26:.42;for(let u=0;u<W;u+=4){const v=y+Math.sin(u*.05+t)*3;B('#2fb8b0',u,v,4,H-v)}cx.globalAlpha=.9;for(let u=0;u<W;u+=4)B('#d8fff8',u,y+Math.sin(u*.05+t)*3,4,2);cx.globalAlpha=.8;for(let i=0;i<26;i++){const u=(i*97.3+Math.sin(time*2+i)*6)%W,v=H-((time*(40+i%7*14)+i*53)%(H+10));if(v>y+4)B('#e8fffb',u,v,1+i%3,1+i%3)}cx.globalAlpha=1}
 if(c.ph=='heal'){const n=16,f=P.hp/HPM,w=W*.4/n,y=H*.86;B('#020608',W*.3-3,y-3,W*.4+4,H*.05+6);for(let i=0;i<n;i++)B(i<f*n?'#6fe8dc':'#0f3a3c',W*.3+i*w,y,w-2,H*.05)}
 if(c.ph=='stay'){const q=capDir(),m=W/2|0,y=H*.5|0;cx.globalAlpha=.9;B(q?'#6fe8dc':'#5a6a68',m-1,y-1,2,2);if(q)for(let i=0;i<4;i++){B('#6fe8dc',m-6-i,y+7-i,2,2);B('#6fe8dc',m+4+i,y+7-i,2,2)}cx.globalAlpha=1}}
S.KB=mk(56,110,x=>{box(x,'#0a1416',4,0,48,110);box(x,'#16282a',6,2,44,106);box(x,'#c99a55',4,8,48,4);box(x,'#c99a55',4,96,48,4)});
/* ---------- fusion: two finished pieces of gear become one ---------- */
const FUSE=['fexec','fsaw','fheart','fhot','fshell','fpull','farc','fdash'],FC={m1:4,m2:4,m3:2};
{const F2=(id,n,a,b,ds,v=1)=>GEAR[id]={n,v:[v,v,v],d:()=>[GEAR[a].d(2),GEAR[b].d(2),ds].join('<br>'),fu:[a,b],fx:{[a]:GEAR[a].v[2],[b]:GEAR[b].v[2]},p:'m1',s:'m2'};
 F2('fexec','처형 조준경','lens','crit','총 마무리 회복');F2('fsaw','분쇄 톱날','wrench','ripper','근접 광역');F2('fheart','붉은 심장','heart','vamp','회복 구간 50%');F2('fhot','연속 급탄기','mag','reload','장전 후 연사 +60%');F2('fshell','심해 갑각','armor','thorn','반사 충격파');F2('fpull','포식 자석','magnet','scav','아이템 흡인');F2('farc','방전 작살','harp','cutter','작살 연쇄 전류');F2('fdash','잔류 추진기','fin','coil','무적 중 속도 +50%',.5);for(const[q,n]of[['fdash',50],['fhot',60]]){const fd=GEAR[q].d;GEAR[q].d=()=>{const t=fd().split('<br>');t.push(t.pop().replace(n+'%',Math.round(n*gm())+'%'));return t.join('<br>')}}}
const gids=()=>Object.keys(GEAR).filter(id=>GEAR[id].fu?INV.own[id]!=null:!(INV.fz||[]).includes(id));
const baseN=()=>Object.keys(GEAR).filter(id=>!GEAR[id].fu),foundN=()=>baseN().filter(id=>INV.own[id]!=null||(INV.fz||[]).includes(id)).length;
const canF=id=>{const[a,b]=GEAR[id].fu;return INV.own[a]==2&&INV.own[b]==2&&can(FC)};
function fuse(id){if(INV.own[id]!=null||!canF(id))return;const[a,b]=GEAR[id].fu;for(const k in FC)INV.mat[k]-=FC[k];const on=[a,b].map(q=>INV.eq.indexOf(q)).filter(i=>i>=0).sort((x,y)=>x-y);if(on.length){INV.eq[on[0]]=id;if(on[1]!=null)INV.eq.splice(on[1],1)}else if(INV.eq.length<(INV.slots||5))INV.eq.push(id);delete INV.own[a];delete INV.own[b];(INV.fz=INV.fz||[]).push(a,b);INV.own[id]=2;applyGear();GSEL=id;sfx('forge');sfx('secret');sfx('zap');flash=1;P.shk=.6;$('banner').style.setProperty('--gi',`url(${ICON[id]})`);banner(GEAR[id].n,'',1);const el=$('csb');el.classList.remove('fz');void el.offsetWidth;el.classList.add('fz');gearUI()}
function fuseUI(){const cell=id=>{const l=INV.own[id],gone=(INV.fz||[]).includes(id);return`<span class="fc${l==2||gone?' ok':''}">${l!=null||gone?`<img src="${ICON[id]}" alt="${GEAR[id].n}"><i>${pip(gone?2:l)}</i>`:'<b>?</b>'}</span>`};
 return'<div class="crow fr">'+FUSE.map(id=>{const g=GEAR[id],dn=INV.own[id]!=null;return`<button data-fu="${id}" ${!dn&&canF(id)?'':'disabled'} class="${dn?'dn':''}"><span class="fp">${cell(g.fu[0])}<em>+</em>${cell(g.fu[1])}<em>&gt;</em><span class="fc rs"><img src="${ICON[id]}" alt=""></span></span><span>${g.n}<small>${g.d().split('<br>').pop()}</small>${dn?'<small class="cost">완료</small>':`<span class="cost">${Object.entries(FC).map(([k,n])=>`<span class="ci"><img class="mi" src="${ICON[k]}" alt="">${n}</span>`).join("")}</span>`}</span></button>`}).join('')+'</div>'}
function fuser(){for(const e of ents)if(e.fuse&&Math.hypot(e.x-P.x,e.y-P.y)<1.75&&lookA(e)<.8)return e;return null}
let EXG=0;
function cleave(e){if(!gb('fsaw'))return;for(const o of[...ents])if(o!=e&&o.E&&o.hp>0&&!o.gone&&!o.ill&&Math.hypot(o.x-P.x,o.y-P.y)<2&&sees(P,o)){burst(o.x,o.y,SPARK,5,.5,2);hurtE(o,22*wm(0)*(1+gb('wrench')),1)}}
function chain(e){if(!gb('farc')||!e)return;let n=0;for(const o of[...ents])if(o!=e&&o.E&&o.hp>0&&!o.gone&&!o.ill&&Math.hypot(o.x-e.x,o.y-e.y)<2.6&&sees(e,o)&&n++<4){for(let i=1;i<7;i++)parts.push({x:e.x+(o.x-e.x)*i/7+rnd(-.08,.08),y:e.y+(o.y-e.y)*i/7+rnd(-.08,.08),z:.5+rnd(-.1,.1),c:0xffffe67f,s:.05,l:.25,m:.25,vx:0,vy:0,vz:0,up:1});hurtE(o,24)}if(n)sfx('zap',e)}
/* ammo for a gun you do not have stays locked */
for(const[a,i,n]of[[IT.h,0,6],[IT.H,0,20],[CRAFT[3],1,25]])Object.defineProperty(a,i,{get:()=>`체력 +${hl(n)}`});const capHP=h=>HC?Math.max(h,Math.round(HPM*.7)):HPM;
const CRG=[1,2,3],crOk=i=>!CRG[i]||P.own[CRG[i]];
/* ---------- v26: only walls cast shadows. a hem along every wall and pillar, and the side a lamp cannot reach ---------- */
const WR=16;let WS=null,WL=null,WO=null,WST=0;
function wsCell(c){const w=M.w,N=WR,u0=c%w,v0=c/w|0,row=w*N,t0=L[c],own=t0>23&&t0<28?t0:0;const wall=(x,y)=>{if(x<0||y<0||x>=w||y>=M.h)return 1;const t=L[y*w+x];return t&&!(t>9&&t<14)?t:0};
 const nb=[];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(i||j){const t=wall(u0+i,v0+j);if(t&&!(t>23&&t<28))nb.push([i,j])}
 for(let b=0;b<N;b++)for(let a=0;a<N;a++){const x=(a+.5)/N,y=(b+.5)/N;let d=9;for(const[i,j]of nb){const dx=x<i?i-x:x>i+1?x-i-1:0,dy=y<j?j-y:y>j+1?y-j-1:0,q=Math.sqrt(dx*dx+dy*dy);if(q<d)d=q}
  if(own)d=Math.min(d,(own==24||own==27?Math.abs(x+y-1):Math.abs(x-y))*.707);
  let k=1;if(d<.5){const q=d/.5*4,n=q|0,f=q-n;k=[.42,.56,.72,.86,1][n+(f>((a+b)%2?.35:.75)?1:0)]}
  const o=((v0+y)*LS|0)*LW+((u0+x)*LS|0);WS[(v0*N+b)*row+u0*N+a]=k*(1-WL[o])}}
function wsAll(){WS=new Float32Array(M.w*M.h*WR*WR).fill(1);WO=L.slice();for(let c=0;c<L.length;c++)if(!L[c]||L[c]>9&&L[c]<14||L[c]>23&&L[c]<28)wsCell(c)}
/* walls can sink: refresh the cells around any tile that changed */
function wsTick(dt){if((WST-=dt)>0||!WO)return;WST=.2;const w=M.w,q=new Set();for(let c=0;c<L.length;c++)if(L[c]!=WO[c]){WO[c]=L[c];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=c+j*w+i;if(n>=0&&n<L.length)q.add(n)}}for(const c of q)if(!L[c]||L[c]>9&&L[c]<14||L[c]>23&&L[c]<28)wsCell(c)}
/* ---------- v27: a lever stays where you put it, through death too ---------- */
let PZN=0;
/* everything pulled, wired, fed or unlocked goes straight into the save */
function pzKeep(){const C=CH[lv],S0=SNAP&&SNAP.ch&&SNAP.ch[lv];if(!C||!S0||!live())return;const a=S0.pz=S0.pz||[];let n=0;for(const k of C.pz)if(k!='BG'&&k!='MAP'&&!a.includes(k)){a.push(k);n++;const m=/^SM:\d+:(m\d)/.exec(k);if(m&&SNAP.inv&&SNAP.inv.mat)SNAP.inv.mat[m[1]]=Math.max(0,(SNAP.inv.mat[m[1]]||0)-1)}if(n)store.set('ch',SNAP)}
/* pulled while the boss still lives: it holds, and does its work when the boss falls */
function levTick(){const C=CH[lv];if(!C||bossUp())return;if(C.pz.has('HP')&&!C.pz.has('HS')&&M.hw){C.pz.add('HS');const[x,y]=M.hw,c=y*M.w+x;if(L[c]){liftAdd(c,'sink',0,L[c]);L[c]=0;sfx('sink');P.shk=.8;say('쿵…');flood()}}
 if(C.pz.has('BP'))for(const s of M.sc||[])if(s[2]==SCB&&L[s[1]*M.w+s[0]]==37)scOpen(s)}
function wallLever(e){if(e.k=='HS1'){sfx('clang');return}e.k='HS1';sfx('clang');sfx('rl1');P.shk=.3;CH[lv].pz.add('HP');if(bossUp())say('보스 처치 시 작동');levTick()}
function bossLever(e){if(e.k=='BL1'){sfx('clang');return}e.k='BL1';sfx('clang');sfx('rl1');P.shk=.3;CH[lv].pz.add('BP');if(bossUp())say('보스 처치 시 작동');levTick()}
function handle(){let b=null,bd=1.7;for(const e of ents)if(e.lev||e.sw||e.vl){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd&&lookA(e)<.7&&!e.on&&!/1$/.test(e.vl?'':e.k)){bd=d;b=e}}return b}
/* ---------- v30: deeper means darker and stronger; kills outside the sewer give experience ---------- */
const BXH={1:{f:3600,d:5800,x:1700,u:1000},2:{W:4850,g:3000,x:2000,sn:3100,u:1200},4:{ht:4300,tw:3700,ax:5400,u:1400}};
const DEP=[0,1,2,2,3],NAT={c:0,l:0,v:0,q:0,x:0,u:0,n:1,p:1,j:1,o:1,w:2};
const tierOf=k=>NAT[k]==null?0:clamp(DEP[M&&M.sewer?SWJ:lv]-NAT[k],0,3);
const BHP=[1,1.15,1.3,1.3,1.45];
/* the same creature, repainted for each floor further down: violet steel, blood red, then black with cold light */
const TPAL=[null,{t:[.62,.6,1.3],m:.72,b:.86,e:[196,150,255],r:.10},{t:[1.35,.3,.3],m:.84,b:.62,e:[255,196,60],r:.16},{t:[.34,.56,.66],m:.94,b:.36,e:[110,246,255],r:.30}],TSC={};
function tspr(k,t){const id=k+'@'+t;if(TSC[id])return TSC[id];const p=TPAL[t];return TSC[id]=S[k].map(f=>{const w=f.w,h=f.h,d=new Uint32Array(f.d.length),on=i=>f.d[i]>>>24>127;for(let i=0;i<d.length;i++){const c=f.d[i];if(c>>>24<=127)continue;let r=c&255,g=c>>8&255,b=c>>16&255;const l=r*.35+g*.5+b*.15,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  if(mx>225&&(mx-mn>95||l>225)){const k2=l>225?.35:.85;r=r*(1-k2)+p.e[0]*k2;g=g*(1-k2)+p.e[1]*k2;b=b*(1-k2)+p.e[2]*k2}
  else{r=(r*(1-p.m)+l*p.t[0]*p.m)*p.b;g=(g*(1-p.m)+l*p.t[1]*p.m)*p.b;b=(b*(1-p.m)+l*p.t[2]*p.m)*p.b;const x=i%w,y=i/w|0;if(x<2||!on(i-2)||y<2||!on(i-2*w)){r+=(p.e[0]-r)*p.r;g+=(p.e[1]-g)*p.r;b+=(p.e[2]-b)*p.r}}
  d[i]=(0xff000000|clamp(b|0,0,255)<<16|clamp(g|0,0,255)<<8|clamp(r|0,0,255))>>>0}return{w,h,d,c:f.c}})}
const TGL=[null,[.5,.35,.95],[1,.5,.12],[.2,.85,1]],THL=[null,halo('#a884ff'),halo('#ffb43a'),halo('#6ef6ff')];
/* experience */
const XMAX=25,XF=[1,1.3,1.7,0,2.1],xNeed=l=>40+40*l;
const lvl=()=>INV.lvl||1,xDmg=()=>1+.03*(lvl()-1);
const xVal=(k,i)=>{const E=EN[k];if(!E)return 0;const q=Math.sqrt(E.hp)*(E.main||k=='W'?4:E.sec?5:E.boss?2:1);return Math.round(q*(XF[i]||0))};
let XFL=0,LUT=0;
function xAdd(n,quiet){if(!(n>0)||lvl()>=XMAX)return;INV.xp=(INV.xp||0)+n;XFL=.35;let up=0;while(lvl()<XMAX&&INV.xp>=xNeed(lvl())){INV.xp-=xNeed(lvl());INV.lvl=lvl()+1;up++}if(lvl()>=XMAX)INV.xp=0;if(!up)return;applyGear(0);if(quiet)return;P.hp=Math.min(HPM,P.hp+2*up+hl(8));LUT=2.2;const el=$('lvup');el.innerHTML=`<b>Lv ${lvl()}</b><span>체력 +${2*up} · 공격 +${3*up}%</span>`;el.className='';void el.offsetWidth;el.className='on';sfx('secret');sfx('forge');for(let i=0;i<26;i++){const a=i/26*PI*2;parts.push({x:P.x+Math.cos(a)*.7,y:P.y+Math.sin(a)*.7,z:rnd(.05,.4),c:R()<.5?0xff3ac8ff:0xffb0f0ff,s:rnd(.02,.05),l:1,m:1,vx:Math.cos(a)*.3,vy:Math.sin(a)*.3,vz:rnd(.5,1.2),up:1})}}
function xKill(e){if(M.sewer||e.sum||e.ill||!e.E||e.xpd)return;e.xpd=1;xAdd(xVal(e.k,lv))}
/* a save from before levels gets what its kills were worth */
function xOld(){if(INV.xp!=null)return;INV.xp=0;INV.lvl=1;let n=0;CH.forEach((C,i)=>{if(!C||LV[i].sewer)return;for(const id of C.dead){let k=id.split(':')[0];const s=TH[i]&&TH[i].sub;if(s&&s[k])k=s[k];n+=xVal(k,i)}});xAdd(n,1)}
function xTick(dt){if(XFL>0)XFL-=dt;if(LUT>0&&(LUT-=dt)<=0)$('lvup').className=''}
/* ---------- v32: how enemies move. they go round things, take turns, come from the side and get out of the line of fire ---------- */
const DPT=()=>DEP[M&&M.sewer?SWJ:lv]||0;
/* can a body of radius r walk straight from here to there? */
function wideTo(x0,y0,x1,y1,r){const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy);if(d<.05)return true;const n=Math.ceil(d/.22),px=-dy/d*r,py=dx/d*r;for(let i=1;i<=n;i++){const x=x0+dx*i/n,y=y0+dy*i/n;if(solid(x+px,y+py)||solid(x-px,y-py)||solid(x,y))return false}return true}
/* next point along the shortest way round, as far ahead as a straight walk allows */
function wayTo(e,r){const w=M.w;let c=(e.y|0)*w+(e.x|0),v=bfs[c]<0?999:bfs[c],got=null;for(let k=0;k<7;k++){let b=-1,bv=v;for(const o of[1,-1,w,-w]){const n=c+o;if(bfs[n]>=0&&bfs[n]<bv){bv=bfs[n];b=n}}
  for(const[a,z]of[[1,w],[1,-w],[-1,w],[-1,-w]]){const n=c+a+z;if(bfs[n]>=0&&bfs[n]<bv-.5&&bfs[c+a]>=0&&bfs[c+z]>=0){bv=bfs[n];b=n}}
  if(b<0)break;const x=b%w+.5,y=(b/w|0)+.5;if(k&&!wideTo(e.x,e.y,x,y,r))break;got=[x,y,b];c=b;v=bv;if(door[b])break}return got}
/* who may close in right now. the rest circle and wait for an opening */
let SQT=0;
function squadTick(dt){if((SQT-=dt)>0)return;SQT=.3;const a=ents.filter(e=>e.E&&e.hp>0&&!e.gone&&!e.ill&&e.st!='idle'&&e.st!='dead'&&!e.E.sh&&!e.E.boss&&e.k!='W'&&e.k!='va').map(e=>[e,Math.hypot(e.x-P.x,e.y-P.y)-(e.tok?1.2:0)]).sort((x,y)=>x[1]-y[1]),n=2+DPT()+(HC?1:0);a.forEach(([e],i)=>{e.tok=i<n?1:0;e.slot=i})}
const alarm=e=>{const r=RID[(e.y|0)*M.w+(e.x|0)];if(r<0||M.sewer)return;for(const o of ents)if(o!=e&&o.E&&o.st=='idle'&&!o.al&&!o.E.boss&&o.k!='W'&&RID[(o.y|0)*M.w+(o.x|0)]==r)o.al=rnd(.3,1.3)};
function freeUp(e){for(let q=.05;q<.75;q+=.05)for(let i=0;i<12;i++){const x=e.x+Math.cos(i*PI/6)*q,y=e.y+Math.sin(i*PI/6)*q;if(!boxed(x,y,.27)){e.x=x;e.y=y;return}}}
function steer(e,dt,d,los,dx,dy){if(boxed(e.x,e.y,.24))freeUp(e);e.nl=los?0:(e.nl||0)+dt;const E=e.E,r0=Math.min(e.r*.8,.45),r=e.nl>1.6||boxed(e.x,e.y,r0)?Math.min(r0,.24):r0,dep=DPT(),big=E.boss||e.k=='W';let sp=E.sp*[.85,1,1.06][diff]*dt,ux=dx/d,uy=dy/d;
 if(e.home==null)e.home=RID[(e.y|0)*M.w+(e.x|0)];const leash=!M.sewer&&e.home>=0&&curRoom!=e.home;
 /* sidestep when a gun is pointed at it and goes off */
 if(e.dg>0){e.dg-=dt;if(!move(e,e.dvx*dt,e.dvy*dt,r))e.dg=0;return}e.dc=(e.dc||0)-dt;
 if(los&&!big&&e.dc<=0&&P.kick>.8&&P.w&&d>1.6&&lookA(e)<.16&&!'qn'.includes(e.k)){e.dc=rnd(1.2,2.4);if(R()<.18+.14*dep){const s=R()<.5?1:-1,v=Math.min(6.5,E.sp*2.6);e.dvx=-uy*s*v;e.dvy=ux*s*v;if(!solid(e.x+e.dvx*.16,e.y+e.dvy*.16)){e.dg=.17;return}}}
 if(!big&&!E.sh&&los&&e.rt>0){e.rt-=dt;if(d<5.5&&flee(e,Math.max(sp*1.25,(3.6+.15*dep)*dt),r))return}
 let gx=P.x,gy=P.y,near=.95;e.sd=e.sd||(R()<.5?1:-1);e.sdt=(e.sdt||0)-dt;if(e.sdt<=0){e.sdt=rnd(1.2,2.8);if(R()<.5)e.sd=-e.sd}
 if(E.sh){/* shooter: hold a middle distance and keep sliding sideways */
  if(los&&!big&&dep>=2){if((e.esc=(e.esc||0)-dt)<=0&&d<2.1&&slip(e,r,ux,uy)){e.esc=rnd(3,4.6)-.4*dep;return}const lo=5+.5*(dep-2),q=Math.max(sp*1.6,(e.k=='w'?2.7:3+.3*(dep-2))*dt);if(d<lo&&flee(e,q,r))return;orbit(e,Math.max(sp*1.25,2*dt),r,d,ux,uy,lo+.4,lo+3.4);return}
  if(los){const f=d<3.2?-.8:d>6.5?1:d>5?.3:0,s=lookA(e)<.14&&P.w?1.35:.85;let tx=ux*f-uy*e.sd*s,ty=uy*f+ux*e.sd*s;const n=Math.hypot(tx,ty)||1;const q=push(e,tx/n,ty/n);if(!move(e,q[0]*sp,q[1]*sp,r)){e.sd=-e.sd;e.sdt=rnd(.8,1.6)}return}}
 else if(!big&&los&&d<3&&e.cd>.2&&!emptyGun()&&!'pst'.includes(e.k)&&!(e.k=='mw')&&(dep>0||hsh(e)<.5)){/* out of the wrench's reach until it can strike again */orbit(e,Math.max(sp*1.05,(2.7+.3*dep)*dt),r,d,ux,uy,2.1,2.9);return}
 else if(!big&&e.tok===0&&los&&d<5&&!(dep>0&&emptyGun())){/* waiting its turn */
  const f=d<2.7?-.9:d>3.7?.8:0,tx=ux*f-uy*e.sd,ty=uy*f+ux*e.sd,n=Math.hypot(tx,ty)||1,q=push(e,tx/n,ty/n);if(!move(e,q[0]*sp*.85,q[1]*sp*.85,r)){e.sd=-e.sd;e.sdt=1}return}
 else if(!big&&los&&d>1.9&&(e.slot||0)>0){/* come in from the side */const s=e.slot%2?1:-1,k=Math.min(1.7,d*.42)*(e.slot>2?1.3:1),x=P.x-uy*s*k,y=P.y+ux*s*k;if(!solid(x,y)&&wideTo(e.x,e.y,x,y,r)){gx=x;gy=y}}
 if(los&&d<near)return;
 let tx=gx-e.x,ty=gy-e.y,n=Math.hypot(tx,ty)||1;
 if(!los||!wideTo(e.x,e.y,gx,gy,r)){const p=wayTo(e,r);if(!p){if(!los)return}else{const nx=RID[p[2]];if(leash&&nx!=e.home)return;const D=door[p[2]];if(D&&!D.lock&&!D.bar&&D.o<.9){open(D);return}tx=p[0]-e.x;ty=p[1]-e.y;n=Math.hypot(tx,ty)||1}}

 /* wedged anyway? slide off for a moment */
 if(e.us>0){e.us-=dt;const a=Math.atan2(ty,tx)+e.sd*1.25;tx=Math.cos(a);ty=Math.sin(a);n=1}
 const q=push(e,tx/n,ty/n),ox=e.x,oy=e.y;move(e,q[0]*sp,q[1]*sp,r);e.mv=(e.mv||0)+Math.hypot(e.x-ox,e.y-oy);e.mt=(e.mt||0)+dt;if(e.mt>.45){if(e.mv<E.sp*.45*.22){e.us=.35;e.sd=-e.sd}e.mt=e.mv=0}}
/* keep apart from each other */
function push(e,tx,ty){for(const o of ents)if(o!=e&&o.E&&o.hp>0&&!o.gone){const ox=e.x-o.x,oy=e.y-o.y,q=Math.hypot(ox,oy);if(q<(e.r+o.r)*1.15&&q>.01){tx+=ox/q*.9;ty+=oy/q*.9}}const n=Math.hypot(tx,ty);return n>1?[tx/n,ty/n]:[tx,ty]}
/* shots lead a moving diver, a little on B2 and well on B4 */
function leadA(e,v){const k=[0,.4,.65,.85][Math.min(3,DPT()+(HC?1:0))],d=Math.hypot(P.x-e.x,P.y-e.y),t=Math.min(1.1,d/v)*k;return Math.atan2(P.y+P.vy*t-e.y,P.x+P.vx*t-e.x)}
/* ---------- v40: nobody can be read from the doorway. the ones inside rise out of the water once the diver is in ---------- */
const EMT=.45;
function emergeTick(dt){let n=0;for(const e of ents){if(!e.E||e.ill)continue;if(e.hp<=0||e.st=='dead'){e.vis=1;continue}
  if(fenced(e)){e.shown=0;e.vis=0;continue}
  if(e.shown===0){e.shown=1;const d=Math.hypot(e.x-P.x,e.y-P.y);e.emg=EMT+.12+Math.min(.7,d*.06)+rnd(0,.25)+(d<2.4?.45:0)}
  let v=1;if(e.emg>0){const q=e.emg;e.emg-=dt;if(q>EMT&&e.emg<=EMT)rise(e,n++);if(e.emg<=0){e.emg=0;e.cd=Math.max(e.cd||0,.55);if(e.st=='idle')wake(e)}v=e.emg>EMT?0:1-e.emg/EMT}
  if(e.k=='cl')v*=cloak(e,dt);e.vis=v}}
/* a column of water, a ring on the floor, a thud */
function rise(e,n){const big=E0big(e),k=big?2:1;for(let i=0;i<20*k;i++){const a=R()*7,r=e.r*rnd(.3,1.3);parts.push({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,z:rnd(0,.25),c:R()<.5?0xffe8f0a0:0xffc8c050,s:rnd(.025,.07),l:rnd(.4,.8),m:.8,vx:Math.cos(a)*.35,vy:Math.sin(a)*.35,vz:rnd(1.2,3),up:1})}
 burst(e.x,e.y,0xfff0ffd0,12*k,.06,3.2);parts.push({x:e.x,y:e.y,boom:big?1.7:.9,l:.32,m:.32,vx:0,vy:0,z:.05,vz:0});if(n<3)sfx('drip',e);if(n<2||big)sfx('ill',e);P.shk=Math.max(P.shk,big?.8:.3)}
const E0big=e=>!!(e.E.boss||e.k=='W');
/* the cuttlefish: glass from afar, plain to see up close, when it strikes and just after it has been hit */
function cloak(e,dt){const d=Math.hypot(e.x-P.x,e.y-P.y);e.rv=Math.max(0,(e.rv||0)-dt);const w=e.rv>0||['stun','pain','wind','leap'].includes(e.st)?1:clamp((4.3-d)/1.5,0,1),c=e.clk==null?w:e.clk;e.clk=c+clamp(w-c,-dt*2.4,dt*5);
 if(e.clk<.05&&d<12&&R()<dt*.9)parts.push({x:e.x,y:e.y,z:.4,c:0xffd8e0a0,s:.022,l:.8,m:.8,vx:0,vy:0,vz:.6,up:1});return e.clk}
/* away from the diver, along whichever way is open */
function flee(e,sp,r){const a0=Math.atan2(e.y-P.y,e.x-P.x);let b=null,bs=-9;for(let i=-4;i<=4;i++){const a=a0+i*.42,c=Math.cos(a),s=Math.sin(a);if(boxed(e.x+c*.4,e.y+s*.4,r))continue;let q=Math.cos(a-a0);for(const t of[.9,1.6,2.4]){if(solid(e.x+c*t,e.y+s*t))break;q+=.3}if(e.fa!=null)q+=.35*Math.cos(a-e.fa);if(q>bs){bs=q;b=a}}
 if(b==null){e.fa=null;return false}e.fa=b;const q=push(e,Math.cos(b),Math.sin(b));return move(e,q[0]*sp,q[1]*sp,r)}
/* cornered: one quick burst past the diver to the most open side */
function slip(e,r,ux,uy){let b=null,bs=0;for(const s of[-2.5,-2,-1.5,-1,1,1.5,2,2.5,Math.PI]){const a=Math.atan2(uy,ux)+s,c=Math.cos(a),q=Math.sin(a);let n=0;for(let t=.4;t<2.7;t+=.35){if(boxed(e.x+c*t,e.y+q*t,r))break;n=t}n+=(Math.abs(s)-1)*.3+R()*.2;if(n>bs&&n>1.3){bs=n;b=a}}if(b==null)return false;e.dvx=Math.cos(b)*8.5;e.dvy=Math.sin(b)*8.5;e.dg=.3;sfx('drip',e);burst(e.x,e.y,0xffe8f0a0,8,.2,1.6);return true}
/* slide round the diver between two distances */
function orbit(e,sp,r,d,ux,uy,lo,hi){const f=d<lo?-1:d>hi?.8:0,tx=ux*f-uy*e.sd,ty=uy*f+ux*e.sd,n=Math.hypot(tx,ty)||1,q=push(e,tx/n,ty/n);if(!move(e,q[0]*sp,q[1]*sp,r)){e.sd=-e.sd;e.sdt=rnd(.6,1.2)}}
const emptyGun=()=>P.w&&(P.rl>0||P.mag[P.w]<1);
/* after a blow a melee fighter gets out of reach again: some on B1, nearly all on B4 */
const hitRun=e=>{if(!e.E||e.E.sh||E0big(e)||'pstmw'.includes(e.k)&&e.k!='t')return;if(e.k=='cl'||R()<.35+.18*DPT())e.rt=e.k=='cl'?1.5:rnd(.55,.95)+.12*DPT()};
/* ---------- v41: what bosses ask of the diver's hands. everything is shown before it hurts ---------- */
let HZ=[];
const pnOf=e=>e.k=='W'?1+Math.min(2,e.sp||0):e.pn||1;
/* per boss: tricks from the first, second and third phase on */
const BT={i:[['orb','gey'],['hole'],['wall']],f:[['sweep','wall'],['gey'],['orb']],W:[['wall','gey'],['orb'],['hole']],ht:[['hole','gey'],['sweep'],['wall']],
 m:[['orb','gey'],['hole'],['wall']],d:[['flash','gey'],['wall','flash'],['flash','hole','orb']],g:[['hole','orb'],['gey'],['sweep']],tw:[['orb','sweep'],['gey'],['wall']]};
const S_BM={f:'bmf',ht:'bmr',tw:'bmr',g:'bmo'};for(const[k,a,c]of[['bmf','#98f4ff','#e8ffff'],['bmr','#ff2a3a','#ffb0a0'],['bmo','#ff8a20','#ffe0a0']])S[k]=mk(28,28,x=>{x.globalAlpha=.5;ell(x,14,14,14,14,a);x.globalAlpha=1;ell(x,14,14,10,10,a);ell(x,14,14,7,7,c);ell(x,14,14,4,4,'#ffffff')});
S.op=mk(40,40,x=>{x.globalAlpha=.45;ell(x,20,20,19,19,'#ffd060');x.globalAlpha=1;ell(x,20,20,13,13,'#ff9a20');ell(x,20,20,9,9,'#fff2b0');for(let i=0;i<4;i++){const a=i*PI/2+.4;line(x,'#ffffff',2,20+Math.cos(a)*11,20+Math.sin(a)*11,20+Math.cos(a)*18,20+Math.sin(a)*18)}});
S.op2=mk(40,40,x=>{x.globalAlpha=.6;ell(x,20,20,20,20,'#ffffff');x.globalAlpha=1;ell(x,20,20,14,14,'#ffffff');ell(x,20,20,8,8,'#fff2b0')});
SL.op=[1.6,1.1,.3];SL.op2=[2,1.7,1];
const wideAng=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function trick(e,k){const pn=pnOf(e),E=e.E,a=Math.atan2(P.y-e.y,P.x-e.x),d=Math.hypot(P.x-e.x,P.y-e.y);
 if(k=='gey'){const n=3+pn+(HC?1:0);for(let i=0;i<n;i++)HZ.push({k:'gey',e,w:i*.42,t:.78,m:.78,r:.85,d:E.dmg*1.1,i})}
 else if(k=='sweep'){const s=R()<.5?1:-1,n=e.k=='ht'&&pn>2?2:1;for(let i=0;i<n;i++)HZ.push({k:'bm',e,a:a-s*1.15+i*PI,s:s*(.8+.07*pn+(HC?.08:0)),t:.9,l:2.5+.25*pn,d:E.dmg*.9,o:S_BM[e.k]||'bmf'});e.anc=.9+2.5+.25*pn;sfx('f',e)}
 else if(k=='wall'){const n=pn;for(let i=0;i<n;i++)HZ.push({k:'wall',e,w:i*1.05,t:.45,g:(i%2?-1:1)*(R()<.5?1:-1)})}
 else if(k=='hole'){for(let i=0;i<Math.min(2,pn);i++)HZ.push({k:'hole',e,w:i*.8,t:.4,g:(R()<.5?1:-1)*rnd(.75,1.25)})}
 else if(k=='orb'){HZ.push({k:'orb',e,w:0,t:.5})}
 else if(k=='swing'){const n=pn>2?2:1,l=3.6+.3*pn,s=(R()<.5?1:-1)*(2.9+.12*pn)*(HC?1.06:1);for(let i=0;i<n;i++)HZ.push({k:'swg',e,t:1,m:1,l,s,r0:pn>1?2.75:2.5,wv:pn>1,b2:i,d:E.dmg*.8,a:a+PI+i*PI});e.anc=l+1.3;if(!CH[lv].sw1){CH[lv].sw1=1;say('안으로!')}}
 else if(k=='chain'){const n=1+pn+(HC?1:0),a1=R()*3;for(let i=0;i<n;i++)HZ.push({k:'chn',e,i,w:i*.28,t:.75,l:5.5,a1:a1+i*PI/n,d:E.dmg*.45})}
 else if(k=='flash'){const m=1.2-.08*pn-(HC?.08:0);HZ.push({k:'flash',e,t:m,m});e.anc=m+.1}
 sfx('ping',e)}
/* boss clock: one trick at a time, never the same twice */
function trickTick(e,dt){const T=BT[e.k];if(!T||e.ill||e.sum||e.st=='idle'||e.st=='stun'||e.emg>0||fenced(e))return;if(e.anc>0){e.anc-=dt;if(e.bo>0)DKT=1;if(e.k!='ht')return}
 e.tk=(e.tk??3.5)-dt*(e.open>0?.6:1);if(e.tk>0||HZ.some(h=>h.e==e))return;if(!sees(e,P)){e.tk=.4;return}
 const pn=pnOf(e),all=T.slice(0,pn).flat().filter(k=>k!=e.lk);const k=e.k=='d'&&!e.fl?'flash':all[R()*all.length|0];e.fl=1;e.lk=k;e.tk=(e.k=='ax'?.6:1)*([6.2,5,4][pn-1]+rnd(-.5,.7))*(HC?.88:1)*(1-.09*DPT());trick(e,k)}
function hzTick(dt){for(const h of HZ){const e=h.e;if(e.hp<=0||e.st=='dead'||e.gone||e.st=='stun'&&h.k!='gey'){h.x0=1;if(h.k!='gey')e.anc=0;continue}if(h.w>0){h.w-=dt;continue}
  if(h.k=='flash'){flashTick(h,dt);continue}if(MH[h.k]){MH[h.k](h,dt);continue}
  if(h.k=='gey'){if(h.x==null){/* where the diver is, then where the diver is going */const q=h.i%2?.62:0;let x=P.x+P.vx*q,y=P.y+P.vy*q;if(solid(x,y)){x=P.x;y=P.y}h.x=x;h.y=y;sfx('drip',h)}
   h.t-=dt;if(h.t<=0){h.x0=1;for(let i=0;i<34;i++){const a=R()*7,r=h.r*Math.sqrt(R()),x=h.x+Math.cos(a)*r,y=h.y+Math.sin(a)*r;if(Math.hypot(x-P.x,y-P.y)>.75)parts.push({x,y,z:rnd(0,.3),c:R()<.5?0xffe8f0a0:0xff4a7aff,s:rnd(.04,.1),l:rnd(.3,.6),m:.6,vx:0,vy:0,vz:rnd(2,5),up:1})}sfx('boom',h);P.shk=Math.max(P.shk,.45);if(Math.hypot(P.x-h.x,P.y-h.y)<h.r)hurtP(h.d,e)}}
  else if(h.k=='bm'){if(h.t>0){h.t-=dt;h.a+=h.s*dt*.12;if(h.t<=0){sfx('zap',e);sfx('boom',e);P.shk=.7}}else{h.l-=dt;h.a+=h.s*dt;if(h.l<=0)h.x0=1}
   const c=Math.cos(h.a),s=Math.sin(h.a);h.n=Math.min(20,ray(e.x,e.y,c,s));if(h.t<=0&&!h.x0){const px=P.x-e.x,py=P.y-e.y,u=px*c+py*s,v=Math.abs(-px*s+py*c);if(u>.3&&u<h.n+.1&&v<.36)hurtP(h.d,e);if(R()<dt*30)burst(e.x+c*(h.n-.08),e.y+s*(h.n-.08),SPARK,3,.5,2)}}
  else{h.t-=dt;if(R()<dt*40){const a=R()*7;parts.push({x:e.x+Math.cos(a)*.9,y:e.y+Math.sin(a)*.9,z:.5,c:h.k=='orb'?0xff60d0ff:0xffffffff,s:.05,l:.3,m:.3,vx:-Math.cos(a)*2.6,vy:-Math.sin(a)*2.6,vz:0,up:1})}
   if(h.t<=0){h.x0=1;const a=Math.atan2(P.y-e.y,P.x-e.x),c=Math.cos(a),s=Math.sin(a),o=e.E.o||'o6',v=h.k=='wall'?4.3:3.7;
    if(h.k=='wall'){/* a row right across, one opening beside the diver */const g=h.g*rnd(1.1,1.9);for(let q=-4.6;q<=4.6;q+=.46){if(Math.abs(q-g)<1.02)continue;const x=e.x+c*.7-s*q,y=e.y+s*.7+c*q;if(solid(x,y)||RID[(y|0)*M.w+(x|0)]!=e.home)continue;shots.push({x,y,vx:c*v,vy:s*v,o,d:e.E.dmg*.85,sz:.3})}sfx('spit',e);sfx('slam',e)}
    else if(h.k=='hole'){const n=34;for(let i=0;i<n;i++){const b=a+i/n*PI*2;if(Math.abs(wideAng(b,a+h.g))<.36)continue;shots.push({x:e.x+Math.cos(b)*.6,y:e.y+Math.sin(b)*.6,vx:Math.cos(b)*v,vy:Math.sin(b)*v,o,d:e.E.dmg*.85,sz:.28})}sfx('slam',e);P.shk=Math.max(P.shk,.4)}
    else{shots.push({x:e.x+c*.7,y:e.y+s*.7,vx:c*4.4,vy:s*4.4,o:'op',d:e.E.dmg*1.5,sz:.46,par:e,lf:6});sfx('secret',e);if(!CH[lv].or1){CH[lv].or1=1;say('렌치로 반사')}}}}}
 HZ=HZ.filter(h=>!h.x0);
 for(const o of shots){if(!o.par||o.x0)continue;if((o.lf-=dt)<0||o.par.hp<=0){o.x0=1;burst(o.x,o.y,0xff60d0ff,14,.5,2);continue}const d=Math.hypot(P.x-o.x,P.y-o.y),w=wideAng(Math.atan2(P.y-o.y,P.x-o.x),Math.atan2(o.vy,o.vx)),a=Math.atan2(o.vy,o.vx)+clamp(w,-1.5*dt,1.5*dt);o.vx=Math.cos(a)*4.4;o.vy=Math.sin(a)*4.4;if(d<1.75&&o.o=='op'){o.o='op2';sfx('ping')}else if(d>=1.75)o.o='op'}}
/* a swing at the right moment sends it back */
function parry(){let b=null,bd=1.7;for(const o of shots)if(o.par&&!o.x0&&!o.mine){const d=Math.hypot(o.x-P.x,o.y-P.y),q=Math.abs(wideAng(Math.atan2(o.y-P.y,o.x-P.x),P.a));if(d<bd&&(q<.85||d<.5)){bd=d;b=o}}if(!b)return false;
 const e=b.par,a=Math.atan2(e.y-b.y,e.x-b.x);b.par=null;b.ref=e;b.x0=1;P.inv=Math.max(P.inv,.35);P.shk=.6;slow=.14;flash=Math.max(flash,.5);sfx('clang');sfx('exec');burst(b.x,b.y,0xff60d0ff,22,.5,4);RF.push({x:b.x,y:b.y,e,t:0,a});return true}
let RF=[];
function rfTick(dt){for(const r of RF){const e=r.e,dx=e.x-r.x,dy=e.y-r.y,d=Math.hypot(dx,dy)||1;r.t+=dt;if(e.hp<=0||r.t>2){r.x0=1;continue}const v=Math.min(d,15*dt);r.x+=dx/d*v;r.y+=dy/d*v;parts.push({x:r.x,y:r.y,z:.42,c:0xff60d0ff,s:.09,l:.25,m:.25,vx:0,vy:0,vz:0,up:1});
   if(d<e.r+.25){r.x0=1;e.shield=0;e.imm=0;HZ=HZ.filter(h=>h.e!=e);e.anc=0;e.st='stun';e.t=0;hurtE(e,e.mx*.035);if(e.hp>0){e.st='stun';e.t=0;e.imm=0}P.shk=.9;sfx('boom',e);burst(e.x,e.y,0xff60d0ff,30,.6,4);parts.push({x:e.x,y:e.y,boom:1.3,l:.35,m:.35,vx:0,vy:0,z:.3,vz:0});say('반사!')}}RF=RF.filter(r=>!r.x0)}
/* drawing: rings on the floor, a thread that becomes a beam, a ball on its way back */
const dot=(add,x,y,c,s)=>{if(Math.hypot(x-P.x,y-P.y)>.8)add({x,y,c},null,s,.01)};
/* standing in one: the floor under the feet glows up the lower edge of the view */
function hzFeet(){let q=0;for(const h of HZ)if(h.k=='gey'&&h.x!=null&&!(h.w>0)&&Math.hypot(P.x-h.x,P.y-h.y)<h.r+.1)q=Math.max(q,1-h.t/h.m);if(!q)return;const n=6+Math.round(q*12);for(let i=0;i<n;i++){cx.globalAlpha=(1-i/n)*(.35+.4*q);cx.fillStyle=q>.7&&(time*20|0)&1?'#ffffff':'#ff5a3a';cx.fillRect(0,H-i*2-2,W,2)}cx.globalAlpha=1}
function hzDraw(add){for(const r of RF)add({x:r.x,y:r.y},S.op2,.42,.3);for(const h of HZ){if(h.w>0)continue;if(h.k=='gey'&&h.x!=null){const q=clamp(h.t/h.m,0,1),c=q<.28?0xffffffff:0xff3a5aff;for(let i=0;i<20;i++){const a=i/20*PI*2+time;dot(add,h.x+Math.cos(a)*h.r,h.y+Math.sin(a)*h.r,c,.06)}for(let i=0;i<10;i++){const a=i/10*PI*2-time*2;dot(add,h.x+Math.cos(a)*h.r*(1-q),h.y+Math.sin(a)*h.r*(1-q),0xff60b0ff,.05)}}
  else if(h.k=='flash'){const q=1-h.t/h.m,z=.22+q*.75+.06*Math.sin(time*60),l=lureOf(h.e);add(l,S.op2,z,1.02-z/2)}
  else if(MH[h.k])midDraw(add,h);
  else if(h.k=='bm'&&h.n){const c=Math.cos(h.a),s=Math.sin(h.a),on=h.t<=0;for(let q=.55;q<h.n;q+=on?.17:.3)on?add({x:h.e.x+c*q,y:h.e.y+s*q},S[h.o],.34+.07*Math.sin(time*40+q*5),.3):add({x:h.e.x+c*q,y:h.e.y+s*q,c:(time*12|0)&1?0xffffffff:0xff3a5aff},null,.05,.42)}}}
/* ---------- v42: the angler's lure goes off like a flashbang. look away, get behind something, or shoot it before it is ready ---------- */
let FB=null;
const lureOf=e=>{const a=Math.atan2(P.y-e.y,P.x-e.x);return{x:e.x+Math.cos(a)*.12,y:e.y+Math.sin(a)*.12}};
/* how white the view is right now, 0 to 1 */
const blindA=()=>{if(!FB)return 0;const q=FB.t/FB.T;return FB.I*(q<.32?1:Math.pow(1-(q-.32)/.68,1.7))};
function flashTick(h,dt){const e=h.e;if(h.h0==null){h.h0=e.hp;if(ac){tone('sine',500,2600,h.m,.12);tone('triangle',250,1300,h.m,.1)}if(!CH[lv].fb1){CH[lv].fb1=1;say('눈을 돌려!')}}h.t-=dt;const q=1-h.t/h.m;flash=Math.max(flash,.55*q);
 if(R()<dt*70){const a=R()*7,r=rnd(.6,1.3);parts.push({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,z:rnd(.7,1.3),c:R()<.5?0xffffffff:0xffa0f0ff,s:.045,l:.25,m:.25,vx:-Math.cos(a)*r*4,vy:-Math.sin(a)*r*4,vz:0,up:1})}
 if(h.h0-e.hp>=100){h.x0=1;e.anc=0;e.st='stun';e.t=0;e.imm=0;sfx('crack',e);sfx('exec');P.shk=.6;burst(e.x,e.y,0xffa0f0ff,30,1,3);say('섬광 차단');return}
 if(h.t<=0){h.x0=1;bang(e);if(!h.b2&&pnOf(e)>=2)again(e)}}
/* hurt, it does it twice: it slips round to wherever the diver turned to and lights up again */
function again(e){const d=clamp(Math.hypot(e.x-P.x,e.y-P.y),3,6);for(const s of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){const c=Math.cos(P.a+s),n=Math.sin(P.a+s);let ok=0;for(const r of[d,4,3,2.4]){const x=P.x+c*r,y=P.y+n*r;if(!boxed(x,y,.45)&&RID[(y|0)*M.w+(x|0)]==e.home&&sees({x,y},P)){for(let i=0;i<12;i++)parts.push({x:e.x+rnd(-.5,.5),y:e.y+rnd(-.5,.5),z:rnd(.1,.9),c:0xffa0f0ff,s:.05,l:.4,m:.4,vx:0,vy:0,vz:0,up:1});e.x=x;e.y=y;ok=1;break}}if(ok)break}
 const m=HC?.85:.95;HZ.push({k:'flash',e,t:m,m,b2:1});e.anc=m+.1;e.st='chase'}
function bang(e){const d=Math.hypot(e.x-P.x,e.y-P.y),q=lookA(e),los=sees(e,P);let I=los?clamp((2-q)/.95,0,1)*clamp(1.5-d/22,.45,1):0;if(I<.12)I=los?.12:.06;
 sfx('boom',e);if(ac){nz(6000,400,.35,.9);tone('square',1400,200,.12,.4)}P.shk=1;parts.push({x:e.x,y:e.y,boom:2.2,l:.25,m:.25,vx:0,vy:0,z:.6,vz:0});e.anc=0;
 if(I>.3){const im=document.createElement('canvas');im.width=W;im.height=H;im.getContext('2d').drawImage($('cv'),0,0);FB={t:0,T:(HC?4.2:3.6)*(.35+.65*I),I,im};deafen(FB.T,I)}else FB={t:0,T:.5,I:I*2.2,im:null};
 /* whoever was caught does not find it where it was */
 if(I>.5){const a0=Math.atan2(e.y-P.y,e.x-P.x);for(const s of[1.15,-1.15,.8,-.8,1.6,-1.6].sort(()=>R()-.5)){const r=clamp(d,3,5.5),x=P.x+Math.cos(a0+s)*r,y=P.y+Math.sin(a0+s)*r;if(!boxed(x,y,.45)&&RID[(y|0)*M.w+(x|0)]==e.home&&sees({x,y},P)){e.x=x;e.y=y;break}}e.st='chase';e.cd=.95}else e.cd=1.6}
/* ears ring, everything else goes dull and comes back */
function deafen(T,I){if(!ac)return;const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=3900;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(.075*I*cfg.vol/70,n+.05);g.gain.exponentialRampToValueAtTime(.0004,n+T*1.15);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+T*1.2);if(RING)try{RING.stop()}catch(e){}RING=o;
 for(const[b,v]of[[sg,cfg.vol/100*.6],[mg,cfg.mus/100*.34]]){b.gain.cancelScheduledValues(n);b.gain.setValueAtTime(Math.max(.0001,v*(1-.88*I)),n);b.gain.setValueAtTime(Math.max(.0001,v*(1-.88*I)),n+T*.35);b.gain.linearRampToValueAtTime(v,n+T)}}
let RING=null;
function undeaf(){if(RING){try{RING.stop()}catch(e){}RING=null}gains()}
/* white first, then the last thing seen burnt into the eye, then the room again */
function fbDraw(){const mm=mc;if(!FB){if(mm&&mm.style.opacity)mm.style.opacity='';return}const a=blindA(),q=FB.t/FB.T;cx.save();if(FB.im){const g=clamp(1.15-q,0,1)*.75*FB.I;cx.globalAlpha=g;const z=1+q*.05;cx.drawImage(FB.im,W/2-W*z/2,H/2-H*z/2,W*z,H*z)}cx.globalAlpha=clamp(a*(calm?.8:1),0,1);cx.fillStyle=calm?'#7f8f8c':'#fbfffd';cx.fillRect(0,0,W,H);
 if(FB.im&&q>.2){/* the afterimage, negative and swimming */cx.globalAlpha=clamp((1-q)*.5,0,.4)*FB.I;cx.globalCompositeOperation='difference';cx.drawImage(FB.im,Math.sin(time*2)*3,Math.cos(time*1.7)*2,W,H)}cx.restore();if(mm)mm.style.opacity=String(1-a)}
/* ---------- v44 art: the pistol shrimp, its bubble, an anchor on a chain ---------- */
S.sn=frames(250,200,(x,p,at,G)=>{const cy=at?84:104,cx=62;
 if(G){for(const s of[-1,1]){const u=140+s*17+p*s*2;ell(x,u,44,5,5,'#ffd040');ell(x,u-1,43,2,2,'#ffffff')}x.globalAlpha=at?.75:.35;ell(x,cx,cy,at?30:19,at?30:19,'#5ad8ff');x.globalAlpha=1;ell(x,cx,cy,at?17:9,at?17:9,'#d8fbff');if(at)ell(x,cx,cy,8,8,'#ffffff');for(let i=0;i<3;i++)ell(x,140,92+i*17,2.5,2.5,'#6ae8ff');return}
 /* feelers */for(const s of[-1,1]){x.strokeStyle='#ff9a6a';x.lineWidth=2.4;x.beginPath();x.moveTo(140+s*8,58);x.quadraticCurveTo(140+s*50,-6+p*5,140+s*(s<0?96:104),40-p*6);x.stroke();x.lineWidth=1.6;x.beginPath();x.moveTo(140+s*5,60);x.quadraticCurveTo(140+s*26,14,140+s*44,8+p*4);x.stroke()}
 /* legs */for(const s of[-1,1])for(let i=0;i<4;i++){const k=p*(i%2?1:-1)*s*5;limb(x,'#141a4a','#4a5ac0',7,140+s*20,128,140+s*(40+i*13),138+i*6+k,140+s*(44+i*17),192)}
 /* fan of the tail behind */for(let i=-3;i<=3;i++)poly(x,i%2?'#a82a5a':'#d84a6a',140,112,140+i*24-9,70+Math.abs(i)*12,140+i*24+9,70+Math.abs(i)*12);
 /* segments */const C1=['#2a3a9a','#e8ecff','#2a3a9a','#1c2a7a','#e8ecff'],C2=['#5a7aea','#ffffff','#4a68d8','#3a50b8','#ffffff'];
 for(let i=4;i>=0;i--){const yy=78+i*19,w=42-Math.abs(i-1.6)*5,g=x.createLinearGradient(140-w,0,140+w,0);g.addColorStop(0,'#0a0e2a');g.addColorStop(.35,C2[i]);g.addColorStop(.6,C1[i]);g.addColorStop(1,'#060818');ell(x,140,yy,w,13,g);line(x,'#04061888',2,140-w+4,yy+9,140+w-4,yy+9)}
 /* head and beak */const h=x.createRadialGradient(130,52,4,140,64,34);h.addColorStop(0,'#8aa4ff');h.addColorStop(.6,'#3448b0');h.addColorStop(1,'#0c1238');ell(x,140,66,32,22,h);poly(x,'#ff7a5a',134,56,146,56,140,22);line(x,'#ffd0b0',1.5,140,52,140,28);
 for(const s of[-1,1]){line(x,'#26348a',6,140+s*12,56,140+s*17+p*s*2,46);ell(x,140+s*17+p*s*2,44,8,8,'#0a0a18');ell(x,140+s*17+p*s*2,44,6,6,'#5a3a08')}
 for(let i=-2;i<=2;i++)line(x,'#c8587a',3,140+i*6,80,140+i*8,94+(i%2?p*3:-p*3));
 /* the small claw */limb(x,'#141a4a','#5a6ad8',13,174,96,204,96+p*3,212,72);poly(x,'#3a4ec0',204,76,222,76,226,46,214,56);poly(x,'#5a74e8',204,76,198,50,210,58,212,74);
 /* the big one: a barrel */limb(x,'#141a4a','#4a5cc8',24,108,98,84,118,cx+10,cy+8);const q=x.createRadialGradient(cx-10,cy-14,6,cx,cy,52);q.addColorStop(0,'#ffb088');q.addColorStop(.45,'#e0502e');q.addColorStop(1,'#4a0c10');ell(x,cx,cy,50,42,q);for(let i=0;i<6;i++)ell(x,cx-34+((i*23)%70),cy-24+((i*31)%50),4,3,'#ffd0a0');
 ell(x,cx,cy,28,26,'#2a0608');ell(x,cx,cy,at?24:19,at?24:18,'#06121c');
 /* the hammer above it */const up=at?0:18;limb(x,'#5a1210','#ff7a50',18,cx+22,cy-32-up,cx+2,cy-48-up,cx-22,cy-34-up*.6);ell(x,cx-22,cy-32-up*.6,9,11,'#ffd8b0')},'#141a5a');
S.o14=mk(40,40,x=>{x.globalAlpha=.35;ell(x,20,20,18,18,'#3ab8ff');x.globalAlpha=.8;ell(x,20,20,12,12,'#8aeaff');x.globalAlpha=1;ell(x,20,20,6.5,6.5,'#ffffff');ell(x,14,13,3,2.4,'#ffffff')});
S.anc2=mk(64,72,x=>{const f=(c,w)=>{line(x,c,w,32,8,32,58);line(x,c,w,16,18,48,18);x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.arc(32,38,22,.15,PI-.15);x.stroke();x.beginPath();x.arc(32,7,5,0,7);x.stroke()};f('#0c0a08',11);f('#8a7a5a',6);f('#d0c098',2);poly(x,'#c0b088',4,46,16,44,8,30);poly(x,'#c0b088',60,46,48,44,56,30)});
S.lnk=mk(24,16,x=>{x.strokeStyle='#0c0a08';x.lineWidth=7;x.beginPath();x.ellipse(12,8,7.5,4,0,0,7);x.stroke();x.strokeStyle='#b8b090';x.lineWidth=3;x.stroke()});
Object.assign(GL,{sn:[.3,.8,1.3,2.8,.75]});Object.assign(SL,{o14:[.4,1.1,1.5]});Object.assign(HL,{sn:halo('#5ad8ff')});Object.assign(HP,{sn:[-.3,.5,.9]});
Object.assign(SF,{sn:v=>{nz(5200,1600,.05,.9*v);tone('square',2100,240,.07,.35*v);nz(700,120,.22,.4*v,.03)}});
/* ---------- v44: the two bosses in the middle. one never stops shooting and never stays; the other fences the room off with iron ---------- */
Object.assign(BT,{ax:[['swing'],['chain'],['swing','chain']]});
/* free spots in the corners of its own room */
function nooks(e){const r=M.rooms[e.home];if(!r)return[];const[x,y,w,h]=r,o=[];for(const[cx,cy]of[[x+.8,y+.8],[x+w-.8,y+.8],[x+.8,y+h-.8],[x+w-.8,y+h-.8]]){let b=null,bd=9;for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++){const c=v*M.w+u,d=Math.hypot(u+.5-cx,v+.5-cy);if(d<bd&&d<3&&RID[c]==e.home&&!block[c]&&!boxed(u+.5,v+.5,.46)){bd=d;b={x:u+.5,y:v+.5}}}if(b)o.push(b)}return o}
/* the water caves in where it stood; bubbles climb in the corner it is going to, before it is there */
function blink(e,q){const c=nooks(e).filter(c=>Math.hypot(c.x-e.x,c.y-e.y)>1.6&&Math.hypot(c.x-P.x,c.y-P.y)>1.4);if(!c.length)return 0;let b=null,bs=-9;for(const p of c){const d=Math.hypot(p.x-P.x,p.y-P.y),s=Math.min(d,8)*.35+R()*2.4+(sees(p,P)?3:0)+((e.pn||1)>1?Math.abs(wideAng(Math.atan2(p.y-P.y,p.x-P.x),P.a))*.9:0);if(s>bs){bs=s;b=p}}e.nk=b;e.st='cast';e.sk='gone';e.t=0;e.bq=q;e.fr=0;sfx('ill',e);return 1}
const bubs=(x,y,n,r)=>{for(let i=0;i<n;i++){const a=R()*7,q=R()*r;parts.push({x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,z:rnd(0,.5),c:R()<.5?0xffffffff:0xffffe08a,s:rnd(.03,.07),l:.6,m:.6,vx:0,vy:0,vz:rnd(1,2.2),up:1})}};
const snap=(e,a,v,d)=>shots.push({x:e.x+Math.cos(a)*.55,y:e.y+Math.sin(a)*.55,vx:Math.cos(a)*v,vy:Math.sin(a)*v,o:'o14',d,sz:.26});
BAI.sn=(e,dt,d,los,dx,dy)=>{const pn=e.pn||1,E=e.E,D=E.dmg*.68,ux=dx/d,uy=dy/d;if(e.nb==null){e.nb=3.2;e.bh=e.hp;e.nx=0;e.sd=1;e.sdt=1}
 if(e.fr>0)e.fr-=dt;if(e.st=='chase')e.cd=(e.cd||0)-dt;e.ns=los?0:(e.ns||0)+dt;
 /* just out of the water */if(e.wet){e.wet=0;e.fr=.85;e.bh=e.hp;e.nb=rnd(4.6,6)-pn*.5;e.cl=0;e.st='chase';e.cd=Math.min(e.cd||0,.5);if(e.cx>0){const a=Math.atan2(dy,dx),n=2+pn;for(let i=-n;i<=n;i++)snap(e,a+i*.17,6.2,D);sfx('sn',e);e.cx--;if(e.cx){blink(e,.24);return 1}e.st='vent';e.t=0;sfx('clang',e);say('과열')}}
 if(e.st=='vent'){if(R()<dt*24)parts.push({x:e.x+rnd(-.4,.4),y:e.y+rnd(-.4,.4),z:rnd(.5,.9),c:0xffe8f0f0,s:.06,l:.8,m:.8,vx:0,vy:0,vz:.7,up:1});if(e.t>2){e.st='chase';e.t=0;e.cd=.4}return 1}
 if(e.st=='cast'){
  if(e.sk=='gone'){if(R()<dt*60)bubs(e.nk.x,e.nk.y,2,.35);if(R()<dt*50){const a=R()*7;parts.push({x:e.x+Math.cos(a)*1.1,y:e.y+Math.sin(a)*1.1,z:rnd(.1,.9),c:0xffffe8a0,s:.05,l:.3,m:.3,vx:-Math.cos(a)*3.4,vy:-Math.sin(a)*3.4,vz:0,up:1})}
   if(e.t>e.bq){parts.push({x:e.x,y:e.y,boom:1.2,l:.25,m:.25,vx:0,vy:0,z:.4,vz:0});bubs(e.x,e.y,16,.6);sfx('sn',e);P.shk=Math.max(P.shk,.3);e.x=e.ox=e.nk.x;e.y=e.oy=e.nk.y;e.vis=0;e.emg=EMT+(e.cx?.12:.3);e.wet=1;bubs(e.x,e.y,14,.4)}return 1}
  if(e.sk=='aim'){if(!HZ.some(h=>h.e==e)){e.st='chase';e.t=0;e.cd=.7}return 1}
  /* a string of them: straight at the diver, or walked across the room */
  if(e.t<.34)return 1;e.bt-=dt;if(e.bt<=0){e.bt=e.sk=='rake'?.075:.115;const v=e.sk=='rake'?7:8.6,a=e.sk=='rake'?e.a0+e.sd*(.95-1.9*e.bn/e.bm):leadA(e,v)+rnd(-.05,.05);snap(e,a,v,D);sfx('sn',e);e.bn++;if(e.bn>=e.bm){e.st='chase';e.t=0;e.cd=(1.15-.17*pn)*(HC?.88:1)}}return 1}
 if(e.st!='chase')return e.st=='wind'?(e.st='chase',1):0;
 /* crowded, hurt or bored: elsewhere */e.nb-=dt;if(d<2.5)e.cl=(e.cl||0)+dt;else e.cl=Math.max(0,(e.cl||0)-dt);
 if(e.nb<=0||e.cl>.55||e.ns>.8||e.hp<e.bh-e.mx*.09&&e.nb<4.2){e.nx++;e.cx=pn>1&&e.nx%3==0?1+pn:0;if(blink(e,e.cx?.3:.42))return 1;e.nb=1}
 if((e.sdt-=dt)<0){e.sdt=rnd(.8,1.8);e.sd=-e.sd}orbit(e,E.sp*dt,.4,d,ux,uy,5.2,9);
 if(los&&e.cd<=0){e.vn=(e.vn||0)+1;e.t=0;e.st='cast';if(e.vn%3==0){e.sk='aim';const n=pn>2?2:1;for(let i=0;i<n;i++)HZ.push({k:'snp',e,w:i*.95,t:1.05-.07*pn,m:1.05-.07*pn,d:E.dmg*1.5});if(!CH[lv].sn1){CH[lv].sn1=1;say('조준!')}}else{e.sk=e.vn%3==1?'gun':'rake';e.bn=0;e.bt=0;e.bm=e.sk=='rake'?15+pn*3:5+pn*2;e.a0=Math.atan2(dy,dx);sfx('rl1',e)}}
 return 1};
/* the ones that live in HZ */
const MH={
 /* a thread that follows, stops, and then the shot comes down exactly there */
 snp(h,dt){const e=h.e,a=Math.atan2(P.y-e.y,P.x-e.x);if(h.a==null){h.a=a;sfx('ping',e)}h.t-=dt;const lk=HC?.25:.29;if(h.t>lk)h.a+=clamp(wideAng(a,h.a),-2.6*dt,2.6*dt);else if(!h.lk){h.lk=1;sfx('ping',e)}const c=Math.cos(h.a),s=Math.sin(h.a);h.n=ray(e.x,e.y,c,s);
  if(h.t<=0){h.x0=1;for(let q=.6;q<h.n;q+=.16)parts.push({x:e.x+c*q,y:e.y+s*q,z:.4+rnd(-.03,.03),c:q%.5<.25?0xffffffff:0xffffd870,s:.09,l:.22+R()*.2,m:.42,vx:rnd(-.2,.2),vy:rnd(-.2,.2),vz:.1,up:1});burst(e.x+c*(h.n-.1),e.y+s*(h.n-.1),SPARK,16,.45,3);sfx('sn',e);sfx('boom',e);P.shk=Math.max(P.shk,.6);const px=P.x-e.x,py=P.y-e.y,u=px*c+py*s,v=Math.abs(py*c-px*s);if(u>.2&&u<h.n+.1&&v<.34)hurtP(h.d,e)}},
 /* the anchor goes round. under its arc, close to him, there is room */
 swg(h,dt){const e=h.e;if(h.a==null)h.a=Math.atan2(P.y-e.y,P.x-e.x)+PI;if(h.t>0){h.t-=dt;h.r=.9+(1-Math.max(0,h.t)/h.m)*(h.r0-.9);h.a+=h.s*dt*(1-h.t/h.m)*.8}else{h.g=(h.g||0)+dt;h.a+=h.s*dt;h.r=h.r0+(h.wv?Math.sin(h.g*2)*1.45:0);h.wh=(h.wh||0)-dt;if(h.wh<=0){h.wh=.42;sfx('w3',e)}if(h.g>h.l){h.x0=1;if(!h.b2){e.anc=0;e.st='vent';e.t=0;P.shk=Math.max(P.shk,.8);sfx('slam',e);sfx('clang',e)}}}
  const c=Math.cos(h.a),s=Math.sin(h.a),n=ray(e.x,e.y,c,s)-.35;h.q=Math.max(.7,Math.min(h.r,n));h.x=e.x+c*h.q;h.y=e.y+s*h.q;if(h.t<=0){if(n<h.r&&R()<dt*30)burst(h.x,h.y,SPARK,3,.4,2);if(Math.hypot(P.x-h.x,P.y-h.y)<.55){e.kf={x:h.x-Math.cos(h.a)*.5+Math.sin(h.a)*Math.sign(h.s)*.5,y:h.y-Math.sin(h.a)*.5-Math.cos(h.a)*Math.sign(h.s)*.5};hurtP(h.d,e);e.kf=null}}},
 /* chains from wall to wall. they cut whoever walks through, and a wrench cuts them */
 chn(h,dt){const e=h.e;if(h.a==null){for(let i=0;i<8;i++){const a=h.a1+i*.4,o=(h.i%2?-1:1)*rnd(.75,1.3),x=P.x-Math.sin(a)*o,y=P.y+Math.cos(a)*o;if(solid(x,y)||RID[(y|0)*M.w+(x|0)]!=e.home)continue;const c=Math.cos(a),s=Math.sin(a),n=ray(x,y,c,s),b=ray(x,y,-c,-s);if(n+b<2.5)continue;h.a=a;h.x=x-c*b;h.y=y-s*b;h.n=n+b;break}if(h.a==null){h.x0=1;return}sfx('w2',e)}
  if(h.t>0){h.t-=dt;if(h.t<=0){sfx('clang',h);sfx('slam',e);P.shk=Math.max(P.shk,.35);const c=Math.cos(h.a),s=Math.sin(h.a);for(const q of[.1,h.n-.1])burst(h.x+c*q,h.y+s*q,SPARK,10,.4,2)}return}
  h.l-=dt;if(h.l<=0){h.x0=1;return}const c=Math.cos(h.a),s=Math.sin(h.a),px=P.x-h.x,py=P.y-h.y,u=px*c+py*s,v=Math.abs(py*c-px*s);if(u>0&&u<h.n&&v<.2){P.vx*=.4;P.vy*=.4;if(!(P.inv>0)){const v0=(P.x-P.vx*dt-h.x)*-s+(P.y-P.vy*dt-h.y)*c,g=v0<0?-1:1;e.kf={x:P.x+s*g,y:P.y-c*g};hurtP(h.d,e);e.kf=null;if(P.kb){P.kb.x*=.5;P.kb.y*=.5;P.kb.pw*=.5}sfx('clang',e);h.jg=.3}}if(h.jg>0)h.jg-=dt}};
/* a swing with nobody in reach goes to the chain */
function cutChain(){let b=null,bd=1.15;for(const h of HZ)if(h.k=='chn'&&h.a!=null&&!(h.t>0)&&!h.x0){const c=Math.cos(P.a),s=Math.sin(P.a);for(let q=.1;q<bd;q+=.08){const px=P.x+c*q-h.x,py=P.y+s*q-h.y,u=px*Math.cos(h.a)+py*Math.sin(h.a),v=Math.abs(py*Math.cos(h.a)-px*Math.sin(h.a));if(u>0&&u<h.n&&v<.1){bd=q;b=h;break}}}if(!b)return false;b.x0=1;const c=Math.cos(b.a),s=Math.sin(b.a);for(let q=.2;q<b.n;q+=.35)parts.push({x:b.x+c*q,y:b.y+s*q,z:.4,c:0xffa0c8d0,s:.06,l:.7,m:.7,vx:rnd(-.6,.6),vy:rnd(-.6,.6),vz:rnd(.3,1.6)});sfx('clang');sfx('crack');P.shk=Math.max(P.shk,.35);return true}
function midDraw(add,h){const c=Math.cos(h.a),s=Math.sin(h.a);if(h.a==null)return;
 if(h.k=='snp'){const w=h.lk;for(let q=.7;q<h.n;q+=w?.16:.3){const x=h.e.x+c*q,y=h.e.y+s*q;if(Math.hypot(x-P.x,y-P.y)>1.1)add({x,y,c:w?0xffffffff:(time*14|0)&1?0xffffd870:0xff4a4aff},null,w?.05:.035,.36)}}
 else if(h.k=='swg'&&h.x!=null){for(let q=.5;q<h.q-.2;q+=.24)add({x:h.e.x+c*q,y:h.e.y+s*q},S.lnk,.12,.5);add({x:h.x,y:h.y},S.anc2,.72,.12);if(h.t>0)for(let i=0;i<26;i++){const a=i/26*PI*2+time;dot(add,h.e.x+Math.cos(a)*h.r0,h.e.y+Math.sin(a)*h.r0,(time*10|0)&1?0xffffffff:0xff3a5aff,.055)}}
 else if(h.k=='chn'){const j=h.jg>0?.05:0;if(h.t>0)for(let q=.1;q<h.n;q+=.3)add({x:h.x+c*q,y:h.y+s*q,c:(time*12|0)&1?0xffffffff:0xff3a5aff},null,.045,.4);else for(let q=.1;q<h.n;q+=.17)add({x:h.x+c*q,y:h.y+s*q},S.lnk,.14,.36+.05*Math.sin(q*2.2)+(j?rnd(-j,j):0))}}
/* ---------- v45 art: the press that rebuilds weapons ---------- */
S.WU=mk(104,112,x=>{box(x,'#0c0a08',4,98,96,14);box(x,'#3a4240',6,96,92,8);for(let i=0;i<11;i++)poly(x,i%2?'#1a1810':'#e0a030',6+i*9,104,15+i*9,104,11+i*9,112,2+i*9,112);
 /* two columns and the head of the press */for(const a of[10,80]){box(x,'#0e1212',a,14,14,84);box(x,'#56625e',a+2,16,10,80);box(x,'#8a9a94',a+2,16,3,80);for(let i=0;i<4;i++)box(x,'#1a2220',a+3,26+i*18,8,3)}
 box(x,'#0e1212',6,4,92,18);box(x,'#6a7672',8,6,88,12);box(x,'#9aaaa4',8,6,88,3);box(x,'#c14a35',14,10,12,5);box(x,'#c14a35',78,10,12,5);for(let i=0;i<5;i++)box(x,i<3?'#ffc860':'#3a2a14',36+i*7,10,5,5);
 box(x,'#0e1212',40,22,24,20);box(x,'#8a9a94',42,22,7,18);box(x,'#56625e',49,22,13,18);box(x,'#0e1212',30,40,44,12);box(x,'#7a8a84',32,41,40,6);box(x,'#ff7a2a',32,49,40,3);
 /* the piece on the anvil, white hot */x.globalAlpha=.35;ell(x,52,64,34,14,'#ff8a30');x.globalAlpha=1;box(x,'#ffb040',28,60,42,6);box(x,'#fff0b0',30,61,38,2);box(x,'#ffb040',34,66,8,8);box(x,'#ffe08a',66,58,10,5);
 poly(x,'#0e1212',22,72,82,72,74,84,30,84);poly(x,'#4a5450',24,73,80,73,73,82,31,82);box(x,'#8a9a94',24,73,56,2);box(x,'#0e1212',34,84,36,14);box(x,'#3a4240',36,84,32,12);
 for(const[a,b]of[[24,54],[80,50],[18,64],[86,62],[60,54]])box(x,'#ffe9a0',a,b,2,2)},500);
MIC.wu=mk(11,11,x=>{box(x,'#020b0c',0,0,11,11);box(x,'#ffc83a',5,1,1,9);box(x,'#ffc83a',4,2,3,1);box(x,'#ffc83a',3,3,5,1);box(x,'#ffc83a',2,4,7,1);box(x,'#fff0b0',5,1,1,1);box(x,'#ffc83a',4,5,3,5)}).c;
/* ---------- v45: weapons start blunt and are rebuilt at a press on B2 (to 3) and B3 (to 5) ---------- */
const WUM=[.8,.88,.96,1.05,1.15,1.25],HKM=[.7,1.2,1.8,2.5,3.3,4.2],WUL={1:3,2:5},WUC=[{m1:8,m2:5},{m1:12,m2:8,m3:2},{m1:18,m2:12,m3:4},{m1:26,m2:18,m3:8},{m1:36,m2:26,m3:13}];
const wuL=i=>(INV.wu||[])[i]||0,wm=i=>(i>3?HKM:WUM)[wuL(i)];
/* what one hit does, as shown on the press */
const WUD=[32,16,72,42,18],wuD=(i,l)=>Math.round(WUD[i]*(i>3?HKM:WUM)[l]),wuOwn=i=>i>3?!!INV.gh:!!P.own[i],WUI=['wrench','w1','w2','w3','gh'];
function press(){for(const e of ents)if(e.press&&Math.hypot(e.x-P.x,e.y-P.y)<1.75&&lookA(e)<.8)return e;return null}
function wuUp(i){const l=wuL(i),c=WUC[l];if(!wuOwn(i)||l>=(WUL[lv]||0)||!c||!can(c))return;for(const k in c)INV.mat[k]-=c[k];(INV.wu=INV.wu||[0,0,0,0,0])[i]=l+1;sfx('forge');sfx('slam');P.shk=.45;const el=$('csb');el.classList.remove('fz');void el.offsetWidth;el.classList.add('fz');gearUI()}
function wuUI(){const cap=WUL[lv]||0;return'<div class="crow wu">'+WUI.map((ic,i)=>{const l=wuL(i),own=wuOwn(i),n=i>3?'갈고리 작살':WN[i];if(!own)return`<button class="lk" disabled><img class="ic" src="${ICON.lock}" alt=""><span>${n.replace(/[^ ]/g,'?')}</span></button>`;
 const mx=l>=5,lk=l>=cap,c=WUC[l];return`<button data-wu="${i}" ${!lk&&!mx&&can(c)?'':'disabled'} class="${mx?'dn':''}"><img class="ic" src="${ICON[ic]}" alt=""><span>${n}<span class="p5">${[0,1,2,3,4].map(q=>`<i class="${q<l?'f':q>=cap?'x':''}"></i>`).join('')}</span><small>피해 ${wuD(i,l)}${mx||lk?'':' > '+wuD(i,l+1)}</small><span class="cost">${mx?'완료':lk?'B3':Object.entries(c).map(([k,q])=>`<span class="ci"><img class="mi" src="${ICON[k]}" alt="">${q}</span>`).join('')}</span></span></button>`}).join('')+'</div>'}
/* ---------- v45: weight. the big ones throw the diver. he cannot throw them ---------- */
const KNK={ax:13,g:13,ht:12,W:10,x:10,f:9,sn:9,st:9,q:7,mw:7},KNO={o6:5,o8:4};
function knock(x,y,pw){const dx=P.x-x,dy=P.y-y,d=Math.hypot(dx,dy)||1;P.yk=null;if(HK&&HK.ph!='back')HK.ph='back';if(HC)pw*=1.1;P.kb={x:dx/d*pw,y:dy/d*pw,t:.3,m:.3,pw};P.shk=Math.max(P.shk,Math.min(1,pw/13));if(pw>8)sfx('w0')}
/* who hit him, and from which side */
function knockBy(s){if(!s||P.hp<=0)return;if(s.E){const f=s.kf||s;if(KNK[s.k]&&!s.ill)knock(f.x,f.y,KNK[s.k])}else if(KNO[s.o]&&!s.mine)knock(P.x-s.vx,P.y-s.vy,KNO[s.o])}
/* returns true while the diver is not his own master. a hard throw into a wall costs a little more */
function kbStep(dt){const q=P.kb;q.t-=dt;if(q.t<=.05){P.kb=null;P.vx*=.4;P.vy*=.4;return}const f=q.t/q.m;P.vx=q.x*f;P.vy=q.y*f}
function kbWall(x0,y0,dt){const q=P.kb;if(!q)return;const v=Math.hypot(P.vx,P.vy);if(v<4||Math.hypot(P.x-x0,P.y-y0)>v*dt*.45)return;P.kb=null;P.vx=P.vy=0;burst(P.x+q.x/q.pw*.3,P.y+q.y/q.pw*.3,SPARK,8,.5,2);sfx('clang');if(q.pw>=9){P.shk=1;sfx('slam');P.hp=Math.max(1,P.hp-(HC?5:3));P.pain=Math.min(1,P.pain+.2)}}
/* ---------- original score: four moods, each on its own bus ---------- */
const MB={};let MOOD='';
const bus=k=>MB[k]||(MB[k]=(()=>{const g=ac.createGain();g.gain.value=0;g.connect(mg);return g})());
const swell=(k,v,s)=>{const g=bus(k).gain,n=ac.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(v,n+s)};
function mood(){if(AR&&AR.on)return'fight';if(SEAL.on&&ents.some(e=>e.E&&(e.E.boss||e.k=='W')&&!e.ill&&e.hp>0&&!e.gone&&e.st!='idle'&&e.st!='dead'))return ents.some(e=>isBig(e)&&!e.ill&&e.hp>0&&!e.gone&&e.st!='idle'&&e.st!='dead')?'boss':'fight';if(mode=='gear')return'inv';const r=curRoom>=0&&M.rooms[curRoom];return r&&r[6]||bench()?'safe':'floor'}
const st2=(f,n)=>f*2**(n/12);
const SCORE={
 floor:[()=>[.112,.104,.098,.13,.092][lv]||.11,null],
 safe:[()=>.4,(t,s,o)=>{const c=[[0,3,7,14],[-4,3,8,12],[-7,0,5,8],[-2,2,5,10]][(s/16|0)%4],i=s%16,f=146.83;if(i%8==0){tone('sine',st2(f/2,c[0]),st2(f/2,c[0]),3.4,.34,t,o);tone('triangle',st2(f,c[1]),st2(f,c[1]),3,.1,t,o)}
  const n=[0,2,3,null,1,2,null,3,0,1,3,null,2,null,1,null][i];if(n!=null)tone('triangle',st2(f*2,c[n]),st2(f*2,c[n]),1.3,.15,t,o);if(i==11&&(s/16|0)%2)tone('sine',st2(f*4,c[2]),st2(f*4,c[2]),2,.07,t,o)}],
 inv:[()=>.27,(t,s,o)=>{const i=s%12,b=(s/12|0)%4,f=110,k=[0,-3,-5,-1][b];if(i%6==0)tone('sine',st2(f/2,k),st2(f/2,k),.9,.32,t,o);if(i%3==0)nz(3400,2600,.03,.1,t,o,'highpass');const n=[null,7,null,10,null,null,12,null,7,null,3,null][i];if(n!=null)tone('triangle',st2(f*2,k+n),st2(f*2,k+n),.42,.12,t,o)}],
 fight:[()=>[.096,.092,.088,.1,.084][lv]||.092,(t,s,o)=>{const i=s%16,b=(s/16|0)%8,f=[55,49,51.9,46.2,43.7][lv]||50,k=[0,0,1,0,3,3,6,5][b],n=[0,0,null,12,0,null,0,3,null,0,0,null,6,5,null,1][i];
  if(n!=null)tone('sawtooth',st2(f,k+n),st2(f,k+n),.12,.55,t,o);if([0,3,6,10,13].includes(i))tone('sine',150,36,.15,1,t,o);if(i==4||i==12)nz(6000,700,.14,.75,t,o);nz(9500,8500,.025,i%4?.13:.24,t,o,'highpass');
  if(b%4==3&&i>9)tone('triangle',260-(i-10)*26,70,.13,.6,t,o);if(b%2&&(i==0||i==8))tone('square',st2(f*8,k+(i?6:0)),st2(f*8,k+(i?6:0)),.32,.08,t,o);if(b>3&&i%4==2)tone('square',st2(f*4,k+[7,8,12,11][i>>2]),st2(f*4,k+[7,8,12,11][i>>2]),.1,.1,t,o)}]};
SCORE.floor[1]=(t,step,o)=>{const s=SCORE.floor[0](),root=[41.2,36.7,38.9,34.6,30.9][lv]||38;const i=step%14,bar=step/14|0,n=[0,12,null,0,1,null,0,7,null,6,null,3,1,null][i];
  if(n!=null)tone('sawtooth',root*2**((n+[0,0,3,-2][(bar>>1)%4])/12),root*2**((n+[0,0,3,-2][(bar>>1)%4])/12),s*1.6,.5,t,o);
  if(i==0||i==6||i==9)tone('sine',120,38,.16,.9,t,o);if(i==4||i==11)nz(5000,900,.12,.5,t,o);if(i%2==0)nz(9000,8000,.03,.16,t,o,'highpass');
  if(bar%8>3&&i%7==0){const m=[24,27,31,30,36,31,25,27][(bar%4)*2+(i?1:0)];tone('square',root*2**(m/12),root*2**(m/12),s*5,.13,t,o)}};
/* boss theme: slow stamp, low brass, a bell. each floor has its own figure, each phase pushes the tempo */
const bossPn=()=>{const b=ents.find(e=>isBig(e)&&!e.ill&&e.hp>0&&e.st!='idle'&&e.st!='dead');return b?b.k=='W'?1+(b.sp||0):b.pn||1:1};
const BFIG=[[0,null,0,1,null,0,6,null,0,null,0,8,7,null,1,null],[0,0,null,3,0,0,null,6,0,0,null,7,6,3,1,0],[0,null,null,0,1,null,3,null,4,null,3,null,1,null,0,-1],[0,null,1,null,0,null,6,5,0,null,1,null,8,null,6,1],[0,null,null,0,null,null,0,null,1,null,null,1,null,null,-2,null]];
SCORE.boss=[()=>[.118,.1,.112,.1,.124][lv]*(1.06-.06*bossPn()),(t,s,o)=>{const i=s%16,b=(s/16|0)%8,f=[46.25,49,41.2,43.65,38.9][lv]||44,k=[0,0,1,1,0,0,-4,-2][b],n=BFIG[lv]?BFIG[lv][i]:null;
 if(n!=null){const q=st2(f,k+n);tone('sawtooth',q,q*.985,.2,.6,t,o);tone('square',q/2,q/2,.24,.32,t,o)}
 if(i==0||i==8||i==6&&b%2){tone('sine',130,28,.3,1.2,t,o);nz(420,60,.22,.7,t,o)}if(i==4||i==12){nz(2600,300,.24,.8,t,o);tone('triangle',170,80,.16,.5,t,o)}if(i%4==2)nz(8800,7600,.03,.2,t,o,'highpass');
 if(i==0){const c=[[0,3,7],[0,3,7],[1,4,8],[1,5,8],[0,3,6],[0,3,7],[-4,0,3],[-2,1,6]][b];for(const m of c)tone('triangle',st2(f*4,m),st2(f*4,m),1.9,.12,t,o)}
 if(b%2==0&&i==0){tone('sine',st2(f*16,k),st2(f*16,k),1.6,.14,t,o);tone('sine',st2(f*22.6,k),st2(f*22.6,k),1.1,.07,t,o)}
 if(b>3&&i%2==0){const m=[12,15,18,15,19,18,15,13][i>>1];tone('square',st2(f*4,k+m),st2(f*4,k+m),.13,.09,t,o)}
 if(b%4==3&&i>10)tone('triangle',230-(i-11)*30,60,.16,.75,t,o)}];
/* ---------- pointer lock and pause ---------- */
let pauseAt=0,wantUn=0,lockTry=0;
const nowT=()=>performance.now();
/* ---------- v21: shutters that drop and lift, walls that sink whole ---------- */
let LIFT={},LN=0;const LH={c:0,d:0,e:0,u:0,s:0};
let ovc=new Int32Array(0),ovd,ove,ovu,ovs;
function liftAdd(c,m,un,tx){LIFT[c]={m,un,tx,t:0,T:m=='drop'?.4:m=='rise'?.95:2.3,h:m=='drop'?0:1};LN=Object.keys(LIFT).length}
const liftBlock=c=>{const l=LIFT[c];return!!l&&(l.m=='sink'&&l.h>.22||l.m=='rise'&&!l.un&&l.h>.45)};
function sinkGate(c){const tx=L[c];L[c]=10;door[c]={o:1,go:1,t:1e9,x:c%M.w,y:c/M.w|0,lock:'',s:false,tx:0};liftAdd(c,'sink',0,tx);const[x,y]=cxy(c);sfx('sink',{x,y})}
function liftTick(dt){if(!LN)return;for(const k in LIFT){const l=LIFT[k],c=+k,[u,v]=cxy(c),d=Math.hypot(u-P.x,v-P.y);l.t+=dt;const p=Math.min(1,l.t/l.T);
  if(l.m=='sink'){const q=Math.max(0,(p-.14)/.86);l.h=1-q*q*(1.6-.6*q)+(p<.14?R()*.012:(R()-.5)*.008);l.j=R()<.5?1:0;if(d<12)P.shk=Math.max(P.shk,.22*(1-d/14));
   if(R()<dt*34)for(const n of[c+1,c-1,c+M.w,c-M.w])if(!L[n]&&!LIFT[n]){const nx=n%M.w+.5-u,ny=(n/M.w|0)+.5-v,o=rnd(-.5,.5);parts.push({x:u+nx*.54+ny*o,y:v+ny*.54+nx*o,z:rnd(.01,.08),c:R()<.5?0xff5a6a70:0xff3a464c,s:rnd(.03,.07),l:.7,m:.7,vx:nx*rnd(.3,1),vy:ny*rnd(.3,1),vz:rnd(.3,.9)})}}
  else if(l.m=='drop')l.h=p*p;else l.h=1-p*p*(3-2*p);
  if(p>=1){delete LIFT[k];if(l.m!='rise'){if(d<14)P.shk=Math.max(P.shk,l.m=='drop'?.45:.6);if(l.m=='sink')sfx('thud',{x:u,y:v});for(const n of[c+1,c-1,c+M.w,c-M.w])if(!L[n]){const nx=n%M.w+.5-u,ny=(n/M.w|0)+.5-v;for(let i=0;i<7;i++){const o=rnd(-.5,.5);parts.push({x:u+nx*.56+ny*o,y:v+ny*.56+nx*o,z:.03,c:l.m=='drop'?0xff60b0ff:0xff6a7a80,s:rnd(.03,.06),l:.5,m:.5,vx:nx*rnd(.4,1.6),vy:ny*rnd(.4,1.6),vz:rnd(.4,1.4)})}}}}}
 LN=Object.keys(LIFT).length}
/* a wall slice of any height, with its top (or under) side */
function drawLift(c,C,hor,rx0,qx,qy,dx,dy,mxX,mxY,fog){const l=LIFT[c];if(!l)return;const tx=T[l.tx]||T[1],h=clamp(l.h,0,1);if(h<=0)return;for(let x=0;x<W;x++){if(ovc[x]!=c)continue;const d=Math.max(.02,ovd[x]),lh=FL/d,k=2*(x+.5)/W-1,rx=dx+qx*k,ry=dy+qy*k,u=(ovu[x]*64+(l.j||0))&63,f=FOG[Math.min(2047,d*32|0)],n=1-f,bd=d-.06,o=(clamp((C.y+ry*bd)*LS|0,0,mxY)*LW+clamp((C.x+rx*bd)*LS|0,0,mxX))*3,sd=ovs[x]?.82:1.05,lr=lm[o]*sd,lg=lm[o+1]*sd,lb=lm[o+2]*sd,r0=fog[0]*n,g0=fog[1]*n,b0=fog[2]*n,st=64/lh;
  if(l.m=='sink'){const y0=hor+lh*(.5-h),y1=hor+lh*.5,a=Math.max(0,Math.ceil(y0)),b=Math.min(H,Math.ceil(y1));if(h<.5){const lt=FL/Math.max(d+.02,ove[x]),yt=hor+lt*(.5-h),a2=Math.max(0,Math.ceil(yt)),sp=Math.max(1,y0-yt);for(let y=a2;y<a&&y<H;y++)buf[y*W+x]=px3(tx[((y-yt)/sp*63&63)<<6|u],lr*1.25,lg*1.25,lb*1.25,f,r0,g0,b0)}
   let v=(a-y0)*st;for(let y=a,i=a*W+x;y<b;y++,i+=W,v+=st)buf[i]=px3(tx[(v&63)<<6|u],lr,lg,lb,f,r0,g0,b0)}
  else{const z=1-h,y0=hor-lh*.5,y1=hor+lh*(.5-z),a=Math.max(0,Math.ceil(y0)),b=Math.min(H,Math.ceil(y1));let v=63.9-(y1-a)*st;for(let y=a,i=a*W+x;y<b;y++,i+=W,v+=st)buf[i]=px3(tx[(v&63)<<6|u],lr,lg,lb,f,r0,g0,b0);
   if(z>.5){const lt=FL/(d+.14),yt=hor+lt*(.5-z);for(let y=b;y<yt&&y<H;y++)buf[y*W+x]=px3(0xff303a40,lr*.6,lg*.6,lb*.6,f,r0,g0,b0)}}}}
let TDT=0;
const K={};let tmx=0,tmy=0,firing=false,tfire=false,mdx=0;
function tick(dt){time+=dt;stats.t+=dt;
 const run=K[KB.run]||K.ShiftRight?1.35:1;let f=(K[KB.fw]||K.ArrowUp?1:0)-(K[KB.bk]||K.ArrowDown?1:0)-tmy,s=(K[KB.rt]?1:0)-(K[KB.lf]?1:0)+tmx;const n=Math.hypot(f,s);if(n>1){f/=n;s/=n}
 P.a+=((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*2.6*dt+mdx;mdx=0;
 const c=Math.cos(P.a),q=Math.sin(P.a),g=Math.min(1,dt*11);P.vx+=((c*f-q*s)*3.7*run*(1+gb('fin')+(P.inv>0?gb('fdash'):0))-P.vx)*g;P.vy+=((q*f+c*s)*3.7*run*(1+gb('fin')+(P.inv>0?gb('fdash'):0))-P.vy)*g;hookTick(dt);if(P.yk){const q=P.yk;q.t-=dt;const yx=q.e.x-P.x,yy=q.e.y-P.y,yd=Math.hypot(yx,yy)||1;if(q.t<=0||yd<1.3)P.yk=null;else{P.vx=yx/yd*9;P.vy=yy/yd*9}}if(P.cap)capTick(dt);else{if(P.kb)kbStep(dt);const kx=P.x,ky=P.y,ok=move(P,P.vx*dt,P.vy*dt,.22);if(P.kb)kbWall(kx,ky,dt);if(HK&&HK.ph=='pull'&&!ok)HK.st+=dt}
 const sp=Math.hypot(P.vx,P.vy);P.walk+=sp*dt*2.3;P.bob=Math.sin(P.walk*2)*Math.min(1,sp/3)*2.2;
 if((P.y|0)*M.w+(P.x|0)!=P.cell){flood();const rid=RID[(P.y|0)*M.w+(P.x|0)];if(rid>=0&&rid!=curRoom){setRoom(rid);const[x,y,a,b]=M.rooms[rid];let nw=0;for(let v=y-1;v<=y+b;v++)for(let u=x-1;u<=x+a;u++){const c=v*M.w+u;if(!seen[c]){seen[c]=1;nw++}}if(nw>6)say('지도 '+pct(lv)+'%');if(M.rooms[rid][6])checkpoint()}}
 playT+=dt;bT-=dt;bub(dt);plateTick();jbTick(dt);clearTick(dt);DK+=(DKT-DK)*Math.min(1,dt*2.5);DKT=0;arenaTick(dt);sealTick();if(M.sewer)sewTick(dt);if(P.hp>0&&P.hp<=(gb('fheart')?HPM*.5:15)&&gb('heart'))P.hp=Math.min(HPM,P.hp+gb('heart')*dt);
 P.cd-=dt;P.mel=Math.max(0,P.mel-dt);P.inv=Math.max(0,P.inv-dt);P.gain=Math.max(0,P.gain-dt);P.shk=Math.max(0,P.shk-dt*2.4);if(P.rl>0){P.rl-=dt;const w=P.w;if(!P.rh&&P.rl<RT[w]*.3){P.rh=1;sfx('rl1')}if(P.rl<=0){P.rl=0;const n=Math.min(MAG[w]-P.mag[w],P.am[AK[w]]);P.mag[w]+=n;P.am[AK[w]]-=n;if(gb('fhot'))P.hot=3}}
 if((amb-=dt)<0){amb=rnd(2,6);sfx(R()<.3?'groan':'drip')}
 if(P.hp<=15&&(P.hb-=dt)<0){P.hb=.9;sfx('heart')}
 P.kick=Math.max(0,P.kick-dt*6);P.pain=Math.max(0,P.pain-dt*2);P.hit-=dt;flash=Math.max(0,flash-dt*7);
 if(P.nw!=null){P.sw+=dt*6;if(P.sw>=1){P.w=P.nw;P.nw=null;P.sw=1}}else P.sw=Math.max(0,P.sw-dt*6);
 if(firing||tfire||K.Space)fire();
 for(const i in door){const D=door[i];if(D.go==1){D.o=Math.min(1,D.o+dt*2.6);if(D.o>=1&&!D.s){D.t-=dt;if(D.t<=0){const near=e=>Math.abs(e.x-D.x-.5)<.95&&Math.abs(e.y-D.y-.5)<.95;if(!near(P)&&!ents.some(e=>e.E&&e.st!='dead'&&!e.gone&&near(e)))D.go=-1;else D.t=.5}}}else if(D.go<0){const nr=e=>Math.abs(e.x-D.x-.5)<.95&&Math.abs(e.y-D.y-.5)<.95;if(nr(P)||ents.some(e=>e.E&&e.st!='dead'&&!e.gone&&nr(e))){D.go=1;D.t=1}else{D.o=Math.max(0,D.o-dt*2.6);if(!D.o)D.go=0}}}
 liftTick(dt);bgTick(dt);filmTick(dt);emergeTick(dt);hzTick(dt);rfTick(dt);if(FB&&(FB.t+=dt)>=FB.T)FB=null;auraTick(dt);sjTick(dt);squadTick(dt);gearTick(dt);xTick(dt);wsTick(dt);if(P.hot>0)P.hot-=dt;for(const e of ents)if(e.gr>0)e.gr=Math.max(0,e.gr-dt/.9);unstick();rubbleTick(dt);
 for(let i=0;i<ents.length;i++){const e=ents[i];if(e.item&&!e.gone&&gb('fpull')){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy);if(d<3.8&&d>.3&&sees(P,e)){e.x+=dx/d*6*dt;e.y+=dy/d*6*dt}}if(e.E){let k=1;if(e.slw>0&&e.hp>0){e.slw-=dt;k=1-gb('brine')*(e.E.boss||e.k=='W'?.5:1);if(R()<dt*7)burst(e.x,e.y,0xfffff0a0,1,.6,.5)}trickTick(e,dt);if(!(e.anc>0&&e.k!='ht'&&e.st!='dead'&&e.st!='stun'))ai(e,dt*k);else{e.ph+=dt;e.t+=dt}keepIn(e)}else if(e.item&&!e.gone&&IT[e.k]&&Math.hypot(e.x-P.x,e.y-P.y)<.6&&IT[e.k][1]()){e.gone=1;if(e.id&&CH[lv])CH[lv].got.add(e.id);if(e.gid&&INV.own[e.gid]!=null){INV.mat.m3+=3;say('심해 결정 +3')}else if(e.gid)addGear(e.gid);else IT[e.k][0]&&say(IT[e.k][0]);sfx('rk23'.includes(e.k)?'key':'item')}}
 for(const o of shots){for(let k=0;k<3&&!o.x0;k++){o.x+=o.vx*dt/3;o.y+=o.vy*dt/3;const cc=(o.y|0)*M.w+(o.x|0);let hit=shotFilm(o)||!o.mine&&safeAt(o.x,o.y)||L[cc]>23&&L[cc]<28?dsol(L[cc],o.x-(o.x|0),o.y-(o.y|0)):L[cc]&&!(door[cc]&&door[cc].o>.6),t=null;
   if(o.mine){for(const e of ents)if(e.hp>0&&!e.gone&&Math.hypot(e.x-o.x,e.y-o.y)<e.r+.12)t=e}else if(live()&&Math.hypot(P.x-o.x,P.y-o.y)<.34){if(o.fake)burst(o.x,o.y,0xfff0e0d0,6,.6,1.5);else{if(o.pull&&o.pull.hp>0&&!(P.inv>0)){P.yk={e:o.pull,t:.55};sfx('w3')}hurtP(o.d,o)}o.x0=1;break}
   if(hit||t){o.x0=1;const bx=o.x-o.vx*dt/2,by=o.y-o.vy*dt/2;if(o.mine){if(t)hurtE(t,o.d);sfx('boom',{x:bx,y:by});{const c0=(o.y|0)*M.w+(o.x|0);for(const c of[c0,c0+1,c0-1,c0+M.w,c0-M.w])if(L[c]==21&&Math.hypot(cxy(c)[0]-bx,cxy(c)[1]-by)<1.2)shock(c);for(const c of[...CRC]){const[u,v]=cxy(c);if(Math.hypot(u-bx,v-by)<1.4)crack(c,40)}}burst(bx,by,0xffffe070,10,.5,3);parts.push({x:bx,y:by,boom:.6,l:.25,m:.25,vx:0,vy:0,z:.1,vz:0});for(const e of ents)if(e!=t&&e.hp>0&&!e.gone&&Math.hypot(e.x-bx,e.y-by)<1.3*(1+gb('cutter')))hurtE(e,18*wm(3));if(Math.hypot(P.x-bx,P.y-by)<1)hurtP(9,o)}else burst(bx,by,SPARK,4,.5,1)}}}
 shots=shots.filter(o=>!o.x0);
 for(const p of parts){p.l-=dt;if(!p.boom){p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.up)p.vz-=9*dt;p.z=Math.max(.01,p.z+p.vz*dt)}}parts=parts.filter(p=>p.l>0);
 if(msgT>0&&(msgT-=dt)<=0)$('msg').textContent='';
 if(P.cap){const h=capDir()?(touch?'':`[${KN(KB.use)}]`)+' 나가기':'';if($('hint').textContent!=h)$('hint').textContent=h;return}const u=front(),D=door[u],kn=touch?'':`[${KN(KB.use)}]`,mn=touch?'':`[${KN(KB.mel)}]`,ld=ladder();let h='';if(u>=0&&L[u]==18)h=AR&&AR.w||SEAL.w?mustT(curRoom):`봉쇄 ${SEAL.n||0}`;else if(handle())h=kn+(handle().vl?' 밸브':' 레버');else if(scBox())h=scBox().sm?kn+' 투입':scBox().k=='SJ'?kn+' 수리':'';else if(bench())h=kn+' 작업대';else if(junction()){const j=junction();h=j.k=='JB1'?'':kn+' 수리'}else if(capsule())h=kn+' 캡슐';else if(fuser())h=kn+' 합성';else if(press())h=kn+' 개조';else if(u>=0&&L[u]==17)h=kn+' 봉인 '+costTxt(MD[u]);else if(u>=0&&L[u]==19)h='';else if(u>=0&&L[u]==20)h='레버 잠금';else if(u>=0&&L[u]==28)h=kn+` 봉인 ${sealN()}/4`;else if(u>=0&&L[u]>30&&L[u]<38)h=scHint(u);else if(u>=0&&L[u]==38)h='보스 처치 시 개방';else if(u>=0&&L[u]==29)h='밸브 잠금';else if(u>=0&&L[u]==30)h='무게 잠금';else if(u>=0&&L[u]==21)h='전기 잠금';else if(u>=0&&L[u]==23)h='잔해';else if(u>=0&&L[u]==16)h=AR&&AR.w?mustT(AR.room):'철창';else if(ld)h=kn+(ld.lad=='O'?(M.sewer?(CH[ld.oi]?' '+LV[ld.oi].n.split(' ')[0]:' 막힘'):(!lockedO(ld)?' 하수구':hasSK()?' 자물쇠 열기':` 잠김 ${INV.kf||0}/3`)):ld.lad=='Z'?' 내려가기':' 올라가기');else if(u>=0){if(L[u]==9)h=kn+' 해치';else if(D&&!D.s&&!D.go)h=kn+' 문'+(D.lock?` · ${D.lock=='r'?'산호':'청색'} 열쇠`:'')}const tg=target();if(HK&&HK.ph=='stuck'&&!h)h=(touch?'':`[${KN(KB.hook)}] `)+'당기기';if(tg&&tg.st=='stun')h=mn+' 마무리';else if(tg&&tg.k=='b'&&!h)h=mn+' 밀기';else if(lift())h=kn+' 부상';else if(!h&&P.w&&!P.mag[P.w]&&!P.rl)h=P.am[AK[P.w]]?(touch?'':`[${KN(KB.rl)}] `)+'재장전':'탄 없음';if($('hint').textContent!=h)$('hint').textContent=h}

/* ---------- screens ---------- */
let touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('tch',touch);
let prev='';
function hud(){const k=[Math.ceil(P.hp),Math.ceil(P.ar),P.w,P.nw,P.own,P.mag,HPM,P.rl,JSON.stringify(P.am),P.keys.r,P.keys.k,INV.gh,HK?HK.ph:0,(P.heat||0)*18|0,P.ovl,KB.hook,P.inv>.1,P.gain>0,P.pain>.25,HC,INV.xp,INV.lvl,XFL>0,time*5|0].join();if(k!=prev){prev=k;hudDraw();$('tq').hidden=!INV.gh;$('tq').textContent=HK&&HK.ph=='stuck'?'당김':'작살';$('tq').style.opacity=P.ovl?.35:''}
 {const on=((AR&&AR.on)||SEAL.on)&&mode=='play';$('arenab').hidden=!on;if(on)$('arenab').textContent=SEAL.on&&!(AR&&AR.on)?(SEAL.w?mustT(SEAL.r):`봉쇄 ${SEAL.n}`):AR.w?mustT(AR.room):`웨이브 ${Math.max(1,AR.wave)}/${AR.waves.length} · ${arenaFoes().length}`}$('banner').style.opacity=bT>0?1:0;$('inv').style.opacity=mode=='play'?P.gain>0?P.gain*1.6:P.inv>0?.55:0:0;
 $('hurt').style.opacity=mode=='dead'?.9:P.pain*.8;const bb=(bossE&&bossE.hp>0&&bossE.st!='idle'?bossE:null)||ents.find(e=>e.E&&e.E.boss&&e.k!='W'&&!e.ill&&e.hp>0&&e.st!='idle'&&e.st!='dead'&&Math.hypot(e.x-P.x,e.y-P.y)<16),b=bb&&mode=='play';$('boss').hidden=!b;if(b){$('boss').className=bb.E.sec?'sc':bb.E.main||bb.k=='W'?'mn':'md';$('boss').firstChild.textContent=bb.k=='W'?'심연의 여왕':bb.E.n;$('boss').querySelector('b').style.width=Math.max(0,bb.hp/bb.mx*100)+'%'}}
const mc=$('map'),mx=mc.getContext('2d');let showMap=true;
function minimap(){const s=6,VW2=220,VH2=168;if(mc.width!=VW2)mc.width=VW2;if(mc.height!=VH2)mc.height=VH2;mx.fillStyle='#020b0c';mx.fillRect(0,0,VW2,VH2);const ox=Math.round(P.x*s-VW2/2),oy=Math.round(P.y*s-VH2/2);mx.save();mx.translate(-ox,-oy);for(let i=0;i<L.length;i++)if(seen[i]&&Math.abs(i%M.w-P.x)<20&&Math.abs((i/M.w|0)-P.y)<16){const t=L[i];mx.fillStyle=!t?'#0c3a3ccc':t==18||t==20||t==29||t==30||t==38||t==10&&door[i]&&door[i].bs?'#ff3a2a':t==28?'#ffe08a':t==21?'#5fd8cc':t==23?'#8a6a4a':t==17?'#b880ff':t==11&&door[i].lock?'#ff6a52':t==12&&door[i].lock?'#6fe8dc':t==9?'#ffffff':t>9&&t<13?'#c9a45c':'#7fa39e';if(t>30&&t<37)mx.fillStyle='#ff5ad0';else if(t==37)mx.fillStyle='#ff5a4a';else if(t==10&&CH[lv]&&CH[lv].pz.has('SC:'+i))mx.fillStyle='#ffb8f0';else if(t==10&&!door[i]?.bs&&newDoor(L,seen,i,M.w))mx.fillStyle='#fff0a0';if(t>23&&t<28)dgTri(mx,t,i%M.w*s,(i/M.w|0)*s,s,'#0c3a3ccc','#7fa39e');else mx.fillRect(i%M.w*s,(i/M.w|0)*s,s,s)}
 for(const[c,r]of hidRooms(M,L))if(seen[c]){mx.fillStyle='#0a2629';hidCells(c,r,M.w,seen,(u,v,a,b)=>mx.fillRect(u*s,v*s,a*s,b*s))}
 if(CH[lv]&&CH[lv].lit)for(const n of CH[lv].lit){const r=M.rooms[n];if(!seen[(r[1]+1)*M.w+r[0]+1])continue;mx.fillStyle='#ffd38a2a';mx.fillRect(r[0]*s,r[1]*s,r[2]*s,r[3]*s)}
 for(const e of ents)if(e.item&&!e.gone&&WPK.includes(e.k)&&seen[(e.y|0)*M.w+(e.x|0)]&&(!SEAL.w||time*3%2<1.4)&&e.k!='F')micon(mx,'gun',e.x*s,e.y*s);
 for(const e of ents)if(e.k=='F'&&!e.gone&&seen[(e.y|0)*M.w+(e.x|0)])micon(mx,'kf',e.x*s,e.y*s);
 for(const e of ents)if((e.k=='r'||e.k=='k')&&!e.gone&&seen[(e.y|0)*M.w+(e.x|0)]){mx.fillStyle=e.k=='r'?'#ff6a52':'#6fe8dc';mx.fillRect(e.x*s-3,e.y*s-3,6,6)}
 for(const e of ents)if((e.lad||e.cp||e.bench||e.fuse||e.press)&&(e.lad=='Z'&&!mainUp(lv))|seen[(e.y|0)*M.w+(e.x|0)]){if(e.lad=='Z'||e.lad=='U'||e.fuse||e.press){micon(mx,e.press?'wu':e.fuse?'fu':'lad',e.x*s,e.y*s);continue}mx.fillStyle=e.cp?'#6fe8dc':e.bench?'#ffb45c':e.lad=='O'?'#8aff6a':'#ffd38a';mx.fillRect(e.x*s-4,e.y*s-4,8,8)}
 for(const e of ents)if(e.E&&e.hp>0&&!e.ill&&e.st!='dead'&&((SEAL.on&&!(e.vis<.3)&&RID[(e.y|0)*M.w+(e.x|0)]==SEAL.r)||(gb('echo')&&Math.hypot(e.x-P.x,e.y-P.y)<gb('echo')))){mx.fillStyle='#ff3a2a';mx.fillRect(e.x*s-3,e.y*s-3,6,6)}
 const MP=mainUp(lv)?mainPos(lv):null;if(MP)micon(mx,'boss',MP[0]*s,MP[1]*s);
 mx.save();mx.translate(P.x*s,P.y*s);mx.rotate(P.a);poly(mx,'#fff',8,0,-5,-5,-5,5);mx.restore();mx.restore();const z=MP?{x:MP[0],y:MP[1]}:ents.find(e=>e.lad=='Z');if(z){const zx=z.x*s-ox,zy=z.y*s-oy;if(zx<4||zy<4||zx>VW2-4||zy>VH2-4){const a=Math.atan2(zy-VH2/2,zx-VW2/2),k=Math.min((VW2/2-12)/Math.abs(Math.cos(a)||1e-6),(VH2/2-12)/Math.abs(Math.sin(a)||1e-6));mx.save();mx.translate(VW2/2+Math.cos(a)*k,VH2/2+Math.sin(a)*k);mx.rotate(a);poly(mx,'#020b0c',12,0,-8,-9,-8,9);poly(mx,MP?'#ff4a34':'#ffd38a',8,0,-5,-6,-5,6);mx.restore()}}mx.strokeStyle='#3f7a78';mx.lineWidth=4;mx.strokeRect(2,2,VW2-4,VH2-4)}
const fresh=()=>({x:0,y:0,a:0,vx:0,vy:0,hp:HPM,mag:[...MAG],rl:0,rh:0,mel:0,inv:0,gain:0,shk:0,hb:0,ar:0,w:0,nw:null,own:[1,0,0,0],am:{a:0,s:0,e:0},keys:{},cd:.3,kick:0,walk:0,bob:0,sw:1,pain:0,hit:0,mf:0});
/* whatever belonged to the fight does not follow the diver out of it */
function hudWipe(){for(const i of['hurt','inv'])$(i).style.opacity=0;for(const i of['boss','arenab'])$(i).hidden=true;$('msg').textContent='';$('lvup').className='';LUT=0}
function show(id){REB=null;for(const i of['title','pause','end','gear','mapv'])$(i).hidden=i!=id;$('map').hidden=!!id||!showMap;menuFocus(id);if(!id||id=='gear'||id=='mapv')setTimeout(grab,0);if(id)$('hint').textContent='';$('touch').style.display=touch&&!id?'block':'none'}
function go(){mode='play';for(const q of[0,80,260])setTimeout(()=>{if(mode=='play'&&!touch&&!document.hasFocus())grab()},q);REB=null;wantUn=document.pointerLockElement?wantUn:0;setTimeout(()=>{if(mode=='play'&&!locked&&canLock())say('클릭')},500);$('hud').style.visibility='';show('');for(const k in K)K[k]=0;firing=tfire=false;tmx=tmy=0;lx=null;audio();lock()}
function banner(h,p,gi){$('banner').classList.toggle('gi',!!gi);$('banner').firstChild.textContent=h;$('banner').lastChild.textContent=p||'';bT=3.2}
function snapshot(via){return{v:22,deaths,hc:HC,inv:JSON.parse(JSON.stringify(INV)),lv,via,diff,playT,p:{hp:P.hp,ar:P.ar,own:[...P.own],am:{...P.am},mag:[...P.mag],w:P.w},ch:CH.map(C=>C&&{seen:Array.from(C.seen).join(''),got:[...C.got],unl:[...C.unl],sec:[...C.sec],dead:[...C.dead],keys:{...C.keys},arena:C.arena,j:C.j,brk:[...(C.brk||[])],pz:[...(C.pz||[])],lit:[...(C.lit||[])],jb:[...(C.jb||[])]})}}
function unsweep(s){s={...s,ch:s.ch.slice()};for(const[i,k]of[[2,'W:'],[4,'ht:']]){const C=s.ch[i];if(C&&C.dead.some(q=>q.startsWith(k)))s.ch[i]={...C,dead:C.dead.filter(q=>{const[a,c]=q.split(':');return EN[a]&&(EN[a].boss||a=='W')||C.seen[+c]=='1'})}}return s}
function restore(s){if(!(s.v>=22))s=unsweep(s);if(!(s.v>=21))s=sewOld(s);HC=!!s.hc;diff=HC?2:1;playT=s.playT;deaths=s.deaths||0;INV=JSON.parse(JSON.stringify(s.inv||{own:{},eq:[],mat:{m1:0,m2:0,m3:0}}));applyGear(0);CH=s.ch.map((C,i)=>C&&{seen:Uint8Array.from(C.seen,ch=>ch=='1'?1:0),got:new Set(C.got),unl:new Set(C.unl),sec:new Set(C.sec),dead:new Set(C.dead),keys:{...C.keys},arena:C.arena,j:C.j,brk:new Set(C.brk||[]),pz:new Set(C.pz||[]),lit:new Set(C.lit||[]),jb:new Set(C.jb||[])});xOld();applyGear(0);if(!(s.v>=18))mig(CH,s.v);if(!(s.v>=19))keepOld(CH);CH.forEach((C,i)=>{if(!C)return;const n=LV[i].w*LV[i].h;if(C.seen.length<n){const q=new Uint8Array(n);q.set(C.seen);C.seen=q}});
 P=fresh();Object.assign(P,{...s.p,own:[...s.p.own],am:{...s.p.am},mag:[...s.p.mag]});P.hp=HC?Math.max(1,P.hp):String(s.via).startsWith('cp')?HPM:Math.max(30,P.hp);P.keys=CH[s.lv].keys;BGT=0;lv=s.lv;load(s.lv,false,s.via);if(String(s.via).startsWith('cp'))capOut();for(let i=0;i<CH.length;i++)if(CH[i]&&i!=lv)CH[i].L=buildL(i)}
/* a shutter with both boxes done is open, even if the diver left before it finished sinking */
function scMend(i){const C=CH[i],m=LV[i];if(!C||!C.pz||!m.sc)return;for(const q of m.sc){const c=scC(q,m)[0],z=C.pz;if(q[2]>1||z.has('SC:'+c))continue;let a=0;while(z.has('SM:'+c+':m1:'+a))a++;if(q[2]==SCT?q[3]!=null&&z.has('SJ:'+c+':'+q[3])&&z.has('SJ:'+c+':'+q[4]):a>=(i>1?2:1)&&z.has('SM:'+c+':m2:0'))z.add('SC:'+c)}}
/* a save that cannot be read is no save */
const okS=s=>s&&typeof s=='object'&&LV[s.lv]&&Array.isArray(s.ch)&&s.ch[s.lv]&&s.p&&Array.isArray(s.p.own)?s:null;
/* one life: what was lost stays lost when the diver walks away from a fight */
function hcKeep(){if(!HC||!SNAP||!P||mode=='title'||!(P.hp>0)||!(P.hp<SNAP.p.hp))return;SNAP.p.hp=Math.max(1,Math.ceil(P.hp));store.set('ch',SNAP)}
addEventListener('pagehide',hcKeep);
function buildL(i){const m=LV[i],a=new Uint8Array(m.w*m.h).fill(1);for(const[x,y,w,h,t]of m.rooms)for(let v=y-1;v<=y+h;v++)for(let u=x-1;u<=x+w;u++)a[v*m.w+u]=t;for(const[x,y,w,h]of m.rooms)for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++)a[v*m.w+u]=0;furnish(i,m,a);bossGate(i,m,a,bgOpen(i));for(const t in m.deco)for(const[x,y]of cells(m.deco[t]))if(a[y*m.w+x])a[y*m.w+x]=+t;for(const k of'DRBSXM')if(m.put[k])for(const[x,y]of cells(m.put[k]))a[y*m.w+x]={D:10,R:11,B:12,S:1,X:9,M:17}[k];scMend(i);const C=CH[i];if(C)for(const[k,q,t]of[['M',C.unl,10],['S',C.sec,13]])if(m.put[k])for(const[x,y]of cells(m.put[k]))if(q&&q.has(y*m.w+x))a[y*m.w+x]=t;const pz=C&&C.pz||new Set(),bk=C&&C.brk||new Set();for(const[k,t]of[['CR',19],['RB',23],['GT',20],['ED',21],['TG',28],['VG',29],['PG',30]])if(m.put[k])for(const[x,y]of cells(m.put[k])){const c=y*m.w+x;a[c]=k=='GT'?(pz.has('SW')?10:20):k=='TG'?(pz.has('TG')?10:28):k=='VG'?(pz.has('VL')?10:29):k=='PG'?(pz.has('PL')?10:30):k=='ED'?(pz.has('ED:'+c)?10:21):bk.has(c)?0:t}for(const q of m.sc||[]){const op=pz.has('SC:'+(q[1]*m.w+q[0]));for(const c of scC(q,m))a[c]=op?0:[31,34,37][q[2]]}if(m.hw&&pz.has('HS'))a[m.hw[1]*m.w+m.hw[0]]=0;return a}
function newGame(h){HC=!!h;diff=HC?2:1;CH=[];INV={own:{},eq:[],mat:{m1:0,m2:0,m3:0}};applyGear(0);deaths=0;playT=0;P=fresh();lv=0;enter(0,'start');introPlay(()=>{if(touch||document.hasFocus())go();else{mode='play';$('hud').style.visibility='';pause()}})}
function title(){mode='title';hudWipe();bT=0;$('hud').style.visibility='hidden';PT=0;if(HK)HK=null;$('banner').style.opacity=0;P=fresh();load(0,true);P.x=17.6;P.y=20.7;P.w=1;Object.assign(P,{pain:0});for(const[k,x,y]of[['n',17.9,17.7],['q',19.1,18.5],['p',19.9,16.4]])ents.push({k,x,y,E:EN[k],hp:9,st:'chase',t:0,ph:R()*9,h:EN[k].h,r:.3,mx:9});
 const s=okS(store.get('ch'))||okS(SNAP);SNAP=s;$('cont').hidden=!s;if(s)$('cont').lastChild.textContent=(s.lv==3&&!(s.v>=21)?'하수구':LV[s.lv].sewer?LV[s.lv].n:LV[s.lv].n.split(' ')[0])+' '+(s.hc?'하드코어':fmt(s.playT));const un=!!store.get('clear');$('dhc').disabled=!un;$('logo').classList.toggle('tru',!!store.get('true'));$('hcs').textContent=un?(store.get('hcclear')?'돌파':''):'잠김';unlock();show('title')}
function finish(tr){mode='end';hudWipe();unlock();$('eh').textContent=tr?'진 엔딩':'탈출';$('ep').textContent='';
 $('es').innerHTML=[['시간',fmt(playT)],...LV.map((m,i)=>[m.n.split(' ')[0],pct(i)+'%']).filter((a,i)=>CH[i]&&!LV[i].sewer),['하수구',Object.values(SWL).filter(i=>CH[i]).length+' / 4'],['레벨',lvl()],['기어',foundN()+' / '+baseN().length],['봉인',sealN()+' / 4'],['비밀',LV.reduce((a,m,i)=>a+secN(i)[0],0)+' / '+LV.reduce((a,m,i)=>a+secN(i)[1],0)],['사망',deaths]].map(a=>`<dt>${a[0]}</dt><dd>${a[1]}</dd>`).join('');$('next').textContent='처음으로';const first=!HC&&!store.get('clear');store.set(HC?'hcclear':'clear',1);if(HC)$('ep').textContent='하드코어 돌파';else if(first)$('ep').textContent='하드코어 해금';if(tr||HC){store.set('ch',null);SNAP=null}show('end')}
$('next').onclick=()=>{if(mode=='deadend'&&HC){title();return}if(mode=='deadend'){deaths++;const d=deaths;restore(SNAP);deaths=d;SNAP.deaths=d;store.set('ch',SNAP);go();banner(String(SNAP.via).startsWith('cp')?'부활':LV[lv].n,String(SNAP.via).startsWith('cp')?'':'')}else title()};
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!b.disabled)newGame(+b.dataset.d)});
$('cont').onclick=()=>{const s=okS(store.get('ch'))||SNAP;if(!s)return;SNAP=s;restore(s);go();banner(LV[lv].n,'')};
$('resume').onclick=()=>{if(PT=='title'){PT=0;mode='title';show('title');return}go()};$('retry').onclick=()=>{if(SNAP){restore(SNAP);go()}};$('quit').onclick=()=>{hcKeep();title()};
const canLock=()=>!touch&&cv.requestPointerLock;let locked=false;
function lock(){if(!canLock())return;lockTry=nowT();try{const v=$('view');if(!document.hasFocus()||!held())grab();if(document.pointerLockElement==v)return;const p=v.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function unlock(){if(document.pointerLockElement){wantUn=1;document.exitPointerLock()}}
let fadeing=0;
const totalCells=[],pct=i=>{const C=CH[i];if(!C)return 0;const m=LV[i],R2=m.rooms.filter((q,n)=>!isX(m,n));if(!totalCells[i]){let n=0;for(const[,,a,b]of R2)n+=a*b;totalCells[i]=n}let n=0;for(const[x,y,a,b]of R2)for(let v=y;v<y+b;v++)for(let u=x;u<x+a;u++)n+=C.seen[v*m.w+u];return Math.floor(n/totalCells[i]*100)};
let MZ=8,MX=0,MY=0,mfirst=1;const MGAP=6;
function mapLayout(){let ox=0;const o=[];for(const i of[0,1,2,4]){const j=SWL[i];if(!CH[i]&&!CH[j])continue;if(CH[i])o.push({i,ox,oy:3});if(CH[j])o.push({i:j,ox,oy:3+LV[i].h+MGAP});ox+=LV[i].w+MGAP}return o}
function mapSize(){const c=$('pmap'),r=c.getBoundingClientRect(),dp=devicePixelRatio||1,w=Math.max(200,Math.round(r.width*dp)),h=Math.max(150,Math.round(r.height*dp));if(c.width!=w||c.height!=h){c.width=w;c.height=h;return 1}return 0}
function mapFit(){const c=$('pmap'),lay=mapLayout(),W=lay.reduce((a,o)=>Math.max(a,o.ox+LV[o.i].w),0),H=Math.max(...lay.map(o=>o.oy+LV[o.i].h));MZ=Math.min(c.width/(W+2),c.height/(H+2));MX=(c.width-W*MZ)/2;MY=(c.height-H*MZ)/2-MZ}
function mapFocus(){const c=$('pmap'),o=mapLayout().find(o=>o.i==lv),m=LV[lv];MZ=Math.min(c.width/(m.w+4),c.height/(m.h+6))*1.6;MX=c.width/2-(o.ox+P.x)*MZ;MY=c.height/2-(o.oy+P.y)*MZ}
function mapZoom(f,px,py){const c=$('pmap');px=px??c.width/2;py=py??c.height/2;const z=clamp(MZ*f,2,70);f=z/MZ;MX=px-(px-MX)*f;MY=py-(py-MY)*f;MZ=z;drawChapters()}
function drawChapters(){mapSize();const c=$('pmap'),x=c.getContext('2d'),s=MZ;x.fillStyle='#03141a';x.fillRect(0,0,c.width,c.height);
 for(const o of mapLayout()){const i=o.i,m=LV[i],C=CH[i],cur=i==lv,X=MX+o.ox*s,Y=MY+o.oy*s;
  x.font=`700 ${clamp(Math.round(s*1.5/12),1,3)*12}px "G11"`;x.fillStyle=cur?'#ff6a52':'#f1ece0';x.fillText(`${m.n} · ${pct(i)}%`,X,Y-s*1.1);
  x.strokeStyle=cur?'#ff6a52':'#15565a';x.lineWidth=2;x.strokeRect(X-s*.5,Y-s*.5,m.w*s+s,m.h*s+s);
  const lay=i==lv?L:C.L;if(lay)for(let k=0;k<C.seen.length;k++)if(C.seen[k]){const t=lay[k];x.fillStyle=t>30&&t<37?'#ff5ad0':t==37?'#ff5a4a':t==10&&C.pz.has('SC:'+k)?'#ffb8f0':t==10&&newDoor(lay,C.seen,k,m.w)?'#fff0a0':!t?'#0f4a4c':t==16||t==18||t==20||t==29||t==30||t==38?'#ff3a2a':t==28?'#ffe08a':t==21?'#5fd8cc':t==23?'#8a6a4a':t==17?'#b880ff':t==11?'#ff6a52':t==12?'#6fe8dc':t==9?'#ffffff':t>9&&t<19?'#c9a45c':'#7fa39e';if(t>23&&t<28)dgTri(x,t,X+k%m.w*s,Y+(k/m.w|0)*s,s+.6,'#0f4a4c','#7fa39e');else x.fillRect(X+k%m.w*s,Y+(k/m.w|0)*s,s+.6,s+.6)}
  hidMap(x,m,C,lay,X,Y,s);if(C.lit)for(const n of C.lit){const r=m.rooms[n];if(!C.seen[(r[1]+1)*m.w+r[0]+1])continue;x.fillStyle='#ffd38a2e';x.fillRect(X+r[0]*s,Y+r[1]*s,r[2]*s,r[3]*s)}
  const AL={K2:'K'};for(const[k0,v]of Object.entries(m.put)){const k=AL[k0]||k0;if(!'GKZUO'.includes(k)&&k!='FU'&&k!='WU')continue;for(const[a,b]of cells(v)){if((k!='Z'||mainUp(i))&&!C.seen[b*m.w+a])continue;const px=X+a*s,py=Y+b*s;
   if('ZUFU'.includes(k)||k=='WU'){micon(x,k=='WU'?'wu':k=='FU'?'fu':'lad',px+s/2,py+s/2,Math.max(1,Math.round(s*1.9/11)));continue}
   if(k=='G'){x.fillStyle='#ffb45c';x.fillRect(px-s*.3,py-s*.3,s*1.6,s*1.6)}else if(k=='K'){x.fillStyle='#6fe8dc';x.fillRect(px-s*.2,py+s*.35,s*1.4,s*.3);x.fillRect(px+s*.35,py-s*.2,s*.3,s*1.4)}
   else if(k=='O'){x.fillStyle='#8aff6a';x.beginPath();x.arc(px+s/2,py+s/2,s*.75,0,7);x.fill();x.fillStyle='#03141a';x.fillRect(px+s*.1,py+s*.4,s*.8,s*.2)}
   else{x.fillStyle='#ffd38a';x.beginPath();if(k=='Z'){x.moveTo(px-s*.3,py);x.lineTo(px+s*1.3,py);x.lineTo(px+s*.5,py+s*1.3)}else{x.moveTo(px-s*.3,py+s);x.lineTo(px+s*1.3,py+s);x.lineTo(px+s*.5,py-s*.3)}x.fill()}}}
  if(m.put.F&&!kfDone())for(const[a,b]of cells(m.put.F))if(C.seen[b*m.w+a]&&!C.got.has('F:'+(b*m.w+a)))micon(x,'kf',X+(a+.5)*s,Y+(b+.5)*s,Math.max(1,Math.round(s*1.9/11)));
  if(mainUp(i)){const q=mainPos(i);micon(x,'boss',X+q[0]*s,Y+q[1]*s,Math.max(1,Math.round(s*2.2/13)))}
  if(m.arena){const[ax,ay,aw,ah]=m.rooms[m.arena.room];if(C.seen[(ay+1)*m.w+ax+1]){x.strokeStyle=C.arena?'#6fe8dc':'#ff3a2a';x.lineWidth=2;x.setLineDash([s*.6,s*.35]);x.strokeRect(X+ax*s,Y+ay*s,aw*s,ah*s);x.setLineDash([]);x.fillStyle=x.strokeStyle;x.font=`700 ${clamp(Math.round(s*1.1/12),1,2)*12}px "G11"`;x.fillText(C.arena?'돌파':'아레나',X+ax*s+3,Y+ay*s+s*1.3)}}
  if(cur){x.save();x.translate(X+P.x*s,Y+P.y*s);x.rotate(P.a);poly(x,'#fff',Math.max(7,s*1.6),0,-Math.max(4,s*.9),-Math.max(4,s*.9),-Math.max(4,s*.9),Math.max(4,s*.9));x.restore()}}}
function openMap(){if(mode!='play'&&mode!='pause')return;mode='map';if(CH[lv])CH[lv].L=L;show('mapv');mapSize();mapFocus();drawChapters();$('pinfo').textContent=`${LV[lv].n}  ${pct(lv)}%`+(secN(lv)[1]?`  비밀 ${secN(lv).join('/')}`:'');unlock()}
function pause(){if(!live())return;mode='pause';pauseAt=nowT();REB=null;PT=0;show('pause');pauseUI();unlock();ac&&ac.suspend()}
const fmt=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60|0).padStart(2,'0');
for(const i of['sens','vol','mus','bri']){$(i).value=cfg[i];$(i).oninput=()=>{cfg[i]=+$(i).value;$('o'+i).textContent=cfg[i]+'%';BR=cfg.bri/100*(1+gb('lure'));gains();store.set('cfg',cfg)}}BR=cfg.bri/100;

/* ---------- keyboard guard: hangul input state and lost focus ---------- */
const JM={};'ㅂq ㅈw ㄷe ㄱr ㅅt ㅛy ㅕu ㅑi ㅐo ㅔp ㅁa ㄴs ㅇd ㄹf ㅎg ㅗh ㅓj ㅏk ㅣl ㅋz ㅌx ㅊc ㅍv ㅠb ㅜn ㅡm ㅃq ㅉw ㄸe ㄲr ㅆt ㅒo ㅖp'.split(' ').forEach(q=>JM[q[0]]='Key'+q[1].toUpperCase());
const codeOf=e=>{const k=e.key||'',n=e.keyCode;return JM[k]||(/^[a-z]$/i.test(k)?'Key'+k.toUpperCase():/^[0-9]$/.test(k)?'Digit'+k:k==' '?'Space':/^(Arrow|Escape|Tab|Enter)/.test(k)?k:k=='Shift'?'ShiftLeft':n>64&&n<91?'Key'+String.fromCharCode(n):'')};
for(const ty of['keydown','keyup'])addEventListener(ty,e=>{if(!e.isTrusted&&e.fixd||e.code&&e.code!='Unidentified'||mode!='play')return;const c=codeOf(e);e.stopImmediatePropagation();if(!c){if(ty=='keydown'&&(e.key=='Process'||e.keyCode==229))say('한/영 키');return}e.preventDefault();const q=new KeyboardEvent(ty,{code:c,key:e.key,repeat:e.repeat,bubbles:true,cancelable:true});q.fixd=1;(e.target||window).dispatchEvent(q)},true);
/* dropping the old focus first makes the browser hand the keyboard over for real */
function grab(){if(touch||mode!='play'&&!document.hasFocus())return;try{const v=$('kin'),a=document.activeElement;if(a&&a!=document.body&&a.blur)a.blur();window.focus();v.focus({preventScroll:true})}catch(e){}}
/* the typed text itself is never wanted, only the keys */
{const v=$('kin'),wipe=()=>{if(v.value)v.value=''};v.addEventListener('input',e=>{if(!e.isComposing)wipe()});v.addEventListener('compositionend',()=>setTimeout(wipe,0));for(const n of['paste','drop'])v.addEventListener(n,e=>e.preventDefault())}
const held=()=>document.activeElement==$('kin');
let FT=0,FL0=0;
function focusTick(t){if(!touch&&document.hasFocus()&&!held()&&(mode=='play'||document.activeElement==document.body))grab();if(touch||document.hasFocus()){if(FL0){FL0=0;for(const k in K)K[k]=0}FT=t+250;return}if(t<FT)return;FT=t+300;FL0++;grab();if(FL0>1&&!document.hasFocus())say('화면 클릭')}
$('view').addEventListener('pointerdown',()=>{if(!touch&&mode=='play'&&!document.hasFocus())grab()},true);
$('view').addEventListener('click',()=>{if(!touch&&mode=='play'&&!document.hasFocus()){grab();setTimeout(grab,60)}},true);
addEventListener('keydown',e=>{if(mode!='play'){if(e.repeat)return;if(mode=='map'&&(e.code=='Escape'||e.code==KB.map||e.code==KB.mini)){e.preventDefault();go()}else if(mode=='map'&&/Equal|NumpadAdd/.test(e.code))mapZoom(1.3);else if(mode=='map'&&/Minus|NumpadSubtract/.test(e.code))mapZoom(1/1.3);else if(mode=='map'&&e.code=='Digit0'){mapFit();drawChapters()}else if(mode=='pause'&&e.code=='Escape'){e.preventDefault();if(nowT()-pauseAt>220)$('resume').click()}else if(mode=='pause'&&e.code==KB.map&&PT!='title')openMap();if(mode=='gear'&&(e.code=='Escape'||e.code==KB.inv)&&!e.repeat)go();return}if(/^(Arrow|Space|Tab)/.test(e.code))e.preventDefault();K[e.code]=1;if(e.repeat)return;const kc=e.code;if(!locked&&canLock()&&nowT()-lockTry>1300&&(kc==KB.fw||kc==KB.bk||kc==KB.lf||kc==KB.rt))lock();if(kc==KB.use)use();else if(kc==KB.rl)reload();else if(kc==KB.mel||kc=='KeyV'&&!Object.values(KB).includes(kc))melee();else if(kc==KB.hook)fireHook();else if(/^Digit[1-4]$/.test(kc))sel(kc[5]-1);else if(kc==KB.inv)openGear(0);else if(kc==KB.mini){e.preventDefault();showMap=!showMap;$('map').hidden=!showMap}else if(kc==KB.map)openMap();else if(e.code=='Escape'||e.code=='KeyP')pause()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{const a=document.activeElement;pause();if(a&&a!=document.body&&a.blur)a.blur()});document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();ac&&ac.suspend()}else if(ac&&mode!='pause')ac.resume()});
document.addEventListener('pointerlockchange',()=>{const l=!!document.pointerLockElement;lx=null;if(l&&mode!='play'){wantUn=1;document.exitPointerLock();return}if(wantUn){if(!l)wantUn=0;locked=l;return}if(!l&&locked){locked=false;if(mode=='play')pause();return}locked=l});
const vw=$('view');vw.addEventListener('contextmenu',e=>e.preventDefault());
const onGame=e=>!e.target.closest('.scr,button');
vw.addEventListener('mousedown',e=>{if(mode!='play'||touch||!onGame(e))return;e.preventDefault();if(!document.hasFocus()||!held())grab();if(!locked)lock();if(e.button==0)firing=true;if(e.button==2)melee()});addEventListener('mouseup',()=>firing=false);
let lx=null;addEventListener('mousemove',e=>{if(mode!='play'||touch)return;if(locked)mdx+=clamp(e.movementX,-200,200)*.0022*cfg.sens/100;else{if(lx!=null)mdx+=(e.clientX-lx)*.005*cfg.sens/100;lx=e.clientX}});
const cyc=d=>{let i=P.nw??P.w;do i=(i+d+4)%4;while(!P.own[i]);sel(i)};
let whA=0,whT=0;vw.addEventListener('wheel',e=>{if(mode!='play')return;e.preventDefault();const n=nowT(),d=e.deltaY*(e.deltaMode?40:1);if(!d)return;if(n-whT>250||d*whA<0)whA=0;whA+=d;if(Math.abs(whA)<50||n-whS<110){whT=n;return}whT=whS=n;whA=0;cyc(d>0?1:-1)},{passive:false});let whS=0;
let sid=null,sx0,sy0,lid=null,lxx;
vw.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&touch&&!matchMedia('(pointer:coarse)').matches){touch=false;document.body.classList.remove('tch');$('touch').style.display='none'}if(e.pointerType!='touch')return;if(!touch){touch=true;document.body.classList.add('tch');if(mode=='play')$('touch').style.display='block'}if(mode!='play'||!onGame(e))return;const r=vw.getBoundingClientRect();if(e.clientX-r.left<r.width*.45&&sid==null){sid=e.pointerId;sx0=e.clientX;sy0=e.clientY;Object.assign($('stick').style,{display:'block',left:e.clientX-r.left+'px',top:e.clientY-r.top+'px'})}else if(lid==null){lid=e.pointerId;lxx=e.clientX}});
addEventListener('pointermove',e=>{if(e.pointerId===sid){tmx=clamp((e.clientX-sx0)/45,-1,1);tmy=clamp((e.clientY-sy0)/45,-1,1)}else if(e.pointerId===lid){mdx+=(e.clientX-lxx)*.008*cfg.sens/100;lxx=e.clientX}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===sid){sid=null;tmx=tmy=0;$('stick').style.display='none'}if(e.pointerId===lid)lid=null});
$('tf').onpointerdown=e=>{tfire=true;lid=e.pointerId;lxx=e.clientX};addEventListener('pointerup',e=>{if(e.target==$('tf')||lid==null)tfire=false});addEventListener('pointercancel',()=>tfire=false);
$('tr').onclick=()=>mode=='play'&&reload();$('tm').onpointerdown=()=>mode=='play'&&melee();$('tu').onclick=()=>mode=='play'&&use();$('tw').onclick=()=>mode=='play'&&cyc(1);$('tg').onclick=()=>openGear(0);$('gclose').onclick=go;$('craft').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const c=CRAFT[+b.dataset.cr];if(!c||!crOk(+b.dataset.cr))return;if(!can(c[2]))return;if(!c[3]()){$('gsub').textContent='가득 참';return}for(const k in c[2])INV.mat[k]-=c[2][k];sfx('forge');gearUI()};$('mclose').onclick=go;$('mzin').onclick=()=>mapZoom(1.3);$('mzout').onclick=()=>mapZoom(1/1.3);$('mfit').onclick=()=>{mapFit();drawChapters()};$('mcur').onclick=()=>{mapFocus();drawChapters()};
{const pm=$('pmap'),pts=new Map();let pd=0;const dp=()=>devicePixelRatio||1;
 pm.addEventListener('wheel',e=>{e.preventDefault();const r=pm.getBoundingClientRect();mapZoom(e.deltaY<0?1.15:1/1.15,(e.clientX-r.left)*dp(),(e.clientY-r.top)*dp())},{passive:false});
 pm.addEventListener('pointerdown',e=>{pm.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==2){const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 pm.addEventListener('pointermove',e=>{const q=pts.get(e.pointerId);if(!q)return;if(pts.size==1){MX+=(e.clientX-q[0])*dp();MY+=(e.clientY-q[1])*dp();pts.set(e.pointerId,[e.clientX,e.clientY]);drawChapters()}else{pts.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=pm.getBoundingClientRect();if(pd)mapZoom(d/pd,((a[0]+b[0])/2-r.left)*dp(),((a[1]+b[1])/2-r.top)*dp());pd=d}});
 for(const n of['pointerup','pointercancel'])pm.addEventListener(n,e=>{pts.delete(e.pointerId);pd=0});
 addEventListener('resize',()=>{if(mode=='map'&&mapSize()){mapFocus();drawChapters()}})}
$('glist').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=b.dataset.eq,u=b.dataset.up;
 if(q){const i=INV.eq.indexOf(q);if(i>=0)INV.eq.splice(i,1);else if(INV.eq.length<(INV.slots||5))INV.eq.push(q);else{$('gsub').textContent='가득 참';return}applyGear();sfx('item')}
 if(u){const c=cost(u);if(!can(c))return;for(const k in c)INV.mat[k]-=c[k];INV.own[u]++;applyGear();sfx('forge')}gearUI()};$('tp').onclick=pause;
$('tq').onclick=()=>fireHook();$('topt').onclick=openOpts;$('pomap').onclick=()=>openMap();$('poinv').onclick=()=>{go();openGear(0)};$('pause').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.pt!=null){document.querySelectorAll('.ptabs button').forEach(x=>x.classList.toggle('on',x==b));$('pp0').hidden=b.dataset.pt!='0';$('pp1').hidden=b.dataset.pt!='1';REB=null;pauseUI()}else if(b.dataset.kb){REB=REB==b.dataset.kb?null:b.dataset.kb;pauseUI();if(REB)grab()}else if(b.id=='scrreset'){for(const[k,v]of Object.entries({bri:115,sens:100,vol:70,mus:45})){$(k).value=v;$(k).oninput()}sfx('item')}else if(b.id=='kbreset'){KB={...KBD};cfg.keys={...KB};store.set('cfg',cfg);REB=null;pauseUI()}});addEventListener('keydown',e=>{if(!REB)return;e.preventDefault();e.stopImmediatePropagation();const kc=e.code||codeOf(e);if(/^(Digit[1-4]|KeyP)$/.test(kc)||!kc){sfx('lock');return}if(kc!='Escape'){const o=Object.keys(KB).find(k=>KB[k]==kc);if(o&&o!=REB)KB[o]=KB[REB];KB[REB]=kc;cfg.keys={...KB};store.set('cfg',cfg)}REB=null;pauseUI()},true);
$('glist').onclick=null;
$('gear').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled||mode!='gear')return;const D=t.dataset;
 if(D.tab!=null){GTAB=+D.tab;GSW=null;sfx('item');gearUI();return}
 if(D.g){const dbl=GCL[1]==D.g&&performance.now()-GCL[0]<380;GCL=[performance.now(),D.g];GSEL=D.g;if(dbl){GCL=[0,''];toggleEq(D.g);return}GSW=null;sfx('drip');gearUI();return}
 if(D.slot!=null){const i=+D.slot;if(GSW&&INV.own[GSW]==null)GSW=null;if(GSW){const old=INV.eq[i];if(i<INV.eq.length)INV.eq[i]=GSW;else INV.eq.push(GSW);GSEL=GSW;GSW=null;applyGear();sfx('item');if(old)say(GEAR[old].n+' 해제');gearUI();return}const id=INV.eq[i];if(id){const dbl=GCL[1]=='s'+i&&performance.now()-GCL[0]<380;GCL=[performance.now(),'s'+i];GSEL=id;if(dbl){GCL=[0,''];toggleEq(id);return}sfx('drip');gearUI()}return}
 if(D.sk){if(!canSK())return;INV.kf-=3;for(const k in SKC)INV.mat[k]-=SKC[k];INV.skey=1;sfx('forge');sfx('secret');$('banner').style.setProperty('--gi',`url(${ICON.skey})`);banner('하수구 열쇠','',1);gearUI();return}
 if(D.wu!=null){wuUp(+D.wu);return}
 if(D.fu){fuse(D.fu);return}
 if(D.eq){toggleEq(D.eq);return}
 if(D.up){const c=cost(D.up);if(!can(c))return;for(const k in c)INV.mat[k]-=c[k];INV.own[D.up]++;applyGear();sfx('forge');gearUI()}});
addEventListener('keydown',e=>{if(mode!='gear'||GTAB)return;const ids=gids();let i=ids.indexOf(GSEL);
 if(/^Arrow(Left|Right|Up|Down)$/.test(e.code)){e.preventDefault();const n=Math.max(1,Math.floor(($('glist').clientWidth+8)/80));i=clamp(i+{ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.code],0,ids.length-1);GSEL=ids[i];GSW=null;gearUI();const el=$('glist').querySelector('.sel');if(el){const v=$('glist');if(el.offsetTop<v.scrollTop)v.scrollTop=el.offsetTop-30;else if(el.offsetTop+el.offsetHeight>v.scrollTop+v.clientHeight)v.scrollTop=el.offsetTop+el.offsetHeight-v.clientHeight+8;sbUpd($('gsb'))}}
 else if(e.code=='Enter'){const a=document.activeElement;if(a&&a.tagName=='BUTTON'&&!a.matches('.gt,.slot'))return;e.preventDefault();toggleEq(GSEL)}});


/* ---------- v17: pixel HUD, logo, intro, text menus (all drawn at low resolution) ---------- */
const DGS={0:'.#####. ####### ##...## ##...## ##...## ##...## ##...## ##...## ##...## ####### .#####.',1:'..###.. .####.. .####.. ..###.. ..###.. ..###.. ..###.. ..###.. ..###.. .#####. .#####.',2:'.#####. ####### ##...## .....## ....### ...###. ..###.. .###... ###.... ####### #######',3:'.#####. ####### ##...## .....## ..####. ..####. .....## .....## ##...## ####### .#####.',4:'....### ...#### ..##.## .##..## ##...## ##...## ####### ####### .....## .....## .....##',5:'####### ####### ##..... ##..... ######. ####### .....## .....## ##...## ####### .#####.',6:'.#####. ####### ##...## ##..... ######. ####### ##...## ##...## ##...## ####### .#####.',7:'####### ####### .....## ....### ....##. ...###. ...##.. ..###.. ..##... ..##... ..##...',8:'.#####. ####### ##...## ##...## .#####. .#####. ##...## ##...## ##...## ####### .#####.',9:'.#####. ####### ##...## ##...## ##...## ####### .###### .....## ##...## ####### .#####.','-':'....... ....... ....... ....... .#####. .#####. ....... ....... ....... ....... .......','%':'....... ##...## ##..##. ...##.. ...##.. ..##... ..##... .##..## ##...## ....... .......'};
const DSC={hp:['#ffd0b8','#ff8a6a','#d8452c','#8a1c10'],lo:['#ffffff','#ffd060','#ff5030','#b01808'],ar:['#e8fffb','#7fe8dc','#2f9a94','#145256'],am:['#fff4cc','#ffcf6a','#d08a30','#7a4612'],sm:['#f1ece0','#c8d8d0','#8fb3ad','#4f7a78']};
const dgc={};
function dig(ch,sc){return dgc[ch+sc]||=mk(8,12,x=>{const g=DGS[ch].split(' '),c=DSC[sc];g.forEach((r,j)=>[...r].forEach((q,i)=>{if(q=='#')box(x,'#020608',i+1,j+1,1,1)}));g.forEach((r,j)=>[...r].forEach((q,i)=>{if(q=='#')box(x,c[Math.min(3,j/3|0)],i,j,1,1)}))}).c}
function num(x,s,a,b,sc){for(const ch of String(s)){x.drawImage(dig(ch,sc),a,b);a+=8}return a}
let ptc={};
function ptxt(s,font,px,col){const k=[s,font,px,col].join('|');if(ptc[k])return ptc[k];const t=document.createElement('canvas').getContext('2d');t.font=`${px}px ${font}`;const w=Math.ceil(t.measureText(s).width)+2,h=px+4;
 return ptc[k]=mk(w,h,x=>{x.font=`${px}px ${font}`;x.fillStyle=col;x.textBaseline='alphabetic';x.fillText(s,0,px);const im=x.getImageData(0,0,w,h),d=im.data,m=/^#(..)(..)(..)/.exec(col).slice(1).map(v=>parseInt(v,16));for(let i=0;i<d.length;i+=4){const on=d[i+3]>120;d[i]=m[0];d[i+1]=m[1];d[i+2]=m[2];d[i+3]=on?255:0}x.putImageData(im,0,0)}).c}
function lab(x,s,a,b,c='#c99a55'){const k=/[가-힣]/.test(s),f=k?'"G11"':'"G9"',z=k?12:10;x.drawImage(ptxt(s,f,z,'#020608'),a+1,b+1);x.drawImage(ptxt(s,f,z,c),a,b)}
const hc2=$('hud'),hx=hc2.getContext('2d');let HS=3,HW=330;
function hudSize(){const r=$('app').clientWidth||330;HS=r>=1700?4:r>=980?3:2;HW=Math.ceil(r/HS);hc2.width=HW;hc2.height=32;document.documentElement.style.setProperty('--hs',HS);prev=''}
function plate2(x,a,w,c='#12393b',h='#3f7a78',l='#061c1e'){box(x,c,a,1,w,31);for(let j=1;j<32;j++)for(let i=0;i<w;i++)if((i+j)%2&&j>14)box(x,'#0c2c2e',a+i,j,1,1);box(x,h,a,1,w,1);box(x,h,a,1,1,31);box(x,l,a+w-1,1,1,31);box(x,l,a,31,w,1);for(const[u,v]of[[3,4],[w-5,4],[3,28],[w-5,28]]){box(x,'#c9a45c',a+u,v,2,1);box(x,'#4a3414',a+u,v+1,2,1)}}
/* the diver: water climbs inside the visor as health drops */
function diver(x,a,st){const f=st.f,cy=17,cx=a+17;box(x,'#061c1e',a,1,34,31);box(x,'#020608',a+1,2,32,29);
 const D=(r,c,ox=0,oy=0)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)box(x,c,cx+i+ox,cy+j+oy,1,1)};
 box(x,'#5a3a14',cx-13,27,27,4);box(x,'#c99a55',cx-13,27,27,1);for(let i=0;i<5;i++)box(x,'#f0d8a0',cx-11+i*5,28,1,1);
 D(13,'#4a2c0c');D(12,'#b07a30');D(11,'#d8a850',-1,-1);D(10,'#8a5a20');for(const s of[-1,1]){box(x,'#6a4414',cx+s*13-1,14,3,6);box(x,'#e8c070',cx+s*13-1,14,3,1)}box(x,'#e8c070',cx-2,3,5,2);box(x,'#6a4414',cx-2,5,5,1);
 D(8,'#1a0e04');const vis=(i,j)=>i*i+j*j<=52,wl=7-Math.round((1-f)*13);
 for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(vis(i,j)){const wt=f<1&&j>=wl+((i+(st.t>>1))%4==0?1:0);box(x,wt?(j==wl||j==wl+1&&(i+(st.t>>1))%4==0?'#8ff0e4':'#1d7a80'):'#0c2428',cx+i,cy+j,1,1)}
 if(!st.dead){const ey=cy-1,bl=st.t%17==0,dx=st.pain?0:[0,0,-1,0,1,0][(st.t>>3)%6],ec=st.pain?'#ff5030':f<.3?'#ffb060':'#f8ffe0';for(const s of[-1,1]){const ex=cx+s*3+dx-(s<0?1:0);if(st.pain){box(x,ec,ex,ey-1,1,1);box(x,ec,ex+1,ey,1,1);box(x,ec,ex,ey+1,1,1);box(x,ec,ex+1,ey-1+2,1,1)}else if(st.win){box(x,ec,ex,ey,1,1);box(x,ec,ex+1,ey-1,1,1);box(x,ec,ex+(s<0?-1:2),ey+(s<0?1:0),1,1)}else if(bl)box(x,ec,ex,ey+1,2,1);else{box(x,ec,ex,ey-1,2,3);box(x,'#0c2428',ex+(dx>0?1:0),ey,1,1)}}}
 else for(const s of[-1,1])box(x,'#3a5a5a',cx+s*3-1,cy,2,1);
 const ck=(...p)=>{for(let i=0;i<p.length;i+=2)box(x,'#d8f4f0',cx+p[i],cy+p[i+1],1,1)};if(f<.7)ck(5,-5,4,-4,4,-3,3,-2);if(f<.45)ck(-6,2,-5,2,-4,3,-3,4,-3,5);if(f<.22)ck(3,-1,2,0,2,1,1,2,4,-2,5,-1,6,-1,-2,4,0,3);
 box(x,'#f1fffb',cx-5,cy-5,2,1);box(x,'#f1fffb',cx-6,cy-4,1,2);if(st.inv){x.globalAlpha=.35;box(x,'#6fe8dc',a+1,2,32,29);x.globalAlpha=1}}
function hudDraw(){const w=P.nw??P.w,x=hx,W2=HW,hp=Math.ceil(P.hp),ar=Math.ceil(P.ar),f=clamp(P.hp/HPM,0,1),tn=time*5|0,slim=W2<300;x.imageSmoothingEnabled=false;x.clearRect(0,0,W2,32);
 const A=66,k0=W2-A-18;let a=0;
 const wh=slim?46:56;plate2(x,0,wh,P.pain>.3?'#6a1a10':'#12393b');lab(x,HC?'하드':'체력',8,0,HC?'#ff6a52':'#c99a55');num(x,hp,slim?8:10,14,f<=.3&&tn%2?'lo':'hp');box(x,'#020608',8,27,wh-16,2);box(x,f<=.3?'#ff5030':'#d8452c',8,27,Math.round((wh-16)*f),2);a=wh;
 if(!slim){plate2(x,a,46);lab(x,'방호',a+8,0);num(x,ar,a+10,14,'ar');box(x,'#020608',a+8,27,30,2);box(x,'#2f9a94',a+8,27,Math.round(30*Math.min(1,ar/50)),2);a+=46}
 diver(x,a,{f,t:tn,pain:P.pain>.25,inv:P.inv>.1&&tn%2,win:P.gain>0,dead:P.hp<=0});a+=34;
 plate2(x,a,k0-a);const sl=[0,1,2,3].filter(i=>!slim||i==w),n=sl.length+(INV.gh&&!slim?1:0),sw=Math.min(24,(k0-a-6)/Math.max(n,1)|0);let u=a+((k0-a-sw*n)>>1);
 const cell=(ic,key,on,cur)=>{box(x,'#020608',u,4,sw-2,25);box(x,cur?'#b8402c':on?'#0b2426':'#071618',u+1,5,sw-4,23);if(cur){box(x,'#ff8a75',u+1,5,sw-4,1);box(x,'#5a160c',u+1,27,sw-4,1)}if(!on){x.globalAlpha=.18}x.drawImage(ICV[ic],u+((sw-18)>>1),11);x.globalAlpha=1;x.drawImage(ptxt(key,'"G7"',8,cur?'#ffe0c8':on?'#c99a55':'#2a4a4a'),u+3,2);const wl=on?wuL(WUI.indexOf(ic)):0;for(let q=0;q<wl;q++)box(x,'#ffc860',u+sw-6,25-q*3,2,2);u+=sw};
 for(const i of sl)cell(['wrench','w1','w2','w3'][i],String(i+1),P.own[i],i==w);if(INV.gh&&!slim){const u0=u;cell('gh',KN(KB.hook).slice(0,2),!P.ovl,HK&&HK.ph=='stuck'||P.ovl&&tn%2);const ht=P.heat||0;if(ht>.01){box(x,'#020608',u0+1,25,sw-4,3);box(x,P.ovl?'#ff3a20':ht>.65?'#ff9a30':'#6fe8dc',u0+1,26,Math.ceil((sw-4)*ht),2)}}
 plate2(x,k0,18);[['r','#ff6a52','#8a1c10'],['k','#6fe8dc','#1a5a5c']].forEach(([k,c,d],i)=>{const y=6+i*12;box(x,'#020608',k0+4,y,10,9);if(P.keys[k]){box(x,c,k0+5,y+1,8,7);box(x,d,k0+5,y+7,8,1);box(x,'#ffffff',k0+6,y+2,2,1);box(x,d,k0+8,y+3,2,3)}});
 a=k0+18;plate2(x,a,A);if(w){const lo=P.mag[w]<=MAG[w]*.25;lab(x,'탄약',a+8,0);x.drawImage(ICV['c'+(w-1)],a+A-21,0);const m=String(P.mag[w]);num(x,m,a+34-m.length*8,14,lo&&tn%2?'lo':'am');const s='/'+P.am[AK[w]];lab(x,s,a+36,15,'#c8d8d0');box(x,'#020608',a+8,27,A-16,2);box(x,'#d08a30',a+8,27,Math.round((A-16)*(P.rl>0?1-P.rl/RT[w]:P.mag[w]/MAG[w])),2)}else{lab(x,'근접',a+8,0);x.drawImage(ICV.wrench,a+((A-16)>>1),11)}
 {const l=lvl(),f=l>=XMAX?1:(INV.xp||0)/xNeed(l),t='Lv'+l;box(x,'#020608',0,29,W2,3);box(x,'#4a3414',0,30,W2,2);box(x,XFL>0?'#ffffff':'#ffc83a',0,30,Math.round(W2*f),2);box(x,'#c99a55',0,0,W2,1);if(!slim){const q=ptxt(t,'"G7"',8,'#ffe08a');x.drawImage(ptxt(t,'"G7"',8,'#020608'),53-q.width,5);x.drawImage(q,52-q.width,4)}}hc2.setAttribute('aria-label',`레벨 ${lvl()}, 체력 ${hp}, 방호 ${ar}, 탄 ${w?P.mag[w]:0}`)}
/* logo */
/* logo: heavy letters rasterised at 60 px, so every stroke has room */
function logoDraw(){const c=$('logo'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
 const word=(str,px,gap,y,rows,dp)=>{const t=mk(300,px+24,q=>{q.font=`${px}px "LG"`;q.fillStyle='#fff';let w=-gap;for(const h of str)w+=(h==' '?px*.34:q.measureText(h).width)+gap;let u=(300-w)/2;for(const h of str){q.fillText(h,Math.round(u),px);u+=(h==' '?px*.34:q.measureText(h).width)+gap}});
  const on=(i,j)=>i>=0&&j>=0&&i<t.w&&j<t.h&&(t.d[j*t.w+i]>>>24)>110;let y0=999,y1=0;for(let j=0;j<t.h;j++)for(let i=0;i<t.w;i++)if(on(i,j)){y0=Math.min(y0,j);y1=Math.max(y1,j)}const oy=y-y0,h=y1-y0+1;
  for(let j=y0;j<=y1;j++)for(let i=0;i<t.w;i++)if(on(i,j))box(x,'#020608',i-3,oy+j-3,7,7+dp);
  for(let j=y0;j<=y1;j++)for(let i=0;i<t.w;i++)if(on(i,j))box(x,rows[4],i,oy+j+dp,1,1);
  for(let j=y0;j<=y1;j++)for(let i=0;i<t.w;i++)if(on(i,j)){const v=(j-y0)/h*4,n=Math.min(3,Math.max(0,Math.floor(v+((i+j)%2?.18:-.18))));box(x,!on(i,j-1)||!on(i-1,j)?'#ffffff':!on(i,j+1)||!on(i+1,j)?rows[5]:rows[n],i,oy+j,1,1)}};
 word('검은 수압',62,2,8,['#fbfff8','#d8fbf2','#a0ece0','#62cfc6','#0f4a4e','#2f8f8c'],5);
 word('해구',46,6,88,['#fff0d8','#ffc89a','#ff9468','#f2603e','#6a160a','#b8331c'],4);
 for(const s of[-1,1])for(let i=0;i<52;i++)box(x,i%4<2?'#e8c070':'#7a5420',150+s*(66+i),110,1,3)}
/* menu marker + hull plate backdrop */
{const mk2=mk(20,20,x=>{for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const r=i*i+j*j;if(r<=70)box(x,r>42?(i+j<-3?'#e8c070':'#9a6a28'):(i+j<-4?'#d8fff8':'#1d7a80'),10+i,10+j,1,1)}box(x,'#fff',7,7,2,2);box(x,'#ff6a52',9,10,4,2)}).c.toDataURL();
 const wl=mk(64,64,x=>{const im=x.createImageData(64,64);new Uint32Array(im.data.buffer).set(T[1]);x.putImageData(im,0,0)}).c.toDataURL();const st=document.documentElement.style;st.setProperty('--mk',`url(${mk2})`);st.setProperty('--wall',`url(${wl})`)}
/* intro: the descent */
const icrop=()=>{const r=$('intro').getBoundingClientRect(),q=r.width/Math.max(1,r.height),c=240/135;return[Math.max(0,Math.ceil((240-135*q)/2)),Math.max(0,Math.ceil((135-240/q)/2)),q>c]};
function introPlay(done){mode='intro';show('');$('touch').style.display='none';$('hud').style.visibility='hidden';const el=$('intro'),x=$('ic').getContext('2d');el.hidden=false;el.style.opacity=1;let fin=0,t0=performance.now(),pk=-1,raf=0;const bb=Array.from({length:34},()=>[R()*240,R()*135,1+(R()*2|0),.4+R()]),DUR=calm?1:6200;
 const end=()=>{if(fin)return;fin=1;cancelAnimationFrame(raf);removeEventListener('keydown',sk,true);el.removeEventListener('pointerdown',end);el.style.opacity=0;setTimeout(()=>el.hidden=true,650);done()},sk=e=>{e.preventDefault();e.stopImmediatePropagation();end()};addEventListener('keydown',sk,true);el.addEventListener('pointerdown',end);
 const fr=now=>{if(fin)return;const p=Math.min(1,(now-t0)/DUR),e=p<.85?p/.85:1,z=e*e*(3-2*e),dep=Math.round(4000*z),q=Math.floor(dep/1000);if(q!=pk){pk=q;sfx('ping')}
  for(let y=0;y<135;y++){const v=z*5.2+y/135*1.4,n=Math.floor(v),fr2=v-n,C=['#2a8a90','#1a686e','#0f484e','#083036','#041c22','#020d12','#010508'];for(let i=0;i<4;i++){const th=[.2,.7,.45,.95][(i+y*2)%4];x.fillStyle=C[Math.min(6,n+(fr2>th?1:0))];for(let u=i;u<240;u+=4)x.fillRect(u,y,1,1)}}
  for(const b of bb){b[1]-=b[3]*(1.4-e);if(b[1]<-3){b[1]=138;b[0]=R()*240}x.fillStyle='#8fd8d0';x.fillRect(b[0]|0,b[1]|0,b[2],b[2])}
  if(z>.45&&z<.93){const k=Math.sin((z-.45)/.48*Math.PI),o=Math.round((1-k)*18);x.fillStyle='#010406';x.fillRect(150+o,30,90,75);for(let j=0;j<75;j++)x.fillRect(150+o-Math.round(Math.sin(j/75*Math.PI)*34),30+j,36,1);x.fillStyle='#0c3a40';for(let j=0;j<16;j++)x.fillRect(158+o+(j*29)%78,38+(j*17)%62,2,1);x.fillStyle='#2f9a94';for(let j=0;j<9;j++)x.fillRect(176+o+j*8,88+Math.round(Math.sin(j*.9)*3),2,2);if(k>.25&&!(p*60%19<1.5)){x.fillStyle='#ffb030';x.fillRect(166+o,60,16,9);x.fillRect(163+o,62,22,5);x.fillStyle='#fff0b0';x.fillRect(168+o,62,10,5);x.fillStyle='#1a0804';x.fillRect(173+o,60,2,9)}}
  if(z>.8){const g=Math.round((1-z)/.2*50);x.fillStyle='#04090c';x.fillRect(0,118+g,240,30);for(const[u,w,h]of[[20,46,16],[70,30,24],[104,60,12],[168,26,28],[198,34,14]]){x.fillStyle='#0a1c20';x.fillRect(u,118+g-h,w,h);x.fillStyle='#1d4a4e';x.fillRect(u,118+g-h,w,1);for(let i=4;i<w-3;i+=7){x.fillStyle=(i*u)%5<2?'#ffb45c':'#0f2c30';x.fillRect(u+i,118+g-h+5,3,2)}}}
  const sx=92,sy=54+Math.round(Math.sin(now/420)*2);x.globalAlpha=.16;x.fillStyle='#fff0a0';for(let i=0;i<46;i++)x.fillRect(sx+4-(i>>2),sy+20+i,18+(i>>1),1);x.globalAlpha=1;
  const B=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(sx+a,sy+b,w,h)};B('#6a4414',4,0,20,20);B('#6a4414',1,3,26,14);B('#d8a850',5,1,18,17);B('#d8a850',2,4,24,11);B('#f0d088',6,1,14,2);B('#8a5a20',4,16,20,3);B('#3a240a',8,5,12,10);B('#8ff0e4',9,6,10,8);B('#ffffff',10,7,3,2);B('#1d7a80',9,12,10,2);B('#4a5654',26,8,5,4);B('#a9bdb6',31,(now/60|0)%2?4:7,2,(now/60|0)%2?12:6);B('#4a5654',8,20,3,3);B('#4a5654',17,20,3,3);B('#fff4c0',12,19,4,2);B('#c14a35',11,-3,5,3);
  const s=String(dep);const[icx,icy]=icrop();let a=14+icx;for(const ch of s){x.drawImage(dig(ch,'ar'),a,8+icy);a+=8}x.drawImage(ptxt('M','"G7"',8,'#c99a55'),a+2,9+icy);x.fillStyle='#c99a55';for(let i=0;i<9;i++)x.fillRect(6+icx,12+i*13+(-dep/20%13|0),i%2?3:5,1);
  if(p>=1){end();return}raf=requestAnimationFrame(fr)};fr(t0)}
/* arrow keys + enter in every text menu */
function menuFocus(id){const b=id&&$(id).querySelector('.menu button:not([hidden]):not(:disabled)');if(b)setTimeout(()=>document.hasFocus()&&b.focus({preventScroll:true}),0)}
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.menu button:not(:disabled)');if(b&&document.hasFocus())b.focus({preventScroll:true})});
addEventListener('keydown',e=>{if(!/^Arrow(Up|Down)$/.test(e.code)||REB||document.activeElement?.type=='range')return;const m=document.querySelector('.scr:not([hidden]) .menu');if(!m||mode=='play')return;const bs=[...m.querySelectorAll('button')].filter(b=>!b.hidden&&!b.disabled);if(!bs.length)return;e.preventDefault();const i=bs.indexOf(document.activeElement);bs[(i+(e.code=='ArrowDown'?1:-1)+bs.length)%bs.length].focus();sfx('drip')});
new ResizeObserver(()=>{hudSize();if(P)hudDraw()}).observe($('app'));
Promise.all(['8px "G7"','20px "G9"','24px "G11"','700 24px "G11"','40px "LG"'].map(f=>document.fonts.load(f,'체력검해구'))).then(()=>{ptc={};prev='';logoDraw();if(P)hudDraw()}).catch(()=>{});

const cam=()=>{const k=calm?0:P.shk;return{x:P.x,y:P.y,a:P.a+rnd(-1,1)*k*.025,bob:P.bob+rnd(-1,1)*k*7}};
let last=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(BCT>0)cardTick(dt);if(mode=='pause'||mode=='map')return;
 if(mode=='title'){time+=dt;for(const e of ents)if(e.E)e.ph+=calm?0:dt*.6;render({x:P.x,y:P.y,a:-PI/2+(calm?0:Math.sin(time*.3)*.05)+(W<H?.45:0),bob:W<H?-H*.24:0});return}
 if(live()){focusTick(t);if(slow>0){slow-=dt;tick(dt*.15)}else tick(dt);if(live()||mode=='dead'){render(cam());viewmodel();if(showMap&&mode!='gear')minimap();fbDraw()}hud();if(mode=='gear'){const k=JSON.stringify([INV.mat,INV.own,P.am,INV.kf]);if(k!=GMK){GMK=k;gearUI()}}}
 else if(mode=='dead'){P.dt+=dt;P.bob=-P.dt*30;render(P);hud();if(P.dt>1.3){mode='deadend';$('eh').textContent='압사';$('ep').textContent='';$('es').innerHTML=`<dt>처치</dt><dd>${stats.k} / ${stats.kt}</dd>`;$('next').textContent='다시 도전';if(HC){$('eh').textContent='탐사 종료';$('ep').textContent='';$('es').innerHTML=`<dt>도달</dt><dd>${LV[lv].n}</dd><dt>시간</dt><dd>${fmt(playT)}</dd><dt>처치</dt><dd>${stats.k}</dd>`;$('next').textContent='처음으로';store.set('ch',null);SNAP=null}show('end')}}}
function start(d){if(d&&d.ch&&!store.get('ch'))store.set('ch',d);title();hud();requestAnimationFrame(loop)}
window.claude?.hot?.snapshot?.(()=>SNAP||{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
window.__bp={wuL,wm,wuUp,press,knock,S,nooks,cutChain,gainv:()=>[sg.gain.value,mg.gain.value],bang,blindA,get FB(){return FB},trick,hzTick,get HZ(){return HZ},get RF(){return RF},emergeTick,flee,rise,get shots(){return shots},SWL,get SWK(){return SWK},larvae,mapLayout,explode,get FCL(){return FCL},get FR(){return FR},filmTick,fenced,inR,get P(){return P},get ents(){return ents},get L(){return L},get door(){return door},get block(){return block},get M(){return M},get mode(){return mode},get stats(){return stats},EN,get AR(){return AR},get HC(){return HC},finish,get cfg(){return cfg},wallQ,get WS(){return WS},steer,wideTo,wayTo,sel,fire,tspr,xAdd,xVal,xNeed,lvl,xDmg,get HPM(){return HPM},handle,levTick,pzKeep,scPlace,scBox,scBoxUse,scLamps,scSides,smState,lockedO,openBG,bossCard,capIn,capOut,capDir,capExit,fuse,canF,fuseUI,FUSE,GEAR,gids,mainUp,mainPos,bgOpen,sees,front,CRAFT,CRG,get BRM(){return BRM},get LIFT(){return LIFT},liftAdd,sinkGate,openT,pause,go,mood,unstick,boxed,scC,scOpen,get MOOD(){return MOOD},MB,music,get ac(){return ac},scTick,scUse,secN,pct,mapDone,roomDone,bossLever,wallLever,openMap,get ROOMF(){return ROOMF},valve,seals,sealN,truthGate,trueEnd,lift,enter,get VLN(){return VLN},get PGC(){return PGC},hudDraw,say,banner,set HC(v){HC=v;diff=v?2:1},furnish,fireHook,lightRoom,junction,repair,introPlay,pauseUI,get HK(){return HK},get KB(){return KB},snapshot,get CRC(){return CRC},get RBC(){return RBC},get GTC(){return GTC},get DK(){return DK},crack,shock,mirage,foe,gearUI,BAI,phase,get SEAL(){return SEAL},slam,brood,ICON,get MD(){return MD},sewTick,climb,get INV(){return INV},openGear,applyGear,gb,addGear,pop,arenaTick,newGame,ladder,restore,use,melee,get CH(){return CH},get lv(){return lv},get SNAP(){return SNAP},reload,hurtP,tick,K,LV,render,hurtE,get bfs(){return bfs}};
}
