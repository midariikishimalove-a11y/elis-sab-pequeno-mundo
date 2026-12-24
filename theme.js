// Character-inspired materials for the original handcrafted diorama.
// All supplied posters, album sleeves, portraits and comics stay untouched.
function applyCharacterTheme(){
 const mat=(key,w,h,paint)=>material(key,w,h,paint,false);
 function wallpaper(g,w,h,a,b,ink,hi){
  paperWall(g,w,h,a,b);
  for(let x=12;x<w;x+=48)line(g,x,0,x,h,hi,1);
  for(let y=30;y<h;y+=65)for(let x=24;x<w;x+=48){
   let cx=x+(Math.floor(y/65)%2?24:0);g.save();g.translate(cx,y);g.strokeStyle=ink;g.lineWidth=1.5;
   for(let k of [-1,1]){g.beginPath();g.moveTo(0,25);g.bezierCurveTo(k*19,10,k*21,-4,0,-25);g.bezierCurveTo(k*7,-9,k*12,0,0,11);g.stroke();g.beginPath();g.moveTo(0,2);g.bezierCurveTo(k*19,3,k*15,-14,k*6,-11);g.bezierCurveTo(k*2,-8,k*4,-4,k*7,-5);g.stroke()}
   g.fillStyle=hi;g.beginPath();g.moveTo(0,-27);g.lineTo(3,-21);g.lineTo(0,-15);g.lineTo(-3,-21);g.closePath();g.fill();g.restore();
  }
  for(let y of [5,12,h-13,h-5])line(g,0,y,w,y,hi,1.7);
 }
 mat('back',1104,612,(g,w,h)=>wallpaper(g,w,h,'#895367','#653b50','#381e365c','#efb4c844'));
 mat('left',724,612,(g,w,h)=>wallpaper(g,w,h,'#725d83','#514064','#2d1b455f','#e0c0e541'));
 mat('cardboard',360,36,(g,w,h)=>{fill(g,w,h,'#4e3545');for(let y=2;y<h;y+=6){line(g,0,y,w,y,'#987486',1.2);line(g,0,y+2,w,y+2,'#302331',1)}});
 mat('floor',1104,748,(g,w,h)=>{
  fill(g,w,h,'#3e3038');const cols=['#795c61','#8a706e','#70575d','#987977','#82646b','#735960'];
  for(let z=0;z<h;z+=46){let x=-Math.floor(rand()*130);while(x<w){let len=150+Math.floor(rand()*130);g.fillStyle=cols[Math.floor(rand()*cols.length)];g.fillRect(x+1,z+1,len-1,44);
   for(let j=0;j<19;j++){let y=z+3+rand()*40;line(g,x+3,y,x+len-3,y+Math.sin(j)*1.7,rand()>.5?'#301b2c35':'#f3d1ca28',.8)}line(g,x+2,z+2,x+len-2,z+2,'#c29e977a',1);x+=len}}
 });
 for(const [key,w,h,a,b] of [['oak',256,112,'#5e4652','#352833'],['oakTop',240,120,'#80616b','#493640'],['shelfWood',150,75,'#624756','#352a3b'],['whiteBoard',180,70,'#574052','#3c2b38']]){
  mat(key,w,h,(g,w,h)=>grainWood(g,w,h,a,b));
 }
 mat('posterPaper',32,32,(g,w,h)=>fill(g,w,h,'#e6c8cb'));
 mat('drawerCream',100,31,(g,w,h)=>{grad(g,w,h,'#62495e','#433144');g.strokeStyle='#b990a77a';g.lineWidth=1.5;g.strokeRect(1,1,w-2,h-2);g.fillStyle='#c6b6ce';g.beginPath();g.arc(w/2,h/2,3.4,0,Math.PI*2);g.fill();g.fillStyle='#f9e4ef';g.beginPath();g.arc(w/2-1,h/2-1,1.2,0,Math.PI*2);g.fill()});
 mat('linen',400,430,(g,w,h)=>{grad(g,w,h,'#d4b9cb','#b197ae');for(let i=0;i<w*h/8;i++){g.fillStyle=rand()>.5?'#f5e4eb26':'#39243e18';g.fillRect(rand()*w,rand()*h,1.4,.7)}for(let x=0;x<w;x+=30)line(g,x,0,x,h,'#7f638030',1);for(let y=0;y<h;y+=30)line(g,0,y,w,y,'#7f638030',1)});
 mat('linenSide',220,25,(g,w,h)=>{grad(g,w,h,'#baa2b8','#8b718e');for(let x=0;x<w;x+=16)line(g,x,0,x,h,'#715b791c',1);line(g,0,3,w,3,'#f8dfe799',1.5)});
 function tartan(g,w,h){
  fill(g,w,h,'#7b3b57');
  for(let x=0;x<w;x+=62){g.fillStyle='#33223ecc';g.fillRect(x,0,29,h);g.fillStyle='#c58cae99';g.fillRect(x+34,0,4,h)}
  for(let y=0;y<h;y+=62){g.fillStyle='#34243dd0';g.fillRect(0,y,w,28);g.fillStyle='#e5b1bc8c';g.fillRect(0,y+34,w,3)}
  for(let i=0;i<w*h/6;i++){g.fillStyle=rand()>.5?'#fff1ee1d':'#33182f1d';g.fillRect(rand()*w,rand()*h,1,1)}
  g.strokeStyle='#dab2c3b0';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8);
  for(let x=10;x<w-5;x+=9){g.beginPath();g.arc(x,h-10,4.5,0,Math.PI);g.stroke()}
 }
 mat('plaid',420,290,tartan);mat('plaidDrop',420,110,tartan);
 mat('gridPillow',160,80,(g,w,h)=>{grad(g,w,h,'#8c425b','#622840');for(let x=0;x<w;x+=22)line(g,x,0,x,h,'#d4a1b1aa',1.4);for(let y=0;y<h;y+=22)line(g,0,y,w,y,'#d4a1b1aa',1.4);g.strokeStyle='#edc0c8aa';g.strokeRect(4,4,w-8,h-8)});
 mat('lilacPillow',120,72,(g,w,h)=>{grad(g,w,h,'#ac91bf','#755888');g.strokeStyle='#efcfdfa0';g.strokeRect(4,4,w-8,h-8);g.fillStyle='#f0dce3';g.beginPath();g.arc(w/2,h/2,12,0,Math.PI*2);g.fill();g.fillStyle='#9473a2';g.beginPath();g.arc(w/2+5,h/2-4,11,0,Math.PI*2);g.fill();star(g,77,25,4,'#edd4d8');star(g,40,43,2.5,'#edd4d8')});
 mat('rosePillow',100,70,(g,w,h)=>{grad(g,w,h,'#b24a63','#762b49');g.strokeStyle='#eab9c5a0';g.strokeRect(4,4,w-8,h-8);g.strokeStyle='#f4c9c5';g.lineWidth=1.8;for(let i=0;i<4;i++){g.beginPath();g.arc(w/2,h/2,4+i*3,i*.8,i*.8+Math.PI*1.74);g.stroke()}line(g,50,46,43,56,'#edc8c4',1.5);line(g,46,52,35,49,'#edc8c4',1.5)});
 mat('rugOval',420,300,(g,w,h)=>{
  g.beginPath();g.ellipse(w/2,h/2,w/2-3,h/2-3,0,0,Math.PI*2);g.clip();fill(g,w,h,'#66364f');
  for(let i=0;i<w*h/2;i++){g.fillStyle=['#ba8caa7a','#351e3670','#e5b8ce60','#80537399'][Math.floor(rand()*4)];g.fillRect(rand()*w,rand()*h,1+rand()*2,1+rand()*2)}
  for(let k of [13,20,28]){g.beginPath();g.ellipse(w/2,h/2,w/2-k,h/2-k*.74,0,0,Math.PI*2);g.strokeStyle=k===20?'#30223ecc':'#e2b3c9aa';g.lineWidth=k===20?4:3;g.stroke()}
  text(g,'♡',w/2,h/2,75,'#f0c7d7');for(let x of [w*.26,w*.74])star(g,x,h/2,11,'#dfb9cf');
 });
 mat('window',116,165,(g,w,h)=>{
  let sky=g.createLinearGradient(0,0,0,h);['#241a38','#5b406b','#aa7b9c','#bb778a'].forEach((c,i)=>sky.addColorStop(i/3,c));fill(g,w,h,sky);
  g.fillStyle='#f4e0e5';g.beginPath();g.arc(57,27,13,0,Math.PI*2);g.fill();for(let i=0;i<11;i++)star(g,8+rand()*100,10+rand()*75,1+rand()*1.5,'#e9d8e2b0');
  for(let i=0;i<7;i++){let x=rand()*w,y=55+rand()*62;g.fillStyle='#f0cdd344';g.beginPath();g.ellipse(x,y,28+rand()*15,5+rand()*4,-.04,0,Math.PI*2);g.fill()}
  g.fillStyle='#48374f';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=22)g.lineTo(x,h-12-rand()*19);g.lineTo(w,h);g.fill();
  g.strokeStyle='#392c43';g.lineWidth=7;g.strokeRect(3,3,w-6,h-6);line(g,w/2,0,w/2,h,'#4f3748',5);line(g,0,h/2,w,h/2,'#4f3748',4);
 });
 mat('curtain',64,184,(g,w,h)=>{for(let x=0;x<w;x++){const k=.5+.5*Math.cos(x/64*6*Math.PI);g.fillStyle='rgb('+Math.round(43+k*43)+','+Math.round(23+k*23)+','+Math.round(47+k*45)+')';g.fillRect(x,0,1,h)}for(let x=5;x<w;x+=15)line(g,x,2,x+2,h-4,'#eac3d135',1);line(g,0,h-4,w,h-4,'#ba92b47a',2)});
 mat('shade',48,43,(g,w,h)=>{grad(g,w,h,'#c36f8d','#762b50');for(let x=0;x<w;x+=7)line(g,w/2,0,x,h,'#f6c9d555',1);line(g,0,h-2,w,h-2,'#e4a8ad',2)});
 mat('chairCushion',96,90,(g,w,h)=>{grad(g,w,h,'#9975a7','#674a78');for(let i=0;i<500;i++){g.fillStyle=rand()>.5?'#ffffff24':'#402a4a26';g.fillRect(rand()*w,rand()*h,1,1)}g.strokeStyle='#e2c5db88';g.strokeRect(4,4,w-8,h-8)});
 mat('pot',64,48,(g,w,h)=>{grad(g,w,h,'#ab5a72','#6d314d');for(let x=8;x<w;x+=14)line(g,x,3,x,h-4,'#e5a2b550',1);line(g,0,4,w,4,'#e2b4c4',3)});
}
