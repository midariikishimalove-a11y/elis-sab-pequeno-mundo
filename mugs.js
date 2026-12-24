// Small glazed cups sculpted as a matched pair. They are genuine curved,
// hollow 3D surfaces, rather than flat rectangles or pasted photographs.
function createMugPair(T,F,face,V,material,grad,fill,line,text,rad){
 const begin=F.length, model=[];
 const ANG=rad(28), cos=Math.cos(ANG),sin=Math.sin(ANG), N=28;
 const colors={
  elis:{skin:'#b92e47',light:'#e56b76',dark:'#8f2037',hair:'#f8e8d4',handle:'#e8cfc3',inside:'#eed5cf'},
  sab:{skin:'#a777b6',light:'#d39bd6',dark:'#82538f',hair:'#302538',handle:'#9465a7',inside:'#e4cbe7'}
 };
 function solid(key,col){material(key,8,8,(g,w,h)=>fill(g,w,h,col),false);return key}
 function ellipse(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
 function path(g,c,fn){g.fillStyle=c;g.beginPath();fn(g);g.closePath();g.fill()}
 function stroke(g,c,l,fn){g.beginPath();fn(g);g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.stroke()}
 function faceTexture(name,c){
  const c0=document.createElement('canvas');c0.width=840;c0.height=240;
  const g=c0.getContext('2d'),w=c0.width,h=c0.height;
  grad(g,w,h,c.light,c.skin);
  // Bold molded hairline and thick curved locks wrapping around the cup.
  path(g,c.hair,g=>{g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,90);g.bezierCurveTo(730,60,630,42,552,60);g.bezierCurveTo(520,30,491,94,457,74);g.bezierCurveTo(422,56,419,110,390,87);g.bezierCurveTo(348,65,331,112,292,81);g.bezierCurveTo(258,40,205,70,172,78);g.lineTo(0,88)});
  if(name==='elis'){
   path(g,'#fff6e4',g=>{g.moveTo(275,4);g.bezierCurveTo(324,3,350,13,370,31);g.bezierCurveTo(390,50,363,67,336,65);g.bezierCurveTo(355,47,331,36,304,42);g.bezierCurveTo(279,49,268,76,253,102);g.bezierCurveTo(245,50,249,22,275,4)});
   path(g,'#fff6e4',g=>{g.moveTo(418,2);g.bezierCurveTo(462,2,506,15,521,39);g.bezierCurveTo(534,56,520,84,493,92);g.bezierCurveTo(510,68,480,48,453,38);g.bezierCurveTo(427,27,412,33,400,50);g.bezierCurveTo(388,33,401,9,418,2)});
   for(let i=0;i<5;i++)stroke(g,'#bd9a93',2,g=>{g.moveTo(264+i*11,18);g.bezierCurveTo(302+i*12,24,324+i*8,43,328+i*8,59)});
   for(let i=0;i<4;i++)stroke(g,'#c5a59b',2,g=>{g.moveTo(426+i*13,13);g.bezierCurveTo(459+i*11,22,475+i*10,36,484+i*8,63)});
  }else{
   path(g,'#3e2949',g=>{g.moveTo(275,0);g.lineTo(541,0);g.bezierCurveTo(557,30,524,78,490,91);g.lineTo(505,58);g.bezierCurveTo(485,76,470,94,449,105);g.lineTo(455,65);g.bezierCurveTo(415,105,389,103,361,75);g.lineTo(338,111);g.bezierCurveTo(337,74,301,100,279,86);g.lineTo(293,63);g.bezierCurveTo(258,82,242,64,242,48)});
   for(let i=0;i<5;i++)stroke(g,'#785087',3,g=>{g.moveTo(297+i*35,7);g.bezierCurveTo(273+i*36,25,333+i*28,50,350+i*27,61)});
  }
  // Blushed cheeks, dark eyelashes, brows, and painted facial details.
  ellipse(g,328,175,30,15,name==='elis'?'#9d2440':'#b66a9e');
  ellipse(g,512,175,30,15,name==='elis'?'#9d2440':'#b66a9e');
  for(const x of [369,471]){
   stroke(g,name==='elis'?'#60172d':'#33223f',6,g=>{g.moveTo(x-29,108);g.quadraticCurveTo(x,96,x+27,107)});
   if(name==='elis'){
    path(g,'#140b18',g=>{g.moveTo(x-32,135);g.quadraticCurveTo(x-5,119,x+28,132);g.quadraticCurveTo(x+41,163,x+1,169);g.quadraticCurveTo(x-36,166,x-32,135)});
    for(let i=0;i<4;i++){const dir=x<420?-1:1;stroke(g,'#130914',5,g=>{g.moveTo(x+dir*(14+i*5),138+i*1.5);g.quadraticCurveTo(x+dir*(30+i*5),125-i*2,x+dir*(34+i*7),116-i*3)})}
   }else{
    path(g,'#f3e3e5',g=>{g.moveTo(x-30,138);g.quadraticCurveTo(x,126,x+30,138);g.quadraticCurveTo(x+10,157,x-5,157);g.quadraticCurveTo(x-23,156,x-30,138)});
    ellipse(g,x+7,143,10,12,'#b33755');ellipse(g,x+7,143,4,10,'#311326');
    stroke(g,'#1c1524',5,g=>{g.moveTo(x-33,136);g.quadraticCurveTo(x,129,x+32,137)});
    stroke(g,'#201725',5,g=>{g.moveTo(x-30,137);g.lineTo(x-40,124)});
   }
  }
  if(name==='sab'){
   g.strokeStyle='#211625';g.lineWidth=9;g.lineJoin='round';g.strokeRect(330,119,78,45);g.strokeRect(432,119,78,45);
   stroke(g,'#211625',8,g=>{g.moveTo(409,132);g.quadraticCurveTo(420,126,431,132)});
   stroke(g,'#211625',5,g=>{g.moveTo(329,125);g.lineTo(301,117);g.moveTo(511,125);g.lineTo(540,115)});
  }else{
   let seed=47;for(let j=0;j<34;j++){seed=(seed*1664525+1013904223)>>>0;let px=336+seed/4294967296*168;seed=(seed*1664525+1013904223)>>>0;let py=165+seed/4294967296*22;ellipse(g,px,py,1.7+(j%3)*.5,1.8,'#732035')}
  }
  ellipse(g,420,172,7,4,c.dark);
  path(g,name==='elis'?'#731b34':'#462741',g=>{g.moveTo(395,193);g.quadraticCurveTo(420,181,445,193);g.quadraticCurveTo(420,213,395,193)});
  if(name==='sab'){
   for(const x of [406,434]){path(g,'#f7f1e5',g=>{g.moveTo(x-5,192);g.lineTo(x+5,192);g.lineTo(x,201)});ellipse(g,x,214,3.8,3.8,'#513c59');ellipse(g,x-1,213,2.7,2.7,'#e5dce9')}
  }
  // A soft streak of glaze highlights on the hair and cheek.
  stroke(g,'#ffffff4a',6,g=>{g.moveTo(279,13);g.quadraticCurveTo(265,30,270,48)});
  stroke(g,'#ffffff31',4,g=>{g.moveTo(312,97);g.quadraticCurveTo(305,112,307,130)});
  const bands=[[0,55],[55,210],[210,h]];
  for(let band=0;band<bands.length;band++)for(let j=0;j<N;j++){
   const [a,b]=bands[band],part=document.createElement('canvas');part.width=w/N;part.height=b-a;
   part.getContext('2d').drawImage(c0,j*w/N,a,w/N,b-a,0,0,part.width,part.height);T[name+'-cup-'+band+'-'+j]=part;
  }
 }
 function build(name,cx,cz,side){
  const c=colors[name],id='mug-'+name;faceTexture(name,c);
  const skin=solid(name+'-glaze',c.skin),rim=solid(name+'-rim',c.hair),inside=solid(name+'-inside',c.inside),handle=solid(name+'-handle',c.handle);
  const yTop=49.5,yBottom=73.4,r=10.5,prof=[[yTop,10.5],[yTop+5.5,11],[yBottom-3.4,10],[yBottom,8.4]];
  const at=(a,y,rr)=>V(cx+Math.sin(a+ANG)*rr,y,cz+Math.cos(a+ANG)*rr);
  for(let i=0;i<N;i++){
   const a=-Math.PI+2*Math.PI*i/N,b=a+2*Math.PI/N,m=(a+b)/2+ANG,normal=V(Math.sin(m),0,Math.cos(m)),shade=.84+.15*Math.cos(m-.4);
   // The cylindrical outer wall has three bands that follow its rounded profile.
   for(let j=0;j<3;j++){const [y1,r1]=prof[j],[y2,r2]=prof[j+1];face([at(a,y1,r1),at(b,y1,r1),at(b,y2,r2),at(a,y2,r2)],normal,name+'-cup-'+j+'-'+i,3,id,shade)}
   face([at(a,yTop,r-1.7),at(b,yTop,r-1.7),at(b,yTop,r),at(a,yTop,r)],V(0,-1,0),rim,3,id,1);
   face([at(b,yTop,r-1.7),at(a,yTop,r-1.7),at(a,yBottom-4,7.2),at(b,yBottom-4,7.2)],V(-Math.sin(m),0,-Math.cos(m)),inside,3,id,.68);
   face([at(a,yBottom-4,7.2),at(b,yBottom-4,7.2),V(cx,yBottom-4,cz),V(cx,yBottom-4,cz)],V(0,-1,0),inside,3,id,.59);
  }
  // A real oval hollow handle with round tubular ceramic sides.
  const ux=cos*side,uz=-sin*side,hx=cx+ux*11.4,hz=cz+uz*11.4,hy=yTop+12;
  const R1=5.6,R2=8.2,tube=1.65;
  const handlePoint=(a,b)=>{const rr=R1*Math.cos(a),vv=R2*Math.sin(a);return V(hx+ux*(rr+tube*Math.cos(a)*Math.cos(b))+sin*tube*Math.sin(b),hy+vv+tube*Math.sin(a)*Math.cos(b),hz+uz*(rr+tube*Math.cos(a)*Math.cos(b))+cos*tube*Math.sin(b))};
  for(let i=0;i<20;i++)for(let j=0;j<7;j++){
   const a=i*Math.PI*2/20,b=(i+1)*Math.PI*2/20,c0=j*Math.PI*2/7,d0=(j+1)*Math.PI*2/7,m=(a+b)/2,k=(c0+d0)/2;
   const normal=V(ux*Math.cos(m)*Math.cos(k)+sin*Math.sin(k),Math.sin(m)*Math.cos(k),uz*Math.cos(m)*Math.cos(k)+cos*Math.sin(k));
   face([handlePoint(a,c0),handlePoint(b,c0),handlePoint(b,d0),handlePoint(a,d0)],normal,handle,3,id,.84+.16*Math.max(0,-normal[1]));
  }

 }
 build('elis',105,-78,-1);build('sab',135,-78,1);
 return F.slice(begin);
}
