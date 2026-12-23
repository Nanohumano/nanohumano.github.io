// Cajas de madera para láser, solas o mezcladas con piezas impresas. Medidas en mm. Usa caja.js y fuentes.js.
const FP=2.4, FS=2.4, HG=.3, ALA=10; // pared y suelo de las esquinas impresas, holgura de la ranura y lo que abraza la madera
const MODELOS={madera:'Todo madera',mixta:'Madera y esquinas en 3D',tapa:'Caja 3D y tapa de madera',farol:'Farol',reloj:'Reloj',arbol:'Árbol de Navidad',movil:'Soporte de móvil',posavasos:'Posavasos',llavero:'Llavero'};

const CALADOS={nada:'Liso',hexagonos:'Panal',circulos:'Círculos',estrellas:'Estrellas',rayas:'Rayas'};
// Agujeros decorativos repartidos en una zona de w x h centrada en cx,cy
function calado(tipo,w,h,cx,cy){
  const r=[];if(!CALADOS[tipo]||tipo==='nada'||w<14||h<14)return r;
  if(tipo==='rayas'){const p=11,a=5,n=Math.floor((w+p-a)/p);for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*p;r.push([...Array.from({length:9},(_,k)=>[x+a/2*Math.cos(k*Math.PI/8),cy+h/2-a/2+a/2*Math.sin(k*Math.PI/8)]),...Array.from({length:9},(_,k)=>[x-a/2*Math.cos(k*Math.PI/8),cy-h/2+a/2-a/2*Math.sin(k*Math.PI/8)])])}return r}
  const R=tipo==='estrellas'?8:tipo==='circulos'?5.5:6.5,ax=tipo==='hexagonos'?R*Math.sqrt(3)/2:R,dx=2*ax+3.5;let dy=tipo==='hexagonos'?1.5*R+3.5*.87:tipo==='circulos'?dx*.87:2*R+2;
  const n=Math.floor((w-2*ax)/dx)+1;if(n===1)dy=2*R+3;const m=Math.floor((h-2*R)/dy)+1;if(n<1||m<1)return r;
  for(let j=0;j<m;j++){const k=n-(j%2&&n>1?1:0);for(let i=0;i<k;i++){const x=cx+(i-(k-1)/2)*dx,y=cy+(j-(m-1)/2)*dy;
    r.push(tipo==='circulos'?circulo(x,y,R,28):tipo==='hexagonos'?poligono(x,y,R,6,30):Array.from({length:10},(_,q)=>{const g=Math.PI/2+q*Math.PI/5,u=q%2?R*.5:R;return[x+u*Math.cos(g),y+u*Math.sin(g)]}))}}
  return r;
}
const BISAGRAS={no:'Tapa suelta','3d':'Bisagra en 3D',madera:'Bisagra de madera'};
// Bisagra impresa con ranura: cada hoja es una pinza en U que abraza el canto de la madera. Se imprime de pie, sin soportes.
// Medidas respecto al eje de giro: y hacia atrás, z hacia arriba, x a lo ancho
const BR=3.2,BP=2,BW=30,BT=8.5,GAP=.4; // radio del nudillo, grueso de la pinza, ancho, sitio de los pasadores y hueco entre hojas
function pinzas(t,hg,agarre){
  const zl=-Math.max(1.2,t/2),yw=-BR-.3-hg/2; // zl: cara de abajo de la tapa; yw: cara de fuera de la pared
  const zA=zl-hg/2-BP-GAP,z0=zA-BP,yB=yw-BP,m=[[],[]]; // zA: tope de la pinza de la caja; z0: canto rebajado de la pared; yB: canto rebajado de la tapa
  const mete=(k,q,f)=>{const o=m[k];(o.partes??=[]).push(o.length);for(let i=0;i<q.length;i+=3)o.push(...f(q[i],q[i+1],q[i+2]))};
  const perfil=(k,c,hu,x0,x1)=>{const q=[];prisma(q,c,hu,x0,x1);mete(k,q,(a,b,x)=>[x,a,b])};
  const ag=c=>[circulo(-BT,c,1.05,18),circulo(BT,c,1.05,18)];
  // pinza de la caja: dos mejillas verticales y el puente de arriba
  const pA=z0-agarre*.5;
  for(const y of[yw-t-hg/2-BP,yw+hg/2]){const q=[];prisma(q,rect(-BW/2,z0-agarre,BW/2,zA),ag(pA),0,BP);mete(0,q,(x,z,n)=>[x,y+BP-n,z])}
  perfil(0,rect(yw-t-hg/2-BP+.1,z0,yw+hg/2+BP-.1,zA-.01),[],-BW/2+.01,BW/2-.01);
  // pinza de la tapa: dos mejillas tumbadas y el puente de atrás
  const pB=yB-agarre*.5;
  for(const z of[zl-hg/2-BP,zl+t+hg/2]){const q=[];prisma(q,rect(-BW/2,yB-agarre,BW/2,yw),ag(pB),0,BP);mete(1,q,(x,y,n)=>[x,y,z+n])}
  perfil(1,rect(yB,zl-hg/2-BP+.1,yw-.01,zl+t+hg/2+BP-.1),[],-BW/2+.01,BW/2-.01);
  // nudillos: medio ancho cada uno, unidos a su pinza
  const casco=ps=>{ps=ps.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=l=>{const q=[];for(const p of l){while(q.length>1&&c(q[q.length-2],q[q.length-1],p)<=1e-9)q.pop();q.push(p)}q.pop();return q};return[...h(ps),...h(ps.reverse())]},nu=circulo(0,0,BR,40),eje=[circulo(0,0,1.05,20)];
  perfil(0,casco([...nu,[yw+hg/2+.3,zA-.3],[yw+hg/2+.3,zA-7],[yw+hg/2+BP-.2,zA-7]]),eje,-BW/2,-.2);
  perfil(1,casco([...nu,[yw-.3,zl-hg/2-BP+.15],[yw-.3,zl+t+hg/2+BP-.15]]),eje,.2,BW/2);
  return{m,zl,yw,yB,z0,pA,pB,zf:z0-agarre,yf:yB-agarre};
}
// Dónde van: una o dos, procurando no pisar ningún separador
function sitiosB(X,lim,cols,l,t){
  const xs=Array.from({length:cols-1},(_,i)=>l*(i+1)/cols-l/2),ok=c=>xs.every(x=>Math.abs(x-c)>BW/2+t/2+.4);lim-=BW/2+.3;
  if(X<112||lim<BW/2+3){for(let d=0;d<=lim;d++)for(const c of[d,-d])if(ok(c))return[[c],true];return[[0],ok(0)]}
  const c0=Math.min(X*.29,lim);for(let d=0;d<X/2;d++)for(const c of[c0-d,c0+d])if(c<=lim&&c>BW/2+2&&ok(c))return[[-c,c],true];return[[-c0,c0],false];
}
// Rebaja el canto de arriba de una pared en cada bisagra
function rebaja(c,z,z1,us){const j=c.findIndex((q,n)=>{const b=c[(n+1)%c.length];return Math.abs(q[1]-z)<1e-6&&Math.abs(b[1]-z)<1e-6&&b[0]<q[0]}),h=BW/2+.25;
  return[...c.slice(0,j+1),...us.slice().sort((a,b)=>b-a).flatMap(u=>[[u+h,z],[u+h,z1],[u-h,z1],[u-h,z]]),...c.slice(j+1)]}
// Contorno de la tapa con pestaña para abrirla: x0..x1, y0 (delante)..y1, centrado en x
function tapaPestana(w,y0,y1,detras){
  const c=3,W=Math.min(26,w*.4)/2,a=[];
  for(let i=0;i<=4;i++){const g=Math.PI+i*Math.PI/8;a.push([-w/2+c+c*Math.cos(g),y0+c+c*Math.sin(g)])}
  for(let i=0;i<=12;i++){const u=-1+2*i/12;a.push([W*u,y0-5.5*Math.sqrt(Math.max(0,1-u**4))])}
  for(let i=0;i<=4;i++){const g=1.5*Math.PI+i*Math.PI/8;a.push([w/2-c+c*Math.cos(g),y0+c+c*Math.sin(g)])}
  return[...a,...(detras||[[w/2,y1],[-w/2,y1]])];
}
// Modelos ya pensados: solo hay que tocar y descargar
const LISTOS=[
 ['farol','Farol de estrellas','Madera y 3D',{modelo:'farol',fancho:110,falto:120,calado:'estrellas',icono:'nada',texto:'',cImp:'#d22f27'},'Solo con vela LED, nunca con una vela de verdad.'],
 ['arbol','Árbol de Navidad','Madera y 3D',{modelo:'arbol',aalto:160,icono:'nada',texto:'',cImp:'#f5c400'}],
 ['reloj','Reloj de pared','Madera y 3D',{modelo:'reloj',rdiam:190,icono:'engranaje',texto:'LABS',letra:'fuerte',cImp:'#f07818'},'Necesitas un mecanismo de reloj de cuarzo con eje de 8 mm.'],
 ['osita','Cajita de Osita','Madera y 3D',{modelo:'mixta',largo:90,ancho:65,alto:40,icono:'huella',texto:'Osita',cImp:'#f07818'}],
 ['movil','Soporte de móvil','Madera y 3D',{modelo:'movil',mancho:80,malto:110,icono:'rayo',texto:'NANO',letra:'fuerte',cImp:'#19a7c4'}],
 ['joyero','Joyero con bisagras','Madera y 3D',{modelo:'madera',largo:160,ancho:100,alto:55,cols:3,filas:2,nivel:60,bisagra:'3d',icono:'corona',texto:'Joyas',cImp:'#f5c400'}],
 ['escritorio','Bandeja de escritorio','Madera y 3D',{modelo:'mixta',largo:200,ancho:120,alto:45,cols:3,filas:2,nivel:80,tapa:false,icono:'lapiz',texto:'Escritorio',cImp:'#26262a'}],
 ['tornillos','Caja de tornillos','Madera y 3D',{modelo:'tapa',largo:150,ancho:100,alto:30,cols:4,filas:3,nivel:100,icono:'destornillador',texto:'Tornillos',letra:'fuerte',cImp:'#f5c400'}],
 ['cofre','Cofre todo de madera','Madera',{modelo:'madera',largo:130,ancho:85,alto:60,bisagra:'madera',icono:'estrella',texto:'Tesoros'}],
 ['te','Caja para el té','Madera',{modelo:'madera',largo:210,ancho:150,alto:70,cols:3,filas:2,nivel:80,icono:'flor',texto:'Té'}],
 ['lapicero','Lapicero','Madera',{modelo:'madera',largo:75,ancho:75,alto:100,tapa:false,icono:'lapiz',texto:'Lápices'}],
 ['cesta','Cesta de panal','Madera',{modelo:'madera',largo:160,ancho:110,alto:70,tapa:false,calado:'hexagonos',icono:'nada',texto:''}],
 ['regalo','Caja de regalo','Madera',{modelo:'madera',largo:100,ancho:100,alto:60,icono:'regalo',texto:'Para ti'}],
 ['etiquetas','Etiquetas de Navidad','Madera',{modelo:'llavero',llargo:75,lancho:30,copias:8,icono:'arbol',texto:'Feliz 2027'}],
 ['posavasos','Posavasos','Madera',{modelo:'posavasos',forma:'hexagono',lado:100,copias:4,icono:'engranaje',texto:'Taller'}],
 ['llaveros','Llaveros','Madera',{modelo:'llavero',llargo:60,lancho:26,copias:8,icono:'casa',texto:'Casa'}]
];

// Contorno de una zona hecha con rectángulos: xs, ys = cortes; llena(x,y) mira el centro de cada casilla
function silueta(xs,ys,llena){
  const u=l=>[...l].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>1e-6),X=u(xs),Y=u(ys),nx=X.length-1,ny=Y.length-1;
  const L=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny&&llena((X[i]+X[i+1])/2,(Y[j]+Y[j+1])/2),sale=new Map(),pon=(a,b)=>{const k=a.join();(sale.get(k)||sale.set(k,[]).get(k)).push(b)};
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(L(i,j)){if(!L(i,j-1))pon([i,j],[i+1,j]);if(!L(i+1,j))pon([i+1,j],[i+1,j+1]);if(!L(i,j+1))pon([i+1,j+1],[i,j+1]);if(!L(i-1,j))pon([i,j+1],[i,j])}
  const r=[];for(const[k0]of sale)while(sale.get(k0).length){const p=[];let k=k0;do{const q=k.split(',').map(Number);p.push([X[q[0]],Y[q[1]]]);k=sale.get(k).pop().join()}while(k!==k0);r.push(limpia(p))}
  return r;
}
// Dientes de un borde: siempre impares, así empieza y acaba igual por los dos lados
function dientes(L,t,ancho){let n=Math.max(3,Math.round(L/ancho));if(n%2===0)n--;while(n>3&&L/n<Math.max(5,t*1.2))n-=2;return{n,c:Array.from({length:n+1},(_,i)=>L*i/n),par:v=>Math.min(n-1,Math.floor(v/L*n))%2===0}}
const redondo=(w,h,r)=>contorno({esquina:'redonda',ex:w,ey:h,r},0);
// Agranda (d>0) o encoge un contorno cerrado, para compensar lo que se come el láser
function engorda(p,d){
  if(!d)return p;p=limpia(p);if(area(p)<0)p=p.slice().reverse();const n=p.length;
  return p.map((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),N=[u[1]/lu,-u[0]/lu],M=[v[1]/lv,-v[0]/lv],k=1+N[0]*M[0]+N[1]*M[1];return k<.2?[b[0]+d*N[0],b[1]+d*N[1]]:[b[0]+d*(N[0]+M[0])/k,b[1]+d*(N[1]+M[1])/k]});
}
const FRENTE=(X,Y,t)=>(u,v,w)=>[u-X/2,t-w-Y/2,v], DETRAS=(X,Y,t)=>(u,v,w)=>[X/2-u,Y/2-t+w,v];
const IZQ=(X,Y,t)=>(u,v,w)=>[t-w-X/2,Y/2-u,v], DER=(X,Y,t)=>(u,v,w)=>[X/2-t+w,u-Y/2,v], PLANO=(X,Y,z)=>(u,v,w)=>[u-X/2,v-Y/2,z+w];
const sube=(f,z)=>(u,v,w)=>{const p=f(u,v,w);p[2]+=z;return p};

function laser(e){
  const t=e.grosor,P=[],D=[],mal=[]; // P: piezas de madera, D: piezas impresas
  const pon=(nombre,cont,hue,map,desp,o={})=>{P.push({nombre,cont,hue:hue||[],map,desp,grab:[],...o});return P[P.length-1]};
  const graba=(p,W,H,cx,cy)=>{const a=dibujo(e,W,H);p.grab=a.cs.map(c=>c.map(([x,y])=>[x+cx,y+cy]));p.letra=a.letra};
  const cruces=(l,a,z,h)=>{ // separadores que se cruzan a media madera
    const nx=e.cols-1,ny=e.filas-1,j=.15,w=t+.1;
    const xs=Array.from({length:nx},(_,i)=>l*(i+1)/e.cols),ys=Array.from({length:ny},(_,i)=>a*(i+1)/e.filas);
    const tira=(L,c,arriba)=>silueta([0,L,...c.flatMap(v=>[v-j-w/2,v-j+w/2])],[0,h/2,h],(x,y)=>!(c.some(v=>Math.abs(x-v+j)<w/2)&&(arriba?y>h/2:y<h/2)))[0];
    xs.forEach(x=>pon('Separador corto',tira(a-2*j,ys,true),[],(u,v,k)=>[x-l/2-t/2+k,u+j-a/2,z+v],[0,0,1.6]));
    ys.forEach(y=>pon('Separador largo',tira(l-2*j,xs,false),[],(u,v,k)=>[u+j-l/2,y-a/2+t/2-k,z+v],[0,0,2.4]));
  };
  const l=e.largo,a=e.ancho,h=e.alto,hs=Math.max(8,h*e.nivel/100),bis=e.tapa&&(e.modelo==='madera'||e.modelo==='mixta')?(e.modelo==='mixta'&&e.bisagra==='madera'?'3d':e.bisagra||'no'):'no';let eje=null;
  // bisagras impresas: Yw = cara de fuera de la pared trasera, Zt = altura donde apoya la tapa
  const herraje=(X,lim,Yw,Zt)=>{const[cs,sitio]=sitiosB(X,lim,e.cols,l,t),hg=e.ranura??.3,ag=Math.min(12,Zt-hg/2-GAP-2*BP-4),b=pinzas(t,hg,ag),Cy=Yw-b.yw,Cz=Zt-b.zl,ej=[];prisma(ej,circulo(0,0,.87,16),[],0,BW);eje={y:Cy,z:Cz};
    // de pie en la impresora: la de la caja tal cual y la de la tapa girada, para que el nudillo quede abajo
    const gira=(m,f)=>{const o=[];o.partes=m.partes;for(let i=0;i<m.length;i+=3)o.push(...f(m[i],m[i+1],m[i+2]));return o};
    D.push({nombre:'Pinza de la caja',malla:gira(b.m[0],(x,y,z)=>[y,z,x+BW/2]),n:cs.length,color:e.cImp,donde:cs.map(c=>(p,q,k)=>[c+k-BW/2,Cy+p,Cz+q]),desp:cs.map(()=>[0,1.5,.5])});
    D.push({nombre:'Pinza de la tapa',malla:gira(b.m[1],(x,y,z)=>[y,-z,BW/2-x]),n:cs.length,color:e.cImp,tapa:true,donde:cs.map(c=>(p,q,k)=>[c+BW/2-k,Cy+p,Cz-q]),desp:cs.map(()=>[0,1.5,3.4])});
    D.push({nombre:'Eje',malla:ej,n:0,color:e.cImp,donde:cs.map(c=>(x,y,z)=>[c+z-BW/2,Cy+x,Cz+y]),desp:cs.map(()=>[0,1.5,1.9])});
    const h=BW/2+.25,hx=cs.flatMap(c=>[c-BT,c+BT]);
    return{cs,hx,sitio,zp:Cz+b.pA,yt:Cy+b.pB,fondo:Cy+b.yf,bajo:Cz+b.zf,canto:Cz+b.z0,
      detras:(w,y1)=>[[w/2,y1],...cs.slice().sort((p,q)=>q-p).flatMap(c=>[[c+h,y1],[c+h,Cy+b.yB],[c-h,Cy+b.yB],[c-h,y1]]),[-w/2,y1]]}};
  const agus=(xs,y)=>xs.map(x=>circulo(x,y,1.05,20));
  const libre=(hs,cs,W,z)=>hs.filter(q=>{const b=caja2([q]);return b[3]<z-2.5||cs.every(c=>b[2]<W/2+c-BW/2-2.5||b[0]>W/2+c+BW/2+2.5)});

  if(e.modelo==='madera'){
    const X=l+2*t,Y=a+2*t,Z=h+t,H3=bis==='3d'?herraje(X,l/2,Y/2,Z):null,dx=dientes(X,t,e.diente),dy=dientes(Y,t,e.diente),dz=dientes(Z,t,e.diente),en=(v,L)=>v<t||v>L-t;
    const F=silueta([0,t,X-t,X,...dx.c],[0,t,Z,...dz.c],(x,z)=>en(x,X)?dz.par(z)&&(z>t||dx.par(x)):z>t||dx.par(x))[0];
    const S=silueta([0,t,Y-t,Y,...dy.c],[0,t,Z,...dz.c],(y,z)=>en(y,Y)?z>t&&!dz.par(z):z>t||dy.par(y))[0];
    const B=silueta([0,t,X-t,X,...dx.c],[0,t,Y-t,Y,...dy.c],(x,y)=>en(x,X)?!en(y,Y)&&!dy.par(y):!en(y,Y)||!dx.par(x))[0];
    // bisagra de madera: orejas con agujero en los laterales y pestañas cuadradas en la tapa
    const rh=(Math.SQRT2*t+.4)/2,rE=rh+4,Yp=Y/2-t-(Math.SQRT1_2*t+1.9),zp=Z+t/2;let SD=S,SI=S,HD=[],HI=[],FT=F;
    if(bis==='madera'){
      const up=Yp+Y/2,g0=Math.PI+Math.asin(t/2/rE),oreja=Array.from({length:21},(_,i)=>{const g=.6+(g0-.6)*i/20;return[up+rE*Math.cos(g),zp+rE*Math.sin(g)]}),i=S.findIndex((q,n)=>{const b=S[(n+1)%S.length];return Math.abs(q[1]-Z)<1e-6&&Math.abs(b[1]-Z)<1e-6});
      SD=limpia([...S.slice(0,i+1),[Y,Z],[Y,Z+t*.6],...oreja,...S.slice(i+1)]);HD=[circulo(up,zp,rh,40)];SI=SD.map(([u,v])=>[Y-u,v]).reverse();HI=[circulo(Y-up,zp,rh,40)];
      const j=F.findIndex((q,n)=>{const b=F[(n+1)%F.length];return Math.abs(q[1]-Z)<1e-6&&Math.abs(b[1]-Z)<1e-6});FT=[...F.slice(0,j+1),[X-t-.25,Z],[X-t-.25,Z+t],[t+.25,Z+t],[t+.25,Z],...F.slice(j+1)];eje={y:Yp,z:zp};
    }
    pon('Suelo',B,[],PLANO(X,Y,0),[0,0,-1]);const cz=t+6+(h-(e.tapa?t:0)-12)/2,ch=h-(e.tapa?t:0)-12,cf=calado(e.calado,X-2*t-12,ch,X/2,cz),cs=calado(e.calado,Y-2*t-12,ch,Y/2,cz),liso=!e.tapa&&(e.icono!=='nada'||e.texto.trim());
    const f=pon('Frente',F,liso?[]:cf,FRENTE(X,Y,t),[0,-1,0]);pon('Trasera',H3?rebaja(F,Z,H3.canto,H3.cs.map(c=>X/2-c)):FT,H3?[...libre(cf,H3.cs,X,H3.bajo),...agus(H3.hx.map(x=>X/2-x),H3.zp)]:cf,DETRAS(X,Y,t),[0,1,0]);pon('Lado izquierdo',SI,[...cs,...HI],IZQ(X,Y,t),[-1,0,0]);pon('Lado derecho',SD,[...cs,...HD],DER(X,Y,t),[1,0,0]);
    const hc=H3&&!H3.sitio&&e.cols>1?Math.min(hs,H3.bajo-t-.4):hs;if(hc<7&&hc<hs)mal.push('Con tantas columnas y tan poca altura, la bisagra choca con los separadores. Sube el alto o quita una columna.');cruces(l,a,t,Math.min(hc,h-(e.tapa?t+.5:0)));
    if(H3){const T=pon('Tapa',tapaPestana(X,-Y/2,Y/2,H3.detras(X,Y/2)),agus(H3.hx,H3.yt),(u,v,w)=>[u,v,Z+w],[0,0,3.4],{tapa:true});graba(T,X-14,H3.fondo+Y/2-9,0,(H3.fondo-Y/2+1)/2)}
    else if(bis==='madera'){const y1=Yp-rE-.7,w=X/2-t-.3,T=pon('Tapa',tapaPestana(X,-Y/2,0,[[X/2,y1],[w,y1],[w,Yp-t/2],[X/2,Yp-t/2],[X/2,Yp+t/2],[-X/2,Yp+t/2],[-X/2,Yp-t/2],[-w,Yp-t/2],[-w,y1],[-X/2,y1]]),[],(u,v,k)=>[u,v,Z+k],[0,0,3.4],{tapa:true});graba(T,X-14,y1+Y/2-9,0,(y1-Y/2+1)/2)}
    else if(e.tapa){const T=pon('Tapa',redondo(X,Y,3).map(([x,y])=>[x+X/2,y+Y/2]),[],PLANO(X,Y,Z),[0,0,3.4]);pon('Guía de la tapa',redondo(l-.8,a-.8,2).map(([x,y])=>[x+l/2,y+a/2]),[],PLANO(l,a,Z-t),[0,0,2.7]);graba(T,X-14,Y-14,X/2,Y/2)}
    else graba(f,X-4*t-8,h-10,X/2,t+h/2);
    return fin(X,Y,Z+(H3?t+BP+.4:bis==='madera'?t/2+rE:e.tapa?t:0));
  }
  if(e.modelo==='mixta'){
    const g=t+HG,X=l+2*g,Y=a+2*g,S=g+FP,A=S+ALA,z0=FS,Z=h+t,p=X-2*S-.4,q=Y-2*S-.4,M=A+8;
    if(X<2*M+4||Y<2*M+4)mal.push(`Con esquinas impresas, el largo y el ancho tienen que ser de ${Math.ceil(2*M+4-2*g)} mm o más.`);
    // esquina: suelo con apoyo para la base y perfil en L con dos ranuras
    const base=[[-FP+2,-FP],[M,-FP],[M,M-6],[M-6,M],[-FP,M],[-FP,-FP+2]];
    const L=[[-FP+2,-FP],[A,-FP],[A,0],[S,0],[S,g],[A,g],[A,S],[S,S],[S,A],[g,A],[g,S],[0,S],[0,A],[-FP,A],[-FP,-FP+2]],m=[];
    prisma(m,base,[],0,FS);prisma(m,L,[],FS-.02,FS+Z);
    const gira=(c,s,ox,oy)=>(x,y,z)=>[x*c-y*s+ox,x*s+y*c+oy,z];
    D.push({nombre:'Esquina',malla:m,n:4,color:e.cImp,donde:[gira(1,0,-X/2,-Y/2),gira(0,1,X/2,-Y/2),gira(-1,0,X/2,Y/2),gira(0,-1,-X/2,Y/2)],desp:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]]});
    const mx=(X-p)/2,my=(Y-q)/2,hol=HG/2,R=(w,k)=>rect(0,0,w,k);
    const cz=t+6+(h-(e.tapa?t:0)-12)/2,ch=h-(e.tapa?t:0)-12,cf=calado(e.calado,p-2*(ALA+3),ch,p/2,cz),cs=calado(e.calado,q-2*(ALA+3),ch,q/2,cz),liso=!e.tapa&&(e.icono!=='nada'||e.texto.trim());
    const T0=z0+Z,Yw=Y/2-hol,H3=bis==='3d'&&!mal.length&&X/2-A-.6>=BW/2+.3?herraje(X,X/2-A-.6,Yw,T0):null;if(bis==='3d'&&!H3&&!mal.length)mal.push('Con bisagras, la caja tiene que ser más larga. Prueba con 80 mm o más.');
    const f=pon('Frente',R(p,Z),liso?[]:cf,(u,v,w)=>[u+mx-X/2,t-w-Y/2+hol,z0+v],[0,-1.3,0]);pon('Trasera',H3?rebaja(R(p,Z),Z,H3.canto-z0,H3.cs.map(c=>p/2-c)):R(p,Z),H3?[...libre(cf,H3.cs,p,H3.bajo-z0),...agus(H3.hx.map(x=>p/2-x),H3.zp-z0)]:cf,(u,v,w)=>[X/2-mx-u,Y/2-t+w-hol,z0+v],[0,1.3,0]);
    pon('Lado izquierdo',R(q,Z),cs,(u,v,w)=>[t-w-X/2+hol,Y/2-my-u,z0+v],[-1.3,0,0]);pon('Lado derecho',R(q,Z),cs,(u,v,w)=>[X/2-t+w-hol,u+my-Y/2,z0+v],[1.3,0,0]);
    const suelo=(j,z,nom,d)=>{const w=l-2*j,k=a-2*j,c=A-g+.4-j+.0;return pon(nom,silueta([0,c,w-c,w],[0,c,k-c,k],(x,y)=>!((x<c||x>w-c)&&(y<c||y>k-c)))[0],[],PLANO(w,k,z),d)};
    suelo(.3,z0,'Suelo',[0,0,-.7]);
    // los separadores se acortan para no chocar con las esquinas solo si caen encima; el reparto normal cae lejos
    const hc=H3&&!H3.sitio&&e.cols>1?Math.min(hs,H3.bajo-z0-t-.4):hs;if(hc<7&&hc<hs)mal.push('Con tantas columnas y tan poca altura, la bisagra choca con los separadores. Sube el alto o quita una columna.');cruces(l-.6,a-.6,z0+t,Math.min(hc,h-(e.tapa?t+.5:0)));
    if(e.cols>1&&l/e.cols<ALA+FP+t||e.filas>1&&a/e.filas<ALA+FP+t)mal.push('Hay demasiados huecos: el primer separador choca con la esquina impresa. Quita alguno o agranda la caja.');
    if(H3){const T=pon('Tapa',tapaPestana(X+2*FP,-Y/2-FP,Yw,H3.detras(X+2*FP,Yw)),agus(H3.hx,H3.yt),(u,v,w)=>[u,v,T0+w],[0,0,3.4],{tapa:true});graba(T,X-10,H3.fondo+Y/2+FP-9,0,(H3.fondo-Y/2-FP+1)/2)}
    else if(e.tapa){const w=X+2*FP,k=Y+2*FP,T=pon('Tapa',redondo(w,k,3).map(([x,y])=>[x+w/2,y+k/2]),[],PLANO(w,k,T0),[0,0,3.4]);suelo(.7,T0-t,'Guía de la tapa',[0,0,2.7]);graba(T,w-14,k-14,w/2,k/2)}
    else graba(f,p-8,h-10,p/2,t+h/2);
    return fin(X+2*FP,Y+2*FP,T0+(H3?t+BP+.4:e.tapa?t:0));
  }
  if(e.modelo==='tapa'){
    const w=4,m={esquina:'redonda',ex:l+2*w,ey:a+2*w},H=2+h;m.r=radio('redonda',m.ex,m.ey);
    const c=[],int=contorno(m,w),fu=contorno(m,0),S=.02,j=.8,ce=[];
    for(let i=0;i<e.cols;i++)for(let k=0;k<e.filas;k++){const r=marco(int,-l/2+l*i/e.cols+(i?j:0),-a/2+a*k/e.filas+(k?j:0),-l/2+l*(i+1)/e.cols-(i<e.cols-1?j:0),-a/2+a*(k+1)/e.filas-(k<e.filas-1?j:0));if(r.length>2)ce.push(r)}
    const zs=2+hs;prisma(c,fu,[],0,2);prisma(c,fu,ce,2-S,zs);if(zs<H-.01)prisma(c,fu,[int],zs-S,H);prisma(c,fu,[contorno(m,1.8)],H-S,H+t+.2);
    D.push({nombre:'Caja',malla:c,n:1,color:e.cImp,donde:[(x,y,z)=>[x,y,z]],desp:[[0,0,0]]});
    // tapa de madera con un hueco para el dedo
    let T=contorno(m,2),k=Math.min(...T.map(q=>q[1])),i=T.findIndex((q,n)=>{const b=T[(n+1)%T.length];return Math.abs(q[1]-k)<1e-6&&Math.abs(b[1]-k)<1e-6&&b[0]>q[0]});
    const R=Math.min(9,l/6),dedo=Array.from({length:19},(_,n)=>{const g=Math.PI*(1-n/18);return[R*Math.cos(g),k+R*Math.sin(g)]});T=[...T.slice(0,i+1),...dedo,...T.slice(i+1)];
    const q=pon('Tapa',T,[],(u,v,z)=>[u,v,H+z],[0,0,1.4]);graba(q,l-8,a-12-R*1.6,0,R*.8);
    return fin(m.ex,m.ey,H+t+.2);
  }
  if(e.modelo==='farol'){
    // seis tablas entre dos coronas impresas con ranuras; la de arriba es la misma, abierta y boca abajo
    const n=6,q=Math.PI/n,g=t+HG,ap=e.fancho/2,a1=ap-g/2,hl=a1*Math.tan(q)-2,W=2*hl-.4,pr=8,H=e.falto+2*pr,rad=a=>a/Math.cos(q),hex=a=>poligono(0,0,rad(a),n,-90+180/n);
    const giro=i=>-Math.PI/2+2*q*i,ran=Array.from({length:n},(_,i)=>{const f=giro(i),c=Math.cos(f),s=Math.sin(f);return[[-g/2,-hl],[g/2,-hl],[g/2,hl],[-g/2,hl]].map(([k,u])=>[(ap+k)*c-u*s,(ap+k)*s+u*c])});
    const ext=hex(ap+g/2+3),int=hex(a1-3),hz=FS+pr,zt=2*FS+H+.3,ab=[],ar=[];
    prisma(ab,ext,[],0,FS);prisma(ab,ext,[int,...ran],FS-.02,hz);prisma(ar,ext,[int],0,FS);prisma(ar,ext,[int,...ran],FS-.02,hz);
    D.push({nombre:'Corona de abajo',malla:ab,n:1,color:e.cImp,donde:[(x,y,z)=>[x,y,z]],desp:[[0,0,-.4]]},{nombre:'Corona de arriba',malla:ar,n:1,color:e.cImp,donde:[(x,y,z)=>[x,-y,zt-z]],desp:[[0,0,.7]]});
    const liso=e.icono!=='nada'||e.texto.trim(),h=calado(e.calado,W-10,e.falto-10,W/2,H/2);
    for(let i=0;i<n;i++){const f=giro(i),c=Math.cos(f),s=Math.sin(f),k=pon(i?'Pared':'Frente',rect(0,0,W,H),!i&&liso?[]:h,(u,v,w)=>{const d=ap-t/2+w,x=u-W/2;return[d*c-x*s,d*s+x*c,FS+v]},[.9*c,.9*s,0]);if(!i)graba(k,W-8,e.falto-10,W/2,H/2)}
    const o=fin(2*rad(ap+g/2+3),2*(ap+g/2+3),zt);o.luz=[0,0,zt*.42];return o;
  }
  if(e.modelo==='reloj'){
    // esfera de madera apoyada en un aro impreso hueco por detrás, para la maquinaria
    const d=e.rdiam,R=d/2,Re=R+.25+3,fo=18,m=[],n=160,ext=circulo(0,0,Re,n);prisma(m,ext,[circulo(0,0,R-4,n)],0,fo);prisma(m,ext,[circulo(0,0,R+.25,n)],fo-.02,fo+t+1.2);
    D.push({nombre:'Aro',malla:m,n:1,color:e.cImp,donde:[(x,y,z)=>[x,(fo+t)/2-z,y+Re]],desp:[[0,.5,0]]});
    const p=pon('Esfera',circulo(0,0,R,n),[circulo(0,0,4.1,40)],(u,v,w)=>[u,(fo+t)/2-fo-w,v+Re],[0,-.6,0]);graba(p,R*.72,R*.3,0,-R*.36);
    for(let i=0;i<60;i++){const a=Math.PI/2-i*Math.PI/30,c=Math.cos(a),s=Math.sin(a),x=i%5?.5:1.3,b=R*(i%5?.94:.95),k=R*(i%5?.9:.86);p.grab.push([[k,-x],[b,-x],[b,x],[k,x]].map(([u,v])=>[u*c-v*s,u*s+v*c]))}
    for(let i=1;i<=12;i++){const a=Math.PI/2-i*Math.PI/6;p.grab.push(...centra(trazos(String(i),e.letra),R*.16,R*.71*Math.cos(a),R*.71*Math.sin(a)))}
    p.grab=p.grab.map(limpia).filter(c=>c.length>2);
    return fin(2*Re,fo+t+1.2,2*Re);
  }
  if(e.modelo==='arbol'){
    // dos siluetas cruzadas a media madera, pie y estrella impresos
    const A=e.aalto,z0=2,pr=9,tr=Math.max(8,A*.06),y0=A*.1+pr,N=4,fin0=t/2+4,cu=15,paso=(A-y0)/N,b=k=>k<N?A*(.34-.062*k):0,lado=[[tr,0],[tr,y0]],hue=[];
    for(let k=0;k<N;k++){const y=y0+k*paso,w=b(k),c=k<N-1?b(k+1)*.62:fin0;lado.push([w,y],[c,y+paso]);
      const q=Math.min(4,paso*.13),x=w*.52,yc=y+q+Math.max(3.4,paso*.14);if(x-q>t/2+3.5)hue.push(circulo(x,yc,q,24),circulo(-x,yc,q,24))}
    const M=A*.52,w=t+.2,izq=l=>l.slice().reverse().map(([x,y])=>[-x,y]);
    const ca=[...lado,[w/2,A],[w/2,M],[-w/2,M],[-w/2,A],...izq(lado)],cb=[[w/2,0],...lado,[4,A],[4,A+cu],[-4,A+cu],[-4,A],...izq(lado),[-w/2,0],[-w/2,M+.3],[w/2,M+.3]];
    pon('Árbol 1',ca,hue,(u,v,k)=>[u,t/2-k,z0+v],[0,0,.35]);pon('Árbol 2',cb,hue,(u,v,k)=>[k-t/2,u,z0+v],[0,0,1.5]);
    const g=(t+HG)/2,L=tr+.25,rb=Math.max(A*.27,tr+8),pie=[],cruz=silueta([-L,-g,g,L],[-L,-g,g,L],(x,y)=>Math.abs(x)<g||Math.abs(y)<g)[0];prisma(pie,circulo(0,0,rb,96),[],0,z0);prisma(pie,circulo(0,0,rb,96),[cruz],z0-.02,z0+pr);
    D.push({nombre:'Pie',malla:pie,n:1,color:e.cImp,donde:[(x,y,z)=>[x,y,z]],desp:[[0,0,0]]});
    const R=Math.max(20,A*.13),ri=R*.5,dep=9,ye=-ri-g*(R*.809-ri)/(R*.588),es=[];
    for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5;if(i===5){es.push([-g,ye],[-g,dep-ri],[g,dep-ri],[g,ye])}else{const q=i%2?ri:R;es.push([q*Math.cos(a),q*Math.sin(a)])}}
    const me=[],zc=z0+A+cu-(dep-ri);prisma(me,es,[],0,8);D.push({nombre:'Estrella',malla:me,n:1,color:e.cImp,donde:[(x,y,z)=>[x,4-z,zc+y]],desp:[[0,0,2.1]]});
    return fin(2*b(0),2*b(0),zc+R);
  }
  if(e.modelo==='movil'){
    // pie impreso con una ranura inclinada; la madera es el respaldo. Se diseña de perfil (y,z) y se estira a lo ancho
    const G=20*Math.PI/180,s=Math.sin(G),c=Math.cos(G),W=e.mancho,H=e.malto,g=t+HG,hu=13,z0=4,zR=14,pt=(v,n)=>[v*s+n*c,z0+v*c-n*s]; // v: a lo largo de la madera, n: hacia atrás
    const vR=(zR-z0)/c,yR=pt(vR,0)[0],yL=yR-hu,yB=Math.max(42,H*.55),top=30,mu=6;
    const perfil=[[yL-5,0],[yB,0],[yB,5],pt(top,g+mu),pt(top,g),pt(0,g),pt(0,0),[yR,zR],[yL,zR],[yL,zR+9],[yL-5,zR+9]];
    const m=[];prisma(m,perfil,[],0,W);const o=[];for(let i=0;i<m.length;i+=3)o.push(m[i+2]-W/2,m[i],m[i+1]);o.partes=m.partes;
    const my=(yL-5+yB)/2,j=HG/2;
    D.push({nombre:'Pie',malla:o,n:1,color:e.cImp,donde:[(x,y,z)=>[x,y-my,z]],desp:[[0,0,0]]});
    const q=pon('Respaldo',redondo(W,H,6).map(([x,y])=>[x+W/2,y+H/2]),[],(u,v,w)=>{const[y,z]=pt(v+j,t-w+j);return[u-W/2,y-my,z]},[0,.35,1]);graba(q,W-14,H-top-16,W/2,top+(H-top)/2);
    return fin(W,Math.max(yB,pt(H,g)[0])-yL+5,pt(H,0)[1]);
  }
  if(e.modelo==='posavasos'){
    const d=e.lado,cont=e.forma==='cuadrado'?redondo(d,d,8):e.forma==='hexagono'?poligono(0,0,d/2,6,30):circulo(0,0,d/2,96);
    for(let i=0;i<e.copias;i++){const p=pon('Posavasos',cont,[],(u,v,z)=>[u,v,i*(t+.4)+z],[0,0,i*.9]);const k=e.forma==='cuadrado'?.8:.66;graba(p,d*k,d*k*.86,0,0)}
    return fin(d,d,e.copias*(t+.4));
  }
  // llavero
  const w=e.llargo,k=e.lancho,r=Math.min(k/2-.01,8),x0=-w/2+Math.max(5.5,k*.22);
  for(let i=0;i<e.copias;i++){const p=pon('Llavero',redondo(w,k,r),[circulo(x0,0,2.2,32)],(u,v,z)=>[u,v,i*(t+.4)+z],[0,0,i*.9]);const iz=x0+4.4,de=w/2-4;graba(p,de-iz,k-6,(iz+de)/2,0)}
  return fin(w,k,e.copias*(t+.4));

  function fin(X,Y,Z){return{eje,bis,piezas:P,impresas:D,fuera:[X,Y,Z],mal,letra:Math.max(0,...P.map(p=>p.letra||0)),conLetra:e.texto.trim().length>0}}
}

// Pieza de prueba: ranuras con el número que hay que poner en «Ancho del corte»
const CORTES=[0,.05,.1,.15,.2,.25,.3];
function prueba(t){
  const P=14,W=P*CORTES.length+6,H=34,xs=[0,W],r=CORTES.map((k,i)=>{const c=3+P*(i+.5),w=t-k;xs.push(c-w/2,c+w/2);return[c,w]});
  const cont=silueta(xs,[0,H-14,H],(x,y)=>!(y>H-14&&r.some(([c,w])=>Math.abs(x-c)<w/2)))[0],grab=[];
  CORTES.forEach((k,i)=>{const s=String(Math.round(k*100)).padStart(2,'0');grab.push(...centra(trazos(s,'fuerte'),4.6,r[i][0],H-20.5))});
  return{nombre:'Prueba',cont,hue:[],grab,sinCorte:true};
}
// Reparte las piezas en planchas
function reparte(piezas,W,H){
  const m=3,g=3,L=piezas.map(p=>{const b=caja2([p.cont]);return{p,b,w:b[2]-b[0],h:b[3]-b[1]}}),fuera=[],hojas=[];
  const cabe=(w,h)=>w<=W-2*m+1e-6&&h<=H-2*m+1e-6;
  for(const q of L){const n=cabe(q.w,q.h),v=cabe(q.h,q.w);if(!n&&!v){fuera.push(q.p.nombre);continue}q.gira=n&&v?q.h>q.w:!n;if(q.gira)[q.w,q.h]=[q.h,q.w];q.ok=true}
  for(const q of L.filter(q=>q.ok).sort((a,b)=>b.h-a.h||b.w-a.w)){
    let s;for(const h of hojas){s=h.filas.find(f=>q.h<=f.h+1e-6&&f.x+q.w<=W-m+1e-6);if(!s&&h.y+q.h<=H-m+1e-6){s={x:m,y:h.y,h:q.h};h.filas.push(s);h.y+=q.h+g}if(s){h.pone.push(sit(q,s));break}}
    if(!s){const h={filas:[],y:m,pone:[]};s={x:m,y:m,h:q.h};h.filas.push(s);h.y+=q.h+g;h.pone.push(sit(q,s));hojas.push(h)}
  }
  function sit(q,s){const x=s.x,y=s.y;s.x+=q.w+g;const[bx,by]=q.b,B=q.b;return{p:q.p,f:q.gira?([u,v])=>[x+B[3]-v,y+u-bx]:([u,v])=>[x+u-bx,y+v-by]}}
  return{hojas,fuera};
}
// Líneas de corte (ya compensadas) y dibujos de una hoja
function lineas(hoja,corte){return hoja.pone.map(({p,f})=>{const k=p.sinCorte?0:corte/2;return{p,cont:engorda(p.cont,k).map(f),hue:p.hue.map(h=>engorda(h,-k).map(f)),grab:p.grab.map(c=>c.map(f))}})}
const nn=x=>+x.toFixed(3)+'';
function svg(hoja,W,H,corte){
  const d=c=>'M'+c.map(([x,y])=>nn(x)+' '+nn(H-y)).join('L')+'Z',l=lineas(hoja,corte),g=l.filter(q=>q.grab.length).map(q=>`<path d="${q.grab.map(d).join('')}"/>`).join('');
  return`<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">\n${g?`<g id="grabado" fill="#000000" fill-rule="evenodd" stroke="none">${g}</g>\n`:''}<g id="corte" fill="none" stroke="#ff0000" stroke-width="0.1">${l.map(q=>[...q.hue,q.cont].map(c=>`<path d="${d(c)}"/>`).join('')).join('')}</g>\n</svg>\n`;
}
function dxf(hoja,W,H,corte){
  const o=['0','SECTION','2','HEADER','9','$ACADVER','1','AC1009','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','TABLES','0','TABLE','2','LAYER','70','2','0','LAYER','2','CORTE','70','0','62','1','6','CONTINUOUS','0','LAYER','2','GRABADO','70','0','62','5','6','CONTINUOUS','0','ENDTAB','0','ENDSEC','0','SECTION','2','ENTITIES'];
  const pl=(c,capa)=>{o.push('0','POLYLINE','8',capa,'66','1','70','1','10','0','20','0','30','0');for(const[x,y]of c)o.push('0','VERTEX','8',capa,'10',nn(x),'20',nn(y),'30','0');o.push('0','SEQEND','8',capa)};
  for(const q of lineas(hoja,corte)){q.grab.forEach(c=>pl(c,'GRABADO'));q.hue.forEach(c=>pl(c,'CORTE'));pl(q.cont,'CORTE')}
  o.push('0','ENDSEC','0','EOF');return o.join('\n')+'\n';
}
// Malla de una pieza de madera ya colocada (y otra con el dibujo)
function malla(p,t){
  const pasa=(m,k)=>{const r=[];for(let i=0;i<m.length;i+=3){const q=p.map(m[i],m[i+1],m[i+2]);r.push(...q)}return r},a=[],b=[];prisma(a,p.cont,p.hue,0,t);
  const niv=p.grab.map((c,i)=>p.grab.filter((o,j)=>j!==i&&dentro(c[0],o)).length);
  p.grab.forEach((c,i)=>{if(niv[i]%2===0)prisma(b,c,p.grab.filter((o,j)=>niv[j]===niv[i]+1&&dentro(o[0],c)),t-.02,t+.06)});
  return[pasa(a),pasa(b)];
}
