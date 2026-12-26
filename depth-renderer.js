const cutoutHint=key=>/^(contact|wallLight|wireBack|wireLeft|dolls|guitar|plantLeaf|photoCord|heart|bulb|bloom-|rugOval|record|birthday|spin-)/.test(key);
/* Tiny WebGL renderer. Depth testing, texture sampling and alpha cutouts.
   CPU-side camera projections are shared with the hit testing and fallback. */
class DepthRenderer{
  constructor(canvas){
    this.canvas=canvas;const gl=canvas.getContext('webgl',{alpha:true,depth:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL unavailable');this.gl=gl;
    const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
    let vs=compile(gl.VERTEX_SHADER,'attribute vec3 position; attribute vec2 uv; varying vec2 texCoord; void main(){ gl_Position=vec4(position,1.0); texCoord=uv; }');
    let fs=compile(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 texCoord; uniform sampler2D tex; uniform float brightness; uniform int layer; void main(){vec4 color=texture2D(tex,texCoord); if(color.a<0.012)discard; if(layer==0 && color.a<0.980392)discard; if(layer==1 && color.a>=0.980392)discard; gl_FragColor=vec4(color.rgb*brightness,color.a); }');
    const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
    this.program=p;this.position=gl.getAttribLocation(p,'position');this.uv=gl.getAttribLocation(p,'uv');this.brightness=gl.getUniformLocation(p,'brightness');this.texUniform=gl.getUniformLocation(p,'tex');this.layer=gl.getUniformLocation(p,'layer');this.buffer=gl.createBuffer();this.textures=new Map();
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.uniform1i(this.texUniform,0);
  }
  resize(w,h,dpr){this.canvas.width=Math.round(w*dpr);this.canvas.height=Math.round(h*dpr);this.canvas.style.width=w+'px';this.canvas.style.height=h+'px';this.gl.viewport(0,0,this.canvas.width,this.canvas.height)}
  texture(image){
    const gl=this.gl;if(this.textures.has(image))return this.textures.get(image);
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const pot=n=>Math.max(2,Math.min(1024,2**Math.round(Math.log2(n))));const iw=image.width||image.naturalWidth,ih=image.height||image.naturalHeight;let src=image;const tw=pot(iw),th=pot(ih);if(tw!==iw||th!==ih){src=document.createElement('canvas');src.width=tw;src.height=th;const c=src.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(image,0,0,tw,th)}gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);this.textures.set(image,t);return t;
  }
  render(list,materials,w,h,night){
    const gl=this.gl;if(gl.isContextLost())return;
    gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(this.program);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.enableVertexAttribArray(this.position);gl.enableVertexAttribArray(this.uv);gl.vertexAttribPointer(this.position,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(this.uv,2,gl.FLOAT,false,20,12);
    for(let layer=0;layer<2;layer++){gl.depthMask(layer===0);gl.uniform1i(this.layer,layer);
    for(const {f,p} of list){
      if(layer===1&&!cutoutHint(f.tex))continue;
      const img=materials[f.tex];if(!img||night&&f.id==='bulb')continue;
      const s=f.shade*(night&&f.id!=='bulb'?.64:1);gl.uniform1f(this.brightness,s);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.texture(img));
      const verts=[];const uv=[[0,0],[1,0],[1,1],[0,1]];
      for(const i of [0,1,2,0,2,3]){const a=p[i];verts.push(a[0]/w*2-1,1-a[1]/h*2,-a[2]/1000,uv[i][0],uv[i][1])}
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STREAM_DRAW);gl.drawArrays(gl.TRIANGLES,0,6);
    }}gl.depthMask(true);
  }
}

/* CPU depth buffer for devices/embedded browsers without WebGL.
   All fragments are depth-tested exactly, not ordered by face centroid. */
function halfTexture(t){
 const w=Math.max(1,Math.ceil(t.w/2)),h=Math.max(1,Math.ceil(t.h/2)),p=new Uint32Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let sa=0,sr=0,sg=0,sb=0,n=0;
  for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){let xx=x*2+dx,yy=y*2+dy;if(xx>=t.w||yy>=t.h)continue;let px=t.p[yy*t.w+xx],a=px>>>24;sa+=a;sr+=(px&255)*a;sg+=((px>>>8)&255)*a;sb+=((px>>>16)&255)*a;n++}
  if(sa)p[y*w+x]=(Math.round(sa/n)<<24)|(Math.round(sb/sa)<<16)|(Math.round(sg/sa)<<8)|Math.round(sr/sa);
 }
 return {w,h,p};
}
class SoftwareDepthRenderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:true});if(!this.ctx)throw Error('Canvas unavailable');this.textures=new Map();}
 resize(w,h,dpr,moving=false){
   const cap=Math.min(dpr,Math.sqrt((moving?420000:920000)/(w*h)),moving?1.15:1.65);
   this.w=Math.max(1,Math.round(w*cap));this.h=Math.max(1,Math.round(h*cap));this.canvas.width=this.w;this.canvas.height=this.h;this.canvas.style.width=w+'px';this.canvas.style.height=h+'px';
   this.img=this.ctx.createImageData(this.w,this.h);this.pix=new Uint32Array(this.img.data.buffer);this.depth=new Float32Array(this.w*this.h);
 }
 texture(image){
   if(this.textures.has(image))return this.textures.get(image);
   const c=document.createElement('canvas');c.width=image.width||image.naturalWidth;c.height=image.height||image.naturalHeight;
   const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(image,0,0,c.width,c.height);const t={w:c.width,h:c.height,p:new Uint32Array(x.getImageData(0,0,c.width,c.height).data.buffer)};let alpha=false;for(const px of t.p)if((px>>>24)<255){alpha=true;break}const levels=[t];while((levels[levels.length-1].w>3||levels[levels.length-1].h>3)&&levels.length<10)levels.push(halfTexture(levels[levels.length-1]));const info={levels,alpha};this.textures.set(image,info);return info;
 }
 render(list,materials,w,h,night){
   if(!this.img)return;this.pix.fill(0);this.depth.fill(-10000);
   const sx=this.w/w,sy=this.h/h,transparent=[];
   for(const {f,p} of list){
     const img=materials[f.tex];if(!img||night&&f.id==='bulb')continue;
     const info=this.texture(img),base=info.levels[0],br=f.shade*(night&&f.id!=='bulb'?.64:1);
     const edge=(a,b)=>Math.hypot((p[a][0]-p[b][0])*sx,(p[a][1]-p[b][1])*sy);
     const rate=Math.max(base.w/Math.max(1,(edge(0,1)+edge(3,2))/2),base.h/Math.max(1,(edge(0,3)+edge(1,2))/2),1),level=Math.min(info.levels.length-1,Math.max(0,Math.floor(Math.log2(rate)+.35))),t=info.levels[level];
     const q=p.map(([x,y,z],i)=>[x*sx,y*sy,z,i===1||i===2?t.w-1:0,i>=2?t.h-1:0]);
     this.tri(q[0],q[1],q[2],t,br,false,false);this.tri(q[0],q[2],q[3],t,br,false,true);if(info.alpha||cutoutHint(f.tex))transparent.push({q,t,br});
   }
   for(const {q,t,br} of transparent){this.tri(q[0],q[1],q[2],t,br,true,false);this.tri(q[0],q[2],q[3],t,br,true,true);}
   this.ctx.putImageData(this.img,0,0);
 }
 tri(a,b,c,t,br,blend=false,second=false){
   const W=this.w,H=this.h,buf=this.pix,depth=this.depth;
   const x0=a[0],y0=a[1],x1=b[0],y1=b[1],x2=c[0],y2=c[1];
   const den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(Math.abs(den)<.01)return;
   const minX=Math.max(0,Math.floor(Math.min(x0,x1,x2))),maxX=Math.min(W-1,Math.ceil(Math.max(x0,x1,x2)));
   const minY=Math.max(0,Math.floor(Math.min(y0,y1,y2))),maxY=Math.min(H-1,Math.ceil(Math.max(y0,y1,y2)));
   const dA=(y1-y2)/den,dB=(y2-y0)/den,dC=-dA-dB;
   const eA=(x2-x1)/den,eB=(x0-x2)/den,eC=-eA-eB;
   const zdx=dA*a[2]+dB*b[2]+dC*c[2],udx=dA*a[3]+dB*b[3]+dC*c[3],vdx=dA*a[4]+dB*b[4]+dC*c[4];
   const tex=t.p,tw=t.w,th=t.h;
   for(let y=minY;y<=maxY;y++){
     let A=dA*(minX+.5-x2)+eA*(y+.5-y2),B=dB*(minX+.5-x2)+eB*(y+.5-y2),C=1-A-B;
     let Z=A*a[2]+B*b[2]+C*c[2],U=A*a[3]+B*b[3]+C*c[3],V=A*a[4]+B*b[4]+C*c[4];
     let o=y*W+minX;
     for(let x=minX;x<=maxX;x++,o++,A+=dA,B+=dB,C+=dC,Z+=zdx,U+=udx,V+=vdx){
       if(A<-.0002||B<-.0002||C<-.0002||(blend&&second&&C<.00001)||Z<depth[o]-.0001)continue;
       const u=Math.min(tw-1,Math.max(0,U+.5|0)),v=Math.min(th-1,Math.max(0,V+.5|0));
       const p=tex[v*tw+u],alpha=p>>>24;if(blend?(alpha<3||alpha>=250):(alpha<250))continue;
       let r=(p&255)*br|0,g=((p>>>8)&255)*br|0,bv=((p>>>16)&255)*br|0;
       if(blend){const dst=buf[o],da=dst>>>24,sa=alpha/255,oa=sa+da/255*(1-sa);if(oa>0){const fac=da/255*(1-sa);r=(r*sa+(dst&255)*fac)/oa|0;g=(g*sa+((dst>>>8)&255)*fac)/oa|0;bv=(bv*sa+((dst>>>16)&255)*fac)/oa|0;}buf[o]=((oa*255|0)<<24)|(bv<<16)|(g<<8)|r}
       else buf[o]=0xff000000|(bv<<16)|(g<<8)|r;
       if(!blend)depth[o]=Z;
     }
   }
 }
}
