// Geometría de la caja: solo cálculos, sin pantalla. Medidas en mm.
const PARED=2, SUELO=2, TAPA=2.4, LABIO=4, SEP=1.6, DIBUJO=0.6;

const area=p=>{let s=0;for(let i=0,n=p.length;i<n;i++){const a=p[i],b=p[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1]}return s/2};
const limpia=p=>{ // quita puntos repetidos o alineados
  let q=p.filter((a,i)=>{const b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>0.012});
  return q.filter((b,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length];return Math.abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>1e-5});
};
const dentro=(pt,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
const circulo=(x,y,r,n=32,ry=r)=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI;return[x+r*Math.cos(a),y+ry*Math.sin(a)]});
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

// Triángulos de una cara plana. Cada punto se mueve unas milésimas: con muchos huecos alineados, si no, se pierden puntos
function tapaTri(cont,huecos){
  let k=0;const V=a=>{k++;return new THREE.Vector2(a[0]+.0015*Math.sin(k*12.9898),a[1]+.0015*Math.sin(k*78.233))};
  const vc=cont.map(V),vh=huecos.map(h=>h.map(V)),J=[vc,...vh].flat();
  return THREE.ShapeUtils.triangulateShape(vc,vh).map(([a,b,c])=>{const p=J[a],q=J[b],r=J[c];return(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x)<0?[a,c,b]:[a,b,c]});
}
// Sólido entre varias secciones con los mismos puntos: [[polígono, altura], ...]. "map" lo coloca en el espacio
function loft(out,secs,map=(u,v,w)=>[u,v,w]){
  (out.partes??=[]).push(out.length);
  if(area(secs[0][0])<0)secs=secs.map(([p,w])=>[p.slice().reverse(),w]);
  const P=secs.map(([p,w])=>p.map(q=>map(q[0],q[1],w))),n=P[0].length,f=P[P.length-1];
  for(const[a,b,c]of tapaTri(secs[0][0],[]))out.push(...P[0][a],...P[0][c],...P[0][b],...f[a],...f[b],...f[c]);
  for(let k=0;k<P.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=P[k][i],b=P[k][j],c=P[k+1][j],d=P[k+1][i];out.push(...a,...b,...c,...a,...c,...d)}
}

// Añade a "out" un prisma cerrado (contorno con agujeros) entre z0 y z1
function prisma(out,cont,huecos,z0,z1){
  cont=limpia(cont);huecos=huecos.map(limpia);
  if(area(cont)<0)cont=cont.slice().reverse();
  huecos=huecos.map(h=>area(h)>0?h.slice().reverse():h);
  (out.partes??=[]).push(out.length);
  const todos=[cont,...huecos].flat();
  for(const[a,b,c]of tapaTri(cont,huecos)){const A=todos[a],B=todos[b],C=todos[c];out.push(...A,z1,...B,z1,...C,z1,...A,z0,...C,z0,...B,z0)}
  for(const p of[cont,...huecos])for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    out.push(...a,z0,...b,z0,...b,z1,...a,z0,...b,z1,...a,z1);
  }
}

const hueca=m=>m.esquina==='concava'||m.esquina==='escalon'; // esquinas metidas: por dentro, la pared va en chaflán
const chaf=m=>m.esquina==='poly'||m.esquina==='octo'||hueca(m);
function radio(esq,ex,ey){const X=ex/2,Y=ey/2;return hueca({esquina:esq})?12.7:esq==='octo'?Math.max(8,Math.min(Math.min(ex,ey)*.3,X-10,Y-3)):esq==='capsula'?Math.max(8,Math.min(Y-.6,X-10)):8}
// Contorno de la caja metido "d" mm hacia dentro
function contorno(m,d){
  const x=m.ex/2-d,y=m.ey/2-d;
  if(m.esquina==='recta')return rect(-x,-y,x,y);
  if(hueca(m)&&d<.95){
    const n=6.4,k=m.esquina==='escalon'?[[x,y-n],[x-n,y-n],[x-n,y]]:Array.from({length:11},(_,i)=>{const a=-(90+9*i)*Math.PI/180;return[x+9*Math.cos(a),y+9*Math.sin(a)]});
    return[[1,-1],[1,1],[-1,1],[-1,-1]].flatMap(([a,b])=>{const q=k.map(([u,v])=>[a*u,b*v]);return a*b<0?q.reverse():q});
  }
  const c=m.r-(chaf(m)?0.5858*d:d);
  if(c<0.3)return rect(-x,-y,x,y);
  if(chaf(m))return[[-x+c,-y],[x-c,-y],[x,-y+c],[x,y-c],[x-c,y],[-x+c,y],[-x,y-c],[-x,-y+c]];
  const p=[],n=Math.max(12,Math.round(m.r*.6));
  [[x-c,-y+c,-90],[x-c,y-c,0],[-x+c,y-c,90],[-x+c,-y+c,180]].forEach(([cx,cy,g])=>{for(let i=0;i<=n;i++){const a=(g+90*i/n)*Math.PI/180;p.push([cx+c*Math.cos(a),cy+c*Math.sin(a)])}});
  return p;
}

// Dibujos de la tapa, en un cuadro de -1 a 1
const giro=(p,g)=>{const c=Math.cos(g*Math.PI/180),s=Math.sin(g*Math.PI/180);return p.map(([x,y])=>[x*c-y*s,x*s+y*c])};
const arco=(r0,r1,cy)=>{const p=[];for(let i=0;i<=20;i++){const a=(45+90*i/20)*Math.PI/180;p.push([r1*Math.cos(a),cy+r1*Math.sin(a)])}for(let i=20;i>=0;i--){const a=(45+90*i/20)*Math.PI/180;p.push([r0*Math.cos(a),cy+r0*Math.sin(a)])}return p};
const arcoI=(x,y,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const g=(a+(b-a)*i/n)*Math.PI/180;return[x+r*Math.cos(g),y+r*Math.sin(g)]});
const ICONOS={
  nada:['Sin dibujo',[]],
  destornillador:['Destornillador',[giro([[-.22,.2],[.22,.2],[.3,.35],[.3,1.05],[.2,1.2],[-.2,1.2],[-.3,1.05],[-.3,.35]],-45),giro([[-.1,.08],[-.1,-.8],[-.2,-.95],[-.2,-1.2],[.2,-1.2],[.2,-.95],[.1,-.8],[.1,.08]],-45)]],
  rayo:['Rayo',[[[.25,1],[-.65,-.12],[-.08,-.12],[-.3,-1],[.65,.22],[.08,.22]]]],
  engranaje:['Engranaje',[Array.from({length:32},(_,i)=>{const a=(i-.5)/32*2*Math.PI,r=(i%4<2)?1:.74;return[r*Math.cos(a),r*Math.sin(a)]}),circulo(0,0,.34)]],
  senal:['Señal',[circulo(0,-.72,.2,24),arco(.45,.75,-.72),arco(1,1.3,-.72),arco(1.5,1.72,-.72)]],
  pila:['Pila',[[[-1,-.5],[.78,-.5],[.78,-.2],[1,-.2],[1,.2],[.78,.2],[.78,.5],[-1,.5]],rect(-.8,-.3,.58,.3),rect(-.68,-.18,-.38,.18),rect(-.22,-.18,.08,.18)]],
  estrella:['Estrella',[Array.from({length:10},(_,i)=>{const a=(90+36*i)*Math.PI/180,r=i%2?.45:1;return[r*Math.cos(a),r*Math.sin(a)]})]],
  corazon:['Corazón',[Array.from({length:48},(_,i)=>{const t=(i+.5)/48*2*Math.PI;return[Math.sin(t)**3,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17+.1]})]],
  huella:['Huella',[circulo(0,-.42,.52,32,.42),circulo(-.76,.1,.2,24,.27),circulo(-.29,.58,.21,24,.3),circulo(.29,.58,.21,24,.3),circulo(.76,.1,.2,24,.27)]],
  flor:['Flor',[...Array.from({length:6},(_,i)=>giro(circulo(0,.66,.27,24,.32),i*60)),circulo(0,0,.26)]],
  arbol:['Árbol',[[[0,1.05],[.42,.45],[.2,.45],[.62,-.1],[.34,-.1],[.8,-.72],[.15,-.72],[.15,-1.05],[-.15,-1.05],[-.15,-.72],[-.8,-.72],[-.34,-.1],[-.62,-.1],[-.2,.45],[-.42,.45]]]],
  regalo:['Regalo',[rect(-.95,.12,-.17,.45),rect(.17,.12,.95,.45),rect(-.82,-.95,-.17,0),rect(.17,-.95,.82,0),rect(-.05,-.95,.05,.45),[[-.06,.57],[-.7,.62],[-.78,.95],[-.45,1.05]],[[.06,.57],[.45,1.05],[.78,.95],[.7,.62]]]],
  corona:['Corona',[[[-.95,-.35],[.95,-.35],[1,.65],[.48,.1],[0,.85],[-.48,.1],[-1,.65]],rect(-.95,-.75,.95,-.5)]],
  lapiz:['Lápiz',[giro([[-.25,-.5],[.25,-.5],[0,-1.15]],-45),giro(rect(-.25,-.38,.25,.62),-45),giro(rect(-.25,.74,.25,1.1),-45)]],
  calabaza:['Calabaza',[circulo(0,-.12,1,48,.78),[[-.55,.02],[-.15,.02],[-.35,.35]],[[.15,.02],[.55,.02],[.35,.35]],[[-.6,-.25],[-.3,-.35],[-.15,-.25],[0,-.36],[.15,-.25],[.3,-.35],[.6,-.25],[.3,-.62],[-.3,-.62]],[[-.12,.76],[.12,.76],[.2,1.08],[-.02,1.08]]]],
copo:['Copo de nieve',[Array.from({length:6},(_,i)=>{const g=i*Math.PI/3,c=Math.cos(g),t=Math.sin(g);return[[.09,.21],[.09,.36],[.27,.56],[.19,.7],[.09,.6],[.09,.98],[-.09,.98],[-.09,.6],[-.19,.7],[-.27,.56],[-.09,.36],[-.09,.21]].map(([x,y])=>[x*c-y*t,x*t+y*c])}).flat()]],
  muneco:['Muñeco de nieve',[[...arcoI(0,-.42,.56,-90,52,14),...arcoI(0,.32,.36,-38,52,10),[.38,.6],[.38,.7],[.24,.7],[.24,1],[-.24,1],[-.24,.7],[-.38,.7],[-.38,.6],...arcoI(0,.32,.36,128,218,10),...arcoI(0,-.42,.56,128,270,14)],circulo(-.13,.4,.055,12),circulo(.13,.4,.055,12),[[-.03,.31],[.2,.24],[-.03,.2]],circulo(0,-.2,.065,12),circulo(0,-.45,.065,12),circulo(0,-.7,.065,12)]],
  campana:['Campana',[[[-.9,-.55],[.9,-.55],[.9,-.42],[.66,-.2],[.58,.2],[.46,.52],[.24,.7],[.13,.74],[.13,.95],[-.13,.95],[-.13,.74],[-.24,.7],[-.46,.52],[-.58,.2],[-.66,-.2],[-.9,-.42]],circulo(0,-.8,.18,20)]],
  baston:['Bastón de caramelo',(()=>{const c=[...Array.from({length:7},(_,i)=>[.3,-1+i*.22]),...arcoI(-.12,.42,.42,8,205,15)],o=[];for(let i=0;i<c.length-1;i+=3){const p=c.slice(i,i+3);if(p.length<2)break;const L=[],D=[];p.forEach((q,j)=>{const a=c[Math.max(0,i+j-1)],b=c[Math.min(c.length-1,i+j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*.17,(b[0]-a[0])/l*.17];L.push([q[0]+n[0],q[1]+n[1]]);D.unshift([q[0]-n[0],q[1]-n[1]])});o.push([...L,...D])}return o})()],
  reno:['Reno',[[[0,-.98],[.2,-.93],[.3,-.72],[.36,-.36],[.8,-.3],[.86,-.12],[.62,-.06],[.36,-.1],[.24,.06],[.34,.3],[.62,.32],[.86,.62],[.76,.7],[.56,.5],[.58,.84],[.45,.84],[.4,.46],[.24,.42],[.1,.1],[-.1,.1],[-.24,.42],[-.4,.46],[-.45,.84],[-.58,.84],[-.56,.5],[-.76,.7],[-.86,.62],[-.62,.32],[-.34,.3],[-.24,.06],[-.36,-.1],[-.62,-.06],[-.86,-.12],[-.8,-.3],[-.36,-.36],[-.3,-.72],[-.2,-.93]],circulo(-.15,-.28,.06,12),circulo(.15,-.28,.06,12),circulo(0,-.74,.12,16)]],
  gorro:['Gorro de Papá Noel',[rect(-.85,-.8,.75,-.46),[[-.7,-.36],[.6,-.36],[.56,0],[.62,.2],[.52,.24],[.3,.55],[0,.72],[-.3,.6],[-.55,.2]],circulo(.8,.08,.17,20)]],
  calcetin:['Calcetín',[rect(-.35,.62,.5,.95),[[-.28,.52],[.43,.52],[.43,-.3],[.4,-.62],[.2,-.85],[-.45,-.9],[-.72,-.72],[-.72,-.5],[-.5,-.35],[-.28,-.2]]]],
  acebo:['Acebo',[...[1,-1].map(k=>[[.12,.05],[.3,.35],[.38,.2],[.58,.48],[.66,.32],[.98,.55],[.84,.22],[.98,.08],[.72,.0],[.74,-.2],[.46,-.1],[.4,-.26]].map(([x,y])=>[k*x,y+.2])),circulo(0,-.05,.15,18),circulo(-.19,-.36,.15,18),circulo(.19,-.36,.15,18)]],
  tarta:['Tarta',[rect(-.95,-.9,.95,-.35),rect(-.7,-.23,.7,.2),rect(-.08,.32,.08,.7),circulo(0,.92,.1,20,.14)]],
  casa:['Casa',[[[0,.95],[1,.08],[.72,.08],[.72,-.85],[-.72,-.85],[-.72,.08],[-1,.08]],rect(-.2,-.6,.2,-.05)]]
};

function trazos(texto,fuente){ // letras con altura de mayúscula 1
  const F=FUENTES[fuente],k=1/F.cap,res=[];let x=0;
  for(const ch of texto){
    const g=F.g[ch];if(!g)continue;
    const t=g[1].split(' ');let i=0,p=[],n=()=>+t[i++];
    while(i<t.length){const o=t[i++];
      if(o==='M')p=[[n(),n()]];
      else if(o==='L')p.push([n(),n()]);
      else if(o==='Q'){const a=p[p.length-1],qx=n(),qy=n(),ex=n(),ey=n();for(let j=1;j<=5;j++){const s=j/5,u=1-s;p.push([u*u*a[0]+2*u*s*qx+s*s*ex,u*u*a[1]+2*u*s*qy+s*s*ey])}}
      else if(o==='C'){const a=p[p.length-1],q=[n(),n(),n(),n(),n(),n()];for(let j=1;j<=7;j++){const s=j/7,u=1-s;p.push([0,1].map(d=>u**3*a[d]+3*u*u*s*q[d]+3*u*s*s*q[d+2]+s**3*q[d+4]))}}
      else if(o==='Z'&&p.length>2&&Math.abs(area(p))*k*k>.003)res.push(p.map(([a,b])=>[(a+x)*k,b*k]));
    }
    x+=g[0]+F.cap*.05;
  }
  return res;
}
const caja2=cs=>{let a=[1e9,1e9,-1e9,-1e9];for(const c of cs)for(const[x,y]of c)a=[Math.min(a[0],x),Math.min(a[1],y),Math.max(a[2],x),Math.max(a[3],y)];return a};
const mueve=(cs,k,dx,dy)=>cs.map(c=>c.map(([x,y])=>[x*k+dx,y*k+dy]));
const centra=(cs,alto,cx,cy)=>{const b=caja2(cs),k=alto/(b[3]-b[1]);return mueve(cs,k,cx-k*(b[0]+b[2])/2,cy-k*(b[1]+b[3])/2)};

// Saca los contornos de una imagen de blancos y negros. px(x,y) dice si hay tinta.
// recto=true respeta los cuadraditos (QR); si no, suaviza las líneas.
function contornos(px,w,h,recto){
  const m=new Map(),pon=(x,y,dx,dy)=>{const k=y*(w+1)+x;(m.get(k)||m.set(k,[]).get(k)).push([dx,dy])},t=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&px(x,y),res=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(t(x,y)){if(!t(x,y-1))pon(x,y,1,0);if(!t(x+1,y))pon(x+1,y,0,1);if(!t(x,y+1))pon(x+1,y+1,-1,0);if(!t(x-1,y))pon(x,y+1,0,-1)}
  for(const[k0]of m)while(m.get(k0).length){
    let x=k0%(w+1),y=(k0-x)/(w+1),d=m.get(k0).pop(),p=[];const v=[];
    for(;;){v.push([x,y,...d]);x+=d[0];y+=d[1];const l=m.get(y*(w+1)+x);if(!l.length)break;
      const i=l.length>1?l.findIndex(q=>q[0]===-d[1]&&q[1]===d[0]):0;d=l.splice(Math.max(0,i),1)[0]}
    if(recto){ // solo esquinas, un pelín achaflanadas para que dos cuadros en diagonal no se toquen
      const c=v.filter((q,i)=>{const a=v[(i+v.length-1)%v.length];return a[2]!==q[2]||a[3]!==q[3]});
      c.forEach((q,i)=>{const a=c[(i+c.length-1)%c.length],e=.04;p.push([q[0]-a[2]*e,q[1]-a[3]*e],[q[0]+q[2]*e,q[1]+q[3]*e])});
    }else{
      if(v.length<10)continue;
      p=v.map(q=>[q[0]+q[2]/2,q[1]+q[3]/2]);p=p.map((q,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];return[(a[0]+2*q[0]+b[0])/4,(a[1]+2*q[1]+b[1])/4]});
      if(Math.abs(area(p))<7)continue;p=simplifica(p,.28);
    }
    if(p.length>2)res.push(p.map(([a,b])=>[a,h-b]));
  }
  return res;
}
function simplifica(p,tol){
  const f=(a,b)=>{let m=0,k=0;const A=p[a],B=p[b%p.length],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1e-9;
    for(let i=a+1;i<b;i++){const d=Math.abs((B[0]-A[0])*(p[i][1]-A[1])-(B[1]-A[1])*(p[i][0]-A[0]))/l;if(d>m){m=d;k=i}}
    return m>tol?[...f(a,k),...f(k,b)]:[A]};
  let j=0,m=0;p.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0][0],q[1]-p[0][1]);if(d>m){m=d;j=i}});
  return j?[...f(0,j),...f(j,p.length)]:p;
}
let qrMemo=['',null];
function qr(e){ // {cs, n} o null si está vacío o no cabe
  const esc=t=>t.replace(/([\\;,:"])/g,'\\$1'),t=e.qrTipo==='wifi'?(e.red?`WIFI:T:${e.clave?'WPA':'nopass'};S:${esc(e.red)};${e.clave?`P:${esc(e.clave)};`:''};`:''):e.qrTexto.trim();
  if(!t)return null;if(qrMemo[0]===t)return qrMemo[1];
  let q=null;try{qrcode.stringToBytes=x=>[...new TextEncoder().encode(x)];const c=qrcode(0,'M');c.addData(t);c.make();const n=c.getModuleCount();q={n,cs:contornos((x,y)=>c.isDark(y,x),n,n,true)}}catch{}
  qrMemo=[t,q];return q;
}
function iconoDe(e){return e.icono==='qr'?qr(e)?.cs||[]:e.icono==='propio'?e.propio:ICONOS[e.icono][1]}

function abre(cs,alto){ // cs con altura 1; "alto" en mm. Los huecos crecen hasta 0,3 mm por lado
  if(alto>14||alto<=0)return cs;
  return cs.map((p,i)=>{const hu=cs.filter((o,j)=>j!==i&&dentro(p[0],o)).length%2,q=limpia(p.map(a=>a.map(v=>v*1000))).map(a=>a.map(v=>v/1000)),n=q.length,s=area(q)>0?-1:1,d=Math.min(.3,.045*alto)/alto;if(!hu||n<3)return p;
    return q.map((b,j)=>{const a=q[(j+n-1)%n],c=q[(j+1)%n],u=[b[0]-a[0],b[1]-a[1]],w=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lw=Math.hypot(...w),N=[-u[1]/lu-w[1]/lw,u[0]/lu+w[0]/lw],l=Math.hypot(...N)||1,k=Math.min(1.4,2/l)*d*s;return[b[0]+N[0]/l*k,b[1]+N[1]/l*k]})});
}
function dibujo(e,W,H,cy=0){ // coloca icono y texto en un hueco de W x H
  const ic=iconoDe(e),tx=trazos(e.texto.trim(),e.letra),Q=e.icono==='qr';
  if(!ic.length&&!tx.length)return{cs:[],letra:0};
  const an=c=>{const b=caja2(c);return(b[2]-b[0])/(b[3]-b[1])};
  let cs,altoTxt=0,altoIc=0;
  if(!tx.length||!ic.length){const c=ic.length?ic:tx,h=Math.min(H*(ic.length?.85:.6),W/an(c));cs=centra(ic.length?c:abre(c,h),h,0,cy);altoTxt=tx.length?h:0;altoIc=h}
  else{
    const ai=an(ic),at=an(tx),f=Q?4.5:1.7,g=Q?6:2.2;
    const k1=Math.min(W/(f*ai+.5+at),H/(f+.2)),k2=Math.min(W/Math.max(at,g*ai),H/(g+1.6));
    if(k1*f>=k2*g||!Q&&k1>=k2){const w=k1*(f*ai+.5+at);cs=[...centra(ic,f*k1,-w/2+f/2*ai*k1,cy),...centra(abre(tx,k1),k1,w/2-at*k1/2,cy)];altoTxt=k1;altoIc=f*k1}
    else{cs=[...centra(ic,g*k2,0,cy+.8*k2),...centra(abre(tx,k2),k2,0,cy-(g+.6)/2*k2)];altoTxt=k2;altoIc=g*k2}
  }
  return{cs:cs.map(limpia).filter(c=>c.length>2),letra:altoTxt,modulo:Q&&ic.length?altoIc/qr(e).n:0};
}

// ---------- interiores: cada hueco es un polígono convexo recortado a la forma interior ----------
// Pilas: nombre, forma, ancho y fondo del hueco (ya con holgura), separación y lo que mide la pila de alto
const PILAS={
  aa:['AA','o',15,15,2,50.5],aaa:['AAA','o',11,11,2,44.5],pc:['C','o',27,27,2,50],pd:['D','o',35,35,2,61.5],p9v:['9 V','r',27.3,18.3,2,48.5],aaaa:['AAAA','o',8.9,8.9,2,42.5],a23:['A23 (mandos)','o',10.9,10.9,2,28.5],
  cr123:['CR123A','o',17.6,17.6,2,34.5],cr2:['CR2','o',16.2,16.2,2,27],p14500:['14500','o',14.8,14.8,2,53],p18650:['18650','o',19,19,2,70],p21700:['21700','o',21.9,21.9,2,75],p26650:['26650','o',27.2,27.2,2,70],
  cr2032:['CR2032','r',21,3.9,3,20],cr2025:['CR2025','r',21,3.2,3,20],cr2016:['CR2016','r',21,2.3,3,20],lr44:['LR44','r',12.6,6.1,3,11.6]};
const BOTON=['cr2032','cr2025','cr2016','lr44'],LITIO=['p14500','p18650','p21700','p26650'];
const PIEZAS={...PILAS, // nombre, forma, ancho, fondo (ya con holgura) y separación
  puntas:['Puntas de atornillador','h',7,7],brocas:['Brocas finas','o',5,5],pinceles:['Lápices y pinceles','o',9,9],
  sd:['Tarjetas SD','r',25,3],microsd:['Tarjetas microSD','r',12,1.8],usba:['Pendrives USB-A','r',12.8,5.2,9],usbc:['Pendrives USB-C','r',9.4,3.4,11],
  switch:['Juegos de Switch','r',22.2,4.2,3],gameboy:['Cartuchos de Game Boy','r',58.5,9,3],medida:['A tu medida','o',0,0]};
const corta=(p,a,b,c)=>{ // se queda con a·x+b·y<=c
  const r=[];for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length],du=a*u[0]+b*u[1]-c,dv=a*v[0]+b*v[1]-c;
    if(du<=0)r.push(u);if(du<0&&dv>0||du>0&&dv<0){const t=du/(du-dv);r.push([u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])])}}
  return r};
const marco=(p,x0,y0,x1,y1)=>corta(corta(corta(corta(p,-1,0,-x0),1,0,x1),0,-1,-y0),0,1,y1);
const poligono=(x,y,r,n,g=0)=>Array.from({length:n},(_,i)=>{const a=(g+360*i/n)*Math.PI/180;return[x+r*Math.cos(a),y+r*Math.sin(a)]});

let ULTIMO=null; // lo que ha cabido en el último reparto, para contarlo en pantalla
function interior(e,int,X,Y,postes){ // X, Y: medio largo y medio ancho
  const s=SEP/2,C=[],L=2*X,A=2*Y;let cuenta=null;
  const celda=(x0,x1,y0,y1)=>C.push(marco(int,x0<=0?-X:-X+L*x0+s,y0<=0?-Y:-Y+A*y0+s,x1>=1?X:-X+L*x1-s,y1>=1?Y:-Y+A*y1-s));
  const ok=p=>p.every(q=>int.every((a,j)=>{const b=int[(j+1)%int.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return l<1e-6||((b[1]-a[1])*(q[0]-a[0])-(b[0]-a[0])*(q[1]-a[1]))/l<-.8})&&postes.every(o=>Math.hypot(q[0]-o[0],q[1]-o[1])>5));
  const hueco=(f,x,y,w,h)=>f==='o'?circulo(x,y,w/2,28):f==='h'?poligono(x,y,w/Math.sqrt(3),6,30):rect(x-w/2,y-h/2,x+w/2,y+h/2);
  const n=e.partes,col=(x0,x1,k)=>{for(let i=0;i<k;i++)celda(x0,x1,i/k,(i+1)/k)};
  switch(e.interior){
    case'rejilla':for(let i=0;i<e.cols;i++)for(let j=0;j<e.filas;j++)celda(i/e.cols,(i+1)/e.cols,j/e.filas,(j+1)/e.filas);break;
    case'grande':celda(0,.62,0,1);col(.62,1,n);break;
    case'largo':celda(0,1,0,.42);for(let i=0;i<n;i++)celda(i/n,(i+1)/n,.42,1);break;
    case'mosaico':col(0,.4,1);col(.4,.72,2);col(.72,1,3);break;
    case'porciones':for(let i=0;i<n;i++){const a=(90+360*i/n)*Math.PI/180,b=(90+360*(i+1)/n)*Math.PI/180;
      C.push(corta(corta(int,Math.sin(a),-Math.cos(a),-s),-Math.sin(b),Math.cos(b),-s))}break;
    case'panal':{const w=e.celda+SEP,h=w*Math.sqrt(3)/2,r=e.celda/Math.sqrt(3),N=Math.ceil(X/w)+1,K=Math.ceil(Y/h)+1;
      for(let k=-K;k<=K;k++)for(let i=-N;i<=N;i++){let p=poligono((i+(k&1?.5:0))*w,k*h,r,6,30);
        for(let j=0;j<int.length;j++){const a=int[j],b=int[(j+1)%int.length],nx=b[1]-a[1],ny=a[0]-b[0];p=corta(p,nx,ny,nx*a[0]+ny*a[1])}
        if(p.length>2&&area(p)>.3*.866*e.celda**2)C.push(p)}break}
    case'mezcla':{ // una fila de cada tipo, repitiendo mientras quepan
      const filas=[],orden=e.mezcla==='todas'?['aa','aaa','p9v','aa','aaa','pc','aa','aaa']:['aa','aaa'];let s=0;
      for(let i=0;i<40;i++){const P=PILAS[orden[i%orden.length]];if(s+P[3]>A-1.7){if(i<2)continue;break}filas.push([orden[i%orden.length],P]);s+=P[3]+2}
      const g=filas.length>1?Math.min((A-1.7-(s-2*filas.length))/(filas.length-1),9):0,alto=s-2*filas.length+g*(filas.length-1);let y=-alto/2;cuenta={};
      for(const[k,[,f,w,h]]of filas){const nx=Math.floor((L-1.6+2)/(w+2)),px=nx>1?Math.min((L-1.7-w)/(nx-1),(w+2)*1.35):0;
        for(let i=0;i<nx;i++){const p=hueco(f,(i-(nx-1)/2)*px,y+h/2,w,h);if(ok(p)){C.push(p);cuenta[k]=(cuenta[k]||0)+1}}y+=h+g}
      break}
    case'piezas':{let[,f,w,h,g=2]=Array.isArray(e.pieza)?e.pieza:PIEZAS[e.pieza];if(!w)w=h=e.celda;
      // prueba varios repartos (más o menos filas, juntas o separadas, al tresbolillo) y se queda con el que más mete
      const red=(w,h)=>{const NX=Math.floor((L-1.6+g)/(w+g)),NY=Math.floor((A-1.6+g)/(h+g));let mejor=[];
        for(const tres of f==='r'?[0]:[0,1])for(const ab of[1.35,1])for(let nx=NX;nx>0&&nx>NX-3;nx--)for(let ny=NY+tres;ny>0&&ny>NY-3;ny--){
          const px=nx>1?Math.min((L-1.7-w)/(nx-1),(w+g)*ab):0,py=ny>1?Math.min((A-1.7-h)/(ny-1),(h+g)*ab):0,R=[];
          if(tres&&(ny<2||Math.hypot(px/2,py)<w+g-.01))continue;
          for(let j=0;j<ny;j++)for(let i=0;i<nx-(tres&&j&1?1:0);i++){const x=(i-(nx-1)/2+(tres&&j&1?.5:0))*px,y=(j-(ny-1)/2)*py,p=hueco(f,x,y,w,h);if(ok(p))R.push(p)}
          if(R.length>mejor.length)mejor=R}
        return mejor};
      const a=red(w,h),b=f==='r'?red(h,w):[];C.push(...(b.length>a.length?b:a));break}
  }
  const F=C.map(limpia).filter(p=>p.length>2&&area(p)>4);ULTIMO={n:F.length,cuenta};return F;
}
const macizo=e=>e.interior==='piezas';
// ---------- medidas de dentro y ¿me cabe? ----------
// Zonas libres vistas desde arriba, sin construir la caja. Cada zona es un polígono convexo; "alto" es lo que queda hasta la tapa
function zonasDe(e){
  if(['arbol','bola','mesa'].includes(e.forma))return null;
  const ant=ULTIMO,ff=conFondo(e),d=ff?1.6:0,bo=e.forma==='bote',cu=e.forma==='cubeta',P=cu?PC:PARED;let int,X=e.largo/2-d,Y=(bo?e.largo:e.ancho)/2-d,postes=[],enteras,alto=e.alto;
  if(bo){int=circulo(0,0,X,NV);enteras=[int]}
  else{const m=cu?{...e,ex:e.largo+2*PC,ey:e.ancho+2*PC,r:hueca(e)?12.7:8}:{...e,ex:e.largo+2*PARED,ey:e.ancho+2*PARED};if(!cu)m.r=radio(e.esquina,m.ex,m.ey);int=contorno(m,P+d);enteras=[int];
    if(!cu&&e.cierre==='tornillos'){const c=m.esquina==='recta'?0:m.r-(chaf(m)?.5858*PARED:PARED),q=3.4,k=chaf(m)?Math.max(q,(q*Math.SQRT2+c)/2):Math.max(q,c-(c-q)/Math.SQRT2);postes=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>[a*(X-k),b*(Y-k)]);
      const x=X-k-4.05,y=Y-k-4.05,r=Math.SQRT1_2,t=(X-k+Y-k)*r-4.05;let o=int;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])o=corta(o,a*r,b*r,t);enteras=[corta(corta(int,1,0,x),-1,0,x),corta(corta(int,0,1,y),0,-1,y),o]}
    if(e.interior==='movil')enteras=enteras.map(p=>corta(corta(p,1,0,X-1.7),-1,0,X-1.7))}
  let celdas=['vacio','movil'].includes(e.interior)?[]:interior(e,int,X,Y,postes);ULTIMO=ant;if(postes.length){const r=Math.SQRT1_2,t=(postes[0][0]+postes[0][1])*r-4.05;celdas=celdas.map(p=>[[1,1],[1,-1],[-1,1],[-1,-1]].reduce((q,[a,b])=>corta(q,a*r,b*r,t),p)).filter(p=>p.length>2)}
  return{enteras,celdas,dentro:bo?[2*X,alto]:[2*X,2*Y,alto],alto,altoTapa:!bo&&!cu&&e.cierre!=='tornillos'&&e.domo>=6&&(e.tapaF||'plana')==='plana'?alto+e.domo:alto,suelo:cu?SC:SUELO+(ff?HONDO+BANDEJA:0)};
}
// ¿Entra un rectángulo de a × b en el polígono? Devuelve [x, y, ángulo] o null
function entra(p,a,b){
  const E=p.map((A,i)=>{const B=p[(i+1)%p.length],l=Math.hypot(B[0]-A[0],B[1]-A[1]);if(l<1e-6)return 0;const n=[(B[1]-A[1])/l,(A[0]-B[0])/l];return[...n,n[0]*A[0]+n[1]*A[1]]}).filter(Boolean);
  for(const g of[0,90,...Array.from({length:35},(_,i)=>(i+1)*2.5).filter(x=>x!==90)]){const t=g*Math.PI/180,c=Math.cos(t),s=Math.sin(t);let q=rect(-999,-999,999,999);
    for(const[x,y,d]of E){q=corta(q,x,y,d-Math.abs(x*c+y*s)*a/2-Math.abs(-x*s+y*c)*b/2);if(q.length<1)break}
    if(q.length)return[q.reduce((m,v)=>m+v[0],0)/q.length,q.reduce((m,v)=>m+v[1],0)/q.length,g]}
  return null;
}
function meCabe(e,a,b,h,Z=zonasDe(e)){ // {si, justo, dim, giro, x, y, sobra, huecos, total, sinHuecos}
  const lista=Z.celdas.length?Z.celdas:null,poses=[[a,b,h],[a,h,b],[b,h,a]];
  const mira=(zs,m)=>{for(const alza of[0,1])for(const[u,v,w]of poses){const H=alza?Z.altoTapa:Z.alto;if(alza&&(Z.altoTapa===Z.alto||w<=Z.alto))continue;if(w+m>H+1e-6)continue;const k=alza?4.4:0;let n=0,r=null;for(const p of zs){const q=entra(p,u+m+k,v+m+k);if(q){n++;r||=q}}if(r)return{si:true,dim:[u,v,w],x:r[0],y:r[1],giro:r[2],sobra:H-w,girado:w!==h,huecos:n}}return null};
  const zs=lista||Z.enteras,ok=mira(zs,1),ju=ok||mira(zs,0);
  if(ju)return{...ju,justo:!ok,total:lista?lista.length:0};
  return{si:false,total:lista?lista.length:0,sinHuecos:!!lista&&!!mira(Z.enteras,0)};
}

// Rosca: perfil trapezoidal a 45 grados que sube en hélice. s=1 hacia fuera (bote), s=-1 hacia dentro (tapa)
const PASO=5,DIENTE=1.6,NV=96;
function rosca(out,R,s,z0,i0,i1){
  (out.partes??=[]).push(out.length);
  const sec=i=>{const a=2*Math.PI*i/NV,k=Math.min(1,(i-i0)/8,(i1-i)/8),z=z0+PASO*i/NV,d=-.3+k*(DIENTE+.3),w=2-Math.max(0,d);
    return[[-.7,-2],[-.31,-2],[d,-w],[d,w],[-.31,2],[-.7,2]].map(([r,h])=>[(R+s*r)*Math.cos(a),(R+s*r)*Math.sin(a),z+h])};
  const tri=(a,b,c)=>s>0?out.push(...a,...b,...c):out.push(...a,...c,...b);
  let p=sec(i0);for(let j=1;j<5;j++)tri(p[0],p[j],p[j+1]);
  for(let i=i0+1;i<=i1;i++){const q=sec(i);for(let j=0;j<6;j++){const k=(j+1)%6;tri(p[j],q[j],q[k]);tri(p[j],q[k],p[k])}p=q}
  for(let j=1;j<5;j++)tri(p[0],p[j+1],p[j]);
}

// Tapa cara vista abajo, con el dibujo encajado en la primera capa
function ponTapa(tapa,arte,fuera,art,agujeros,capas){
  const cs=art.cs.map(p=>p.map(([x,y])=>[-x,y]));
  const nivel=cs.map((p,i)=>cs.filter((o,j)=>j!==i&&dentro(p[0],o)).length);
  const hijos=i=>cs.filter((p,j)=>nivel[j]===nivel[i]+1&&dentro(p[0],cs[i]));
  for(let i=0;i<capas.length-1;i++){
    const z=capas[i],z1=capas[i+1]+(i<capas.length-2?.02:0),con=z<DIBUJO-1e-6;
    prisma(tapa,fuera,[...agujeros(z),...(con?cs.filter((_,j)=>!nivel[j]):[])],z,z1);
    if(con)cs.forEach((p,j)=>{if(nivel[j]%2)prisma(tapa,p,hijos(j),z,z1)});
  }
  cs.forEach((p,j)=>{if(nivel[j]%2===0)prisma(arte,p,hijos(j),0,DIBUJO)});
}

// ---------- secretos ----------
const HONDO=12, BANDEJA=1.6; // hueco escondido y suelo de la bandeja que lo tapa
const conFondo=e=>/fondo|ambos/.test(e.secreto)&&e.interior!=='movil'&&!(e.forma==='caja'&&e.cierre==='tornillos');
const conHucha=e=>/hucha|ambos/.test(e.secreto)&&(e.forma==='bote'?e.largo>=50:e.largo>=(e.cierre==='tornillos'?56:44));
const ranura=y=>rect(-14.5,y-1.8,14.5,y+1.8); // cabe la moneda de 2 euros
function ponBandeja(out,fuera,celdas,e){ // bandeja suelta, apoyada en z=0
  const x=fuera[0],m=Math.min(...fuera.map(p=>p[1]));
  prisma(out,fuera,[circulo(0,m+7,2.5,24)],0,BANDEJA);
  if(celdas.length)prisma(out,fuera,celdas,BANDEJA-.02,BANDEJA+e.alto*e.nivel/100);
}

// ---------- separadores de quita y pon: guías en las paredes y placas sueltas ----------
const PLACA=1.6;
function moviles(e,caja,ix,yr,z0,z1){ // ix: medio largo interior; yr: hasta dónde llega la zona recta
  const n=Math.max(1,Math.floor(2*Math.max(0,yr)/14)+1),y=i=>n>1?-yr+2*yr*i/(n-1):0,k=Math.min(e.partes-1,n),sueltos=[],puestos=[];
  for(let i=0;i<n;i++)for(const s of[1,-1])for(const t of[1,-1])prisma(caja,rect(s>0?ix-1.6:-ix-.5,y(i)+(t>0?1.05:-2.25),s>0?ix+.5:-ix+1.6,y(i)+(t>0?2.25:-1.05)),[],z0-.02,z1);
  const h=z1-z0-.4;
  for(let i=0;i<k;i++){const j=Math.min(n-1,Math.max(0,Math.round((i+1)*(n+1)/(k+1))-1));
    prisma(sueltos,rect(-ix+.3,i*(h+5),ix-.3,i*(h+5)+h),[],0,PLACA);
    prisma(puestos,rect(-ix+.3,y(j)-PLACA/2,ix-.3,y(j)+PLACA/2),[],z0+.02,z0+h)}
  return{sueltos,puestos,guias:n,placas:k};
}

// ---------- relieves de las paredes. Cada cara: región convexa (u,v) y cómo se lleva al espacio ----------
const RV=1.2; // lo que sobresalen, con bordes a 45 grados para imprimir sin soportes
function encoge(p,d){ // mete d mm un polígono convexo; null si no cabe
  const n=p.length,L=p.map((a,i)=>{const b=p[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[1]-a[1])/l,y=(a[0]-b[0])/l;return[x,y,x*a[0]+y*a[1]-d]});
  const q=p.map((_,i)=>{const[a,b,c]=L[(i+n-1)%n],[f,g,h]=L[i],D=a*g-b*f;return[(c*g-b*h)/D,(a*h-c*f)/D]});
  for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],c=q[i],f=q[(i+1)%n];if(!((b[0]-a[0])*(f[0]-c[0])+(b[1]-a[1])*(f[1]-c[1])>.02))return null}
  return q;
}
// Texturas que se repiten: paso a lo ancho y a lo alto, y dibujo de cada pieza
const TEJAS={hex:{u:10.4,v:9,f:poligono(0,0,8.4/Math.sqrt(3),6,30)},rombos:{u:10,v:5,f:[[4.2,0],[0,4.2],[-4.2,0],[0,-4.2]]},moleteado:{u:5.2,v:2.6,m:1400,f:[[2.45,0],[0,2.45],[-2.45,0],[0,-2.45]]},puntos:{u:8,v:7,f:poligono(0,0,3,8,22.5)},ladrillo:{u:15.6,v:7.6,f:rect(-7,-3,7,3)},estrias:{u:5,v:0,f:null}};
const conTextura=ac=>typeof ac==='string';
function relieve(out,caras,tipo){out=enTex(out);
  const pon=(p,map)=>{p=limpia(p);if(p.length<3)return;if(area(p)<0)p.reverse();const q=encoge(p,RV);if(q)loft(out,[[p,-.8],[p,0],[q,RV]],map)};
  for(const{reg,map}of caras){
    const b=caja2([reg]),w=b[2]-b[0],h=b[3]-b[1];if(w<9||h<8)continue;
    if(tipo!=='futuro'){
      const T=TEJAS[tipo],est=tipo==='estrias',E=est?1:Math.max(1,Math.sqrt(w*h/((T.m?600:220)*T.u*T.v))),pu=T.u*E,pv=est?h:T.v*E,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;
      const f=est?rect(-1.7,-h/2,1.7,h/2):T.f.map(q=>q.map(v=>v*E)),A=Math.abs(area(f)),nk=est?0:Math.ceil(h/pv/2)+1,ni=Math.ceil(w/pu/2)+1;
      for(let k=-nk;k<=nk;k++)for(let i=-ni;i<=ni;i++){let p=f.map(([u,v])=>[u+cx+(i+(k&1?.5:0))*pu,v+cy+k*pv]);
        for(let j=0;j<reg.length&&p.length>2;j++){const a=reg[j],c=reg[(j+1)%reg.length],nx=c[1]-a[1],ny=a[0]-c[0];p=corta(p,nx,ny,nx*a[0]+ny*a[1])}
        if(p.length>2&&area(p)>.5*A)pon(p,map)}
    }else{ // panel con esquinas cortadas y tres barras inclinadas
      const c=Math.min(6,h*.28),s=Math.min(11,h*.45),esq=(p,izq)=>{p=corta(p,-1,-1,-(b[0]+b[1]+c));p=corta(p,-1,1,-b[0]+b[3]-c);return izq?p:corta(corta(p,1,1,b[2]+b[3]-c),1,-1,b[2]-b[1]-c)};
      if(w<46){pon(esq(reg),map);continue}
      const vc=(b[1]+b[3])/2,m=s/h,uR=b[2]-s/2,lin=(p,u,sg)=>corta(p,sg,-sg*m,sg*(u-m*vc));
      pon(esq(lin(reg,uR-22,1),true),map);
      for(let i=0;i<3;i++)pon(lin(lin(reg,uR-19+7*i,-1),uR-14.5+7*i,1),map);
    }
  }
}
const tramos=(a,b,ocup)=>{ // trozos libres de [a,b] quitando lo ocupado
  let t=[[a,b]];for(const[x,y]of ocup)t=t.flatMap(([p,q])=>[[p,Math.min(q,x)],[Math.max(p,y),q]].filter(([m,n])=>n-m>9));return t};
const lateral=(X,s)=>s>0?(u,v,w)=>[X+w,u,v]:(u,v,w)=>[-X-w,-u,v];
const frontal=(Y,s)=>s>0?(u,v,w)=>[-u,Y+w,v]:(u,v,w)=>[u,-Y-w,v];
// Refuerzo de una esquina (primer cuadrante), d mm hacia fuera; por dentro se mete 1 mm en la pared
function escuadra(m,L,d,sx,sy){
  const X=m.ex/2,Y=m.ey/2,arc=d=>{const x=X+d,y=Y+d;if(m.esquina==='recta')return[[x,y]];const c=m.r+(chaf(m)?.5858*d:d);
    return chaf(m)?[[x,y-c],[x-c,y]]:Array.from({length:13},(_,i)=>{const a=i*Math.PI/24;return[x-c+c*Math.cos(a),y-c+c*Math.sin(a)]})};
  return[[X+d,Y-L],...arc(d),[X-L,Y+d],[X-L,Y-1],...arc(-1).reverse(),[X-1,Y-L]].map(([x,y])=>[sx*x,sy*y]);
}
const AR=2.2; // grueso del refuerzo
function blindaje(out,m,L,H,tapa){out=enTex(out);
  for(const sx of[1,-1])for(const sy of[1,-1]){const S=l=>loft(out,l.map(([z,d])=>[escuadra(m,L,d,sx,sy),z]));
    if(tapa)S([[0,AR-1],[1,AR],[TAPA,AR]]);
    else if(H<26)S([[0,AR-1],[1,AR],[H-.01,AR]]);
    else{const a=H*.4,b=H*.6;S([[0,AR-1],[1,AR],[a-AR,AR],[a,.05]]);S([[b,.05],[b+AR,AR],[H-.01,AR]])}}
}

let TEX=false;const enTex=o=>TEX?(o.tex??=[]):o; // con color propio, la textura va en su pieza
function construye(e){ULTIMO=null;TEX=!!e.colTex&&e.costillas!==false;const p=e.forma==='arbol'?arbol(e):e.forma==='bola'?bola(e):e.forma==='bote'?bote(e):e.forma==='cubeta'?cubeta(e):e.forma==='mesa'?mesa(e):cajon(e);p.cabe=ULTIMO;p.texCaja=p.caja.tex||[];p.texTapa=p.tapa.tex||[];return p}

// ---------- cubeta apilable: abierta por delante, con etiqueta de quita y pon ----------
const PC=2.4, SC=3.2, TAC=[10,1.6], ETQ=1.6; // pared, suelo, taco para apilar (largo, alto) y grueso de la etiqueta
// Guías y etiqueta: entra desde arriba
function ponEtiqueta(caja,tapa,arte,e,X,Y,hf,tope=X-10.5){
  const xe=Math.min(tope,55),h=hf-2,xr=xe+.25;
  prisma(caja,rect(-xr-1.8,-Y-3.15,xr+1.8,-Y+1),[],0,2);
  for(const s of[1,-1])prisma(caja,[[xr,-Y+1],[xr,-Y-1.95],[xr-1.8,-Y-1.95],[xr-1.8,-Y-3.15],[xr+1.8,-Y-3.15],[xr+1.8,-Y+1]].map(([x,y])=>[s*x,y]),[],1.98,hf-.03);
  const art=dibujo(e,2*xe-7,h-3);
  ponTapa(tapa,arte,rect(-xe,-h/2,xe,h/2),art,()=>[],[0,DIBUJO,ETQ]);
  return{art,y:-Y-ETQ-.17,z:2.02+h/2};
}

// ---------- organizador de mesa: tres filas en escalera ----------
// Soportes sueltos: se imprimen de lado, sin soportes, y encajan en la fila de atrás
const TALLO=16.7, ANCHOM=60;
function soporteReloj(t){ // t: lo que entra en el hueco. El reloj se abraza a la cabeza ovalada
  const o=[],z=t+51,ov=(k=0)=>Array.from({length:41},(_,i)=>{const a=(-60+300*i/40)*Math.PI/180;return[(22+k)*Math.cos(a),z+(27+k)*Math.sin(a)]}),el=k=>circulo(0,z,22+k,48,27+k);
  prisma(o,[[-8,0],[8,0],[8,t],[11,t],...ov(),[-11,t],[-8,t]],[],0,16);
  loft(o,[[el(0),15.98],[el(0),44],[el(2),46]]);return o;
}
function soporteMovil(t){const o=[];prisma(o,[[-6,0],[6,0],[6,t],[14,t],[35.3,t+84],[30,t+86],[1,t+6],[-13,t+6],[-13,t+14],[-17,t+14],[-17,t],[-6,t]],[],0,ANCHOM);return o}
const coloca=(t,x,y,z)=>{const o=[];o.partes=t.partes.slice();for(let i=0;i<t.length;i+=3)o.push(x+t[i+2],y+t[i],z+t[i+1]);return o};
const FILAS={huecos:['Huecos'],lapices:['Lápices','o',10.5,10.5,3],destor:['Destornilladores','o',8,8,16],alicates:['Alicates','r',46,14,8],puntas:['Puntas','h',7,7,2.5],movil:['Móvil','r',92,14,4],tarjetas:['Tarjetas SD','r',25,3,4]};
function mesa(e){
  const S=.02,m={...e,ex:e.largo+2*PC,ey:e.ancho+2*PC},X=m.ex/2,Y=m.ey/2,caja=[],macizos=[],tapa=[],arte=[],extras=[];
  m.r=hueca(m)?12.7:Math.max(8,Math.min(radio(e.esquina,m.ex,m.ey),X-22,m.ey*.16));let sinSitio=false;
  const fuera=contorno(m,0),int=contorno(m,PC),alt=[e.alto,e.alto*.62,Math.max(18,e.alto*.32)].map(h=>SC+h);
  alt[2]=Math.min(alt[2],alt[1]-4);
  prisma(caja,fuera,[],0,SC);
  const cor=[Y,Y-m.ey*.31,Y-m.ey*.64,-Y],k=PC/2;let huecos=0;const cabe=[];
  for(let f=0;f<3;f++){
    const y1=cor[f]+(f?k:0),y0=cor[f+1]-(f<2?k:0),banda=corta(corta(fuera,0,1,y1),0,-1,-y0);
    const i1=f?cor[f]-k:Y,i0=f<2?cor[f+1]+k:-Y,sala0=corta(corta(int,0,1,i1),0,-1,-i0),b0=caja2([sala0]),cy=(b0[1]+b0[3])/2,ranuras=[];let sala=sala0;
    if(!f&&(e.reloj||e.smovil)){
      const lim=X-Math.max(PC,m.r-(Y-cy-8.4))-1.2,mov=e.smovil&&2*lim>=ANCHOM+1,rel=e.reloj&&(!mov||2*lim>=116),t=Math.min(alt[0]-SC-.6,30),z=alt[0]-t;sinSitio=e.reloj&&!rel;
      if(rel){ranuras.push(rect(-lim,cy-TALLO/2,-lim+TALLO,cy+TALLO/2));sala=corta(sala,-1,0,lim-52);const g=soporteReloj(t);extras.push({id:'reloj',nombre:'Soporte de reloj',malla:g,puesto:coloca(g,-lim+.35,cy,z)})}
      if(mov){ranuras.push(rect(lim-ANCHOM-.7,cy-6.35,lim,cy+6.35));sala=corta(sala,1,0,lim-ANCHOM-4);const g=soporteMovil(t);extras.push({id:'smovil',nombre:'Soporte de móvil',malla:g,puesto:coloca(g,lim-ANCHOM-.35,cy,z)})}
    }
    const vale=sala.length>2&&caja2([sala])[2]-caja2([sala])[0]>=20,b=vale?caja2([sala]):b0,cx=(b[0]+b[2])/2,loc=sala.map(([x,y])=>[x-cx,y-cy]);
    const t=e['t'+(f+1)],P=FILAS[t],hx=(b[2]-b[0])/2,hy=(b[3]-b[1])/2;
    const c=!vale?[]:(P[1]?interior({interior:'piezas',pieza:P},loc,hx,hy,[]):interior({interior:'rejilla',cols:e['n'+(f+1)],filas:1},loc,hx,hy,[])).map(p=>p.map(([x,y])=>[x+cx,y+cy]));
    prisma(P[1]?macizos:caja,banda,[...c,...ranuras],SC-S-f*.003,alt[f]);huecos+=c.length;cabe.push(c.length);
  }
  if(conTextura(e.costillas)){
    const q=m.r+2,caras=[],mete=(a,b,h,map)=>{if(b-a>=9)caras.push({reg:rect(a,4.5,b,h),map})};
    for(let f=0;f<3;f++){const a=Math.max(cor[f+1]+1,-Y+q),b=Math.min(cor[f]-1,Y-q);mete(a,b,alt[f]-3,lateral(X,1));mete(-b,-a,alt[f]-3,lateral(X,-1))}
    mete(-X+q,X-q,alt[0]-3,frontal(Y,1));relieve(caja,caras,e.costillas);
  }
  const E=ponEtiqueta(caja,tapa,arte,e,X,Y,alt[2],Math.min(X-10.5,X-m.r-2.5));
  return{caja,dentro:macizos,tapa,arte,letra:E.art.letra,modulo:E.art.modulo,alto:alt[0],etq:E,extras,sinSitio,porFila:cabe,fuera:[m.ex+(conTextura(e.costillas)?2*RV:0),m.ey+3.15+(conTextura(e.costillas)?RV:0),alt[0]],huecos};
}

function cubeta(e){
  const S=.02,m={...e,ex:e.largo+2*PC,ey:e.ancho+2*PC,r:hueca(e)?12.7:8},X=m.ex/2,Y=m.ey/2,H=SC+e.alto;
  const hf=Math.min(H-10,Math.max(18,SC+e.alto*e.frente/100)); // alto del frente
  const y1=-Y+9,rq=hueca(m)?12.7:8,y0=Math.max(y1+6,Math.min(y1+(H-hf)*.8,Y*.3,Y-rq-TAC[0]-1.4));   // la rampa va de y1 (abajo) a y0 (arriba)
  const caja=[],tapa=[],arte=[],fuera=contorno(m,0),int=contorno(m,PC);
  // tacos en el borde de arriba y sus huecos en el suelo
  const a=y0+3+TAC[0]/2,b=Y-(hueca(m)?10:9)-TAC[0]/2,tacos=b-a>TAC[0]+6?[a,b]:[Math.min((a+b)/2,Y-rq-TAC[0]/2-.7)],n=TAC[0]/2+.4,q=2.3;
  const suelo=[];
  fuera.forEach((p,i)=>{suelo.push(p);const o=fuera[(i+1)%fuera.length];
    if(Math.abs(p[0]-o[0])<1e-6&&Math.abs(Math.abs(p[0])-X)<1e-6&&Math.abs(p[1]-o[1])>15){const s=Math.sign(p[0]),l=s>0?tacos:[...tacos].reverse();
      for(const y of l)suelo.push([p[0],y-s*n],[p[0]-s*q,y-s*n],[p[0]-s*q,y+s*n],[p[0],y+s*n])}});
  prisma(caja,suelo,[],0,2);prisma(caja,fuera,[],2-S,SC);
  prisma(caja,fuera,[int],SC-S,hf);
  // parte alta: una U por detrás y dos rampas a los lados
  const U=c=>{const k=corta(c,0,-1,-y0),i=k.findIndex((p,j)=>{const o=k[(j+k.length-1)%k.length];return Math.abs(p[1]-y0)<1e-6&&p[0]>0&&Math.abs(o[1]-y0)<1e-6});return[...k.slice(i),...k.slice(0,i)]};
  prisma(caja,[...U(fuera),...U(int).reverse()],[],hf-S,H);
  const perfil=(z,y,t)=>[[y,z],[y0+1,z],[y0+1,t],[y0,t],[y1,hf],...(y<y1?[[y,hf]]:[])];
  for(const s of[1,-1])prismaX(caja,perfil(hf-.5,y1,H),[],s>0?X-PC:-X,s>0?X:-X+PC,0,1);
  for(const s of[1,-1])for(const y of tacos)prisma(caja,rect(s>0?X-2:-X,y-TAC[0]/2,s>0?X:-X+2,y+TAC[0]/2),[],H-S,H+TAC[1]);
  // separadores: los largos siguen la rampa, los cruzados llegan a la altura del frente
  const rej=e.interior==='rejilla',cols=rej?e.cols:1,filas=rej?e.filas:1;
  for(let i=1;i<cols;i++){const x=-e.largo/2+e.largo*i/cols,t=H-.4;prismaX(caja,[[-Y+1,SC-S],[Y-1,SC-S],[Y-1,t],[y0,t],[y1,hf-S],[-Y+1,hf-S]],[],x-SEP/2,x+SEP/2,0,1)}
  for(let i=1;i<filas;i++){const y=-e.ancho/2+e.ancho*i/filas;prisma(caja,rect(-X+1,y-SEP/2,X-1,y+SEP/2),[],SC-S,hf-.05)}
  // otros repartos: a la altura del frente
  let otros=0;if(!['vacio','rejilla','movil'].includes(e.interior)){const cel=interior(e,int,e.largo/2,e.ancho/2,[]);otros=cel.length;if(otros)prisma(caja,contorno(m,PC-1),cel,SC-S,SC+(hf-SC)*e.nivel/100-.05)}
  const mov=e.interior==='movil'?moviles(e,caja,e.largo/2,e.ancho/2-8,SC,hf-.05):null;
  if(conTextura(e.costillas)){
    const g=[[y1+3,4.5],[Y-11,4.5],[Y-11,H-4.5],[y0+2,H-4.5],[y1+3,Math.max(10,hf-3)]];
    relieve(caja,[{reg:g,map:lateral(X,1)},{reg:g.map(([u,v])=>[-u,v]).reverse(),map:lateral(X,-1)},{reg:rect(-X+10,4.5,X-10,H-4.5),map:frontal(Y,1)}],e.costillas);
  }
  // costillas, sin tapar los huecos de apilar
  if(e.costillas===true){const w=[],k=(L,f)=>{const u=L-22,c=Math.max(2,Math.round(u/24)+1);for(let i=0;i<c;i++)f(-u/2+u*i/(c-1))};
    k(m.ex,x=>w.push([[[x-3,Y-1],[x+3,Y-1],[x+1.6,Y+1.8],[x-1.6,Y+1.8]],H]));
    k(m.ey,y=>{if(tacos.some(t=>Math.abs(t-y)<TAC[0]/2+4))return;const z=y-3>=y0?H:y+3<=y1?hf:hf+(H-hf)*Math.max(0,y-3-y1)/(y0-y1);
      for(const s of[1,-1])w.push([[[s*(X-1),y-3],[s*(X-1),y+3],[s*(X+1.8),y+1.6],[s*(X+1.8),y-1.6]],z])});
    for(const[c,z]of w)prisma(enTex(caja),c,[],0,z-.05)}
  const E=ponEtiqueta(caja,tapa,arte,e,X,Y,hf),art=E.art;
  return{caja,dentro:[],tapa,arte,letra:art.letra,modulo:art.modulo,alto:H,cubeta:true,...mov,etq:E,fuera:[m.ex+(e.costillas?3.6:0),m.ey+3.15+(e.costillas?1.8:0),H+TAC[1]],huecos:mov?mov.placas+1:otros||cols*filas};
}

function bote(e){
  const caja=[],dentroP=[],tapa=[],arte=[],S=.02,ri=e.largo/2,Rn=ri+2.4,h=e.holgura+.15,Rl=Rn+DIENTE+h,alto=SUELO+(conFondo(e)?HONDO+BANDEJA:0)+e.alto,falda=12.5,ff=conFondo(e),B=ff?HONDO+BANDEJA:0,hu=conHucha(e);
  const lados={redonda:NV,poly:12,recta:6,octo:8}[e.esquina]||NV,anillo=(ap)=>lados===NV?circulo(0,0,ap,NV):poligono(0,0,ap/Math.cos(Math.PI/lados),lados,90+180/lados);
  const cuello=circulo(0,0,Rn,NV),hueco=circulo(0,0,ri,NV);
  prisma(caja,cuello,[],0,SUELO);prisma(caja,cuello,[hueco],SUELO-S,alto);
  // tapaB 'ras': el cuerpo engorda hasta la medida de la tapa y los dos llevan la misma textura
  const ras=e.tapaB==='ras',RC0=ras?Rl+2.4:Rn,hc=alto-falda-(ras?.5:1.5),LT=TAPA+falda;
  if(ras||lados!==NV)prisma(caja,anillo(RC0),[circulo(0,0,Rn-1,NV)],0,hc);
  rosca(caja,Rn,1,alto-10.5,0,NV*1.5);
  const cel=ff?interior(e,circulo(0,0,ri-1.6,NV),ri-1.6,ri-1.6,[]):interior(e,hueco,ri,ri,[]);
  if(ff){ponBandeja(dentroP,circulo(0,0,ri-.4,NV),cel,e);const g=circulo(0,0,ri+1,NV);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])prisma(caja,corta(g,-a,-b,-(ri-3)),[],SUELO-S,SUELO+HONDO)}
  else if(cel.length)prisma(dentroP,circulo(0,0,ri+1,NV),cel,SUELO-S,SUELO+e.alto*e.nivel/100);
  const ext=anillo(Rl+2.4),RT=Rl+2.4,yr=Math.min(.55*ri,Math.sqrt((ri-3)**2-14.5**2)-2),aro=e.costillas==='futuro'&&RT>=34&&e.icono!=='qr',ka=aro?.86:1,art=hu?dibujo(e,1.3*RT*ka,yr-4+.68*RT*ka,(yr-4-.68*RT*ka)/2):dibujo(e,1.5*RT*ka,1.05*RT*ka);
  if(aro&&(!hu||Math.hypot(14.5,yr+1.8)<RT-9))for(let i=0;i<4;i++){const A=R=>Array.from({length:17},(_,j)=>{const t=(45+90*i-33+66*j/16)*Math.PI/180;return[R*Math.cos(t),R*Math.sin(t)]});art.cs.push([...A(RT-4.6),...A(RT-6.4).reverse()])}
  ponTapa(tapa,arte,ext,art,()=>hu?[ranura(yr)]:[],[0,DIBUJO,TAPA]);
  prisma(tapa,ext,[circulo(0,0,Rl,NV)],TAPA-S,TAPA+falda);
  rosca(tapa,Rl,-1,TAPA+.5,Math.round(NV*.4),Math.round(NV*1.7));
  const ac=e.costillas,red=lados===NV,cost=ac&&red;
  const costilla=(o,R,n,a,b,z0,z1)=>{o=enTex(o);for(let i=0;i<n;i++)prisma(o,giro([[R-1,-a],[R+1.4,-b],[R+1.4,b],[R-1,a]],360*i/n),[],z0,z1)};
  if(cost&&!ras&&ac!=='futuro')costilla(tapa,Rl+2.4,Math.max(12,Math.round(Rl*.7)),2,.8,0,TAPA+falda-.01);
  if(red&&ac===true)for(const[o,z]of ras?[[caja,hc],[tapa,LT-.01]]:[[caja,hc]])costilla(o,RC0,Math.max(8,Math.round(RC0*(ras?.45:.25))),3,1.4,0,z);
  if(red&&ac==='futuro'){
    // tapa con ocho agarres anchos y cuerpo con aletas en espiral
    const arcR=(R,a)=>Array.from({length:7},(_,i)=>{const t=-a+2*a*i/6;return[R*Math.cos(t),R*Math.sin(t)]});
    if(!ras)for(let i=0;i<8;i++){const T=R2=>giro([...arcR(R2,.24),...arcR(RT-1,.29).reverse()],45*i+22.5);loft(enTex(tapa),[[T(RT+.6),0],[T(RT+1.4),.8],[T(RT+1.4),TAPA+falda-.01]])}
    const n=Math.max(8,Math.round(RC0*.24)),tw=Math.min(50,hc/RC0*38);
    for(const[o,z]of ras?[[caja,hc],[tapa,LT-.01]]:[[caja,hc]]){const ps=Math.max(2,Math.ceil(z/3));if(z>8)for(let i=0;i<n;i++)loft(enTex(o),Array.from({length:ps+1},(_,k)=>[giro([[RC0-1,-2.6],[RC0+1.4,-1.1],[RC0+1.4,1.1],[RC0-1,2.6]],360*i/n+tw*z/hc*k/ps),z*k/ps]))}
  }
  if(red&&conTextura(ac)&&ac!=='futuro'){ // la misma textura, enrollada alrededor del bote
    const T=TEJAS[ac],est=ac==='estrias',W=2*Math.PI*RC0,h0=hc-8,E0=est?1:Math.max(1,Math.sqrt(W*h0/((T.m||500)*T.u*T.v)));
    for(const[o,z0,h]of ras?[[caja,h0>=11?4:.9,h0>=11?h0:hc-1.8],[tapa,2,LT-4]]:[[caja,4,h0]]){
      const fE=E=>est?rect(-1.7,-h/2,1.7,h/2):ac==='ladrillo'?[...[-7,-3.5,0,3.5,7].map(u=>[u*E,-3*E]),...[7,3.5,0,-3.5,-7].map(u=>[u*E,3*E])]:T.f.map(q=>q.map(v=>v*E)),b1=caja2([fE(1)]),E=ras&&!est?Math.min(E0,h/(b1[3]-b1[1])):E0,f=fE(E);
      const n=Math.round(W/(T.u*E)),b=caja2([f]),K=est?1:Math.floor((h+1e-6-(ras||T.m?b[3]-b[1]:T.v*E*.85))/(T.v*E))+1,q=f.map(([u,v])=>[u*(1-RV/b[2]),v*(1-RV/b[3])]);
      if(h>7)for(let k=0;k<K;k++)for(let i=0;i<n;i++){const g=2*Math.PI*(i+(k&1?.5:0))/n,z=z0+h/2+(k-(K-1)/2)*T.v*E;loft(enTex(o),[[f,-1],[f,0],[q,RV]],(u,v,w)=>[(RC0+w)*Math.cos(g+u/RC0),(RC0+w)*Math.sin(g+u/RC0),z+v])}}}
  if(!red&&conTextura(ac))for(const[o,a,z]of ras?[[caja,hc>18?4:.4,hc>18?hc-2:hc-.4],[tapa,2,LT-2]]:[[caja,4,hc-3]])relieve(o,Array.from({length:lados},(_,k)=>{const g=Math.PI/2+2*Math.PI*k/lados,c=Math.cos(g),q=Math.sin(g),w=RC0*Math.tan(Math.PI/lados)-2;return{reg:rect(-w,a,w,z),map:(u,v,d)=>[(RC0+d)*c-u*q,(RC0+d)*q+u*c,v]}}),ac);
  const vu=cost?2.8:0,D=Math.max(...ext.map(p=>p[0]))*2+vu,D2=Math.max(...ext.map(p=>p[1]))*2+vu;
  const mide=k=>{let v=0;for(let i=k;i<tapa.length;i+=3)v=Math.max(v,Math.abs(tapa[i]));return 2*v};
  return{caja,dentro:dentroP,tapa,arte,hucha:hu,bandeja:ff&&SUELO+HONDO,modulo:art.modulo,letra:art.letra,alto,fuera:ras?[mide(0),mide(1),alto+TAPA]:[D,D2,alto+TAPA],huecos:cel.length||1};
}

// ---------- maletín: bisagras y cierres con pasadores de filamento de 1,75 ----------
// Perfiles en (u,z): u = distancia a la pared hacia fuera. El eje de giro queda a EJE de la pared.
const RB=3.2, EJE=RB+.5, SALTO=14, OREJA=[[-9.4,-5.4],[5.4,9.4]], CENTRO=[[-5,5]];
const arcoP=(x,y,r,g0,g1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=(g0+(g1-g0)*i/n)*Math.PI/180;return[x+r*Math.cos(a),y+r*Math.sin(a)]});
// Prisma tumbado a lo largo de x. lado=1 pared de atrás, lado=-1 pared de delante
function prismaX(out,cont,huecos,x0,x1,Y,lado){
  const t=[];prisma(t,cont,huecos,x0,x1);(out.partes??=[]).push(out.length);
  for(let i=0;i<t.length;i+=3)out.push(lado*t[i+2],lado*(Y+t[i]),t[i+1]);
}
function orejaCaja(z,tope,R=RB,E=EJE){ // con apoyo a 45 grados para imprimir sin soportes
  const k=R*Math.SQRT1_2,p=[];
  if(tope){const dz=tope-z,g=180-Math.asin(dz/R)*180/Math.PI;p.push([-1,tope],...arcoP(E,z,R,g,-45,24))}
  else p.push([-1,z+R],...arcoP(E,z,R,90,-45,18));
  const zt=z-k,bajo=zt-(E+k+1);
  if(bajo>=0)p.push([-1,bajo]);else p.push([E+k-zt,0],[-1,0]);
  return p;
}
const orejaTapa=(R=RB,E=EJE)=>[[-1,0],[E+R*.41,0],[E+R,R*.59],...arcoP(E,R,R,0,180-Math.asin((TAPA-R)/R)*180/Math.PI,20),[-1,TAPA]];
const RC=8,EC=RC+.5,OJO=8.4; // argollas del candado: radio, eje y agujero (arco de hasta 7 mm)
const agujero=(z,d)=>circulo(EJE,z,d/2,20);
// Pared entre dos contornos que cambian con la altura: [{o: por fuera, i: por dentro, z}, ...]
function aro(out,secs){
  (out.partes??=[]).push(out.length);
  const S=secs.map(({o,i,z})=>({o:o.map(p=>[...p,z]),i:i.map(p=>[...p,z]).reverse()})),n=S.length-1;
  for(const[k,sg]of[[0,-1],[n,1]]){const T=[...S[k].o,...S[k].i];for(const[a,b,c]of tapaTri(secs[k].o,[secs[k].i.slice().reverse()]))sg>0?out.push(...T[a],...T[b],...T[c]):out.push(...T[a],...T[c],...T[b])}
  for(let k=0;k<n;k++)for(const w of['o','i']){const P=S[k][w],Q=S[k+1][w],N=P.length;for(let j=0;j<N;j++){const h=(j+1)%N;out.push(...P[j],...P[h],...Q[h],...P[j],...Q[h],...Q[j])}}
}
// Tapa alta: qué perfil lleva. zc = hasta dónde llega la parte inclinada, contando desde la cara de arriba
function perfilTapa(e,m,T,vz){
  const X=m.ex/2,Y=m.ey/2,HT=TAPA+T,tope=HT-vz,min=Math.max(14,m.r+1);
  if(T&&e.tapaF==='cofre'){const zc=Math.min(tope,(Y-min)/.615);if(zc>=6){const a=zc/3;return{zc,pasos:[[0,a*1.845],[a,a*.845],[2*a,a*.268],[zc,0]].map(([z,d])=>[z,0,d])}}}
  if(T&&e.tapaF==='facetas'){const zc=Math.min(tope,X-min,Y-min);if(zc>=5)return{zc,pasos:[[0,zc,zc],[zc,0,0]]}}
  return null;
}
function perfilCierre(){ // origen en el pasador de abajo; arriba, pinza que entra a presión en el pasador de la tapa
  const D=SALTO,q=.98,t=.82,u=Math.sqrt(q*q-t*t),g=Math.atan2(t,-u)*180/Math.PI,s=.4,g2=Math.asin(s/q)*180/Math.PI;
  return[...arcoP(0,0,3,180,360,16),[3,D-7],[8.5,D-4.2],[8.5,D-3],[5.6,D-2.4],[5.6,D+1.8],[5,D+2.4],[-2.2,D+2.4],[-2.8,D+1.8],[-2.8,D+1.4],
    ...arcoP(0,D,q,g,g2,10),[4,D+s],[4,D-s],...arcoP(0,D,q,-g2,-g,10),[-2.8,D-1.4],[-2.8,D-2.6]];
}
const sitios=(ex,m=9.8)=>{const x=Math.min(ex/2-8-m,ex*.32);return x>=m+1.2?[-x,x]:[0]};
// Bisagras: doble (pasador de filamento), piano (todo el largo) y tornillo (3 x 12 por cada lado)
const bisagraDe=e=>e.bisagra==='tornillo'&&e.largo<40?'doble':e.bisagra;
function bisagra(tipo,ex){ // tramos en x de la caja y de la tapa, diámetros y pasadores
  if(tipo==='piano'){const L=ex-17,n=2*Math.floor((L/12+1)/2)+1,w=L/n,c=[],t=[];for(let i=0;i<n;i++)(i%2?t:c).push([-L/2+i*w+(i?.2:0),-L/2+(i+1)*w-(i<n-1?.2:0)]);return{c,t,dc:2.2,dt:2.5,p:[[-L/2-.1,L/2+.1]],libre:()=>false}}
  const T=tipo==='tornillo',xs=sitios(ex,T?13.6:9.8),o=T?[[-13.4,-9.4],[9.4,13.4]]:OREJA,k=T?[[-9,9]]:CENTRO,l=T?13.5:9.5,f=a=>xs.flatMap(x=>a.map(([p,q])=>[x+p,x+q]));
  return{c:f(o),t:f(k),dc:T?3.4:2.1,dt:T?2.5:2.4,p:f([[-l,l]]),libre:x=>xs.every(a=>Math.abs(a-x)>l+3.5),n:xs.length};
}

function cajon(e){
  const m={...e,ex:e.largo+2*PARED,ey:e.ancho+2*PARED};m.r=radio(e.esquina,m.ex,m.ey);
  const ix=e.largo/2,iy=e.ancho/2,ff=conFondo(e),alto=SUELO+(ff?HONDO+BANDEJA:0)+e.alto+LABIO,tor=e.cierre==='tornillos',mal=e.cierre==='maletin';
  const T=tor||e.domo<6?0:e.domo,HT=TAPA+T,can=mal&&e.candado,pf=perfilTapa(e,m,T,can?21:12),m0=pf?{...m,ex:m.ex-2*pf.pasos[0][1],ey:m.ey-2*pf.pasos[0][2]}:m; // T: alto de la tapa; m0: su cara de arriba
  const caja=[],dentroP=[],tapa=[],arte=[],S=0.02;
  const iy0=m0.ey/2-PARED,hu=conHucha(e)&&iy0>9&&[-14.5,14.5].every(x=>dentro([x,iy0-5.2],contorno(m0,PARED+2.5)));
  const fuera=contorno(m,0),int=contorno(m,PARED);
  // postes de los tornillos, pegados a cada esquina
  const c=m.esquina==='recta'?0:m.r-(chaf(m)?.5858*PARED:PARED),q=3.4;
  const d=chaf(m)?Math.max(q,(q*Math.SQRT2+c)/2):Math.max(q,c-(c-q)/Math.SQRT2);
  const postes=tor?[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>[a*(ix-d),b*(iy-d)]):[];
  prisma(caja,fuera,[],0,SUELO);
  prisma(caja,fuera,[int],SUELO-S,alto);
  for(const[x,y]of postes){const z=Math.max(SUELO,alto-11);prisma(caja,circulo(x,y,4),[],SUELO-S,z);prisma(caja,circulo(x,y,4),[circulo(x,y,1.25,24)],z-S,alto)}
  const cel=ff?interior(e,contorno(m,PARED+1.6),ix-1.6,iy-1.6,[]):interior(e,int,ix,iy,postes);
  if(ff){ponBandeja(dentroP,contorno(m,PARED+.4),cel,e);const g=contorno(m,PARED-1);if(m.r>8)for(const a of[1,-1])prisma(caja,corta(g,-a,0,-(ix-5)),[],SUELO-S,SUELO+HONDO);
    else for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])prisma(caja,corta(corta(g,-a,0,-(ix-7)),0,-b,-(iy-7)),[],SUELO-S,SUELO+HONDO)}
  else if(cel.length)prisma(dentroP,contorno(m,PARED-1),cel,SUELO-S,SUELO+e.alto*e.nivel/100);
  // bisagras (detrás) y cierres (delante). exE: largo equivalente, descontando esquinas y refuerzos
  const X=m.ex/2,ac=e.costillas,LE=Math.max(12,m.r+4),arma=ac==='futuro'&&!hueca(m)&&X-LE>10.2&&m.ey/2-LE>1,rec=arma?LE+.6:m.r>8?m.r+.4:8,exE=2*(X-rec)+16;
  const tipoB=e.bisagra==='tornillo'&&X-rec<13.5?'doble':e.bisagra,xs0=mal?sitios(exE):[],xs=can&&(xs0.length<2||xs0[1]<16.5)?[]:xs0,bis=mal&&bisagra(tipoB,exE),libre=(x,s)=>s>0?bis.libre(x):xs.every(a=>Math.abs(a-x)>13)&&!(can&&Math.abs(x)<9.5);
  const mov=e.interior==='movil'?moviles(e,caja,ix,Math.min(iy-(m.esquina==='recta'?0:c)-3,tor?iy-d-7:1e9),SUELO,SUELO+e.alto):null;
  // costillas exteriores
  const cost=[];
  if(conTextura(ac)){
    const Y=m.ey/2,v0=4.5,v1=alto-4.5,k=(arma?LE:m.r)+2,oc=s=>!mal?[]:s>0?[...bis.c,...bis.t].map(([p,q])=>[-q-1,-p+1]):[...xs.map(x=>[x-10.4,x+10.4]),...(can?[[-6.4,6.4]]:[])];
    const caras=(v0,v1)=>{const l=Y-k<4.5?[]:[1,-1].map(s=>({reg:rect(-Y+k,v0,Y-k,v1),map:lateral(X,s)}));
      if(X-k>4.5)for(const s of[1,-1])for(const[a,b]of tramos(-X+k,X-k,oc(s)))l.push({reg:rect(a,v0,b,v1),map:frontal(Y,s)});return l};
    relieve(caja,caras(v0,v1),ac);if(arma)blindaje(caja,m,LE,alto);
    const t0=pf?pf.zc+3:4.5;if(HT-4.5-t0>=8)relieve(tapa,caras(t0,HT-4.5),ac);
  }
  if(ac===true){
    const lado=(L,f)=>{const util=L-2*m.r-6,n=Math.max(2,Math.round(util/24)+1);if(util<10)return;for(let i=0;i<n;i++)f(-util/2+util*i/(n-1))};
    const Y=m.ey/2;
    lado(m.ex,x=>{for(const s of[1,-1]){if(mal?!libre(x,s):s<0&&!tor&&Math.abs(x)<12)continue;cost.push([[x-3,s*(Y-1)],[x+3,s*(Y-1)],[x+1.6,s*(Y+1.8)],[x-1.6,s*(Y+1.8)]])}});
    lado(m.ey,y=>{for(const s of[1,-1])cost.push([[s*(X-1),y-3],[s*(X-1),y+3],[s*(X+1.8),y+1.6],[s*(X+1.8),y-1.6]])});
  }
  for(const p of cost)prisma(enTex(caja),p,[],0,alto-.01);
  const mar=tor?Math.min(d+PARED+5,m.ey*.28):5,yr=iy0-7,ab=-m0.ey/2+mar,ar=yr-3.5,marca=arma&&!tor&&m.r===8&&m0.ex>=64&&m0.ey>=50&&e.icono!=='qr',b0=ab+(marca?5:0),b1=hu?ar:-b0;
  let AW=m0.ex-2*(tor?d+PARED+5:marca?11:6),AH=b1-b0;const ac0=(b0+b1)/2,lim=contorno(m0,4);
  while([[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>!dentro([a*AW/2,ac0+b*AH/2],lim))&&AW>5){AW*=.95;AH*=.95}
  const art=dibujo(e,AW,AH,ac0);
  if(marca){const a=m0.ex/2-5.5,b=m0.ey/2-5.5,l=Math.min(16,X*.28),n=Math.min(11,m0.ey*.13),w=1.8; // esquinas dibujadas en la tapa
    for(const sx of[1,-1])for(const sy of[1,-1])if(!(hu&&sy>0&&a-l<17))art.cs.push([[a-l,b],[a-3,b],[a,b-3],[a,b-n],[a-w,b-n],[a-w,b-3.75],[a-3.75,b-w],[a-l,b-w]].map(([x,y])=>[sx*x,sy*y]))}
  ponTapa(tapa,arte,contorno(m0,0),art,z=>[...postes.map(([x,y])=>circulo(x,y,Math.max(1.7,3.3-z))),...(hu?[ranura(yr)]:[])],tor?[0,.3,.6,.9,1.2,1.5,TAPA]:[0,DIBUJO,TAPA]);
  // paredes de la tapa alta: rectas o inclinadas
  if(T&&!pf)prisma(tapa,fuera,[int],TAPA-S,HT);
  if(pf){
    const mz=z=>{const P=pf.pasos;let i=0;while(i<P.length-2&&z>P[i+1][0])i++;const[a,b]=[P[i],P[i+1]],t=Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0]))),f=j=>a[j]+(b[j]-a[j])*t;return{...m,ex:m.ex-2*f(1),ey:m.ey-2*f(2)}};
    const z=[0,...pf.pasos.slice(1).map(p=>p[0])],n0=contorno(m0,1),gr=z=>PARED+.83*Math.max(0,1-z/pf.zc);
    aro(tapa,[0,...z.filter(v=>v>0&&v<TAPA),TAPA].map(v=>({o:contorno(mz(v),0),i:n0,z:v})));
    aro(tapa,[TAPA-S,...z.filter(v=>v>TAPA),HT].map(v=>({o:contorno(mz(v),0),i:contorno(mz(v),gr(v)),z:v})));
    // flejes: dos tiras en relieve que bajan por delante y por detrás
    const xf=Math.min(X-18,m0.ex/2-m.r-5),pt=pf.pasos;
    if(xf>=9)for(const sx of[1,-1])for(const s of[1,-1])prismaX(tapa,[...pt.map(([z,,d])=>[-d-1,z]),[-1,pf.zc+1.3],[0,pf.zc+1.3],...pt.slice().reverse().map(([z,,d])=>[-d+1.3,z])],[],sx*xf-3,sx*xf+3,m.ey/2,s);
  }
  const h=mal?.35:e.holgura,fin=HT+(mal?2.4:LABIO-.4);
  if(T&&!tor){ // el labio de una tapa alta sale de la pared con apoyo a 45 grados
    const w=h+1.6;for(let i=0;i<10;i++)prisma(tapa,contorno(m,PARED-.5),[contorno(m,PARED+w*(i+1)/10)],HT-4+.2*i,HT-4+.2*(i+1)+S);
    prisma(tapa,contorno(m,PARED-.5),[contorno(m,PARED+w)],HT-2,HT);
  }
  const cierres=[],pin=[],pinT=[],Y=m.ey/2,zh=alto+TAPA-RB,zl=zh-SALTO,zt=T?HT+.8:RB,oT=T?orejaCaja(zt,HT-.01):orejaTapa(); // zt: eje de las bisagras visto desde la tapa
  if(mal){
    for(const[a,b]of bis.c)prismaX(caja,orejaCaja(zh,alto-.01),[agujero(zh,bis.dc)],a,b,Y,1);
    for(const[a,b]of bis.t)prismaX(tapa,oT,[agujero(zt,bis.dt)],a,b,Y,1);
    for(const[a,b]of bis.p)prismaX(pin,circulo(EJE,zh,bis.dc/2-.18,16),[],a,b,Y,1);
    prisma(tapa,contorno(m,PARED+h),[contorno(m,PARED+h+1.6)],HT-S,fin);
    if(can){ // dos argollas juntas: una de la caja y otra de la tapa
      const zc=T?alto-.8:alto+TAPA-RC,zq=alto+HT-zc,ojo=z=>[circulo(EC,z,OJO/2,32)];
      prismaX(caja,orejaCaja(zc,alto-.01,RC,EC),ojo(zc),.3,5.2,Y,-1);
      prismaX(tapa,T?orejaCaja(zq,HT-.01,RC,EC):orejaTapa(RC,EC),ojo(zq),.3,5.2,Y,-1);
    }
    for(const x of xs){
      for(const[a,b]of OREJA){
        prismaX(caja,orejaCaja(zl),[agujero(zl,2.1)],x+a,x+b,Y,-1);
        prismaX(tapa,oT,[agujero(zt,2.1)],x+a,x+b,Y,-1);
      }
      const f=z=>circulo(EJE,z,.87,16);
      prismaX(pin,f(zl),[],x-9.5,x+9.5,Y,-1);prismaX(pinT,f(zt),[],x-9.5,x+9.5,Y,-1);
      // cada cierre se imprime tumbado
      const n=cierres.partes?.length||0;prisma(cierres,perfilCierre().map(([u,z])=>[u+n*16,z]),[circulo(n*16,0,1.05,20)],0,9.8);
    }
  }else if(!tor){
    prisma(tapa,contorno(m,PARED+h),[contorno(m,PARED+h+1.6)],HT-S,fin);
    const y=-m.ey/2;if(!T)prisma(tapa,[[-9,y+1],[9,y+1],[9,y-2],[6,y-5],[-6,y-5],[-9,y-2]],[],0,TAPA-.01); // pestaña para abrir
  }else{
    const a=Math.min(ix-d-5,ix-c-1),b=Math.min(iy-d-5,iy-c-1);
    if(a>4)for(const s of[1,-1])prisma(tapa,rect(-a,s*(iy-h)-(s>0?1.6:0),a,s*(iy-h)+(s>0?0:1.6)),[],TAPA-S,fin);
    if(b>4)for(const s of[1,-1])prisma(tapa,rect(s*(ix-h)-(s>0?1.6:0),-b,s*(ix-h)+(s>0?0:1.6),b),[],TAPA-S,fin);
  }
  if(!pf)for(const p of cost)prisma(enTex(tapa),p.map(([x,y])=>[-x,y]),[],0,HT-.01);
  if(arma){if(!T)blindaje(tapa,m,LE,0,true);else if(!pf)blindaje(tapa,m,LE,HT);
    else for(const sx of[1,-1])for(const sy of[1,-1])loft(enTex(tapa),[[pf.zc,.05],[pf.zc+AR,AR],[HT-.01,AR]].map(([z,d])=>[escuadra(m,LE,d,sx,sy),z]))}
  const vuelo=arma?2*AR:cost.length?3.6:conTextura(ac)?2*RV:0;
  return{...mov,ht:HT,perfil:!!pf,candado:can,hucha:hu,caja,dentro:dentroP,tapa,arte,letra:art.letra,alto,maletin:mal&&{xs,tipo:tipoB,nb:bis.n,lp:Math.round(exE-17),Y,eje:EJE,zh,zl},cierres,pin,pinT,bandeja:ff&&SUELO+HONDO,modulo:art.modulo,fuera:[m.ex+vuelo,mal?m.ey+EJE+RB+(can?EC+RC:EJE+8.5):m.ey+vuelo+(tor||T?0:cost.length?3.2:5),alto+HT],huecos:mov?mov.placas+1:cel.length||1};
}

// ---------- Navidad: árbol y bola. Todo sale sin soportes ----------
function prismaM(out,cont,huecos,z0,z1,map){const t=[];prisma(t,cont,huecos,z0,z1);(out.partes??=[]).push(out.length);for(let i=0;i<t.length;i+=3)out.push(...map(t[i],t[i+1],t[i+2]))}
// Dibujo en relieve sobre una superficie curva: parte los triángulos largos para que sigan la curva
function relieveCurvo(out,cont,huecos,w0,w1,map){
  cont=limpia(cont);huecos=huecos.map(limpia).filter(h=>h.length>2);if(cont.length<3)return;if(area(cont)<0)cont=cont.slice().reverse();huecos=huecos.map(h=>area(h)>0?h.slice().reverse():h);
  (out.partes??=[]).push(out.length);const J=[cont,...huecos].flat(),M=(p,w)=>map(p[0],p[1],w),l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],T=2.6;
  const tri=(a,b,c)=>{const x=l(a,b),y=l(b,c),z=l(c,a),m=Math.max(x,y,z);if(m<=T){out.push(...M(a,w1),...M(b,w1),...M(c,w1),...M(a,w0),...M(c,w0),...M(b,w0));return}
    if(m===x){const q=mid(a,b);tri(a,q,c);tri(q,b,c)}else if(m===y){const q=mid(b,c);tri(a,b,q);tri(a,q,c)}else{const q=mid(c,a);tri(a,b,q);tri(q,b,c)}};
  for(const[a,b,c]of tapaTri(cont,huecos))tri(J[a],J[b],J[c]);
  const lado=(a,b)=>{if(l(a,b)>T){const q=mid(a,b);lado(a,q);lado(q,b);return}out.push(...M(a,w0),...M(b,w0),...M(b,w1),...M(a,w0),...M(b,w1),...M(a,w1))};
  for(const p of[cont,...huecos])p.forEach((a,i)=>lado(a,p[(i+1)%p.length]));
}
function ponRelieve(out,cs,w0,w1,map){const niv=cs.map((p,i)=>cs.filter((o,j)=>j!==i&&dentro(p[0],o)).length);cs.forEach((p,j)=>{if(niv[j]%2===0)relieveCurvo(out,p,cs.filter((o,i)=>niv[i]===niv[j]+1&&dentro(o[0],p)),w0,w1,map)})}
// Barra redonda que se imprime tumbada: un plano abajo para no necesitar soportes, punta fina y dos nervios a los lados que aprietan
function barra(o,r,rn,la,liso,map){const y0=r*.72,m=[],sec=(q,b)=>{const a0=Math.acos(b/q);return Array.from({length:33},(_,i)=>{const a=-Math.PI/2+a0+(2*Math.PI-2*a0)*i/32;return[q*Math.cos(a),q*Math.sin(a)+y0]})};
  loft(m,[[sec(r-.35,y0-.35),0],[sec(r,y0),.8],[sec(r,y0),la-.8],[sec(r-.35,y0-.35),la]]);for(const x of[-1,1])prisma(m,rect(x>0?r-.5:-rn,y0-.4,x>0?rn:.5-r,y0+.4),[],1.4,la-liso-1.4);
  (o.partes??=[]).push(...m.partes.map(p=>p+o.length));for(let i=0;i<m.length;i+=3)o.push(...map(m[i],m[i+1],m[i+2]))}
const espigaEst=(T,la,h)=>barra(T,2.1,2.12+h/2+.08,la,la-8.6,(x,y,v)=>[-x,v-la,y]);
const pol=(ap,n,g=0)=>poligono(0,0,ap/Math.cos(Math.PI/n),n,90+180/n+g); // polígono por la distancia al lado
const vacia={caja:[],dentro:[],tapa:[],arte:[],huecos:0};
// Bolitas sueltas: cada una con su espiga cuadrada, y en el árbol un agujero para cada espiga
const EB=2.4;
function muescas(p,dirs,hw,f){for(const a of dirs){const d=[Math.cos(a),Math.sin(a)],u=q=>q[1]*d[0]-q[0]*d[1],v=q=>q[0]*d[0]+q[1]*d[1],o=[],P=(x,y)=>[x*d[0]-y*d[1],x*d[1]+y*d[0]];
  p.forEach((A,i)=>{const B=p[(i+1)%p.length],ua=u(A),ub=u(B);if(!(v(A)>f&&Math.abs(ua)<hw))o.push(A);if(v(A)>f*.9&&v(B)>f*.9)for(const w of[-hw,hw])if(ua<w&&ub>=w){const t=(w-ua)/(ub-ua),q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];w<0?o.push(q,P(f,-hw)):o.push(P(f,hw),q)}});p=o}return p}
const cuantas=(m,f,hw)=>{while(m>3&&f*Math.sin(Math.PI/m)<hw+.7)m=m%2?m-1:m/2;return m};
function bolita(br,largo){const o=[],s=z=>Math.sqrt(Math.max(.01,br*br-(z-EB/2)**2)),t=EB/2+br;loft(o,[0,.25,.5,.72,.88,.97].map(k=>[circulo(0,0,s(k*t),20),k*t]));prisma(o,rect(-largo,-EB/2,-br*.45,EB/2),[],0,EB);
  for(const y of[-1,1])prisma(o,rect(-largo+1.2,y*EB/2-.17,-br*.8,y*EB/2+.17),[],0,EB);return o}
function reparte(bs){return bs.map((l,c)=>{const o=[];o.partes=[];const n=Math.ceil(Math.sqrt(l.length*1.5));l.forEach(([br,la],i)=>{const m=coloca2(bolita(br,la),(x,y,z)=>[x+(i%n)*(2*br+la+1.5),y+Math.floor(i/n)*(2*br+2.5),z]);o.partes.push(...m.partes.map(p=>p+o.length));for(const x of m)o.push(x)});return o})}
const ponBola=(b,br,la,R,a,z)=>{const m=coloca2(bolita(br,la),(x,y,w)=>[(x+R)*Math.cos(a)-y*Math.sin(a),(x+R)*Math.sin(a)+y*Math.cos(a),w+z]);(b.partes??=[]).push(...m.partes.map(p=>p+b.length));for(const x of m)b.push(x)};
function arbol(e){if(e.montaje==='pisos')return arbolPisos(e);
  const W=e.largo/2,H=e.alto,n=e.pisos,L=e.lados||NV,st=e.estrella,br=Math.max(2.4,W*.075),t=[],b=[[],[]],sueltas=[[],[]],hb2=EB+e.holgura,hw=EB/2+e.holgura/2;
  const Rk=k=>W*(1-.8*k/n),pes=Array.from({length:n},(_,k)=>1+.35*(n-1-k)/n),sum=pes.reduce((a,x)=>a+x,0),u0=br+.6,P=[[0,W-u0],[u0,W]];let z=0;const bordes=[[u0,W]];
  for(let k=0;k<n;k++){const h=H*pes[k]/sum;z+=h;
    if(k===n-1)P.push([H,st?4.3:1.2]);else{const q=Rk(k+1),u=Math.min(q*.4,h*.42);P.push([z-u,q-u],[z,q]);bordes.push([z,q])}}
  const r=v=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;const[a,c]=[P[i],P[i+1]];return a[1]+(c[1]-a[1])*(v-a[0])/(c[0]-a[0])},giros=(()=>{let a=0;const o=[[0,0]];for(let i=0;i<P.length-1;i++){const[p,c]=[P[i],P[i+1]],h=c[0]-p[0],m=(p[1]-c[1])/h; // solo gira donde se estrecha, para no necesitar soportes
    if(m>0)a+=Math.min(150*h/H,(.55+m)/(p[1]*Math.sin(Math.PI/Math.min(L,12)))*h*180/Math.PI);o.push([c[0],a])}return o})(),
    g=v=>{if(!e.giroA)return 0;let i=0;while(i<giros.length-2&&v>giros[i+1][0])i++;const[a,c]=[giros[i],giros[i+1]];return a[1]+(c[1]-a[1])*(v-a[0])/(c[0]-a[0])},zt=st?H-9:H;
  let zs=[...P.map(p=>p[0]).filter(v=>v<zt-.05),zt];
  if(e.giroA)zs=zs.flatMap((v,i)=>{const o=zs[i+1];if(o===undefined)return[v];const m=Math.ceil((o-v)/2.5);return Array.from({length:m},(_,j)=>v+(o-v)*j/m)});
  const bandas=[];if(e.bolitas)bordes.forEach(([v,q],k)=>{const zb=v+1,zt2=zb+hb2,ra=r(zb+hb2/2),f=Math.max(3.2,ra-5);if(zt2>zt-1||ra-f<2.6)return;const m=cuantas(L===NV?10:L,f,hw),paso=(L===NV?360/m:360/L*Math.round(L/m)),a0=90+g(zb+hb2/2)+(L===NV&&k%2?180/m:0),dirs=Array.from({length:m},(_,i)=>(a0+paso*i)*Math.PI/180);
    const me=(r(zb)-r(zt2))/hb2,R=ra+br*1.04*Math.hypot(1,me),la=R-f-.4;bandas.push([zb,zt2,dirs,f]);dirs.forEach((a,i)=>{ponBola(b[(i+k)%2],br,la,R,a,zb+.08);sueltas[(i+k)%2].push([br,la])})});
  {let ini=0;const tramo=(a,c)=>loft(t,[a,...zs.filter(v=>v>a+.05&&v<c-.05),c].map(v=>[pol(r(v),L,g(v)),v]));for(const[z0,z1,dirs,f]of bandas){tramo(Math.max(0,ini-.02),z0);
    if(L===NV||r(z1)*Math.tan(Math.PI/L)<hw+1.4){const k=r(z1)/r(z0-.02),p=muescas(pol(r(z0-.02),L,g((z0+z1)/2)),dirs,hw/k,f);loft(t,[[p,z0-.02],[p.map(q=>[q[0]*k,q[1]*k]),z1]])}else loft(t,[z0-.02,(z0+z1)/2,z1].map(v=>[muescas(pol(r(v),L,g(v)),dirs,hw,f),v]));ini=z1}tramo(Math.max(0,ini-.02),zt)}
  const T=[];if(st){const hz=[zt-.02,...P.map(p=>p[0]).filter(v=>v>zt+.05&&v<H),H],hu=circulo(0,0,2.12+e.holgura/2,24);aro(t,hz.map(v=>({o:pol(r(v),L,g(v)),i:hu,z:v})));
    const S=Math.max(10,W*.34),es=k=>Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,q=(i%2?.46:1)*S*k;return[q*Math.cos(a),q*Math.sin(a)]});
    loft(T,[[es(1),0],[es(1),1.6],[es(.3),4.2]]);espigaEst(T,S*.7+8.3,e.holgura);T.S=S}
  const pie=T.length?H+T.S*.7:0,ver=[{m:t,c:'cCaja'},{m:b[0],c:'cArte'},{m:b[1],c:'cCierre'}];
  if(T.length)ver.push({m:coloca2(T,(x,y,z)=>[x,1.5-z,y+pie]),c:'cTapa'});
  const partes=[['Árbol',[['Árbol',t,'cCaja']]]];if(T.length)partes.push(['Estrella',[['Estrella',T,'cTapa']]]);reparte(sueltas).forEach((m,i)=>m.length&&partes.push([i?'Bolitas 2':'Bolitas',[[i?'Bolitas 2':'Bolitas',m,i?'cCierre':'cArte']]]));
  const esq=L===NV?W:W/Math.cos(Math.PI/L);let D=2*esq+(e.bolitas?4.6*br:0),sube=0,letra=0;
  if(e.icono!=='nada'||e.texto.trim()){ // peana: el árbol entra en un hueco y el nombre va delante
    const Rp=esq+(e.bolitas?2*br:0)+3.5,hp=Math.max(13,W*.34),B=[],N=[],hu=pol(W-br-.6+.35+1.2,L),a=dibujo(e,2.1*Rp,hp-3.6);letra=a.letra;sube=hp-1.2;
    loft(B,[[circulo(0,0,Rp-.8,NV*2),0],[circulo(0,0,Rp,NV*2),.8],[circulo(0,0,Rp,NV*2),hp-1.2]]);prisma(B,circulo(0,0,Rp,NV*2),[hu],hp-1.22,hp);
    ponRelieve(N,a.cs,-1,.9,(u,v,w)=>{const g=-Math.PI/2+u/Rp;return[(Rp+w)*Math.cos(g),(Rp+w)*Math.sin(g),hp/2+v]});
    for(const v of ver)v.m=coloca2(v.m,(x,y,z)=>[x,y,z+sube]);ver.push({m:B,c:'cTex'},{m:N,c:'cTapa'});partes.push(['Peana',[['Peana',B,'cTex'],['Nombre',N,'cTapa']]]);D=2*Rp+1.8}
  return{...vacia,adorno:partes,vista:ver,letra,peana:sube>0,alto:H,fuera:[D,D,sube+(T.length?pie+T.S:H)]};
}
// Árbol por pisos: cada piso se imprime suelto, con la base plana, y se ensarta en un eje
function arbolPisos(e){
  const W=e.largo/2,H=e.alto,n=Math.max(2,Math.min(e.pisos,Math.floor(H/22))),L=e.lados||NV,st=e.estrella,br=Math.max(2.4,W*.075),hb2=EB+e.holgura,hw=EB/2+e.holgura/2,sueltas=[[],[]],AF=5,HO=.4,hu=circulo(0,0,(AF+HO)/2,32),ver=[],partes=[];
  const nombre=e.icono!=='nada'||!!e.texto.trim(),esq=L===NV?W:W/Math.cos(Math.PI/L),Rp=esq+(e.bolitas?2*br:0)+1,hb=nombre?Math.max(13,W*.34):4,ht=H*.11,pes=Array.from({length:n},(_,k)=>1+.3*(n-1-k)/n),sum=pes.reduce((a,x)=>a+x,0),Rk=k=>W*(1-.72*k/n);
  let letra=0,z=hb;const pon=(m,c,z,s)=>{if(m.length)ver.push({m:coloca2(m,(x,y,v)=>[x,y,v+z]),c,s})};
  const B=[],N=[];if(nombre){loft(B,[[circulo(0,0,Rp-.8,NV*2),0],[circulo(0,0,Rp,NV*2),.8],[circulo(0,0,Rp,NV*2),2]]);prisma(B,circulo(0,0,Rp,NV*2),[hu],1.98,hb);const a=dibujo(e,2.1*Rp,hb-3.6);letra=a.letra;
    ponRelieve(N,a.cs,-1,.9,(u,v,w)=>{const g=-Math.PI/2+u/Rp;return[(Rp+w)*Math.cos(g),(Rp+w)*Math.sin(g),hb/2+v]})}
  else{loft(B,[[pol(W*.8,L),0],[pol(W*.8,L),1.2]]);prisma(B,pol(W*.8,L),[hu],1.18,hb)}
  const b0=nombre?2:1.2;pon(B,nombre?'cTex':'cCaja',0,0);pon(N,'cTapa',0,0);
  const Tr=[];aro(Tr,[{o:circulo(0,0,Math.max(6,W*.2),NV),i:hu,z:0},{o:circulo(0,0,Math.max(5.2,W*.15),NV),i:hu,z:ht}]);pon(Tr,'cTex',z,.1);z+=ht;
  let fin=0,T=[];const pisos=[];
  for(let k=0;k<n;k++){const h=(H-ht)*pes[k]/sum,ult=k===n-1,r0=Rk(k),r1=ult?(st?4.3:1.4):Math.max(5.2,Rk(k+1)*.5),t=[],b=[[],[]],g=v=>e.giroA?22*k+22*v/h:0,ra=v=>r0+(r1-r0)*v/h,P=(a,c)=>{const m=e.giroA?Math.ceil((c-a)/2.5):1;return Array.from({length:m+1},(_,j)=>a+(c-a)*j/m)};
    const hd=st?h-10.2:h*.55,tope=ult?hd:h;if(ult)fin=hd;const zb=1.2,zt2=zb+hb2,rm=ra(zb+hb2/2),f=Math.max(4.4,rm-5.4),hay=e.bolitas&&zt2<tope-1&&rm-f>2.6;let ini=0;
    if(hay){const m=cuantas(L===NV?Math.max(6,10-k):L,f,hw),paso=L===NV?360/m:360/L*Math.round(L/m),a0=90+g(zb+hb2/2)+(L===NV&&k%2?180/m:0),dirs=Array.from({length:m},(_,i)=>(a0+paso*i)*Math.PI/180),R=rm+br*1.04*Math.hypot(1,(r0-r1)/h),la=R-f-.4;
      aro(t,[0,zb].map(v=>({o:pol(ra(v),L,g(v)),i:hu,z:v})));if(L===NV||ra(zt2)*Math.tan(Math.PI/L)<hw+1.4){const q=ra(zt2)/ra(zb-.02),p=muescas(pol(ra(zb-.02),L,g(zb+hb2/2)),dirs,hw/q,f);aro(t,[{o:p,i:hu,z:zb-.02},{o:p.map(x=>[x[0]*q,x[1]*q]),i:hu,z:zt2}])}else aro(t,[zb-.02,zb+hb2/2,zt2].map(v=>({o:muescas(pol(ra(v),L,g(v)),dirs,hw,f),i:hu,z:v})));ini=zt2-.02;
      dirs.forEach((a,i)=>{ponBola(b[(i+k)%2],br,la,R,a,zb+.08);sueltas[(i+k)%2].push([br,la])})}
    aro(t,P(ini,tope).map(v=>({o:pol(ra(v),L,g(v)),i:hu,z:v})));
    if(ult){loft(t,P(hd-.02,st?h-9:h).map(v=>[pol(ra(v),L,g(v)),v]));if(st)aro(t,P(h-9.02,h).map(v=>({o:pol(ra(v),L,g(v)),i:circulo(0,0,2.12+e.holgura/2,24),z:v})))}
    const s=.1+.17*(k+1);pon(t,'cCaja',z,s);pon(b[0],'cArte',z,s);pon(b[1],'cCierre',z,s);z+=h;const no='Piso '+(k+1);partes.push([no,[[no,t,'cCaja']]]);pisos.push([t,h])}
  const le=ht+hb-b0+pisos.slice(0,-1).reduce((a,p)=>a+p[1],0)+fin-.6,E=[];barra(E,AF/2,(AF+HO)/2+.06,le,0,(x,y,v)=>[v,x,y]);
  ver.push({m:coloca2(E,(x,y,v)=>[y,v-AF/2*.72,x+b0+.2]),c:'cTex',s:.05});
  let pie=0;if(st){const S=Math.max(10,W*.34),es=k=>Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,q=(i%2?.46:1)*S*k;return[q*Math.cos(a),q*Math.sin(a)]});loft(T,[[es(1),0],[es(1),1.6],[es(.3),4.2]]);espigaEst(T,S*.8+8.3,e.holgura);T.S=S;pie=S*1.8;
    ver.push({m:coloca2(T,(x,y,v)=>[x,1.5-v,y+z+S*.8]),c:'cTapa',s:.1+.17*(n+1)});partes.push(['Estrella',[['Estrella',T,'cTapa']]])}
  reparte(sueltas).forEach((m,i)=>m.length&&partes.push([i?'Bolitas 2':'Bolitas',[[i?'Bolitas 2':'Bolitas',m,i?'cCierre':'cArte']]]));
  partes.push(['Eje',[['Eje',E,'cTex']]],['Tronco',[['Tronco',Tr,'cTex']]],['Base',[['Base',B,nombre?'cTex':'cCaja'],...(N.length?[['Nombre',N,'cTapa']]:[])]]);
  const D=Math.max(2*Rp+(nombre?1.8:0),2*esq+4.6*br);return{...vacia,adorno:partes,vista:ver,letra,peana:nombre,porPisos:n,abre:true,alto:H,fuera:[D,D,z+pie]};
}
const coloca2=(t,f)=>{const o=[];o.partes=(t.partes||[]).slice();for(let i=0;i<t.length;i+=3)o.push(...f(t[i],t[i+1],t[i+2]));return o};
// Bola clásica: dos mitades con pasadores, dibujo grande en relieve y capuchón atrapado entre las dos
function bolaClasica(e){
  const R=e.largo/2,Rl=R-5.5,ZP=4.8,CU=3.3,hayArte=e.icono!=='nada'||!!e.texto.trim(),arte=[],ang=[200,270,340];
  const mitad=delante=>{
    const o=[],sup=e.bolaS,cara=delante&&hayArte, // con dibujo, las ondas se apagan antes de llegar a él
      fac=sup==='facetas',K=fac?5:22,m=Math.max(10,Math.round(R/4)),ss=Array.from({length:K+1},(_,i)=>Math.sin(i/K*Math.PI/2)),rad=s=>R*Math.max(.05,Math.sqrt(Math.max(0,1-s*s)));
    const onda=(a,s)=>1+(cara?(s<.62?Math.min(1,s*6,(.62-s)*5):0):Math.min(1,s*4))*(sup==='gajos'?.065*Math.abs(Math.sin(m*a/2)):sup==='espiral'?.065*Math.abs(Math.sin(m*a/2+s*m*.42)):0);
    const todas=ss.map((s,i)=>[s*R,fac?pol(rad(s),12,-15*i):Array.from({length:240},(_,j)=>{const a=j/120*Math.PI,q=rad(s)*onda(a,s);return[q*Math.cos(a),q*Math.sin(a)]})]);
    const en=z=>{let i=0;while(i<todas.length-2&&z>todas[i+1][0])i++;const[a,c]=[todas[i],todas[i+1]],f=Math.min(1,Math.max(0,(z-a[0])/(c[0]-a[0])));return a[1].map((p,j)=>[p[0]+(c[1][j][0]-p[0])*f,p[1]+(c[1][j][1]-p[1])*f])};
    const fuera=z=>{const x=z/R;if(x>=1)return 0;let i=0;while(x>ss[i+1])i++;return rad(ss[i])+(rad(ss[i+1])-rad(ss[i]))*(x-ss[i])/(ss[i+1]-ss[i])};
    const pin=ang.map(a=>circulo((R-2.9)*Math.cos(a*Math.PI/180),(R-2.9)*Math.sin(a*Math.PI/180),1.05,16)),N=11,Ri=circulo(0,0,Rl,NV);
    // paso del cuello del capuchón: media caña hecha por capas, sin soportes
    for(let i=0;i<N;i++){const z=CU*i/N,w=Math.sqrt(CU*CU-z*z)+.05,corte=(c,s)=>{const k=c.map((p,j)=>{const q=c[(j+1)%c.length];return p[1]>0&&q[1]>0?[p,q]:null}),y=x=>{for(const t of k)if(t){const[p,q]=t;if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0])return p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])}return R};
        const l=c.filter(p=>!(p[1]>0&&Math.abs(p[0])<w+.02)).sort((p,q)=>((Math.atan2(p[1],p[0])-Math.PI/2+4*Math.PI)%(2*Math.PI))-((Math.atan2(q[1],q[0])-Math.PI/2+4*Math.PI)%(2*Math.PI)));return[[-w,y(-w)],...l,[w,y(w)]]};
      prisma(o,[...corte(en(z)),...corte(Ri).reverse()],pin,z,CU*(i+1)/N+(i<N-1?.02:.02))}
    prisma(o,en(CU),[Ri,...pin],CU,ZP);
    // por dentro sigue la esfera y arriba acaba en un cono tendido: hueca y sin soportes
    const Re=R*(fac?.98:1)-2.4,zq=Re*Math.sin(58*Math.PI/180),rq=Re*Math.cos(58*Math.PI/180),cav=z=>Math.min(Rl+Math.max(0,z-ZP)*1.2,z<zq?Math.sqrt(Re*Re-z*z):rq-(z-zq)*2.2),z1=Math.min(R*(fac?.98:1)-2.6,zq+(rq-2)/2.2),zs=[...todas.map(t=>t[0]),...Array.from({length:Math.ceil((z1-ZP)/1.2)},(_,i)=>ZP+1.2*(i+1)),zq].sort((a,b)=>a-b).filter((z,i,l)=>!i||z-l[i-1]>.05);
    aro(o,[ZP-.02,...zs.filter(z=>z>ZP+.05&&z<z1-.05),z1].map(z=>({o:en(z),i:circulo(0,0,cav(z),NV),z})));
    loft(o,[z1-.02,...zs.filter(z=>z>z1+.05)].map(z=>[en(z),z]));o.en=en;return o};
  const A=mitad(true),B=mitad(false);let letra=0;
  // altura de la bola en cada punto: en la low poly, el dibujo sigue las caras
  const memo=new Map(),alt=(u,v)=>{if(e.bolaS!=='facetas')return Math.sqrt(Math.max(1,R*R-u*u-v*v));const k=u+','+v;let z=memo.get(k);if(z===undefined){let a=0,b=R;for(let i=0;i<13;i++){const m=(a+b)/2;dentro([u,v],A.en(m))?a=m:b=m}memo.set(k,z=a)}return z};
  if(hayArte){const a=dibujo(e,1.42*R,1.3*R),q=Math.max(...a.cs.flat().map(p=>Math.hypot(...p))),k=Math.min(1.25,.8*R/q);letra=a.letra*k;ponRelieve(arte,mueve(a.cs,k,0,0),-.9,1,(u,v,w)=>[u,v,alt(u,v)+w])}
  // capuchón: disco de dentro, cuello, campana y anilla
  const C=[],yd=Math.sqrt(Rl*Rl-25)-1.4,q=R-yd,sep=e.bolaS==='lisa'?.2:.6+R*.04,c=(r,z)=>[circulo(0,0,r,48),z];loft(C,[c(4.6,0),c(5,.4),c(5,1.6),c(2.95,3.65),c(2.95,2+q+sep),c(6.6,2+q+sep+3.65),c(6.6,2+q+sep+6.8),c(5.8,2+q+sep+7.6)]);
  const zt=2+q+sep+7.6;prismaM(C,[[-4.6,zt-1],[4.6,zt-1],[4.6,zt+4],...arcoP(0,zt+4,4.6,0,180,16).slice(1,-1),[-4.6,zt+4]],[circulo(0,zt+4,2.3,20)],-1.6,1.6,(x,y,z)=>[x,-z,y]);
  const D=2*R*(/gajos|espiral/.test(e.bolaS)?1.065:e.bolaS==='facetas'?1.035:1);
  return{...vacia,adorno:[['Mitad de delante',[['Mitad de delante',A,'cCaja'],...(arte.length?[['Dibujo',arte,'cArte']]:[])]],['Mitad de atrás',[['Mitad de atrás',B,'cCaja']]],['Capuchón',[['Capuchón',C,'cTapa']]]],
    letra,alto:e.largo,abre:true,clasica:{A,B,C,yd,R},vista:[{m:coloca2(A,(x,y,z)=>[x,-z,y+R]),c:'cCaja',y:-.45},{m:coloca2(B,(x,y,z)=>[-x,z,y+R]),c:'cCaja',y:.45},{m:coloca2(C,(x,y,z)=>[x,y,z+R+yd-2]),c:'cTapa'},...(arte.length?[{m:coloca2(arte,(x,y,z)=>[x,-z,y+R]),c:'cArte',y:-.45}]:[])],fuera:[D,2*R,2*R+17]};
}
function bola(e){if(e.bolaT!=='rosca')return bolaClasica(e);
  const R=e.largo/2,ZR=8,h=e.holgura+.15,Rl=R-2.6,Rn=Rl-DIENTE-h,hayArte=e.icono!=='nada'||!!e.texto.trim(),B=hayArte?Math.max(11,R*.45):e.bolaF==='diamante'?9.5:3,arte=[];
  const mitad=arriba=>{
    const o=[],b=arriba?B:e.bolaF==='diamante'?9.5:3,F=arriba?e.bolaF:e.bolaF==='gota'?'redonda':e.bolaF,A={redonda:R,gota:1.65*R,diamante:1.12*R}[F],per=s=>F==='diamante'?R*(1-.93*s):R*Math.max(.06,Math.pow(Math.cos(s*Math.PI/2),F==='gota'?1.3:1));
    // s: de 0 (donde acaba la franja) a 1 (la punta). Alturas repartidas por ángulo
    const fac=e.bolaS==='facetas',K=fac?(F==='gota'?6:5):F==='diamante'?16:22,ss=Array.from({length:K+1},(_,i)=>F==='diamante'?i/K:F==='gota'?i/K:Math.sin(i/K*Math.PI/2));
    const rad=F==='redonda'?s=>R*Math.max(.07,Math.sqrt(Math.max(0,1-s*s))):per,m=Math.max(10,Math.round(R/4)),onda=(a,s)=>1+Math.min(1,s*5)*(e.bolaS==='gajos'?.065*Math.abs(Math.sin(m*a/2)):e.bolaS==='espiral'?.065*Math.abs(Math.sin(m*a/2+s*m*.42)):0);
    const sec=(s,i)=>fac?pol(rad(s),12,-15*i):Array.from({length:240},(_,j)=>{const a=j/240*2*Math.PI,q=rad(s)*onda(a,s);return[q*Math.cos(a),q*Math.sin(a)]});
    prisma(o,circulo(0,0,R,NV),[circulo(0,0,Rl,NV)],0,b+.02);
    // hueco: cilindro con rosca y techo a 45 grados, dejando 2,4 mm de pared
    const fuera=z=>{const x=(z-b)/A;if(x<=0)return R;if(x>=1)return 0;let i=0;while(x>ss[i+1])i++;return rad(ss[i])+(rad(ss[i+1])-rad(ss[i]))*(x-ss[i])/(ss[i+1]-ss[i])};
    let z1=ZR;for(let z=ZR+.25,q;q=Rl-(z-ZR),q>2&&q+1.65<=fuera(z)&&q+.6<=fuera(z+1.2);z+=.25)z1=z;
    const zs=ss.map(s=>b+s*A),cav=z=>z<=ZR?Rl:Rl-(z-ZR),todas=[];ss.forEach((s,i)=>todas.push([zs[i],sec(s,i)]));
    // corta las secciones a la altura z1 (interpola entre dos)
    const en=z=>{let i=0;while(i<todas.length-2&&z>todas[i+1][0])i++;const[a,c]=[todas[i],todas[i+1]],f=Math.min(1,Math.max(0,(z-a[0])/(c[0]-a[0])));return a[1].map((p,j)=>[p[0]+(c[1][j][0]-p[0])*f,p[1]+(c[1][j][1]-p[1])*f])};
    const bajo=[...new Set([b,ZR,z1,...todas.map(t=>t[0])].map(v=>+v.toFixed(4)))].filter(v=>v>=b-1e-6&&v<=z1+1e-6).sort((x,y)=>x-y);
    if(b<ZR)0;else{ // la franja llega más arriba que la rosca: el techo empieza dentro de ella
      o.length=0;o.partes=[];const v=[0,ZR,Math.min(b,z1)];aro(o,v.concat(b<z1?[]:[]).filter((x,i,l)=>!i||x>l[i-1]+1e-6).map(z=>({o:circulo(0,0,R,NV),i:circulo(0,0,cav(z),NV),z})));if(z1<b)prisma(o,circulo(0,0,R,NV),[],z1-.02,b+.02)}
    if(z1>b){aro(o,bajo.map(z=>({o:en(z),i:circulo(0,0,cav(z),NV),z})))}
    const alto=[Math.max(b,z1)-.02,...zs.filter(z=>z>Math.max(b,z1)+.05)];loft(o,alto.map(z=>[en(z),z]));
    rosca(o,Rl,-1,0,Math.round(NV*.5),Math.round(NV*1.5));
    const top=b+A;if(arriba){const c=top+4,oj=[[-5,top-Math.min(4,A*.08)-1.5],[5,top-Math.min(4,A*.08)-1.5],[5,c],...arcoP(0,c,5,0,180,14).slice(1,-1),[-5,c]];prismaM(o,oj,[circulo(0,c,2.3,20)],-1.7,1.7,(x,y,z)=>[x,-z,y])}
    return{o,top:arriba?top+9:top};
  };
  const U=mitad(true),D=mitad(false);let letra=0;
  if(hayArte){const a=dibujo(e,Math.min(2.5*R,R*2.5),B-3.4);letra=a.letra;ponRelieve(arte,a.cs,-1,.9,(u,v,w)=>{const g=-Math.PI/2+u/R;return[(R+w)*Math.cos(g),(R+w)*Math.sin(g),B/2+v]})}
  const LA=2*(ZR+DIENTE+h)-.8,A=[];prisma(A,circulo(0,0,Rn,NV),[circulo(0,0,Rn-2.2,NV)],0,LA);rosca(A,Rn,1,0,Math.round(NV*.5),Math.round(NV*(LA-2.5)/PASO));
  const partes=[['Mitad de arriba',[['Mitad de arriba',U.o,'cTapa'],...(arte.length?[['Dibujo',arte,'cArte']]:[])]],['Mitad de abajo',[['Mitad de abajo',D.o,'cCaja']]],['Aro de rosca',[['Aro de rosca',A,'cCaja']]]];
  const z0=D.top,on=/gajos|espiral/.test(e.bolaS)?1.065:e.bolaS==='facetas'?1.035:1;
  return{...vacia,adorno:partes,letra,alto:e.largo,abre:true,rosca:{U:U.o,D:D.o,A,LA},vista:[{m:coloca2(D.o,(x,y,z)=>[x,-y,z0-z]),c:'cCaja'},{m:coloca2(A,(x,y,z)=>[x,y,z0-LA/2+z]),c:'cCaja',s:.32},{m:coloca2(U.o,(x,y,z)=>[x,y,z+z0]),c:'cTapa',s:.8},...(arte.length?[{m:coloca2(arte,(x,y,z)=>[x,y,z+z0]),c:'cArte',s:.8}]:[])],fuera:[2*R*on,2*R*on,z0+U.top]};
}

const volumen=t=>{let v=0;for(let i=0;i<t.length;i+=9){const[a,b,c,d,e,f,g,h,k]=t.slice(i,i+9);v+=a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g)}return v/6};

function stl(t){
  const n=t.length/9,b=new ArrayBuffer(84+50*n),v=new DataView(b);[...'NANOHUMANO LABS - https://nanohumano.github.io - uso personal'].forEach((c,i)=>v.setUint8(i,c.charCodeAt(0)));v.setUint32(80,n,true);
  for(let i=0;i<n;i++){const p=t.slice(i*9,i*9+9),o=84+50*i;
    const u=[p[3]-p[0],p[4]-p[1],p[5]-p[2]],w=[p[6]-p[0],p[7]-p[1],p[8]-p[2]];
    const N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...N)||1;
    N.forEach((x,j)=>v.setFloat32(o+4*j,x/l,true));p.forEach((x,j)=>v.setFloat32(o+12+4*j,x,true))}
  return b;
}

// ---------- un solo archivo: ZIP sin comprimir y 3MF con todas las piezas y sus colores ----------
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
function zip(archivos){ // [[nombre, texto o bytes], ...]
  const T=new TextEncoder(),ps=[],dir=[];let off=0;
  for(const[nom,dat]of archivos){
    const n=T.encode(nom),d=typeof dat==='string'?T.encode(dat):new Uint8Array(dat);let c=~0;for(const b of d)c=CRC[(c^b)&255]^(c>>>8);c=~c>>>0;
    const cab=D=>{const v=new DataView(new ArrayBuffer(D?46:30));let p=0;const w=(x,l)=>{l===4?v.setUint32(p,x,true):v.setUint16(p,x,true);p+=l};
      w(D?0x02014b50:0x04034b50,4);if(D)w(20,2);w(20,2);w(0x800,2);w(0,2);w(0,2);w(0x5d96,2);w(c,4);w(d.length,4);w(d.length,4);w(n.length,2);w(0,2);if(D){w(0,2);w(0,2);w(0,2);w(0,4);w(off,4)}return new Uint8Array(v.buffer)};
    dir.push(cab(true),n);const h=cab(false);ps.push(h,n,d);off+=h.length+n.length+d.length;
  }
  const L=dir.reduce((a,b)=>a+b.length,0),v=new DataView(new ArrayBuffer(22));v.setUint32(0,0x06054b50,true);v.setUint16(8,archivos.length,true);v.setUint16(10,archivos.length,true);v.setUint32(12,L,true);v.setUint32(16,off,true);
  return new Blob([...ps,...dir,new Uint8Array(v.buffer)]);
}
// piezas: [{nombre, partes:[{nombre, mallas, color}]}]. Las partes de una pieza van juntas, una por color
function modelo3mf(piezas){
  const col=[...new Set(piezas.flatMap(p=>p.partes.map(q=>q.color)))],obj=[],items=[],f=x=>+x.toFixed(4)+'';let id=2;
  const malla=ms=>{const V=[],F=[];for(const t of ms)(t.partes||[0]).forEach((a,i,P)=>{const K=new Map(),fin=P[i+1]??t.length;
      for(let j=a;j<fin;j+=9){const q=[0,3,6].map(o=>{const c=[t[j+o],t[j+o+1],t[j+o+2]],k=c.map(x=>Math.round(x*1e4)).join();if(!K.has(k)){K.set(k,V.length);V.push(`<vertex x="${f(c[0])}" y="${f(c[1])}" z="${f(c[2])}"/>`)}return K.get(k)});
        if(q[0]!==q[1]&&q[1]!==q[2]&&q[0]!==q[2])F.push(`<triangle v1="${q[0]}" v2="${q[1]}" v3="${q[2]}"/>`)}});
    return`<mesh><vertices>${V.join('')}</vertices><triangles>${F.join('')}</triangles></mesh>`};
  let x=0,y=0,fila=0;
  for(const p of piezas){
    const b=[1e9,1e9,-1e9,-1e9];for(const q of p.partes)for(const t of q.mallas)for(let i=0;i<t.length;i+=3){b[0]=Math.min(b[0],t[i]);b[1]=Math.min(b[1],t[i+1]);b[2]=Math.max(b[2],t[i]);b[3]=Math.max(b[3],t[i+1])}
    const w=b[2]-b[0],h=b[3]-b[1];if(x&&x+w>250){x=0;y+=fila+6;fila=0}
    const ids=p.partes.map(q=>{const n=id++;obj.push(`<object id="${n}" name="${q.nombre}" type="model" pid="1" pindex="${col.indexOf(q.color)}">${malla(q.mallas)}</object>`);return n});
    let raiz=ids[0];if(ids.length>1){raiz=id++;obj.push(`<object id="${raiz}" name="${p.nombre}" type="model"><components>${ids.map(n=>`<component objectid="${n}"/>`).join('')}</components></object>`)}
    items.push(`<item objectid="${raiz}" transform="1 0 0 0 1 0 0 0 1 ${f(x-b[0])} ${f(y-b[1])} 0"/>`);
    x+=w+6;fila=Math.max(fila,h);
  }
  const X='<?xml version="1.0" encoding="UTF-8"?>\n';
  return zip([['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],
    ['_rels/.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],
    ['3D/3dmodel.model',X+`<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">Cajas a tu gusto</metadata><metadata name="Designer">NANOHUMANO LABS</metadata><resources><basematerials id="1">${col.map((c,i)=>`<base name="Color ${i+1}" displaycolor="${c.toUpperCase()}FF"/>`).join('')}</basematerials>${obj.join('')}</resources><build>${items.join('')}</build></model>`]]);
}
