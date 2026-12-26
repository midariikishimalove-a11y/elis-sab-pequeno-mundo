/* ROOM SCENE: replace individual material artworks or update geometry constants.
   Camera uses orthographic projection of real 3D surfaces, rendered in a lightweight canvas. */
const area=document.querySelector('#sceneArea'), viewport=document.querySelector('.viewport'), root=document.documentElement;
const canvas=document.createElement('canvas');canvas.id='roomCanvas';canvas.setAttribute('aria-label','Quarto de Elis e Sab em maquete 3D interativa');canvas.setAttribute('role','img');viewport.replaceChildren(canvas);
const ctx=canvas.getContext('2d',{alpha:true}), T={}, F=[], hitAreas=[];
let gpu=null;
function softwareRenderer(){
 const c=document.createElement('canvas');c.id='depthCanvas';c.setAttribute('aria-hidden','true');const previous=viewport.querySelector('#depthCanvas');if(previous)previous.remove();viewport.prepend(c);
 gpu=new SoftwareDepthRenderer(c);area.dataset.renderer='software-depth';return c;
}
try{
 const c=document.createElement('canvas');c.id='depthCanvas';c.setAttribute('aria-hidden','true');
 gpu=new DepthRenderer(c);viewport.prepend(c);area.dataset.renderer='webgl';
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();softwareRenderer();gpu.resize(w,h,dpr);render()});
}catch(e){try{softwareRenderer()}catch(f){area.dataset.renderer='canvas';gpu=null}}
let yaw=-34,pitch=-34,zoom=1,scale=1,w=0,h=0,dpr=1,night=false,drag=null,dragged=false;
const rad=n=>n*Math.PI/180,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), V=(x,y,z)=>[x,y,z];
let seed=42;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const rgb=c=>c;
function material(name,width,height,paint,grain=true){
  let c=document.createElement('canvas');c.width=width;c.height=height;const g=c.getContext('2d');paint(g,width,height);
  if(grain){g.save();for(let i=0;i<width*height/90;i++){g.fillStyle=rand()>.5?'rgba(255,240,220,.10)':'rgba(24,12,25,.11)';g.fillRect(rand()*width,rand()*height,1+rand()*2,1+rand()*2)}g.restore();}
  T[name]=c;return c;
}
function fill(g,w,h,color){g.fillStyle=color;g.fillRect(0,0,w,h)}
function grad(g,w,h,a,b){const t=g.createLinearGradient(0,0,w,h);t.addColorStop(0,a);t.addColorStop(1,b);fill(g,w,h,t)}
function line(g,x1,y1,x2,y2,c,l=1){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function text(g,s,x,y,size,color,font='Georgia'){g.font=size+'px '+font;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function star(g,x,y,r,col){g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;g.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}g.closePath();g.fill()}
function grainWood(g,w,h,base,edge){fill(g,w,h,base);for(let i=0;i<90;i++){let y=rand()*h;line(g,0,y,w,y+(rand()-.5)*3,rand()>.5?'#c99c7d24':'#321e2a22')}g.strokeStyle=edge;g.lineWidth=3;g.strokeRect(1,1,w-2,h-2)}
material('floor',1104,748,(g,w,h)=>{
 fill(g,w,h,'#a37b53');const colors=['#bd936a','#cba781','#b78d66','#d1ad85','#c19b74','#b38b66'];
 for(let z=0;z<h;z+=46){
  let x=-Math.floor(rand()*130);
  while(x<w){
   let len=150+Math.floor(rand()*130),c=colors[Math.floor(rand()*colors.length)];
   g.fillStyle=c;g.fillRect(x+1,z+1,len-1,44);
   for(let j=0;j<19;j++){let y=z+3+rand()*40;line(g,x+3,y,x+len-3,y+Math.sin(j)*1.7,rand()>.5?'#593d2922':'#fdf1c529',.8)}
   line(g,x+2,z+2,x+len-3,z+2,'#f4d9a96b',1);
   if(rand()>.7){let k=x+len*.62,ky=z+23;g.strokeStyle='#79523544';g.beginPath();g.ellipse(k,ky,14,3,.04,0,Math.PI*2);g.stroke();}
   x+=len;
  }
 }
},false);
material('cardboard',360,36,(g,w,h)=>{fill(g,w,h,'#b28f6d');for(let y=2;y<h;y+=6){line(g,0,y,w,y,'#ead7b6',1.2);line(g,0,y+2,w,y+2,'#896744',1)}for(let x=0;x<w;x+=5)line(g,x,0,x+2,h,'#94704d28',.7)},false);
function paperWall(g,w,h,a,b){
 grad(g,w,h,a,b);for(let i=0;i<w*h/48;i++){
  const x=rand()*w,y=rand()*h;g.fillStyle=rand()>.5?'#ffffff18':'#5a423c0b';g.fillRect(x,y,1+rand()*2,.6+rand());
 }
 let corner=g.createLinearGradient(0,0,w,0);corner.addColorStop(0,'#5b3f3019');corner.addColorStop(.13,'#5b3f3000');corner.addColorStop(1,'#5b3f3000');fill(g,w,h,corner);
}
material('back',1104,612,(g,w,h)=>paperWall(g,w,h,'#f5eadc','#e3d5cb'),false);
material('left',724,612,(g,w,h)=>paperWall(g,w,h,'#eee4e0','#dccdca'),false);
material('wood',256,96,(g,w,h)=>grainWood(g,w,h,'#77513f','#50332f'));
material('bedwood',300,60,(g,w,h)=>{grainWood(g,w,h,'#a39391','#786967');for(let x=0;x<w;x+=75)line(g,x,0,x,h,'#91817a',1)});
material('mattress',256,128,(g,w,h)=>{grad(g,w,h,'#efebe4','#c7c2c4');g.strokeStyle='#eed4c6';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6)});
material('blanket',301,193,(g,w,h)=>{grad(g,w,h,'#a76087','#713554');for(let x=-h;x<w;x+=28){line(g,x,0,x+h,h,'#dfb0be36');line(g,x+h,0,x,h,'#e9b9c42a')}for(let y=24;y<h;y+=50)for(let x=24;x<w;x+=55)star(g,x,y,7,'#c081a18a');g.strokeStyle='#d191aa88';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10)});
material('blanketSide',240,40,(g,w,h)=>{grad(g,w,h,'#9f597c','#65334d');for(let x=0;x<w;x+=13)line(g,x,0,x+2,h,'#321c3555',2);line(g,0,h-3,w,h-3,'#4e2a43',4)});
for(const [name,a,b] of [['pillow','#63415e','#352437'],['pillowP','#b6788b','#744354']])material(name,128,64,(g,w,h)=>{grad(g,w,h,a,b);g.strokeStyle='#dbb3bd65';g.lineWidth=2;g.strokeRect(5,5,w-10,h-10);g.strokeStyle='#38203455';g.strokeRect(8,8,w-16,h-16)});
function gridFabric(g,w,h,step=24){
 grad(g,w,h,'#f2eeed','#d2ced4');
 for(let x=0;x<w;x+=step){g.beginPath();g.moveTo(x,0);for(let y=0;y<=h;y+=8)g.lineTo(x+1.8*Math.sin(y/23+x*.2),y);g.strokeStyle='#77717c';g.lineWidth=1.4;g.stroke()}
 for(let y=0;y<h;y+=step){g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=8)g.lineTo(x,y+1.3*Math.sin(x/27+y*.24));g.strokeStyle='#77717c';g.lineWidth=1.4;g.stroke()}
 for(let i=0;i<22;i++){let x=rand()*w;line(g,x,0,x+4*Math.sin(i),h,'#ffffff14',2)}
}
material('gridQuilt',398,310,(g,w,h)=>gridFabric(g,w,h,26));
material('gridSide',400,26,(g,w,h)=>{gridFabric(g,w,h,26);let a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#ffffff20');a.addColorStop(1,'#53495655');fill(g,w,h,a)});
material('gridPillow',160,80,(g,w,h)=>{gridFabric(g,w,h,21);g.strokeStyle='#26303d50';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)});
material('lilacPillow',120,72,(g,w,h)=>{grad(g,w,h,'#d8cfe1','#9e8da8');g.strokeStyle='#938197aa';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)});
material('rosePillow',100,70,(g,w,h)=>{grad(g,w,h,'#e9c5cf','#b886a1');g.strokeStyle='#9e698b70';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)});
function knitTexture(g,w,h){
 fill(g,w,h,'#a77c83');g.lineCap='round';g.lineJoin='round';
 for(let row=-1;row<h/15+1;row++)for(let col=-1;col<w/17+1;col++){
  let x=col*17+(row%2)*8.5+1.2*Math.sin(row*.8+col),y=row*15+1.1*Math.sin(col*.85),k=(col+row)%2;
  g.beginPath();g.moveTo(x-3,y-6);g.bezierCurveTo(x+11,y-6,x+13,y+9,x+3,y+12);g.strokeStyle='#99747e';g.lineWidth=10;g.stroke();
  g.beginPath();g.moveTo(x-3,y-7);g.bezierCurveTo(x+10,y-6,x+12,y+7,x+3,y+10);g.strokeStyle=k?'#d9acb5':'#e1b8c0';g.lineWidth=8;g.stroke();
  g.beginPath();g.moveTo(x-3,y-9);g.bezierCurveTo(x+8,y-8,x+9,y+5,x+2,y+8);g.strokeStyle='#f0d2d2aa';g.lineWidth=2;g.stroke();
 }
}
material('knit',145,198,knitTexture);
material('knitSide',145,22,knitTexture);
material('laptopTop',100,65,(g,w,h)=>{grad(g,w,h,'#53565d','#292c32');g.strokeStyle='#b9b0b7';g.lineWidth=1.5;g.strokeRect(2,2,w-4,h-4);for(let i=0;i<18;i++){let x=8+rand()*(w-16),y=8+rand()*(h-16);g.fillStyle=['#f9cdc8','#d6cada','#f0dfb0','#dce5d2'][i%4];g.beginPath();g.arc(x,y,3+rand()*3,0,Math.PI*2);g.fill();if(i%3===0)star(g,x,y,3,'#77566a');else if(i%3===1)text(g,'♥',x,y,6,'#9b5c81')}});
material('laptopEdge',100,7,(g,w,h)=>grad(g,w,h,'#73757a','#343337'));
material('rug',320,106,(g,w,h)=>{fill(g,w,h,'#a47187');for(let x=0;x<w;x+=4)line(g,x,0,x,h,'#d29aa23a');for(let p=4;p<12;p+=4){g.strokeStyle='#e5b7c4a6';g.strokeRect(p,p,w-2*p,h-2*p)}text(g,'◇  ♡  ◇',w/2,h/2,40,'#d9a6ad88')});
material('window',116,165,(g,w,h)=>{let sky=g.createLinearGradient(0,0,0,h);['#3c3d61','#7a8298','#e4b6ab','#db967e'].forEach((c,i)=>sky.addColorStop(i/3,c));fill(g,w,h,sky);g.fillStyle='#ffe9c1';g.beginPath();g.arc(57,27,13,0,Math.PI*2);g.fill();for(let i=0;i<8;i++){let x=rand()*w,y=52+rand()*75;g.globalAlpha=.45;g.fillStyle='#f2d8c8';g.beginPath();g.ellipse(x,y,28+rand()*20,6+rand()*6,-.04,0,Math.PI*2);g.fill()}g.globalAlpha=1;g.fillStyle='#5c465e';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=22)g.lineTo(x,h-12-rand()*22);g.lineTo(w,h);g.fill();g.strokeStyle='#583d3d';g.lineWidth=7;g.strokeRect(3,3,w-6,h-6);line(g,w/2,0,w/2,h,'#5d4141',5);line(g,0,h/2,w,h/2,'#5d4141',4)});
material('curtain',64,184,(g,w,h)=>{for(let x=0;x<w;x++){const k=.5+.5*Math.cos(x/64*6*Math.PI);g.fillStyle=`rgb(${30+k*40},${25+k*30},${40+k*34})`;g.fillRect(x,0,1,h)}for(let x=5;x<w;x+=15)line(g,x,2,x+2,h-4,'#9d7f9a48',1)});
material('posterMoon',120,94,(g,w,h)=>{fill(g,w,h,'#c6a2a0');g.fillStyle='#412c46';g.fillRect(6,6,w-12,h-12);g.fillStyle='#e6c3a4';g.beginPath();g.arc(60,47,26,0,Math.PI*2);g.fill();g.fillStyle='#412c46';g.beginPath();g.arc(70,38,24,0,Math.PI*2);g.fill();star(g,84,60,7,'#f2c8ae');star(g,32,21,4,'#f1c8a5')});
material('posterStar',82,109,(g,w,h)=>{fill(g,w,h,'#b68d8f');g.fillStyle='#3a2945';g.fillRect(5,5,w-10,h-10);for(let i=0;i<10;i++)star(g,12+rand()*(w-24),12+rand()*(h-24),2+rand()*4,'#d0afc6');text(g,'✦',w/2,h/2,43,'#deb5c9')});
material('memo',114,45,(g,w,h)=>{fill(g,w,h,'#ddb8bd');text(g,'Elis & Sab',w/2,15,15,'#6d3b54');text(g,'♡',w/2,32,22,'#8c4a64')});
material('memo2',65,43,(g,w,h)=>{fill(g,w,h,'#d8bda8');text(g,'you & me',w/2,14,12,'#704453');text(g,'♡',w/2,31,20,'#9b6273')});
material('drawer',98,25,(g,w,h)=>{grainWood(g,w,h,'#aa805e','#624339');g.strokeStyle='#c3956b88';g.strokeRect(3,3,w-6,h-6);g.fillStyle='#503332';g.fillRect(w/2-11,h/2-2,22,4)});
material('book',50,30,(g,w,h)=>{grad(g,w,h,'#793b55','#46253f');line(g,4,4,4,h-4,'#bb9170',2);line(g,w-5,4,w-5,h-4,'#bb9170',2)});
material('book2',50,30,(g,w,h)=>grad(g,w,h,'#756279','#3c314a'));
material('book3',50,30,(g,w,h)=>grad(g,w,h,'#c69b78','#725346'));
material('lamp',48,43,(g,w,h)=>{g.beginPath();g.moveTo(13,0);g.lineTo(35,0);g.lineTo(48,43);g.lineTo(0,43);g.closePath();g.clip();grad(g,w,h,'#fbe2b2','#bd8161');for(let x=10;x<w;x+=7)line(g,w/2,0,x,h,'#f6dfdf4d',1)},false);
material('shade',48,43,(g,w,h)=>{grad(g,w,h,'#f6d9d7','#bd8a97');for(let x=0;x<w;x+=7)line(g,x,0,x,h,'#f6dfdf4d',1)});
material('metal',80,60,(g,w,h)=>grad(g,w,h,'#c3b5c3','#7c6e85'));
material('laptop',83,46,(g,w,h)=>{grad(g,w,h,'#bfaec0','#96859b');g.strokeStyle='#74637c';g.strokeRect(1,1,w-2,h-2);text(g,'♡',w/2,h/2,20,'#69546e')});
material('screen',83,46,(g,w,h)=>{fill(g,w,h,'#2e263c');g.fillStyle='#6b506c';g.fillRect(4,4,w-8,h-8);text(g,'♡',w/2,h/2,18,'#e3b3c3')});
material('heart',40,38,(g,w,h)=>{text(g,'♥',w/2,h/2,28,'#e8a0b0')},false);
material('bulb',14,14,(g,w,h)=>{let a=g.createRadialGradient(7,7,0,7,7,7);a.addColorStop(0,'#fff3c8');a.addColorStop(.35,'#ffd08a');a.addColorStop(1,'#ffbc6c00');fill(g,w,h,a)},false);
// Handcrafted miniature materials: ivory board, wood, linen, wool and little paper props.
material('whiteBoard',180,70,(g,w,h)=>{paperWall(g,w,h,'#f7eade','#d6beb2');g.strokeStyle='#9c796b55';g.lineWidth=1.5;g.strokeRect(1,1,w-2,h-2)},false);
material('oak',256,112,(g,w,h)=>{grainWood(g,w,h,'#c39a72','#936c50');for(let j=0;j<20;j++){let y=rand()*h;line(g,4,y,w-4,y+Math.sin(j)*2,'#754d3330',1)}},false);
material('oakTop',240,120,(g,w,h)=>{grainWood(g,w,h,'#d2af86','#a87e58');for(let j=0;j<30;j++){let y=rand()*h;line(g,0,y,w,y+Math.cos(j)*2,'#a2734e30',.7)}},false);
material('drawerCream',100,31,(g,w,h)=>{grad(g,w,h,'#f0dfcf','#d7bbaa');g.strokeStyle='#a68a7955';g.lineWidth=1.4;g.strokeRect(1,1,w-2,h-2);g.fillStyle='#896354';g.beginPath();g.arc(w/2,h/2,3.4,0,Math.PI*2);g.fill();g.fillStyle='#cfb19a';g.beginPath();g.arc(w/2-.7,h/2-1,1.1,0,Math.PI*2);g.fill()},false);
material('linen',400,430,(g,w,h)=>{
 grad(g,w,h,'#f5efe5','#ded6ce');
 for(let i=0;i<w*h/7;i++){g.fillStyle=rand()>.5?'#ffffff28':'#8a7b6a10';g.fillRect(rand()*w,rand()*h,1.4,.7)}
 const step=30;for(let x=0;x<w;x+=step)line(g,x,0,x+1,h,'#8e7b8138',1);for(let y=0;y<h;y+=step)line(g,0,y,w,y+1,'#8e7b8138',1);
 g.strokeStyle='#ffffff85';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8)
},false);
material('linenSide',220,25,(g,w,h)=>{grad(g,w,h,'#f2e9de','#c0afa6');for(let x=0;x<w;x+=16)line(g,x,0,x,h,'#9280753b',1);line(g,0,3,w,3,'#fff5e9aa',1.5)},false);
material('plaid',420,290,(g,w,h)=>{
 fill(g,w,h,'#a77589');for(let x=0;x<w;x+=62){g.fillStyle='#70495f77';g.fillRect(x,0,29,h);g.fillStyle='#dfb6b87b';g.fillRect(x+34,0,7,h)}
 for(let y=0;y<h;y+=62){g.fillStyle='#6d4a626b';g.fillRect(0,y,w,29);g.fillStyle='#f7e0d57a';g.fillRect(0,y+34,w,6)}
 for(let i=0;i<w*h/7;i++){g.fillStyle=rand()>.5?'#fff6eb23':'#582a461b';g.fillRect(rand()*w,rand()*h,.9,1.6)}
 let sh=g.createLinearGradient(0,0,w,0);sh.addColorStop(0,'#3e243328');sh.addColorStop(.14,'#fff3e82c');sh.addColorStop(.36,'#3e243311');sh.addColorStop(.67,'#ffffff16');sh.addColorStop(1,'#38233329');fill(g,w,h,sh);
 g.strokeStyle='#f3d0cd99';g.lineWidth=3;g.strokeRect(5,5,w-10,h-10);
},false);
material('plaidDrop',420,110,(g,w,h)=>{fill(g,w,h,'#ad7d90');for(let x=0;x<w;x+=62){g.fillStyle='#69475e80';g.fillRect(x,0,29,h);g.fillStyle='#ecc9c580';g.fillRect(x+34,0,7,h)}for(let y=0;y<h;y+=62){g.fillStyle='#75526177';g.fillRect(0,y,w,23)}let sh=g.createLinearGradient(0,0,0,h);sh.addColorStop(0,'#fff0de16');sh.addColorStop(1,'#3a263549');fill(g,w,h,sh);line(g,0,h-4,w,h-4,'#f2d0ceaa',2)},false);
material('rugOval',420,300,(g,w,h)=>{
 g.beginPath();g.ellipse(w/2,h/2,w/2-3,h/2-3,0,0,Math.PI*2);g.clip();fill(g,w,h,'#e4c9bb');
 for(let i=0;i<w*h/2;i++){let x=rand()*w,y=rand()*h;g.fillStyle=['#f9e8d5a0','#b78f866b','#fff5e77b','#ccaaa3a0'][Math.floor(rand()*4)];g.fillRect(x,y,1+rand()*2,1+rand()*2)}
 for(let k of [13,20,28]){g.beginPath();g.ellipse(w/2,h/2,w/2-k,h/2-k*.74,0,0,Math.PI*2);g.strokeStyle=k===20?'#a5758380':'#f6e5d5bb';g.lineWidth=k===20?4:3;g.stroke()}
 text(g,'♡',w/2,h/2,70,'#bd8492b0');
},false);
material('contact',256,256,(g,w,h)=>{const q=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);q.addColorStop(0,'#3a292a90');q.addColorStop(.62,'#4b342d5b');q.addColorStop(1,'#4b342d00');fill(g,w,h,q)},false);
material('wallLight',100,100,(g,w,h)=>{const q=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);q.addColorStop(0,'#fff7d0b9');q.addColorStop(.2,'#ffeaa060');q.addColorStop(.65,'#ffd57b20');q.addColorStop(1,'#ffd57b00');fill(g,w,h,q);g.fillStyle='#fff8dd';g.beginPath();g.arc(w/2,h/2,6,0,Math.PI*2);g.fill()},false);
function wireTexture(w,h){return (g,ww,hh)=>{g.strokeStyle='#7c665a';g.lineWidth=2.5;g.beginPath();for(let i=0;i<=w;i+=2){let y=5+19*Math.sin(Math.PI*2*i/w*1.4)**2;i===0?g.moveTo(i,y):g.lineTo(i,y)}g.stroke();for(let i=15;i<w;i+=36){let y=5+19*Math.sin(Math.PI*2*i/w*1.4)**2;line(g,i,y,i,y+8,'#88745f',1.5);g.fillStyle='#fff6dd';g.beginPath();g.ellipse(i,y+10,3.4,5,0,0,Math.PI*2);g.fill();g.strokeStyle='#a69470';g.lineWidth=.9;g.stroke()}}}
material('wireBack',552,38,wireTexture(552,38),false);
material('wireLeft',362,38,wireTexture(362,38),false);
material('record',104,104,(g,w,h)=>{g.beginPath();g.arc(w/2,h/2,w/2-1,0,Math.PI*2);g.fillStyle='#3a303c';g.fill();for(let r=11;r<51;r+=4){g.beginPath();g.arc(w/2,h/2,r,0,Math.PI*2);g.strokeStyle='#7b6c794d';g.lineWidth=1;g.stroke()}g.fillStyle='#b9879b';g.beginPath();g.arc(w/2,h/2,13,0,Math.PI*2);g.fill();g.fillStyle='#f0d7cb';g.beginPath();g.arc(w/2,h/2,2,0,Math.PI*2);g.fill()},false);
material('laptopKeys',140,90,(g,w,h)=>{grad(g,w,h,'#b9aeb4','#7a707a');g.fillStyle='#574f5a';for(let y=8;y<53;y+=8)for(let x=9;x<w-6;x+=9)g.fillRect(x,y,6,5);g.strokeStyle='#655d68';g.strokeRect(47,62,46,18)},false);
material('laptopScreen',140,92,(g,w,h)=>{fill(g,w,h,'#40323f');g.fillStyle='#eadadd';g.fillRect(5,5,w-10,h-10);g.fillStyle='#b6849d';g.fillRect(5,5,w-10,12);for(let y=27;y<75;y+=9)line(g,13,y,w-18-(y%4)*10,y,'#99738288',2);text(g,'♡',w-20,12,12,'#f8e4df')},false);
material('plantLeaf',40,80,(g,w,h)=>{g.beginPath();g.moveTo(w/2,h);g.quadraticCurveTo(-6,h*.29,w/2,2);g.quadraticCurveTo(w+6,h*.27,w/2,h);g.closePath();let q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#829765');q.addColorStop(1,'#3f6b53');g.fillStyle=q;g.fill();line(g,w/2,7,w/2,h-4,'#d3d4a052',1.4)},false);
material('pot',64,48,(g,w,h)=>{grad(g,w,h,'#c78572','#9a574e');for(let x=8;x<w;x+=14)line(g,x,3,x,h-4,'#ecb7a343',1);line(g,0,4,w,4,'#e2b49b',3)},false);
material('plantSoil',45,45,(g,w,h)=>{fill(g,w,h,'#5e4737');for(let i=0;i<120;i++){g.fillStyle=rand()>.5?'#81634e':'#4a382c';g.fillRect(rand()*w,rand()*h,2,1)}},false);
material('paperNote',90,64,(g,w,h)=>{fill(g,w,h,'#f8ebd8');for(let y=15;y<h-6;y+=8)line(g,8,y,w-9,y,'#a58c9a8c',.8);text(g,'♡',w-16,10,12,'#ab6d8b');g.strokeStyle='#d0aa9b';g.strokeRect(0,0,w,h)},false);
material('mug',52,52,(g,w,h)=>{grad(g,w,h,'#dba7b6','#ac7895');text(g,'♡',w/2,h/2,21,'#f4e2e3');line(g,0,3,w,3,'#f5d7d9',2)},false);
material('mugTop',52,52,(g,w,h)=>{fill(g,w,h,'#eed2d8');g.fillStyle='#755044';g.beginPath();g.arc(w/2,h/2,w*.38,0,Math.PI*2);g.fill()},false);
material('chairCushion',96,90,(g,w,h)=>{grad(g,w,h,'#cfafba','#aa839b');for(let i=0;i<500;i++){g.fillStyle=rand()>.5?'#ffffff24':'#6b465726';g.fillRect(rand()*w,rand()*h,1,1)}g.strokeStyle='#f0dbdc80';g.strokeRect(4,4,w-8,h-8)},false);
const dollImg=new Image();dollImg.onload=()=>{
 const c=document.createElement('canvas'),pad=13;c.width=dollImg.naturalWidth+pad*2;c.height=dollImg.naturalHeight+pad*2;
 const g=c.getContext('2d');g.shadowColor='#3f302c77';g.shadowBlur=7;g.shadowOffsetX=2;g.shadowOffsetY=3;
 g.drawImage(dollImg,pad,pad);g.shadowColor='transparent';g.globalCompositeOperation='source-in';g.fillStyle='#fcf0df';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';
 // An ivory paper silhouette, akin to a hand-cut border, beneath the original image.
 const mask=document.createElement('canvas');mask.width=c.width;mask.height=c.height;const m=mask.getContext('2d');m.drawImage(dollImg,pad,pad);m.globalCompositeOperation='source-in';m.fillStyle='#fcf1e3';m.fillRect(0,0,mask.width,mask.height);
 for(let a=0;a<Math.PI*2;a+=Math.PI/8)g.drawImage(mask,Math.cos(a)*7,Math.sin(a)*7);
 g.drawImage(dollImg,pad,pad);if(!T.dolls)T.dolls=c;render()
};dollImg.src=roomAsset('assets/seated-dolls.webp');
function face(points,normal,tex,group=2,id='',shade=1){F.push({points,normal,tex,group,id,shade})}
function surface(x,y,z,w,h,tex,group=2,id='',kind='front',tilt=0){
 let p,normal;
 if(kind==='left'){p=[V(x,y-h/2,z+w/2),V(x,y-h/2,z-w/2),V(x,y+h/2,z-w/2),V(x,y+h/2,z+w/2)];normal=V(1,0,0)}
 else if(kind==='top'){p=[V(x-w/2,y,z-h/2),V(x+w/2,y,z-h/2),V(x+w/2,y,z+h/2),V(x-w/2,y,z+h/2)];normal=V(0,-1,0)}
 else{let dy=h/2*Math.cos(rad(tilt)),dz=h/2*Math.sin(rad(tilt));p=[V(x-w/2,y-dy,z-dz),V(x+w/2,y-dy,z-dz),V(x+w/2,y+dy,z+dz),V(x-w/2,y+dy,z+dz)];normal=V(0,-Math.sin(rad(tilt)),Math.cos(rad(tilt)))}
 face(p,normal,tex,group,id,1)
}
function box(x,y,z,w,h,d,side,top=side,group=2){
 const l=x-w/2,r=x+w/2,u=y-h/2,b=y+h/2,k=z-d/2,f=z+d/2;
 face([V(l,u,f),V(r,u,f),V(r,b,f),V(l,b,f)],V(0,0,1),side,group,'',.91);
 face([V(r,u,f),V(r,u,k),V(r,b,k),V(r,b,f)],V(1,0,0),side,group,'',.77);
 face([V(l,u,k),V(r,u,k),V(r,u,f),V(l,u,f)],V(0,-1,0),top,group,'',1);
 face([V(r,u,k),V(l,u,k),V(l,b,k),V(r,b,k)],V(0,0,-1),side,group,'',.7);
 face([V(l,u,k),V(l,u,f),V(l,b,f),V(l,b,k)],V(-1,0,0),side,group,'',.8);
}
applyCharacterTheme();
// The view changes with the actual solar position in Barra Mansa, independent of the lamp switch.
const skyColors={
 night:['#17152f','#352b53','#665678','#74526b','#42334e'],
 dawn:['#3b4169','#746b98','#c49bab','#f4b8a0','#67546e'],
 sunrise:['#6d90b6','#a7bfd2','#f4d5b6','#f4b28b','#778a83'],
 day:['#609dd1','#92c4e5','#c6dfeb','#e2ece7','#698f83'],
 sunset:['#555488','#b577a0','#f3b49f','#e58f79','#68546b'],
 dusk:['#2c3058','#655482','#ad7997','#d18c9b','#4e405c']
};
for(const [key,c] of Object.entries(skyColors)){
 material('sky-'+key,232,330,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h);c.slice(0,4).forEach((v,i)=>a.addColorStop(i/3,v));fill(g,w,h,a);
  const dark=key==='night'||key==='dawn'||key==='dusk';
  if(dark){for(let i=0;i<(key==='night'?19:5);i++){const x=13+(i*59+23)%206,y=15+(i*37+8)%155;star(g,x,y,i%4===0?2.5:1.5,'#f5e5dfb0')}}
  if(key==='night'){g.fillStyle='#f6e5ed';g.beginPath();g.arc(151,56,23,0,Math.PI*2);g.fill()}
  else if(key==='day'||key==='sunrise'||key==='sunset'){
   const x=key==='sunrise'?43:key==='sunset'?180:159,y=key==='day'?53:193;
   g.fillStyle=key==='day'?'#fff6c7':'#ffdfaa';g.beginPath();g.arc(x,y,24,0,Math.PI*2);g.fill();
  }
  for(let i=0;i<5;i++){g.fillStyle=dark?'#e5d3ee27':'#ffffff76';g.beginPath();g.ellipse(26+(i*71)%245,88+i*28,43+(i%3)*13,8+i%3*4,-.036,0,Math.PI*2);g.fill()}
  g.fillStyle=c[4];g.beginPath();g.moveTo(0,h);[.86,.77,.84,.73,.79,.74,.85,.80,.90].forEach((y,i)=>g.lineTo(i*w/8,h*y));g.lineTo(w,h);g.fill();
  g.fillStyle=dark?'#2f2c45':'#526e68';g.beginPath();g.moveTo(0,h);[.93,.89,.91,.84,.91,.88,.93,.86,.94].forEach((y,i)=>g.lineTo(i*w/8,h*y));g.lineTo(w,h);g.fill();
  g.strokeStyle='#392c43';g.lineWidth=14;g.strokeRect(7,7,w-14,h-14);line(g,w/2,0,w/2,h,'#4f3748',10);line(g,0,h/2,w,h/2,'#4f3748',8);
 },false);
}
let routineState=RoomRoutine.at();
T.window=T['sky-'+routineState.sky];
// Drawers are actual moving miniature trays, not hotspots detached from the geometry.
const drawerModels=[],drawerContents=[
 {title:'Um bilhete de amor',icon:'♥',message:'Em qualquer universo, eu escolheria você.'},
 {title:'Uma lembrança',icon:'♡',message:'A nossa casinha, um lugar pequeno cheio de amor.'},
 {title:'Vale uma partida',icon:'✦',message:'Uma partida no Nintendo 64 ou no PS2, só nós duas.'},
 {title:'Vale uma noite de HQs',icon:'♡',message:'Um capítulo, um abraço e mais um capítulo.'},
 {title:'Um segredo',icon:'♥',message:'Meu lugar favorito no mundo é do seu lado.'}
];
material('drawerSlot',92,33,(g,w,h)=>{fill(g,w,h,'#211721');g.strokeStyle='#43303d';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4)},false);
material('drawerTray',128,60,(g,w,h)=>{grad(g,w,h,'#503b4e','#3b2b37');g.strokeStyle='#c394a24d';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4)},false);
for(let i=0;i<5;i++)material('drawerNote'+i,88,54,(g,w,h)=>{fill(g,w,h, ['#f4ddcb','#e6c9dc','#d5bddf','#ead5cf','#f4c8d4'][i]);g.strokeStyle='#806078';g.lineWidth=1.6;g.strokeRect(3,3,w-6,h-6);line(g,9,8,w/2,h/2,'#96788c',1.5);line(g,w-9,8,w/2,h/2,'#96788c',1.5);text(g,drawerContents[i].icon,w/2,h/2+5,20,'#a64f72')},false);
function addDrawer(index,x,y,z,dw,dh){
 surface(x,y,z-.4,dw,dh,'drawerSlot',3);
 const start=F.length,depth=20;
 box(x,y,z-depth/2-.3,dw-2,dh-2,depth,'drawerTray','drawerTray',3);
 surface(x,y,z,dw,dh,'drawerCream',3,'drawer-'+index);
 surface(x,y-dh/2+.4,z-depth/2,dw*.55,depth*.65,'drawerNote'+index,3,'drawer-note-'+index,'top');
 const faces=F.slice(start),base=faces.map(f=>f.points.map(p=>p.slice()));
 drawerModels.push({index,faces,base,value:0,target:0,note:faces.at(-1)});
}
function setDrawerPosition(m,n){m.value=n;for(let i=0;i<m.faces.length;i++)m.faces[i].points=m.base[i].map(p=>V(p[0],p[1],p[2]+n*24));m.note.hidden=n<.52;}

// The model is a small physical paper-and-wood diorama, not a full-size room.
box(0,151,0,552,12,374,'cardboard','floor',0);
box(0,-8,-181,552,306,12,'cardboard','whiteBoard',0);
surface(0,-8,-174,552,306,'back',0);
box(-270,-8,0,12,306,362,'cardboard','whiteBoard',0);
surface(-263,-8,0,362,306,'left',0,'','left');
// Narrow base trim and exposed craft-board edging.
box(2,141,-171,530,8,5,'whiteBoard','whiteBoard',1);
box(-260,141,0,5,8,345,'whiteBoard','whiteBoard',1);
surface(-143,144.5,-43,273,284,'contact',1,'','top');
surface(180,144.4,-105,190,115,'contact',1,'','top');
surface(-231,144.3,123,75,132,'contact',1,'','top');
surface(40,144.15,91,205,133,'contact',1,'','top');
surface(40,143.8,86,194,121,'rugOval',1,'','top');
// A smaller paper window with fabric curtains and a miniature wooden sill.
surface(191,-55,-172.5,135,147,'window',1);
box(191,21,-165,146,5,17,'oak','oakTop',1);
box(191,-132,-162,162,5,6,'oak','oakTop',1);
surface(115,-57,-158,27,155,'curtain',1);surface(267,-57,-158,25,155,'curtain',1);
// Hand-cut fairy light strings; each lamp on the cord is a glowing paper dot.
surface(0,-141,-170,552,38,'wireBack',1);
surface(-258,-141,0,362,38,'wireLeft',1,'','left');
for(let i=15;i<552;i+=36){let y=-160+5+19*Math.sin(Math.PI*2*i/552*1.4)**2+10;surface(i-276,y,-168.8,35,35,'wallLight',2,'bulb')}
for(let i=15;i<362;i+=36){let y=-160+5+19*Math.sin(Math.PI*2*i/362*1.4)**2+10;surface(-256,y,181-i,35,35,'wallLight',2,'bulb','left')}
// Personalized paper posters: each uses its own geometry, original aspect ratio and artwork.
function paperPoster(p){
 const theta=rad(p.tilt),c=Math.cos(theta),s=Math.sin(theta);
 const corners=(w,h,shadow=false)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([u,v])=>{
  const uu=u*c-v*s,vv=u*s+v*c;
  return p.wall==='left'?V(shadow?-261.9:-261,p.y+vv+(shadow?1.1:0),p.center-uu):V(p.center+uu,p.y+vv+(shadow?1.1:0),shadow?-173.4:-172.8);
 });
 const normal=p.wall==='left'?V(1,0,0):V(0,0,1);face(corners(p.w+1.8,p.h+1.8,true),normal,'posterPaper',1,'',.9);face(corners(p.w,p.h),normal,'poster-'+p.key,1,'',1);
}
POSTERS.forEach(paperPoster);
const rounded=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};

// A tiny hanging burgundy electric guitar in the free strip beside the window.
material('guitar',110,320,(g,w,h)=>{
 const body=g.createLinearGradient(18,130,97,294);body.addColorStop(0,'#c6849c');body.addColorStop(.32,'#a84868');body.addColorStop(1,'#552539');
 g.save();g.shadowColor='#36212a80';g.shadowOffsetX=2;g.shadowOffsetY=4;g.shadowBlur=3;
 g.fillStyle=body;g.beginPath();g.moveTo(43,146);g.bezierCurveTo(28,137,26,121,17,126);g.bezierCurveTo(6,133,9,165,23,181);g.bezierCurveTo(26,190,16,198,9,214);g.bezierCurveTo(-5,252,15,288,42,294);g.bezierCurveTo(78,304,106,282,101,246);g.bezierCurveTo(99,222,83,210,86,193);g.bezierCurveTo(95,178,101,151,90,146);g.bezierCurveTo(82,141,74,164,68,165);g.lineTo(67,146);g.closePath();g.fill();
 g.strokeStyle='#4c2d3d';g.lineWidth=3;g.stroke();g.restore();
 g.fillStyle='#655049';g.fillRect(43,37,23,151);g.fillStyle='#c7a077';g.fillRect(46,38,17,147);
 g.fillStyle='#b88967';g.beginPath();g.moveTo(43,44);g.lineTo(40,12);g.quadraticCurveTo(42,4,53,9);g.lineTo(75,3);g.lineTo(79,31);g.lineTo(65,44);g.closePath();g.fill();
 for(let y=13;y<35;y+=9){rounded(g,34,y,9,5,2,'#c3bbc1');rounded(g,76,y-3,8,5,2,'#c3bbc1')}
 for(let y=42;y<183;y+=10)line(g,46,y,63,y,'#e7d4c9',1.3);
 g.fillStyle='#eee3cf';g.beginPath();g.moveTo(63,183);g.bezierCurveTo(82,180,92,211,85,237);g.lineTo(67,256);g.lineTo(47,238);g.lineTo(35,207);g.closePath();g.fill();
 for(let y of [190,211,232])rounded(g,39,y,31,8,2,'#e2d9d1');
 rounded(g,39,249,31,11,2,'#a8a4ab');for(let i=0;i<6;i++)line(g,48+i*2.6,12,42+i*4.7,255,'#eeebdf',.75);
 dot(g,77,266,4,'#c3b6ad');dot(g,86,250,4,'#c3b6ad');
},false);
box(81,-105,-168,12,5,5,'oak','oakTop',2);
surface(81,-52,-167.1,34,108,'guitar',2);
surface(81,-51,-168.5,34,108,'guitar',2);

// Preload in one batch, to avoid a redraw for every incoming poster.
Promise.allSettled(POSTERS.map(p=>new Promise((resolve,reject)=>{
 const image=new Image();image.onload=()=>{T['poster-'+p.key]=image;resolve(p.key)};
 image.onerror=()=>reject(p.key);image.src=roomAsset('assets/posters/'+p.key+'.webp');
}))).then(results=>{area.dataset.postersLoaded=String(results.filter(r=>r.status==='fulfilled').length);render()});
// Small double bed, side table, and soft sewn miniature bedding.
box(-145,130,-50,224,25,228,'oak','oakTop',2);
for(const x of [-239,-51])for(const z of [-148,51])box(x,140,z,15,9,14,'oak','oak',2);
box(-145,108,-50,220,22,225,'linenSide','linen',2);
box(-145,94,-50,225,9,229,'linenSide','linen',2);
box(-145,82,-160,224,50,8,'oak','oakTop',2);
function cushion(x,y,z,w,h,d,tex){
 const t=y-h/2,b=y+h/2,l=x-w/2,r=x+w/2,k=z-d/2,f=z+d/2,a=Math.min(7,h/2);
 face([V(l+a,t,k+a),V(r-a,t,k+a),V(r-a,t,f-a),V(l+a,t,f-a)],V(0,-1,0),tex,2);
 face([V(l+a,t,f-a),V(r-a,t,f-a),V(r,b,f),V(l,b,f)],V(0,-.35,1),tex,2,'',.90);
 face([V(r-a,t,f-a),V(r-a,t,k+a),V(r,b,k),V(r,b,f)],V(1,-.35,0),tex,2,'',.85);
 face([V(r-a,t,k+a),V(l+a,t,k+a),V(l,b,k),V(r,b,k)],V(0,-.35,-1),tex,2,'',.85);
 face([V(l+a,t,k+a),V(l+a,t,f-a),V(l,b,f),V(l,b,k)],V(-1,-.35,0),tex,2,'',.91);
}
cushion(-198,80,-128,91,20,54,'gridPillow');
cushion(-92,80,-128,93,20,54,'lilacPillow');
cushion(-215,72,-112,48,14,43,'rosePillow');
cushion(-67,73,-110,48,13,40,'lilacPillow');
// Cloth blanket across the foot folds over the side like a real miniature textile.
box(-145,89,8,226,7,117,'plaidDrop','plaid',2);
face([V(-258,85.8,67.1),V(-32,85.8,67.1),V(-37,117,76),V(-253,117,77)],V(0,-.12,1),'plaidDrop',2,'',.94);
face([V(-31.6,85.8,67.1),V(-31.6,85.8,-44),V(-30,113,-42),V(-37,117,76)],V(1,-.12,0),'plaidDrop',2,'',.88);
// Petite nightstand with drawn-on miniature drawer details.
box(-4,119,-128,52,51,57,'whiteBoard','oakTop',2);
box(-4,92,-128,58,5,62,'oak','oakTop',2);
for(let i=0;i<2;i++)addDrawer(i,-4,105+i*21,-98,46,17);
box(-4,85,-133,22,7,21,'oak','oakTop',2);box(-4,70,-133,4,25,4,'oak','oak',2);
// The lampshade has four sloped sides, so it still looks right while rotating.
const lx=-4,lz=-133,lt=39,lb=65,a=8,b=17;
face([V(lx-a,lt,lz+a),V(lx+a,lt,lz+a),V(lx+b,lb,lz+b),V(lx-b,lb,lz+b)],V(0,-.35,1),'shade',2,'',1);
face([V(lx+a,lt,lz+a),V(lx+a,lt,lz-a),V(lx+b,lb,lz-b),V(lx+b,lb,lz+b)],V(1,-.35,0),'shade',2,'',.84);
face([V(lx+a,lt,lz-a),V(lx-a,lt,lz-a),V(lx-b,lb,lz-b),V(lx+b,lb,lz-b)],V(0,-.35,-1),'shade',2,'',.8);
face([V(lx-a,lt,lz-a),V(lx-a,lt,lz+a),V(lx-b,lb,lz+b),V(lx-b,lb,lz-b)],V(-1,-.35,0),'shade',2,'',.84);
surface(lx,lt,lz,16,16,'shade',2,'','top');
box(9,86,-107,19,4,14,'book','paperNote',2);
// Tiny unlit candles in wine and violet, set beside the miniature lamp.
material('wineWax',20,40,(g,w,h)=>grad(g,w,h,'#ae4c69','#742e48'),false);
material('plumWax',20,40,(g,w,h)=>grad(g,w,h,'#9c79b5','#59436d'),false);
material('candleHolder',20,20,(g,w,h)=>grad(g,w,h,'#c4b2cd','#78627c'),false);
material('candleWick',7,18,(g,w,h)=>line(g,w/2,3,w/2,h,'#2b1d2f',2),false);
for(const [cx,cz,hh,tex] of [[-21,-106,9,'wineWax'],[-21,-118,14,'plumWax']]){
 box(cx,88.5,cz,9,2,9,'candleHolder','candleHolder',2);
 box(cx,87.5-hh/2,cz,6,hh,6,tex,tex,2);surface(cx,86-hh,cz+1,2.3,4,'candleWick',3)
}
// Small craft desk under the window, with airy legs and a narrow drawer cabinet.
const dx=176,dz=-112;
box(dx,77,dz,170,7,94,'oak','oakTop',2);
for(const x of [98,249])for(const z of [-150,-73])box(x,112,z,8,66,8,'oak','oak',2);
box(242,110,dz,39,61,75,'whiteBoard','oakTop',2);
for(let i=0;i<3;i++)addDrawer(i+2,242,91+i*19,-73.7,36,16);
// Miniature retro gaming corner — a deep CRT television, two distinct console models.
material('crtCabinet',128,100,(g,w,h)=>{
 grad(g,w,h,'#66636b','#3b3840');
 for(let x=10;x<w-8;x+=7)line(g,x,14,x,47,'#2f2c34',2);
 line(g,4,h-4,w-4,h-4,'#8a838844',1)
},false);
material('crtFront',200,148,(g,w,h)=>{
 grad(g,w,h,'#77717b','#403b45');
 rounded(g,7,8,163,123,17,'#2c2932');
 rounded(g,13,14,151,111,15,'#11141b');
 const glass=g.createRadialGradient(69,43,7,88,73,99);glass.addColorStop(0,'#677b85');glass.addColorStop(.45,'#3e515e');glass.addColorStop(1,'#171b29');
 rounded(g,17,18,143,103,14,glass);
 g.save();g.beginPath();g.roundRect(17,18,143,103,14);g.clip();
 const glare=g.createLinearGradient(0,15,110,115);glare.addColorStop(0,'#f9e8da60');glare.addColorStop(.54,'#d9d8dc15');glare.addColorStop(1,'#ffffff00');
 g.fillStyle=glare;g.beginPath();g.moveTo(15,19);g.lineTo(92,19);g.lineTo(42,120);g.lineTo(15,120);g.fill();
 for(let y=28;y<118;y+=4)line(g,17,y,160,y,'#10192218',.6);
 g.restore();g.strokeStyle='#a9a5ae55';g.lineWidth=1.8;g.beginPath();g.roundRect(17,18,143,103,14);g.stroke();
 for(let y=19;y<94;y+=6)line(g,178,y,192,y,'#25242c',3);
 dot(g,185,106,5,'#27252b');dot(g,184,105,2.5,'#969198');dot(g,185,122,2.8,'#8e343b');
 text(g,'TV',85,138,7,'#ada5b1','sans-serif');for(let x=18;x<55;x+=9)dot(g,x,137,1.6,'#99929b')
},false);
material('crtTop',150,105,(g,w,h)=>{
 grad(g,w,h,'#77707b','#484550');g.strokeStyle='#96909a50';g.strokeRect(3,3,w-6,h-6);
 for(let y=15;y<55;y+=6)for(let x=20;x<w-20;x+=8)line(g,x,y,x+4,y,'#35333b',2)
},false);
material('consoleGrey',80,45,(g,w,h)=>grad(g,w,h,'#69656d','#333039'),false);
material('n64Top',160,100,(g,w,h)=>{
 grad(g,w,h,'#65616a','#47434d');
 rounded(g,4,5,152,90,18,'#514e57');
 rounded(g,19,14,122,33,7,'#37353c');rounded(g,26,21,108,14,3,'#18191e');
 rounded(g,12,57,136,31,11,'#77717c');rounded(g,12,57,136,13,5,'#65616a');
 rounded(g,25,65,24,12,3,'#34313a');rounded(g,109,65,24,12,3,'#39363e');
 // Recognizable multicolored geometric mark, cartridge slot and power buttons.
 g.save();g.translate(72,53);g.scale(.9,.9);
 for(const [x,y,c] of [[0,0,'#2177bb'],[15,0,'#4a965c'],[0,16,'#c8434c'],[15,16,'#e2be51']]){g.fillStyle=c;g.fillRect(x,y,9,12)}
 g.restore();dot(g,80,90,2.9,'#cd4d4f');
},false);
material('n64Front',160,36,(g,w,h)=>{
 grad(g,w,h,'#5d5863','#36323b');
 for(let x=19;x<=142;x+=41){rounded(g,x-12,8,24,17,4,'#24232a');for(let a=0;a<3;a++)dot(g,x-6+a*6,16,1.6,'#a6a1aa')}
},false);
material('ps2Body',110,45,(g,w,h)=>{
 grad(g,w,h,'#302d38','#18171e');
 for(let y=3;y<h;y+=5)line(g,0,y,w,y,'#4b4854',1.6)
},false);
material('ps2Top',164,106,(g,w,h)=>{
 grad(g,w,h,'#35323e','#1d1b24');g.strokeStyle='#514c59';g.strokeRect(1,1,w-2,h-2);
 for(let x=4;x<24;x+=3)line(g,x,5,x,h-5,'#15141a',1.5);
 text(g,'PS2',w/2+5,h/2,30,'#6588bb','sans-serif');text(g,'PlayStation 2',w/2+5,h/2+22,9,'#8b8899','sans-serif')
},false);
material('ps2Front',164,40,(g,w,h)=>{
 grad(g,w,h,'#302e37','#181820');rounded(g,13,9,93,16,1,'#121118');
 line(g,16,12,102,12,'#65616c',1.5);rounded(g,112,9,17,17,2,'#282631');rounded(g,134,9,17,17,2,'#282631');
 for(let x=117;x<151;x+=21)for(let i=0;i<3;i++)dot(g,x+i*3,17,1,'#aaa5b1');
 dot(g,155,7,2.4,'#64bc9a');dot(g,155,29,2.2,'#5b7bd7')
},false);
// The television is a solid tapered cabinet, not a flat monitor.
const tx=184,tz=-130,tw=72,th=57,td=50,ty=45;
box(tx,ty,tz,tw,th,td,'crtCabinet','crtTop',2);
box(tx,70,tz,50,7,42,'consoleGrey','consoleGrey',2);
surface(tx,ty,tz+td/2+.5,tw,th,'crtFront',3,'tv');
material('tvLive',160,115,(g,w,h)=>{fill(g,w,h,'#18222a')},false);
surface(tx-4.3,ty-1.7,tz+td/2+.8,51,39.5,'tvLive',4,'tv');const tvLiveFace=F.at(-1);tvLiveFace.hidden=true;
box(174,68.4,-82,39,9.8,24,'consoleGrey','n64Top',2);
surface(174,68.4,-69.6,39,9.8,'n64Front',3,'tv');
box(219,70,-82,38,6.7,26,'ps2Body','ps2Top',2);
box(221,73,-83,34,2.3,24,'ps2Body','ps2Body',2);
surface(219,70,-68.6,38,6.7,'ps2Front',3,'tv');

const mugFaces=createMugPair(T,F,face,V,material,grad,fill,line,text,rad);
// Short, rounded miniature body, inspired by the sculpted ceramic design.
for(const f of mugFaces){f.points=f.points.map(([x,y,z])=>V(x,73.4+(y-73.4)*.81,z));f.normal=V(f.normal[0],f.normal[1]/.81,f.normal[2])}
// A small chair on four legs, tucked in by the desk.
surface(163,144.12,-32,84,62,'contact',1,'','top');
for(const x of [140,186])for(const z of [-51,-13])box(x,128,z,6,34,6,'oak','oakTop',2);
box(163,110,-31,54,7,46,'oak','chairCushion',2);
for(const x of [139,187])box(x,90,-10,6,38,6,'oak','oak',2);
box(163,79,-9,54,21,7,'oak','oakTop',2);
surface(163,79,-4.5,45,14,'chairCushion',3);
// A real-looking folded-paper plant. Leaves are separate two-sided cutouts.
function miniPlant(x,y,z,size){
 const ph=size*.37,pw=size*.38;
 box(x,y-ph/2,z,pw,ph,pw,'pot','plantSoil',2);
 for(let j=0;j<7;j++){
  const angle=j*2.399,sg=Math.cos(angle),sz=Math.sin(angle),lw=size*(.22+(j%3)*.025),lh=size*(.49+(j%4)*.055);
  const base=V(x,y-ph-1,z),tip=V(x+sg*size*.34,y-ph-lh,z+sz*size*.34),off=V(-sz*lw/2,0,sg*lw/2);
  const pl=[V(tip[0]+off[0],tip[1],tip[2]+off[2]),V(tip[0]-off[0],tip[1],tip[2]-off[2]),V(base[0]-off[0]*.2,base[1],base[2]-off[2]*.2),V(base[0]+off[0]*.2,base[1],base[2]+off[2]*.2)];
  const n=V(sg,-.3,sz);face(pl,n,'plantLeaf',2);face([pl[1],pl[0],pl[3],pl[2]],V(-sg,-.3,-sz),'plantLeaf',2);
 }
}
surface(253,144.2,37,73,66,'contact',1,'','top');miniPlant(253,145,36,61);miniPlant(256,73,-145,32);
// Small paper blooms ringing the larger flowerpot; stems and cutouts have depth.
const flowerColors=[['rose','#b13a58','#ee9cb1','#742446'],['cream','#f2debe','#fff5e6','#c98a4c'],['lilac','#a371bd','#e7c8ee','#633b83']];
for(const [key,col,hi,center] of flowerColors){
 material('bloom-'+key,48,48,(g,w,h)=>{
  for(let i=0;i<6;i++){const a=i*Math.PI/3;g.save();g.translate(24,24);g.rotate(a);g.beginPath();g.ellipse(0,-11,8,12,0,0,Math.PI*2);g.fillStyle=col;g.fill();g.beginPath();g.ellipse(-1,-13,4,7,0,0,Math.PI*2);g.fillStyle=hi;g.fill();g.restore()}
  dot(g,24,24,6,center);dot(g,22,22,1.5,'#fff1d2');dot(g,26,25,1.5,'#fff1d2')
 },false)
}
material('flowerStem',8,60,(g,w,h)=>{line(g,w/2,0,w/2,h,'#56734e',4)},false);
function bloomRing(x,y,z,size){
 const ph=size*.37,top=y-ph;
 for(let i=0;i<9;i++){
  const a=i*Math.PI*2/9,rx=Math.cos(a),rz=Math.sin(a),dist=size*(.22+(i%2)*.06),xx=x+rx*dist,zz=z+rz*dist,yy=top-size*(.13+(i%3)*.075),len=top-yy+2;
  // Crossed stem planes and a facing, two-sided blossom.
  surface(xx,yy+len/2,zz,2.5,len,'flowerStem',3);
  surface(xx,yy+len/2,zz,2.5,len,'flowerStem',3,'','left');
  const rr=6.2+(i%3)*.8,tex='bloom-'+flowerColors[i%3][0],u=V(-rz*rr,0,rx*rr),n=V(rx,-.45,rz),b=V(xx,yy,zz);
  const q=[V(b[0]-u[0],b[1]-rr,b[2]-u[2]),V(b[0]+u[0],b[1]-rr,b[2]+u[2]),V(b[0]+u[0],b[1]+rr,b[2]+u[2]),V(b[0]-u[0],b[1]+rr,b[2]-u[2])];
  face(q,n,tex,3);face([q[1],q[0],q[3],q[2]],V(-rx,-.45,-rz),tex,3);
  surface(xx,yy-1,zz,rr*1.65,rr*1.65,tex,3,'','top');
 }
}
bloomRing(253,145,36,61);

// A record and little paper notes, in the same spirit as the handmade references.
surface(54,143.3,85,36,26,'paperNote',2,'','top',0);
box(20,141,107,29,4,24,'book2','book2',2);
surface(-79,87,36,35,48,'paperNote',3,'','top');
// The wall record has moved into the dedicated miniature vinyl corner.
// Wall-side comic display made from thin craft boards (four books per level).
material('shelfWood',150,75,(g,w,h)=>grainWood(g,w,h,'#624756','#352a3b'),false);
material('shelfBack',100,112,(g,w,h)=>grad(g,w,h,'#574351','#372b40'),false);
material('pages',80,32,(g,w,h)=>{fill(g,w,h,'#e6dbc9');for(let y=2;y<h;y+=4)line(g,0,y,w,y,'#ad9d8e70',1);},false);
const shelfX=-237,shelfZ=125;
// The front faces +X along the left wall. It does not block the open floor.
box(shelfX-20,89,shelfZ,5,112,108,'shelfBack','shelfWood',2);
box(shelfX,89,shelfZ-54,44,112,5,'shelfWood','oakTop',2);
box(shelfX,89,shelfZ+54,44,112,5,'shelfWood','oakTop',2);
for(let y of [34,70,106,142])box(shelfX,y,shelfZ,44,4,112,'shelfWood','oakTop',2);
const illustratedHqs=HQS.filter(h=>h.cover);
illustratedHqs.forEach((h,i)=>{
 const row=Math.floor(i/4),col=i%4,hh=30.5,ww=hh*h.ratio,zz=shelfZ+37.5-col*25,yy=68+36*row-hh/2;
 box(shelfX+16,yy,zz,5,hh,ww,'pages','pages',2);
 surface(shelfX+18.7,yy,zz,ww,hh,'hq-'+h.n,3,'hq-'+h.n,'left');
});
Promise.allSettled(illustratedHqs.map(h=>new Promise((resolve,reject)=>{
 const image=new Image();image.onload=()=>{T['hq-'+h.n]=image;resolve(h.n)};image.onerror=()=>reject(h.n);image.src=h.cover;
}))).then(results=>{area.dataset.hqsLoaded=String(results.filter(r=>r.status==='fulfilled').length);render()});

// Record corner: ten miniature paper album sleeves on a two-tier oak console.
// All artwork comes directly from the images supplied by the room's owner.
material('vinylDeck',180,125,(g,w,h)=>{
 grad(g,w,h,'#ded1c0','#b39b88');
 g.fillStyle='#564856';g.fillRect(5,5,w-10,h-10);
 g.fillStyle='#bca99b';g.fillRect(9,9,w-18,h-18);
 const cx=65,cy=62,R=47;
 g.fillStyle='#27232b';g.beginPath();g.arc(cx,cy,R+3,0,Math.PI*2);g.fill();
 for(let r=16;r<R;r+=3.5){g.strokeStyle=r%2?'#6a626d':'#48424d';g.lineWidth=.8;g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.stroke()}
 g.fillStyle='#b77c91';g.beginPath();g.arc(cx,cy,12,0,Math.PI*2);g.fill();
 g.fillStyle='#f8e6cf';g.beginPath();g.arc(cx,cy,2,0,Math.PI*2);g.fill();
 g.fillStyle='#544b54';g.beginPath();g.arc(147,26,9,0,Math.PI*2);g.fill();
 g.lineCap='round';line(g,147,26,143,81,'#423744',5);line(g,143,81,120,87,'#423744',4);
 line(g,146,26,142,80,'#e6d8cc',2.5);line(g,142,80,120,86,'#e8dace',2.5);
 g.fillStyle='#302936';g.fillRect(114,83,11,7);g.fillStyle='#785e6a';g.fillRect(141,99,17,10);
 g.fillStyle='#e1aa85';g.beginPath();g.arc(133,105,2.5,0,Math.PI*2);g.fill();
},false);
material('vinylSpeaker',70,70,(g,w,h)=>{grad(g,w,h,'#66525c','#443641');for(let y=5;y<h;y+=3)for(let x=5;x<w;x+=3){g.fillStyle='#bfaab34d';g.fillRect(x,y,1,1)}},false);
const vx=194,vz=125,vw=112;
surface(vx,144.1,vz,vw+24,86,'contact',1,'','top');
box(vx,116,vz-24,vw,52,4,'shelfBack','oakTop',2);
for(const xx of [vx-vw/2+2,vx+vw/2-2])box(xx,116,vz,4,52,55,'oak','oakTop',2);
for(const yy of [89,116,142])box(vx,yy,vz,vw,4,56,'oak','oakTop',2);
for(const xx of [vx-47,vx+47])for(const zz of [vz-20,vz+20])box(xx,143,zz,8,4,8,'oak','oakTop',2);
VINYLS.forEach((v,i)=>{
 const row=Math.floor(i/5),col=i%5,xx=vx-41+col*20.5,yy=104+row*26,zz=vz+25;
 box(xx,yy,zz,18.6,19,3,'whiteBoard','whiteBoard',2);
 surface(xx,yy,zz+2,18.6,19,'vinyl-'+v.key,3,'vinyl-'+v.key);
});
// Wooden portable turntable and a selected vinyl leaning beside it.
box(vx-24,83,vz-1,63,8,44,'oak','oakTop',2);
surface(vx-24,78.8,vz-1,61,42,'vinylDeck',3,'vinyl-player','top');
surface(vx-24,83,vz+21.5,58,5,'vinylSpeaker',3,'vinyl-player');
// A second, rotating label makes the actual miniature disc turn.
for(let i=0;i<12;i++)material('spin-'+i,96,96,(g,w,h)=>{let cx=w/2,cy=h/2;dot(g,cx,cy,47,'#25202a');for(let r=14;r<46;r+=3){g.beginPath();g.arc(cx,cy,r,0,7);g.strokeStyle='#74657c6a';g.stroke()}g.save();g.translate(cx,cy);g.rotate(i*Math.PI/6);dot(g,0,0,12,'#b77c91');g.fillStyle='#f6d6b5';g.fillRect(-2,-11,4,7);g.fillRect(-2,7,4,2);dot(g,0,0,1.5,'#29202a');g.restore()},false);
surface(vx-32.5,78.4,vz-1,32.5,32.5,'spin-0',4,'vinyl-player','top');const spinningFace=F.at(-1);spinningFace.hidden=true;
box(vx+32,85,vz-2,33,4,22,'oak','oakTop',2);
surface(vx+32,68,vz-5,32,32,'whiteBoard',2,'','front',14);
surface(vx+32,68,vz-3.7,30.5,30.5,'vinyl-'+VINYLS[0].key,3,'vinyl-selected','front',14);
const selectedVinylFace=F[F.length-1];
Promise.allSettled(VINYLS.map(v=>new Promise((resolve,reject)=>{
 const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(im,0,0,256,256);T['vinyl-'+v.key]=c;resolve(v.key)};
 im.onerror=()=>reject(v.key);im.src=roomAsset('assets/vinyls/'+v.file);
}))).then(results=>{area.dataset.vinylsLoaded=String(results.filter(r=>r.status==='fulfilled').length);render()});

// Our own paper snapshots, suspended from a miniature twine garland.
// All five originals are preserved, with no cropping or artwork alterations.
const PHOTOS=[
 {n:1,ratio:1277/1231},
 {n:2,ratio:1},
 {n:3,ratio:1283/1226},
 {n:4,ratio:1351/1164},
 {n:5,ratio:1492/1054}
].map(p=>({...p,src:roomAsset('assets/polaroids/photo-'+p.n+'.webp')}));
material('photoCord',570,45,(g,w,h)=>{
 const drawCord=(col,l,dy)=>{g.beginPath();for(let x=0;x<=w;x+=3){let y=4+27*Math.sin(Math.PI*x/w)+dy;x===0?g.moveTo(x,y):g.lineTo(x,y)}g.strokeStyle=col;g.lineWidth=l;g.stroke()};
 drawCord('#44332c42',5,2);drawCord('#967758',3,0);drawCord('#dfc09e',1,0);
 for(let x of [4,w-4]){g.fillStyle='#735744';g.beginPath();g.arc(x,4,3.5,0,Math.PI*2);g.fill()}
},false);
material('photoPeg',18,43,(g,w,h)=>{grad(g,w,h,'#d8b084','#9a7356');g.strokeStyle='#8f674d';g.lineWidth=1;g.strokeRect(1,1,w-2,h-2);line(g,2,9,w-2,9,'#e8d0ae',1);line(g,2,23,w-2,23,'#6f594d',3)},false);
surface(-260.3,33.5,-42,190,15,'photoCord',2,'','left');
const photoTilts=[-6,4,-3,5,-7];
PHOTOS.forEach((p,i)=>{
 const width=28,frameH=24/p.ratio+9,zc=32-i*37,top=27+9*Math.sin(Math.PI*(53-zc)/190)+3;
 const cy=top+frameH/2,theta=rad(photoTilts[i]),co=Math.cos(theta),si=Math.sin(theta);
 const corners=(ww,hh,xx,offset)=>[[-ww/2,-hh/2],[ww/2,-hh/2],[ww/2,hh/2],[-ww/2,hh/2]].map(([u,v])=>V(xx,cy+u*si+v*co+offset,zc-(u*co-v*si)));
 face(corners(width+1,frameH+1,-259.8,1.1),V(1,0,0),'whiteBoard',2,'',.79);
 face(corners(width,frameH,-258.9,0),V(1,0,0),'photo-'+p.n,3,'photo-'+p.n,1);
 surface(-257.7,top-.9,zc-1.1,4.1,8.3,'photoPeg',3,'photo-'+p.n,'left');
});
Promise.allSettled(PHOTOS.map(p=>new Promise((resolve,reject)=>{
 const im=new Image();im.onload=()=>{
  const c=document.createElement('canvas'),w=280,border=20,imageW=w-border*2,imageH=Math.round(imageW/p.ratio);
  c.width=w;c.height=imageH+90;const g=c.getContext('2d');
  grad(g,c.width,c.height,'#fff9ee','#eee2d3');g.drawImage(im,border,border,imageW,imageH);
  g.strokeStyle='#ccbaa577';g.strokeRect(.5,.5,c.width-1,c.height-1);
  T['photo-'+p.n]=c;resolve(p.n)
 };
 im.onerror=()=>reject(p.n);im.src=p.src;
}))).then(results=>{area.dataset.photosLoaded=String(results.filter(r=>r.status==='fulfilled').length);render()});

// The couple are actual paper cutouts, seated on the mini bed. The art remains untouched.
// Birthday-only paper decorations and a miniature clickable wall calendar.
material('calendarPaper',92,110,(g,w,h)=>{fill(g,w,h,'#f4dfcf');fill(g,w,24,'#96566b');text(g,'♥',w/2,12,15,'#fff1dd');for(let row=0;row<4;row++)for(let col=0;col<7;col++){g.fillStyle=(row===1&&col===4)?'#bb627d':'#b79da3';g.fillRect(8+col*11,35+row*15,6,6)}line(g,12,3,12,15,'#674357',3);line(g,80,3,80,15,'#674357',3)},false);
surface(40,27,-170,21,26,'calendarPaper',3,'calendar');
material('birthdayBanner',300,64,(g,w,h)=>{g.strokeStyle='#d2b8af';g.lineWidth=2;g.beginPath();g.moveTo(4,4);g.quadraticCurveTo(150,48,296,4);g.stroke();for(let i=0;i<9;i++){const x=8+i*33,y=7+13*Math.sin(i*Math.PI/8);g.fillStyle=['#c77e99','#b6a2e0','#f2d6a5'][i%3];g.beginPath();g.moveTo(x,y);g.lineTo(x+27,y);g.lineTo(x+13,y+32);g.closePath();g.fill();text(g,'PARABÉNS!'[i],x+13,y+10,13,'#503648')}},false);
material('birthdayBalloons',90,140,(g,w,h)=>{for(let i=0;i<3;i++){let x=20+i*25,y=22+i%2*13;g.strokeStyle='#e2c8c17d';g.beginPath();g.moveTo(x,y+24);g.quadraticCurveTo(x+10,90,45,139);g.stroke();g.fillStyle=['#e5a0b9','#b9a3df','#e4ba9c'][i];g.beginPath();g.ellipse(x,y,17,22,0,0,7);g.fill();dot(g,x-5,y-8,3,'#f8e3df9e')}},false);
const birthdayStart=F.length;
surface(-56,-137,-166,163,35,'birthdayBanner',4,'calendar');
surface(-20,57,-84,34,53,'birthdayBalloons',4);
surface(252,42,-96,28,50,'birthdayBalloons',4);
const birthdayFaces=F.slice(birthdayStart);birthdayFaces.forEach(f=>f.hidden=true);
surface(-144,35,-59,158,116,'dolls',3,'dolls');
const dollFace=F.at(-1),poseTextures=[],blinkTextures=[],poseBounds=[];
const poseLocations=[
 [-144,35,-59,158,116,'Na cama'],
 [14,88,55,151,114,'No tapete, tomando café'],
 [-144,32,-39,158,116,'Lendo na cama'],
 [85,88,48,145,114,'Perto da TV'],
 [-77,88,119,145,114,'No tapete'],
 [-144,35,-59,158,116,'Na cama']
];
let dollBase=dollFace.points.map(p=>p.slice()),activePose=-1,blinkActive=false,blinkTimer=0;
function placeDolls(pose){
 const [x,y,z,dw,dh,location]=poseLocations[pose];dollBase=[V(x-dw/2,y-dh/2,z),V(x+dw/2,y-dh/2,z),V(x+dw/2,y+dh/2,z),V(x-dw/2,y+dh/2,z)];dollFace.points=dollBase.map(p=>p.slice());activePose=pose;area.dataset.poseLocation=location;
}
function cropSheet(sheet,tiles,useBounds){
 const cw=sheet.naturalWidth/3,ch=sheet.naturalHeight/2;
 for(let i=0;i<6;i++){
  const tile=document.createElement('canvas');tile.width=Math.floor(cw);tile.height=Math.floor(ch);const g=tile.getContext('2d',{willReadFrequently:true});
  g.drawImage(sheet,i%3*cw,Math.floor(i/3)*ch,cw,ch,0,0,tile.width,tile.height);
  let bounds=poseBounds[i];
  if(!useBounds||!bounds){const data=g.getImageData(0,0,tile.width,tile.height).data;let left=tile.width,top=tile.height,right=0,bottom=0;
   for(let y=0;y<tile.height;y++)for(let x=0;x<tile.width;x++)if(data[(y*tile.width+x)*4+3]>32){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y)}
   if(right<=left||bottom<=top)continue;bounds={left,top,bw:right-left+1,bh:bottom-top+1};poseBounds[i]=bounds;}
  const {left,top,bw,bh}=bounds,c=document.createElement('canvas');c.width=512;c.height=376;const ratio=Math.min(492/bw,363/bh),dw=bw*ratio,dh=bh*ratio;
  c.getContext('2d').drawImage(tile,left,top,bw,bh,(512-dw)/2,373-dh,dw,dh);tiles[i]=c;
 }
}
const poseSheet=new Image(),blinkSheet=new Image();
poseSheet.onload=()=>{cropSheet(poseSheet,poseTextures,false);area.dataset.posesLoaded=String(poseTextures.filter(Boolean).length);syncRoutine(true);blinkSheet.src='couple-blink.png?v=21'};
poseSheet.onerror=()=>{area.dataset.posesLoaded='0'};
blinkSheet.onload=()=>{cropSheet(blinkSheet,blinkTextures,true);area.dataset.blinksLoaded=String(blinkTextures.filter(Boolean).length)};
poseSheet.src='couple-routine.png?v=20';
for(const m of drawerModels)setDrawerPosition(m,0);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const weatherTexCache=new Map();
let extraState=RoomExtras.status(),lastWeatherFrame=-1,lastTVRefresh=0;
function windowTexture(sky,weather,idx=0){
 if(!weather?.known||weather.kind==='clear')return T['sky-'+sky];
 const key=sky+'-'+weather.kind+'-'+idx;if(weatherTexCache.has(key))return weatherTexCache.get(key);
 const c=document.createElement('canvas');c.width=232;c.height=330;const g=c.getContext('2d');g.drawImage(T['sky-'+sky],0,0);
 g.save();g.beginPath();g.rect(14,14,204,302);g.clip();const dark=weather.kind==='storm'||sky==='night';g.fillStyle=dark?'#33374697':'#a0a5b666';g.fillRect(0,0,232,260);
 for(let i=0;i<8;i++){g.globalAlpha=.56;g.fillStyle=dark?'#3e4058':'#a5acba';g.beginPath();g.ellipse(7+i*45,35+(i*19)%100,55,19,0,0,7);g.fill()}g.globalAlpha=1;
 if(weather.kind==='rain'||weather.kind==='storm'){for(let i=0;i<52;i++){const x=15+(i*59+idx*13)%202,y=16+(i*43+idx*35)%297;line(g,x,y,x-5,y+15,'#d7e3f27e',1.4)}}
 g.restore();g.strokeStyle='#392c43';g.lineWidth=14;g.strokeRect(7,7,218,316);line(g,116,0,116,330,'#4f3748',10);line(g,0,165,232,165,'#4f3748',8);
 weatherTexCache.set(key,c);return c;
}
function applyExtras(state,force=false){
 extraState=state;
 const rainy=['rain','storm'].includes(state.weather.kind),idx=rainy&&!reduceMotion.matches?Math.floor(performance.now()/440)%4:0;
 T.window=windowTexture(routineState.sky,state.weather,idx);area.dataset.weather=state.weather.known?state.weather.kind:'unknown';
 tvLiveFace.hidden=!state.tvOn;spinningFace.hidden=!state.recordOn;area.dataset.tvOn=String(state.tvOn);area.dataset.recordPlaying=String(state.recordOn);
 const showBirthday=state.birthday.length>0;birthdayFaces.forEach(f=>f.hidden=!showBirthday);area.dataset.birthday=String(showBirthday);
 if(state.tvOn)paintTV();
 if(force)render();
}
function paintTV(){
 const video=document.querySelector('#tvFileVideo'),t=T.tvLive,g=t.getContext('2d');g.clearRect(0,0,t.width,t.height);
 if(video?.readyState>=2&&video.videoWidth&&extraState.tvOn){fill(g,t.width,t.height,'#17242b');const r=Math.min(t.width/video.videoWidth,t.height/video.videoHeight),ww=video.videoWidth*r,hh=video.videoHeight*r;g.drawImage(video,(t.width-ww)/2,(t.height-hh)/2,ww,hh)}
 else RoomExtras.drawTV(t,performance.now());
 if(gpu?.textures?.has(t)){if(gpu.gl)gpu.gl.deleteTexture(gpu.textures.get(t));gpu.textures.delete(t)}
}
function syncRoutine(force=false){
 const next=RoomRoutine.at(),changed=next.pose!==routineState.pose||next.sky!==routineState.sky;
 routineState=next;
 if(activePose!==next.pose){placeDolls(next.pose);blinkActive=false;clearTimeout(blinkTimer)}
 T.window=windowTexture(next.sky,extraState.weather,0);
 if(poseTextures[next.pose])T.dolls=blinkActive&&blinkTextures[next.pose]?blinkTextures[next.pose]:poseTextures[next.pose];
 area.dataset.sky=next.sky;area.dataset.pose=String(next.pose);area.dataset.daylight=String(next.daylight);
 const clock=document.querySelector('#roomClock');clock.textContent='Barra Mansa · '+next.clock;
 clock.dateTime=new Date().toISOString();document.querySelector('#routineLabel').textContent=next.label;
 const bday=RoomExtras.status().birthday.length>0;birthdayFaces.forEach(f=>f.hidden=!bday);area.dataset.birthday=String(bday);
 if(force||changed)render();
}
let breathingTimer=0,lastBreath=0,nextBlink=performance.now()+3800;
function breathe(){
 if(document.hidden||reduceMotion.matches||fingers.size||movingQuality||drawerAnimation||document.querySelector('.modal:not([hidden])'))return;
 const now=performance.now(),slow=gpu instanceof SoftwareDepthRenderer;let redraw=false;
 if(gpu&&(!slow||now-lastBreath>=650)){lastBreath=now;const shift=Math.sin(now/1250)*1.05;dollFace.points=dollBase.map((p,i)=>V(p[0],p[1]-(i<2?shift:0),p[2]));redraw=true}
 if([1,2,3].includes(routineState.pose)&&blinkTextures[routineState.pose]&&!blinkActive&&now>=nextBlink){
  blinkActive=true;const pose=routineState.pose;T.dolls=blinkTextures[pose];redraw=true;nextBlink=now+3500+Math.random()*3500;
  clearTimeout(blinkTimer);blinkTimer=setTimeout(()=>{blinkActive=false;if(routineState.pose===pose&&poseTextures[pose])T.dolls=poseTextures[pose];render()},155)
 }
 if(['rain','storm'].includes(extraState.weather.kind)&&now-lastWeatherFrame>(slow?900:440)){lastWeatherFrame=now;T.window=windowTexture(routineState.sky,extraState.weather,Math.floor(now/440)%4);redraw=true}
 if(extraState.recordOn&&now-lastTVRefresh>(slow?900:250)){spinningFace.tex='spin-'+Math.floor(now/167)%12;redraw=true}
 if(extraState.tvOn&&!document.querySelector('#tvFileVideo').paused&&now-lastTVRefresh>(slow?1000:400)){paintTV();redraw=true}
 if(now-lastTVRefresh>(slow?1000:400))lastTVRefresh=now;
 if(redraw)render();
}
surface(-145,128,65,32,29,'heart',4,'heart');
function camera(v){let [x,y,z]=v,c=Math.cos(rad(yaw)),s=Math.sin(rad(yaw)),xx=x*c+z*s,zz=-x*s+z*c,cp=Math.cos(rad(pitch)),sp=Math.sin(rad(pitch));return [xx,y*cp-zz*sp,y*sp+zz*cp]}
function project(p){const a=camera(p);return [w/2+a[0]*scale,h/2+a[1]*scale-7,a[2]]}
function poly(p){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath()}
function draw(f,p){const t=T[f.tex];if(!t)return;const [a,b,c,d]=p,tw=t.width||t.naturalWidth,th=t.height||t.naturalHeight;
 ctx.save();if(f.id==='dolls'){ctx.shadowColor='#1d0e2480';ctx.shadowBlur=4;ctx.shadowOffsetX=3;ctx.shadowOffsetY=4}
 ctx.transform((b[0]-a[0])/tw,(b[1]-a[1])/tw,(d[0]-a[0])/th,(d[1]-a[1])/th,a[0],a[1]);
 const dark=1-f.shade+(night?.23:0);
 if(dark>0&&f.id!=='dolls'&&f.tex!=='lamp'&&f.tex!=='bulb'&&f.tex!=='heart'&&'filter' in ctx)ctx.filter='brightness('+Math.max(.35,1-dark)+')';
 ctx.drawImage(t,0,0,tw,th);
 ctx.restore();
 if(['dolls','heart','tv','calendar'].includes(f.id)||(f.id.startsWith('hq-')||f.id.startsWith('vinyl-')||f.id.startsWith('photo-')||f.id.startsWith('mug-')||f.id.startsWith('drawer-')))hitAreas.push({id:f.id,p})
}
let speech='',speechTimer,conversationTimer;const phrases=['Meu lugar favorito é aqui com você.','Só mais cinco minutinhos?','É tão bom ficar juntinhas.','Nosso cantinho.'];let phraseIdx=0;
function render(){
 if(!w||!h)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);hitAreas.length=0;
 const list=F.filter(f=>!f.hidden&&camera(f.normal)[2]>.02).map(f=>({f,p:f.points.map(project)}));for(const o of list)o.depth=o.p.reduce((s,p)=>s+p[2],0)/4;
 list.sort((a,b)=>a.f.group-b.f.group||a.depth-b.depth);
 if(gpu){
    // Keep exact depth visibility; draw opaque surfaces before alpha cutouts.
    const sorted=[...list].sort((a,b)=>a.depth-b.depth);
    gpu.render(sorted,T,w,h,night);
    for(const {f,p} of sorted)if(['dolls','heart','tv','calendar'].includes(f.id)||(f.id.startsWith('hq-')||f.id.startsWith('vinyl-')||f.id.startsWith('photo-')||f.id.startsWith('mug-')||f.id.startsWith('drawer-')))hitAreas.push({id:f.id,p});
 }else{
    for(const {f,p} of list){if(night&&f.id==='bulb')continue;draw(f,p);}
 }
 if(speech){let p=project(V((dollBase[0][0]+dollBase[1][0])/2,dollBase[0][1]-10,dollBase[0][2]));ctx.save();ctx.fillStyle='#f0dbc9';ctx.shadowColor='#20102188';ctx.shadowBlur=6;let sw=Math.min(w*.7,Math.max(116,190*scale)),sh=Math.max(30,39*scale);ctx.beginPath();ctx.roundRect(p[0]-sw/2,p[1]-sh,sw,sh,6);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#643d50';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic '+Math.max(10,13*scale)+'px Georgia';ctx.fillText(speech,p[0],p[1]-sh/2,sw-12);ctx.restore()}
}
function fit(){const r=area.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(1.65,devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';if(gpu)gpu.resize(w,h,dpr);scale=Math.min(w/720,h/600,1.20)*zoom;render()}
function update(){scale=Math.min(w/720,h/600,1.20)*zoom;render()}
fit();let fitFrame=0;addEventListener('resize',()=>{cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fit)});
const fingers=new Map();let pinch=null,gestureMoved=false,frame=0,movingQuality=false;
function setMovingQuality(moving){if(movingQuality===moving)return;movingQuality=moving;if(gpu instanceof SoftwareDepthRenderer){gpu.resize(w,h,dpr,moving);render()}}
const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})};
function distance(){const [a,b]=[...fingers.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
area.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button!==0)return;
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});area.setPointerCapture(e.pointerId);
 if(fingers.size===1){gestureMoved=false;drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};pinch=null}
 else if(fingers.size===2){gestureMoved=true;setMovingQuality(true);drag=null;pinch={distance:Math.max(10,distance()),zoom};area.classList.add('dragging')}
});
area.addEventListener('pointermove',e=>{
 if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(fingers.size>=2&&pinch){zoom=clamp(pinch.zoom*distance()/pinch.distance,.72,1.6);schedule();return}
 if(!drag||drag.id!==e.pointerId)return;
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.hypot(dx,dy)>5){gestureMoved=true;setMovingQuality(true);area.classList.add('dragging');}
 if(gestureMoved){const factor=e.pointerType==='touch'?.19:.17;yaw=clamp(drag.yaw+dx*factor,-62,-11);pitch=clamp(drag.pitch-dy*.14,-57,-17);schedule();}
});
function pointIn(p,pts){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){let [xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>p[1])!==(yj>p[1])&&p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)inside=!inside}return inside}
const modal=document.querySelector('#letter');let prevFocus=null;
const libraryModal=document.querySelector('#hqLibrary'),coverGrid=document.querySelector('#hqGrid'),pendingList=document.querySelector('#hqPending'),openBooks=document.querySelector('#booksBtn');
let previousBookFocus=null;
for(const h of HQS){
 const a=document.createElement('a');a.href=h.link;a.target='_blank';a.rel='noopener noreferrer';a.id='comic-'+h.n;
 if(h.cover){
  a.className='comic-card';const image=document.createElement('img');image.src=h.cover;image.alt=h.title;image.loading='lazy';
  const label=document.createElement('span');label.textContent=h.title;a.append(image,label);coverGrid.appendChild(a);
 }else{
  a.className='pending-comic';a.textContent=h.title;pendingList.appendChild(a);
 }
}
function openCollection(n){
 previousBookFocus=document.activeElement;libraryModal.hidden=false;document.querySelector('#closeHqs').focus();
 if(n){const target=document.querySelector('#comic-'+n);target?.scrollIntoView({block:'nearest'});target?.focus({preventScroll:true})}
}
function closeCollection(){libraryModal.hidden=true;previousBookFocus?.focus()}
openBooks.onclick=()=>openCollection();libraryModal.querySelectorAll('[data-close-hqs]').forEach(b=>b.onclick=closeCollection);

const vinylModal=document.querySelector('#vinylLibrary'),vinylGrid=document.querySelector('#vinylGrid'),vinylBtn=document.querySelector('#vinylBtn');
let vinylFocus=null,selectedVinyl=VINYLS[0].key;
const vinylCards=new Map();
function selectVinyl(key){
 const v=VINYLS.find(v=>v.key===key);if(!v)return;
 selectedVinyl=key;selectedVinylFace.tex='vinyl-'+key;
 for(const [k,card] of vinylCards)card.setAttribute('aria-pressed',String(k===key));
 document.querySelector('#vinylSelected').textContent=v.title+(v.artist?' · '+v.artist:'');
 render();
}
for(const v of VINYLS){
 const b=document.createElement('button');b.className='vinyl-card';b.type='button';b.setAttribute('aria-pressed',String(v.key===selectedVinyl));
 const im=document.createElement('img');im.src=roomAsset('assets/vinyls/'+v.file);im.alt=v.title;im.loading='lazy';
 const label=document.createElement('span');label.textContent=v.title;b.append(im,label);
 if(v.artist){const artist=document.createElement('small');artist.textContent=v.artist;b.append(artist)}
 b.onclick=()=>selectVinyl(v.key);vinylCards.set(v.key,b);vinylGrid.appendChild(b);
}
function openVinyls(key){
 vinylFocus=document.activeElement;vinylModal.hidden=false;document.querySelector('#closeVinyls').focus();
 if(key&&vinylCards.has(key)){selectVinyl(key);vinylCards.get(key).focus({preventScroll:true});vinylCards.get(key).scrollIntoView({block:'nearest'})}
}
function closeVinyls(){vinylModal.hidden=true;vinylFocus?.focus()}
vinylBtn.onclick=()=>openVinyls();
vinylModal.querySelectorAll('[data-close-vinyls]').forEach(b=>b.onclick=closeVinyls);
selectVinyl(selectedVinyl);
// Open a snapshot without changing its aspect ratio or obscuring the original art.
const photoModal=document.querySelector('#photoLibrary'),photoMain=document.querySelector('#photoMain'),photoThumbs=document.querySelector('#photoThumbs'),photoBtn=document.querySelector('#photoBtn');
let photoFocus=null,photoIndex=0;
const thumbButtons=[];
function showPhoto(i){
 photoIndex=(i+PHOTOS.length)%PHOTOS.length;
 const p=PHOTOS[photoIndex];photoMain.src=p.src;photoMain.alt='Polaroide '+p.n+' de Elis e Sab';
 document.querySelector('#photoCount').textContent=(photoIndex+1)+' / '+PHOTOS.length;
 thumbButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===photoIndex)));
}
for(const p of PHOTOS){
 const b=document.createElement('button');b.className='photo-thumb';b.type='button';b.setAttribute('aria-label','Ver polaroide '+p.n);
 const im=document.createElement('img');im.src=p.src;im.alt='';b.appendChild(im);b.onclick=()=>showPhoto(p.n-1);photoThumbs.appendChild(b);thumbButtons.push(b)
}
function openPhotos(n){
 photoFocus=document.activeElement;photoModal.hidden=false;showPhoto(n?Number(n)-1:photoIndex);document.querySelector('#closePhotos').focus()
}
function closePhotos(){photoModal.hidden=true;photoFocus?.focus()}
photoBtn.onclick=()=>openPhotos();photoModal.querySelectorAll('[data-close-photos]').forEach(b=>b.onclick=closePhotos);
document.querySelector('#prevPhoto').onclick=()=>showPhoto(photoIndex-1);
document.querySelector('#nextPhoto').onclick=()=>showPhoto(photoIndex+1);
const drawerModal=document.querySelector('#drawerModal'),drawerButtons=document.querySelector('#drawerSwitches');let openDrawerIndex=-1,drawerAnimation=0,drawerFocus=null,drawerDialogTimer=0;
function drawerMotion(index){
 clearTimeout(drawerDialogTimer);cancelAnimationFrame(drawerAnimation);drawerAnimation=0;
 const start=performance.now(),starts=drawerModels.map(m=>m.value);
 for(const m of drawerModels)m.target=m.index===index?1:0;
 const fast=reduceMotion.matches||gpu instanceof SoftwareDepthRenderer;
 if(fast){drawerModels.forEach(m=>setDrawerPosition(m,m.target));render();return;}
 function step(now){const t=Math.min(1,(now-start)/260),e=1-(1-t)**3;drawerModels.forEach((m,i)=>setDrawerPosition(m,starts[i]+(m.target-starts[i])*e));render();if(t<1)drawerAnimation=requestAnimationFrame(step);else drawerAnimation=0}
 drawerAnimation=requestAnimationFrame(step);
}
function showDrawer(index){
 if(index<0||index>=drawerModels.length)return;
 openDrawerIndex=index;drawerMotion(index);
 const o=drawerContents[index];document.querySelector('#drawerTitle').textContent=o.title;document.querySelector('#drawerIcon').textContent=o.icon;document.querySelector('#drawerMessage').textContent=o.message;
 drawerButtons.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 if(drawerModal.hidden)drawerFocus=document.activeElement;
 drawerModal.hidden=false;drawerModal.querySelector('.close').focus();
}
function hideDrawer(){drawerModal.hidden=true;drawerFocus?.focus()}
function closeDrawer(){openDrawerIndex=-1;drawerMotion(-1);hideDrawer()}
function tapDrawer(index,isNote){
 if(isNote){showDrawer(index);return}
 if(openDrawerIndex===index){closeDrawer();return}
 openDrawerIndex=index;drawerMotion(index);
 drawerDialogTimer=setTimeout(()=>showDrawer(index),reduceMotion.matches?0:300);
}
drawerContents.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String(i+1);b.setAttribute('aria-label','Abrir gaveta '+(i+1));b.setAttribute('aria-pressed','false');b.onclick=()=>showDrawer(i);drawerButtons.appendChild(b)});
document.querySelector('#drawersBtn').onclick=()=>showDrawer(openDrawerIndex<0?0:openDrawerIndex);
document.querySelector('#shutDrawer').onclick=closeDrawer;
drawerModal.querySelectorAll('[data-close-drawer]').forEach(b=>b.onclick=hideDrawer);
function sayConversation(){const lines=[['Elis: '+routineState.line,'Sab: Só mais um pouquinho com você.'],['Sab: '+routineState.line,'Elis: Eu amo ficar aqui com você.']];const pair=lines[phraseIdx++%2];speech=pair[0];clearTimeout(conversationTimer);conversationTimer=setTimeout(()=>{speech=pair[1];render()},2000);render();clearTimeout(speechTimer);speechTimer=setTimeout(()=>{speech='';render()},4200)}
function interact(id){if(id==='tv'){RoomExtras.openTV();return}if(id==='calendar'){RoomExtras.openCalendar();return}if(id==='vinyl-player'){RoomExtras.openRecord();return}if(id.startsWith('drawer-note-')){tapDrawer(Number(id.slice(12)),true);return}if(id.startsWith('drawer-')){tapDrawer(Number(id.slice(7)),false);return}if(id.startsWith('mug-'))return;if(id.startsWith('photo-')){openPhotos(id.slice(6));return}if(id.startsWith('vinyl-')){openVinyls(id.slice(6));return}if(id.startsWith('hq-')){openCollection(Number(id.slice(3)));return}if(id==='dolls'){sayConversation()}else if(id==='heart'){prevFocus=document.activeElement;modal.hidden=false;document.querySelector('.close').focus()}}
function endPointer(e,cancel=false){
 if(!fingers.has(e.pointerId))return;const click=!cancel&&!gestureMoved&&fingers.size===1&&drag?.id===e.pointerId;
 fingers.delete(e.pointerId);pinch=null;
 if(fingers.size===1){const [id,p]=[...fingers.entries()][0];drag={x:p.x,y:p.y,yaw,pitch,id};gestureMoved=true}
 else{drag=null;area.classList.remove('dragging');setMovingQuality(false)}
 if(click){const r=canvas.getBoundingClientRect();const found=[...hitAreas].reverse().find(o=>pointIn([e.clientX-r.left,e.clientY-r.top],o.p));if(found)interact(found.id)}
}
area.addEventListener('pointerup',e=>endPointer(e));area.addEventListener('pointercancel',e=>endPointer(e,true));area.addEventListener('lostpointercapture',e=>endPointer(e,true));
area.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom-e.deltaY*.001,.72,1.6);schedule()},{passive:false});
document.querySelector('#out').onclick=()=>{zoom=clamp(zoom-.15,.7,1.6);update()};document.querySelector('#in').onclick=()=>{zoom=clamp(zoom+.15,.7,1.6);update()};document.querySelector('#reset').onclick=()=>{yaw=-34;pitch=-34;zoom=1;update()};
document.querySelector('#lights').onclick=e=>{night=!night;document.body.classList.toggle('night',night);e.currentTarget.setAttribute('aria-pressed',String(!night));e.currentTarget.setAttribute('aria-label',night?'Acender a luz do quarto':'Apagar a luz do quarto');document.querySelector('#lightText').textContent=night?'Luz apagada':'Luz acesa';render()};
function close(){modal.hidden=true;prevFocus?.focus()};modal.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);
document.addEventListener('keydown',e=>{if(RoomExtras.activeModal())return;if(!drawerModal.hidden){if(e.key==='Escape')hideDrawer();return}if(!photoModal.hidden){if(e.key==='Escape')closePhotos();else if(e.key==='ArrowLeft'){showPhoto(photoIndex-1);e.preventDefault()}else if(e.key==='ArrowRight'){showPhoto(photoIndex+1);e.preventDefault()}return}if(!vinylModal.hidden){if(e.key==='Escape')closeVinyls();return}if(e.key==='Escape'&&!libraryModal.hidden){closeCollection();return}if(!libraryModal.hidden)return;if(e.key==='Escape'&&!modal.hidden){close();return}if(!modal.hidden)return;if(e.key==='ArrowLeft')yaw=clamp(yaw-5,-62,-11);else if(e.key==='ArrowRight')yaw=clamp(yaw+5,-62,-11);else if(e.key==='ArrowUp')pitch=clamp(pitch-5,-57,-17);else if(e.key==='ArrowDown')pitch=clamp(pitch+5,-57,-17);else return;e.preventDefault();render()});

// Tiny low-frequency motion rather than a permanent high-FPS 3D render loop on phones.
// Connect controls only after all geometry and event handlers exist.
const select=document.querySelector('#recordSelect');
VINYLS.forEach(v=>{const o=document.createElement('option');o.value=v.key;o.textContent=v.title;select.append(o)});
RoomExtras.init({changed:state=>applyExtras(state,true),vinylSelect:selectVinyl,getVinyl:()=>{const v=VINYLS.find(x=>x.key===selectedVinyl);return v?{...v,src:roomAsset('assets/vinyls/'+v.file)}:null}});
document.querySelector('#tvFileVideo').addEventListener('loadeddata',()=>{paintTV();render()});
document.querySelector('#tvFileVideo').addEventListener('seeked',()=>{paintTV();render()});
syncRoutine(true);
setInterval(()=>syncRoutine(),15000);
breathingTimer=setInterval(breathe,200);
setInterval(()=>{if(!document.hidden&&!document.querySelector('.modal:not([hidden])')&&routineState.pose!==5&&!speech&&!fingers.size)sayConversation()},85000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncRoutine(true);else {dollFace.points=dollBase.map(p=>p.slice())}});
