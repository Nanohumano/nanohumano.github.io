// Llaveros y placas para mascotas. La forma sale de un mapa de distancias, así que siempre es una sola pieza lisa. Medidas en mm.
const AG=2.3,OR=2.7,HU=.6,SU=.8,PASOG=.3; // radio del agujero, material alrededor, dibujo hundido, relieve y rejilla
const dCir=(x,y,a,b,r)=>Math.hypot(x-a,y-b)-r,dCaja=(x,y,a,b,w,h,r)=>{const u=Math.abs(x-a)-w+r,v=Math.abs(y-b)-h+r;return Math.hypot(Math.max(u,0),Math.max(v,0))+Math.min(Math.max(u,v),0)-r};
const suma2=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4};
function dPoli(x,y,p){let d=1e9,s=1;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j],ex=b[0]-a[0],ey=b[1]-a[1],wx=x-a[0],wy=y-a[1],t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey||1e-9))),q=(wx-ex*t)**2+(wy-ey*t)**2;if(q<d)d=q;if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=-s}return s*Math.sqrt(d)}
const esc_=(p,k,dx=0,dy=0)=>p.map(([x,y])=>[x*k+dx,y*k+dy]);
const elip=(a,b,rx,ry,n=40)=>circulo(a,b,rx,n,ry);
// Formas: medida S de referencia -> función de distancia (negativa por dentro)
const FORMAS={
  hueso:['Hueso',S=>(x,y)=>{const u=Math.abs(x),v=Math.abs(y),c=suma2(dCaja(x,y,0,0,S*.56,S*(.185+.02*(x/(S*.56))**2),1),dCir(u,v,S*.585,S*.165,S*.205),S*.17);return c}],
  redonda:['Redonda',S=>(x,y)=>dCir(x,y,0,0,S*.5)],
  huella:['Huella',S=>(x,y)=>{let c=dPoli(x,y,elip(0,-S*.12,S*.44,S*.37));for(const[a,b,r]of[[-.4,.16,.145],[-.15,.35,.155],[.15,.35,.155],[.4,.16,.145]])c=suma2(c,dCir(x,y,a*S,b*S,r*S),S*.05);return c}],
  corazon:['Corazón',S=>{const r=S*.27,p=[[-S*.41,-S*.03],[0,S*.2],[S*.41,-S*.03],[0,-S*.44]];return(x,y)=>suma2(Math.min(dCir(x,y,-S*.235,S*.13,r),dCir(x,y,S*.235,S*.13,r)),dPoli(x,y,p)-S*.03,S*.05)}],
  gato:['Cara de gato',S=>{const t=k=>[[k*S*.43,S*.02],[k*S*.4,S*.47],[k*S*.08,S*.3]];return(x,y)=>Math.min(1e9,suma2(suma2(dPoli(x,y,elip(0,-S*.04,S*.5,S*.41)),dPoli(x,y,t(1))-S*.03,S*.05),dPoli(x,y,t(-1))-S*.03,S*.05))}],
  perro:['Cara de perro',S=>(x,y)=>{let c=suma2(dPoli(x,y,elip(0,.06*S,S*.4,S*.36)),dPoli(x,y,elip(0,-.2*S,S*.3,S*.26)),S*.1);for(const a of[-1,1])c=suma2(c,dPoli(x,y,elip(a*S*.42,.02*S,S*.13,S*.3)),S*.04);return c}],
  pez:['Pez',S=>{const c=[];for(let i=0;i<=40;i++){const a=(28+304*i/40)*Math.PI/180;c.push([-S*.1+S*.52*Math.cos(a),S*.32*Math.sin(a)])}c.push([S*.66,-S*.27],[S*.58,0],[S*.66,S*.27]);return(x,y)=>dPoli(x,y,c)-S*.03}],
  casa:['Casa',S=>{const p=[[0,S*.46],[S*.48,S*.06],[S*.38,S*.06],[S*.38,-S*.42],[-S*.38,-S*.42],[-S*.38,S*.06],[-S*.48,S*.06]];return(x,y)=>dPoli(x,y,p)-S*.045}],
  chapa:['Rectangular',S=>(x,y)=>dCaja(x,y,0,0,S*.66,S*.37,S*.12)],
  escudo:['Escudo',S=>{const p=[[-S*.42,S*.42],[S*.42,S*.42],[S*.42,0],[S*.36,-S*.2],[S*.2,-S*.38],[0,-S*.5],[-S*.2,-S*.38],[-S*.36,-S*.2],[-S*.42,0]];return(x,y)=>dPoli(x,y,p)-S*.05}],
  estrella:['Estrella',S=>{const p=Array.from({length:10},(_,i)=>{const a=(90+36*i)*Math.PI/180,r=S*(i%2?.33:.56);return[r*Math.cos(a),r*Math.sin(a)]});return(x,y)=>dPoli(x,y,p)-S*.07}],
  nombre:['Con tu nombre',null],dibujo:['Con el dibujo',null],
  moneda:['Moneda de carrito',S=>(x,y)=>suma2(dCir(x,y,0,0,11.6),dCaja(x,y,0,13,4.6,5,1),2)]
};
const TAM={s:30,m:38,l:50},VAR=['nombre','dibujo'];
// Contornos de un mapa de distancias a la altura "niv" (interior: menor)
function curvas(D,G,niv,tol=.02){
  const{x0,y0,nx,ny}=G,P=PASOG,v=(i,j)=>D[j*nx+i]-niv,seg=new Map(),pt=(i,j,o)=>o?[i,j,1]:[i,j,0],K=e=>e[0]+','+e[1]+','+e[2];
  const pos=e=>{const[i,j,o]=e,a=v(i,j),b=o?v(i,j+1):v(i+1,j),t=Math.min(.995,Math.max(.005,a/(a-b)));return o?[x0+i*P,y0+(j+t)*P]:[x0+(i+t)*P,y0+j*P]};
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const a=v(i,j)<0,b=v(i+1,j)<0,c=v(i+1,j+1)<0,d=v(i,j+1)<0,n=a+2*b+4*c+8*d;if(!n||n===15)continue;
    const B=pt(i,j,0),R=pt(i+1,j,1),T=pt(i,j+1,0),L=pt(i,j,1),g=(p,q)=>seg.set(K(p),[p,q]),m=v(i,j)+v(i+1,j)+v(i+1,j+1)+v(i,j+1)<0;
    // el interior queda a la izquierda
    ({1:()=>g(B,L),2:()=>g(R,B),3:()=>g(R,L),4:()=>g(T,R),5:()=>m?(g(B,R),g(T,L)):(g(B,L),g(T,R)),6:()=>g(T,B),7:()=>g(T,L),8:()=>g(L,T),9:()=>g(B,T),10:()=>m?(g(L,B),g(R,T)):(g(R,B),g(L,T)),11:()=>g(R,T),12:()=>g(L,R),13:()=>g(B,R),14:()=>g(L,B)})[n]()}
  const res=[];while(seg.size){let[k,s]=seg.entries().next().value;const p=[];while(s){seg.delete(k);p.push(pos(s[0]));k=K(s[1]);s=seg.get(k)}if(p.length>5){const q=limpia(simplifica(p,tol));if(q.length>2)res.push(q)}}
  return res;
}
const lee_=(D,G,x,y)=>{const u=(x-G.x0)/PASOG,w=(y-G.y0)/PASOG,i=Math.floor(u),j=Math.floor(w);if(i<0||j<0||i>=G.nx-1||j>=G.ny-1)return 9;const a=u-i,b=w-j,n=G.nx,k=j*n+i;return(D[k]*(1-a)+D[k+1]*a)*(1-b)+(D[k+n]*(1-a)+D[k+n+1]*a)*b};
const fuera_=cs=>cs.filter((p,i)=>!cs.some((o,j)=>j!==i&&dentro(p[0],o)));
const lineas=(ls,letra)=>{const f=ls.map(t=>trazos(t,letra)).filter(c=>c.length),o=[];f.forEach((c,i)=>{const b=caja2(c);o.push(...mueve(c,1,-(b[0]+b[2])/2,-i*1.55))});return o};
const telefono=t=>{let x=(t||'').replace(/[^\d+]/g,'');if(x.startsWith('00'))x='+'+x.slice(2);return x};
const telQR=t=>{const x=telefono(t);return x&&!x.startsWith('+')&&/^[6789]\d{8}$/.test(x)?'+34'+x:x};
let memoF=['',null];
function forma(e){ // mapa de distancias del cuerpo, con la argolla y el agujero
  const S=TAM[e.tam],cl=[e.forma,e.tam,e.forma==='nombre'?e.texto+e.letra:'',e.forma==='dibujo'?e.icono:''].join('|');if(memoF[0]===cl)return memoF[1];
  let f,propio=null,b;
  const deContorno=(cs,off0)=>{const o=fuera_(cs),bb=caja2(o);let off=off0;for(;off<9;off+=.4){const G={x0:bb[0]-off-1,y0:bb[1]-off-1};G.nx=Math.ceil((bb[2]-bb[0]+2*off+2)/PASOG)+1;G.ny=Math.ceil((bb[3]-bb[1]+2*off+2)/PASOG)+1;const D=new Float32Array(G.nx*G.ny);for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++){let d=9;const x=G.x0+i*PASOG,y=G.y0+j*PASOG;for(const p of o){const q=p.bb||=caja2([p]);if(x<q[0]-9||x>q[2]+9||y<q[1]-9||y>q[3]+9)continue;d=Math.min(d,dPoli(x,y,p))}D[j*G.nx+i]=d}
      if(fuera_(curvas(D,G,off)).length===1){let m=1e9;return[(x,y)=>{const u=lee_(D,G,x,y);return(u>8.9?Math.max(9,Math.hypot(Math.max(bb[0]-x,0,x-bb[2]),Math.max(bb[1]-y,0,y-bb[3]))):u)-off},[bb[0]-off,bb[1]-off,bb[2]+off,bb[3]+off]]}}return null};
  if(e.forma==='nombre'){const t=trazos(e.texto.trim()||'Nombre',e.letra),h=S*.36;propio=centra(abre(t,h),h,0,0);const r=deContorno(propio,2.3);f=r[0];b=r[1]}
  else if(e.forma==='dibujo'){const c=ICONOS[e.icono==='nada'?'huella':e.icono][1];const q=caja2(c),h=S*.8*Math.min(1,(q[3]-q[1])/(q[2]-q[0])*1.15);propio=centra(c,h,0,0);const r=deContorno(propio,2.3);f=r[0];b=r[1]}
  else{f=FORMAS[e.forma][1](S);b=[-S*.85,-S*.7,S*.85,S*.7]}
  // sitio de la argolla: arriba en el centro, o a la izquierda en los nombres
  let ax=0,ay=0;if(e.forma==='nombre'){let x=b[0]-1;while(f(x,0)>0&&x<b[2])x+=.1;ax=x-1.5;ay=0}
  else if(e.forma==='moneda')ay=19.2;
  else{let y=b[3]+1;while(f(0,y)>0&&y>b[1])y-=.1;ay=y+({redonda:1,chapa:1.4,hueso:1.9,corazon:2.2}[e.forma]??1.2)}
  const O=AG+OR,G={x0:Math.min(b[0],ax-O)-1.2,y0:Math.min(b[1],ay-O)-1.2};G.nx=Math.ceil((Math.max(b[2],ax+O)+1.2-G.x0)/PASOG)+1;G.ny=Math.ceil((Math.max(b[3],ay+O)+1.2-G.y0)/PASOG)+1;
  const N=G.nx*G.ny,D=new Float32Array(N),C=new Float32Array(N);
  for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++){const x=G.x0+i*PASOG,y=G.y0+j*PASOG,q=f(x,y),k=j*G.nx+i;let h=Math.hypot(x-ax,y-ay);
    D[k]=suma2(q,h-O,2.4);C[k]=q} // C: donde puede ir el dibujo
  // distancia de verdad al borde (las fórmulas de arriba se quedan cortas en los rincones)
  const cu0=e.forma==='moneda'?null:fuera_(curvas(C,G,0,.05)).sort((a,b)=>Math.abs(area(b))-Math.abs(area(a)))[0];
  for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++){const x=G.x0+i*PASOG,y=G.y0+j*PASOG,k=j*G.nx+i;C[k]=Math.max(cu0?(C[k]>.6?C[k]:dPoli(x,y,cu0)):dCir(x,y,0,0,11.6),AG+1.3-Math.hypot(x-ax,y-ay))}
  const cont=fuera_(curvas(D,G,0)).sort((a,b)=>Math.abs(area(b))-Math.abs(area(a)))[0],r={G,D,C,cont,agu:circulo(ax,ay,AG,40),ax,ay,propio,S,b:caja2([cont])};
  memoF=[cl,r];return r;
}
// Mete unos contornos en la forma, lo más grandes que quepan. s=-1: visto por detrás
function encaja(cs,F,m,s,tope=1){
  if(!cs.length)return null;const b=caja2(cs),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;let q=[];const lar=Math.max(b[2]-b[0],b[3]-b[1])/70;for(const c of cs)for(let i=0;i<c.length;i++){const p=c[i],w=c[(i+1)%c.length],n=Math.max(1,Math.ceil(Math.hypot(w[0]-p[0],w[1]-p[1])/lar));for(let t=0;t<n;t++)q.push([p[0]+(w[0]-p[0])*t/n,p[1]+(w[1]-p[1])*t/n])}const paso=Math.max(1,Math.floor(q.length/900));
  q=q.filter((_,i)=>i%paso===0).concat(cs.flatMap(c=>{const k=caja2([c]);return c.filter(p=>p[0]===k[0]||p[0]===k[2]||p[1]===k[1]||p[1]===k[3])}));q=q.map(([x,y])=>[x-cx,y-cy]);
  const cabe=(k,x,y)=>{for(const p of q)if(lee_(F.C,F.G,s*(p[0]*k+x),p[1]*k+y)>-m)return false;return true};
  let M=[0,0,0];const B=F.b,al=B[3]-B[1];
  for(let i=0;i<=16;i++)for(const x of[0,-.06*(B[2]-B[0]),.06*(B[2]-B[0])]){const y=B[1]+al*(.12+.72*i/16);if(!cabe(Math.max(.02,M[0]*1.015),x,y))continue;let a=Math.max(.02,M[0]),z=tope;if(cabe(z,x,y))a=z;else for(let t=0;t<12;t++){const c=(a+z)/2;cabe(c,x,y)?a=c:z=c}if(a>M[0]*1.01)M=[a,x,y]}
  if(!M[0])return null;
  // centrar: si cabe igual, mejor en el medio
  for(const g of[1,.8,.6,.4,.2])if(cabe(M[0],M[1]*(1-g),M[2]*(1-g))){M=[M[0],M[1]*(1-g),M[2]*(1-g)];break}
  return{k:M[0],cs:cs.map(c=>c.map(([x,y])=>[(x-cx)*M[0]+M[1],(y-cy)*M[0]+M[2]]))};
}
function mejor(ops,F,m,s){let R=null;for(const o of ops){if(!o.cs.length)continue;const r=encaja(o.cs,F,m,s);if(!r)continue;r.letra=(o.letra||0)*r.k;r.mod=(o.mod||0)*r.k;const b=caja2(r.cs);r.nota=o.letra?Math.min(r.letra,F.S*.3)*10+Math.min(b[3]-b[1],F.S)*.12:(b[2]-b[0])*(b[3]-b[1]);if(!R||r.nota>R.nota)R=r}return R}
function caraDe(x,F,m,s){ // x: {icono, texto, letra, lineas}
  const S=F.S,ops=[];
  if(x.lineas)for(const l of x.lineas){const c=lineas(l,x.letra);if(c.length)ops.push({cs:mueve(abre(c,S*.16),S*.3,0,0),letra:S*.3})}
  else if(x.qr){const q=qr({qrTipo:'texto',qrTexto:x.qr});if(q)ops.push({cs:mueve(x.inv?[rect(-2,-2,q.n+2,q.n+2),...q.cs]:q.cs,S/q.n,0,0),mod:S/q.n})}
  else for(const[w,h]of x.texto&&x.icono!=='nada'?[[1.1,.36],[1.1,.55],[.9,.7],[.75,.85],[.6,1]]:[[1.1,.9]]){const d=dibujo({icono:x.icono,texto:x.texto,letra:x.letra},S*w,S*h);if(d.cs.length)ops.push({cs:d.cs,letra:d.letra})}
  return mejor(ops,F,m,s)||{cs:[],letra:0,mod:0};
}
const nivel=cs=>cs.map((p,i)=>cs.filter((o,j)=>j!==i&&dentro(p[0],o)).length);
function capa(cu,ar,O,H,cs,z0,z1,a0,a1){ // cuerpo con el dibujo quitado, y el dibujo
  const n=nivel(cs),hi=i=>cs.filter((p,j)=>n[j]===n[i]+1&&dentro(p[0],cs[i]));
  prisma(cu,O,[H,...cs.filter((_,j)=>!n[j])],z0,z1);cs.forEach((p,j)=>n[j]%2?prisma(cu,p,hi(j),z0,z1):prisma(ar,p,hi(j),a0,a1));
}
function llavero(e){
  const F=forma(e),T=e.forma==='moneda'?2.2:e.grueso,rel=e.acabado==='relieve',cu=[],ar=[],S_=.02,bor=e.borde&&!VAR.includes(e.forma)&&e.forma!=='moneda',m=bor?2.9:e.forma==='moneda'?1:1.3;
  let del=VAR.includes(e.forma)?{cs:F.propio,letra:e.forma==='nombre'?F.S*.36:0,mod:0}:caraDe({icono:e.icono,texto:e.texto.trim(),letra:e.letra},F,m,1);
  const tl=telefono(e.tel),par=tl?(()=>{const p=tl.startsWith('+')?tl.slice(0,3)+' ':'',n=(p?tl.slice(3):tl).match(/.{1,3}/g)||[],l=n.length;return[[p+n.join(' ')],[p+n.slice(0,Math.ceil(l/2)).join(' '),n.slice(Math.ceil(l/2)).join(' ')],...(l>2?[[p+n[0],...n.slice(1)]]:[])]})():null;
  let det={cs:[],letra:0,mod:0};
  if(e.detras==='tel'&&par)det=caraDe({lineas:par,letra:e.letra},F,1.3,-1);
  else if(e.detras==='qr'||e.detras==='wa'){const n=telQR(e.tel);if(n)det=caraDe({qr:e.detras==='wa'?'https://wa.me/'+n.replace('+',''):'tel:'+n,inv:e.inv},F,e.inv?1:1.5,-1)}
  else if(e.detras==='otro'&&e.qrTexto.trim())det=caraDe({qr:e.qrTexto.trim(),inv:e.inv},F,e.inv?1:1.5,-1);
  else if(e.detras==='texto'&&e.texto2.trim()){const w=e.texto2.trim().split(/\s+/),o=[[w.join(' ')]];if(w.length>1)for(let c=1;c<w.length;c++)o.push([w.slice(0,c).join(' '),w.slice(c).join(' ')]);if(w.length>2)o.push(w.slice(0,5));det=caraDe({lineas:o,letra:e.letra},F,1.3,-1)}
  let dc=del.cs.slice();
  if(bor){const a=curvas(F.C,F.G,-.9),c=curvas(F.C,F.G,-1.9);dc=[...a.filter(p=>Math.abs(area(p))>4),...c.filter(p=>Math.abs(area(p))>4),...dc]}
  const mir=cs=>cs.map(c=>c.map(([x,y])=>[-x,y]).reverse());
  // liso: el frente va boca abajo; relieve: el frente va hacia arriba
  const O=rel?F.cont:mir([F.cont])[0],H=rel?F.agu:mir([F.agu])[0],abajo=rel?mir(det.cs):mir(dc),arriba=rel?dc:det.cs;
  const z0=abajo.length?HU:0,z1=!rel&&arriba.length?T-HU:T;
  if(abajo.length)capa(cu,ar,O,H,abajo,0,HU+S_,0,HU);
  prisma(cu,O,[H],z0,z1);
  if(arriba.length){if(rel){const n=nivel(arriba);arriba.forEach((p,j)=>{if(n[j]%2===0)prisma(ar,p,arriba.filter((q,i)=>n[i]===n[j]+1&&dentro(q[0],p)),T,T+SU)})}else capa(cu,ar,O,H,arriba,T-HU-S_,T,T-HU,T)}
  const b=F.b;return{cuerpo:cu,arte:ar,F,T,rel,letra:del.letra,letra2:det.letra,mod:det.mod,hayDel:del.cs.length>0,hayDet:det.cs.length>0,w:b[2]-b[0],h:b[3]-b[1],alto:T+(rel?SU:0)};
}
