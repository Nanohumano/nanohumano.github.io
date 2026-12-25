// Lámparas a tu gusto: solo cálculos, sin pantalla. Medidas en mm. Usa caja.js para los prismas, los dibujos y las letras.
const LUCES={k001:['LED Lamp Kit 001',59.4,8],vela:['Vela LED sin cable',38.5,8],otra:['Otra luz',60,8]};
const SUBE=1.15, ZC=6, TAU=2*Math.PI; // inclinación máxima sin soportes y alto de la zona que abraza la base
const curva=(p,t)=>{let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const[a,b]=p[i],[c,d]=p[i+1];return b+(d-b)*Math.min(1,Math.max(0,(t-a)/(c-a)))};
const suave=(p,t)=>{let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const q=k=>p[Math.max(0,Math.min(p.length-1,k))],[x0,y0]=q(i-1),[x1,y1]=q(i),[x2,y2]=q(i+1),[x3,y3]=q(i+2),h=x2-x1,u=Math.min(1,Math.max(0,(t-x1)/h)),m1=(y2-y0)/((x2-x0)||1)*h,m2=(y3-y1)/((x3-x1)||1)*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*y1+(u3-2*u2+u)*m1+(3*u2-2*u3)*y2+(u3-u2)*m2};
const SILUETAS={ // nombre, puntos [altura, radio], ¿acaba cerrada?, cortes de color
  recto:['Recta',t=>1],cono:['Cono',t=>1-.42*t],globo:['Globo',t=>Math.sqrt(1-((t-.5)*1.42)**2)],
  jarron:['Jarrón',t=>suave([[0,.74],[.36,1],[.76,.6],[1,.78]],t)],cintura:['Cintura',t=>1-.36*Math.sin(Math.PI*t)],
  campana:['Campana',t=>suave([[0,1],[.18,.9],[.55,.74],[.85,.6],[1,.4]],t)],
  gota:['Gota',t=>suave([[0,.8],[.28,1],[.55,.8],[.8,.36],[1,.02]],t),1],
  seta:['Seta',t=>t<.34?.64-.12*Math.sin(Math.PI*t/.68):suave([[.34,.52],[.5,.98],[.58,1],[.72,.86],[.86,.52],[1,.02]],t),1,[.36]],
  faro:['Faro',t=>curva([[0,1],[.6,.66],[.65,.82],[.685,.82],[.73,.58],[.85,.58],[.885,.7],[1,.02]],t),1,[.15,.3,.45,.6,.73,.85]],
  arbol:['Árbol',t=>curva([[0,.5],[.09,.5],[.2,1],[.24,1],[.48,.46],[.55,.74],[.58,.74],[.76,.3],[.81,.48],[.835,.48],[1,.02]],t),1,[.1]]
};
const lados=n=>a=>{const w=TAU/n,b=((a+Math.PI/2)%w+w)%w-w/2;return Math.cos(w/2)/Math.cos(b)};
const PLANTAS={redonda:['Redonda',()=>1],cuadrada:['Cuadrada',a=>{const c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return.86/Math.pow(c**7+s**7,1/7)}],hexagono:['Hexágono',lados(6)],octogono:['Octógono',lados(8)],flor:['Flor',a=>.86+.14*Math.abs(Math.cos(a*4))**.8],estrella:['Estrella',a=>.89+.11*Math.cos((a+Math.PI/2)*10)],ondas:['Ondas',a=>.955+.045*Math.cos(a*18)]};
const azar=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const nube=(u,v,n)=>{const i=Math.floor(u),j=Math.floor(v),s=x=>x*x*(3-2*x),a=s(u-i),b=s(v-j),q=(x,y)=>azar(((x%n)+n)%n,y+900);return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
const TEXTURAS={ // nombre, relieve máximo, ¿la pared de dentro la sigue?, función 0..1 de (ángulo, altura, radio de referencia)
  lisa:['Lisa',0,1,()=>0],
  estrias:['Estrías',1.4,0,(a,z,R)=>Math.abs(Math.sin(a*Math.round(R*.36)))],
  olas:['Olas',2.6,1,(a,z)=>.5+.5*Math.sin(z*TAU/15)],
  rombos:['Rombos',1.5,0,(a,z,R)=>{const n=Math.round(R*.2);return Math.abs(Math.sin(a*n+z*.2)*Math.sin(a*n-z*.2))}],
  acolchada:['Acolchada',2.4,1,(a,z,R)=>{const n=Math.round(R*.2)*2;return Math.abs(Math.cos(a*n/2+(Math.floor(z/17)%2)*Math.PI/2)*Math.sin(z*Math.PI/17))**.8}],
  celdas:['Celdas',1.7,0,(a,z,R)=>{const n=Math.round(TAU*R/17),u=((a/TAU*n)%n+n)%n,v=z/17,i=Math.floor(u),j=Math.floor(v);let p=9,q=9;for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){const k=((i+x)%n+n)%n,d=Math.hypot(i+x+.15+.7*azar(k,j+y)-u,j+y+.15+.7*azar(k+50,j+y)-v);if(d<p){q=p;p=d}else if(d<q)q=d}const w=Math.min(1,(q-p)/.28);return 1-w*w*(3-2*w)}],
  piedra:['Piedra',4,1,(a,z,R)=>{const n=Math.round(TAU*R/26),u=((a/TAU)%1+1)%1;return Math.min(1,.72*nube(u*n,z/26,n)+.28*nube(u*n*2,z/13+40,n*2))}],
  poly:['Low poly',0,1,null]
};
// malla con índices: V puntos, I triángulos
function junta(ms){const V=[],I=[];for(const m of ms){const k=V.length/3;for(const x of m.V)V.push(x);for(const x of m.I)I.push(x+k)}return{V,I}}
function indexa(t){const V=[],I=[];(t.partes||[0]).forEach((a,i,P)=>{const K=new Map(),f=P[i+1]??t.length;for(let j=a;j<f;j+=9){const q=[0,3,6].map(o=>{const c=[t[j+o],t[j+o+1],t[j+o+2]],k=c.map(x=>Math.round(x*1e4)).join();if(!K.has(k)){K.set(k,V.length/3);V.push(...c)}return K.get(k)});if(q[0]!==q[1]&&q[1]!==q[2]&&q[0]!==q[2])I.push(...q)}});return{V,I}}

function lampara(e,fino){
  const L=LUCES[e.luz],D=e.luz==='otra'?e.ledD:L[1],hl=e.luz==='otra'?e.ledH:L[2],cable=e.luz!=='vela',av=[];
  const S=SILUETAS[e.silueta],F=PLANTAS[e.planta][1],X=TEXTURAS[e.textura],foto=e.dibujo==='foto'&&e.fotoPx,cerrada=!!S[2],pared=foto?1.2:e.pared;
  const rHueco=D/2+.35, rMin=rHueco+2+e.holg+1.6; // lo menos que puede medir la lámpara por abajo
  let pm=1;for(let i=0;i<180;i++)pm=Math.min(pm,F(i/180*TAU));
  if(e.textura==='poly')pm*=.92;const Rm=e.diam/2;let H=e.alto;
  if(cerrada){const n=Math.ceil(rMin/pm/SUBE*1.02+ZC+22);if(H<n){H=n;av.push('He subido un poco la altura para que se imprima sin soportes.')}}
  // silueta en mm, con la inclinación limitada
  const N=400,dz=H/N,P=Array.from({length:N+1},(_,i)=>S[1](i/N)*Rm),bajo=rMin/pm;
  for(let i=0;i<=N;i++){const z=i*dz;P[i]=Math.max(P[i],z<=ZC+1?bajo:bajo-(z-ZC-1)*.9)}
  if(cerrada)P[N]=.8;for(let i=N;i>0;i--)P[i-1]=Math.min(P[i-1],P[i]+SUBE*dz);for(let i=0;i<N;i++)P[i+1]=Math.min(P[i+1],P[i]+SUBE*dz);
  if(P[0]<bajo-.01){for(let i=0;i<=N;i++)P[i]=Math.max(P[i],Math.min(bajo,bajo-(i*dz-ZC-1)*SUBE))}
  const ancho=Math.max(...P);if(P[0]>S[1](0)*Rm+1)av.push('La he hecho más ancha por abajo para que quepa la luz.');
  const perfil=z=>{const u=Math.min(N,Math.max(0,z/dz)),i=Math.min(N-1,Math.floor(u));return P[i]+(P[i+1]-P[i])*(u-i)};
  const poly=e.textura==='poly';let giro=e.giro*Math.PI/180,fuerza=1;
  // low poly: corte horizontal exacto de una superficie de triángulos
  const nf=11,filas=Math.max(3,Math.round(H/26)),anillo=k=>{const z=k/filas*H,m=k>0&&k<filas;return Array.from({length:nf},(_,i)=>{const a=(i+(k%2)/2+(m?(azar(i,k)-.5)*.32:0))/nf*TAU,r=perfil(z)*F(a+giro*z/H)*(m?.95+.1*azar(i+30,k):1);return[a,r*Math.cos(a),r*Math.sin(a)]})},AN=poly?Array.from({length:filas+1},(_,k)=>anillo(k)):0;
  function corte(z){const u=Math.min(filas-1e-6,Math.max(0,z/H*filas)),k=Math.floor(u),s=u-k,A=AN[k],B=AN[k+1],par=k%2===0,o=[];
    for(let i=0;i<nf;i++){const a=A[i],b=par?B[i]:B[(i+1)%nf],c=A[(i+1)%nf],m=(p,q)=>[p[1]+(q[1]-p[1])*s,p[2]+(q[2]-p[2])*s];o.push(m(a,b),m(c,b))}
    return o.map((p,i)=>{const q=o[(i+1)%o.length];return{p,q}})}
  function radios(z,A){ // radio de fuera sin textura y con ella, para todos los ángulos
    const r0=perfil(z),b=[],t=[];
    if(poly){const c=corte(z);let k=0;const pas=a=>{const x=Math.cos(a),y=Math.sin(a);for(let j=0;j<c.length;j++){const{p,q}=c[(k+j)%c.length],d1=x*p[1]-y*p[0],d2=x*q[1]-y*q[0];if(d1<=1e-9&&d2>=-1e-9&&x*p[0]+y*p[1]>0){const w=d1/((d1-d2)||1);if(Math.hypot(q[0]-p[0],q[1]-p[1])<1e-6)continue;k=(k+j)%c.length;return x*(p[0]+(q[0]-p[0])*w)+y*(p[1]+(q[1]-p[1])*w)}}return r0*.95};
      for(const a of A){const r=pas(a);b.push(r);t.push(r)}return{b,t}}
    const Rr=ancho,am=X[1]*fuerza*Math.min(1,Math.max(0,(z-1)/8))*Math.min(1,Math.max(0,(H-z)/(cerrada?14:5)))*Math.min(1,r0/16)*Math.max(.12,1-Math.abs(perfil(z+1)-perfil(z-1))/2*.8);
    for(const a0 of A){const a=a0+giro*z/H,r=r0*F(a);b.push(r);t.push(r+(am?am*X[3](a,z,Rr):0))}
    return{b,t}}
  // si alguna cara se inclina demasiado, se suavizan el giro y el relieve
  for(let v=0;v<9&&!poly;v++){const A=Array.from({length:120},(_,i)=>i/120*TAU+.01),K=Math.ceil(H/2.5);let mal=0,q=radios(0,A).t;for(let k=1;k<=K;k++){const n=radios(k/K*H,A).t;for(let i=0;i<120;i++){const rz=Math.abs(n[i]-q[i])/(H/K),rt=(n[(i+1)%120]-n[(i+119)%120])/(2*TAU/120*n[i]);if(n[i]>6&&rz/Math.hypot(1,rt)>1.45)mal++}q=n}
    if(mal<120*K*.004)break;giro*=.8;fuerza*=.86;if(v===3)av.push('He suavizado un poco el giro o el relieve para que se imprima sin soportes.')}
  // ---------- dibujo, texto o foto ----------
  const conDib=!foto&&e.dibujo!=='nada'&&(e.icono!=='nada'||e.texto.trim()),z0d=ZC+4,z1d=cerrada?H*.8:H-5;let mapa=null,letra=9;
  if(conDib||foto){
    let W,Hh,cz,rep=1,px,py=3,dat;const util=z1d-z0d;
    if(foto){const r0=perfil(H/2),an=e.fotoW/360*TAU;W=an*r0;Hh=W*foto.h/foto.w;if(Hh>util){Hh=util;W=Hh*foto.w/foto.h}cz=(z0d+z1d)/2;dat=foto.d;mapa={W,H:Hh,cz,r:r0,rep:1,f:(u,v)=>{const x=u*(foto.w-1),y=(1-v)*(foto.h-1),i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,q=(m,n)=>dat[Math.min(foto.h-1,n)*foto.w+Math.min(foto.w-1,m)];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}}}
    else{const k=e.dibH/100;cz=Math.min(z1d-10,Math.max(z0d+10,z0d+util*e.dibZ/100));const r0=perfil(cz);Hh=Math.min(util*k,2*Math.min(cz-z0d,z1d-cz)+4);W=Math.min(TAU*r0*.94,r0*1.75*(e.veces>1?.62:1));if(e.veces>1)W=Math.min(W,TAU*r0/e.veces*.86);
      const d=dibujo({icono:e.icono,texto:e.texto,letra:e.letra,propio:e.propio||[]},W,Hh),b=d.cs.length?caja2(d.cs):[0,0,1,1];letra=d.letra||9;const w=b[2]-b[0]+2,h=b[3]-b[1]+2,q=5,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,pw=Math.ceil(w*q),ph=Math.ceil(h*q);
      const c=lampara.lienzo(pw,ph);c.fillStyle='#000';c.fillRect(0,0,pw,ph);c.fillStyle='#fff';c.beginPath();for(const p of d.cs){p.forEach(([x,y],i)=>c[i?'lineTo':'moveTo']((x-cx+w/2)*q,(h/2-(y-cy))*q));c.closePath()}c.fill('evenodd');const im=c.getImageData(0,0,pw,ph).data;
      mapa={W:w,H:h,cz,r:r0,rep:e.veces,f:(u,v)=>{const x=Math.min(pw-1,Math.max(0,Math.floor(u*pw))),y=Math.min(ph-1,Math.max(0,Math.floor((1-v)*ph)));return im[(y*pw+x)*4]/255}}}
  }
  const marca=(a,z)=>{ // -1 fuera del dibujo; si no, 0..1
    if(!mapa)return-1;const v=(z-mapa.cz)/mapa.H+.5;if(v<0||v>1)return-1;const pas=TAU/mapa.rep;let d=((a+Math.PI/2+pas/2)%pas+pas)%pas-pas/2;const u=d*mapa.r/mapa.W+.5;return u<0||u>1?-1:mapa.f(u,v)};
  const dentroSombra=(a,z)=>{const m=marca(a,z);if(foto)return m<0?1.1:-.4+2.3*(1-m);return conDib&&e.dibujo==='secreto'&&m>0?m*(e.sombra||1):0},
        fueraRelieve=(a,z)=>{if(!conDib||e.dibujo!=='relieve')return 0;const m=marca(a,z);return m>0?m*1.1:0};
  // ---------- mallas de la pantalla ----------
  const detalle=mapa||e.textura==='celdas',nA=fino?(foto?600:mapa?480:e.textura==='lisa'&&e.planta==='redonda'?200:360):(foto||mapa||e.textura==='celdas'?420:220),A=Array.from({length:nA},(_,i)=>i/nA*TAU-Math.PI/2);
  const pf=fino?(e.dibujo==='relieve'&&mapa?.6:e.textura==='lisa'?1.4:.8):mapa||e.textura==='celdas'?1:1.6,pd=fino?(foto?.55:mapa&&e.dibujo==='secreto'?.6:1):mapa||e.textura==='celdas'?1:1.6;
  let rCol=1e9;for(let z=0;z<=ZC;z+=1){const q=radios(z,A).b;for(const r of q)rCol=Math.min(rCol,r)}rCol-=1.6; // cuello redondo que abraza la base
  const rFuera=z=>{const{b,t}=radios(z,A);return A.map((a,i)=>t[i]+fueraRelieve(a,z))};
  const rDentro=z=>{if(z<=ZC)return A.map(()=>rCol);const g=X[2]?'t':'b',q=radios(z,A)[g],m=radios(Math.max(0,z-.8),A)[g],n=radios(Math.min(H,z+.8),A)[g],K=nA,h=Math.min(H,z+.8)-Math.max(0,z-.8);
    return A.map((a,i)=>{const rz=(n[i]-m[i])/h,rt=(q[(i+1)%K]-q[(i+K-1)%K])/(2*TAU/K*Math.max(4,q[i])),th=pared*Math.min(1.7,Math.hypot(1,rz,rt));return Math.max(.6,q[i]-th-dentroSombra(a,z),Math.min(q[i]-.8,rCol-(z-ZC)*1.05))})};
  // cada capa se apoya en la de abajo: si una cara sale (o cierra) demasiado, se recorta
  const LIM=1.3,limita=(pr,cu,h,dos)=>{const d=LIM*h,o=new Float64Array(nA),en=x=>{const f=Math.floor(x),t=x-f;return pr[((f%nA)+nA)%nA]*(1-t)+pr[((f+1)%nA+nA)%nA]*t};
    for(let i=0;i<nA;i++){const g=d/Math.max(3,pr[i])/TAU*nA;let mi=pr[i]-d,ma=pr[i]+d;for(const w of[-.95,-.7,-.35,.35,.7,.95]){const q=en(i+w*g),u=d*Math.sqrt(1-w*w);mi=Math.min(mi,q-u);ma=Math.max(ma,q+u)}o[i]=Math.max(mi,cu[i]);if(dos)o[i]=Math.min(ma,o[i])}return o};
  const cortes=e.bicolor&&S[3]?S[3].map(t=>Math.round(t*H*10)/10).filter(z=>z>ZC+2):[],zs=[0,...cortes,H],pasos=p=>{const o=[0];for(let k=1;k<zs.length;k++){const a=zs[k-1],b=zs[k],n=Math.max(1,Math.round((b-a)/p));for(let j=1;j<=n;j++)o.push(j===n?b:a+(b-a)*j/n)}return o};
  const zE=pasos(pf),gE=[];for(const z of zE)gE.push(gE.length?limita(gE.at(-1),rFuera(z),z-zE[gE.length-1],true):rFuera(z));
  const lee=(Z,g,z)=>{let k=0,m=Z.length-1;while(m-k>1){const c=(k+m)>>1;Z[c]<=z?k=c:m=c}const t=Math.min(1,Math.max(0,(z-Z[k])/((Z[m]-Z[k])||1)));return g[k].map((r,i)=>r+(g[m][i]-r)*t)};
  let zD=pasos(pd);zD=[...zD.filter(z=>z<ZC-.3),ZC,ZC+1e-6,...zD.filter(z=>z>ZC+.3)];const gD=[];
  for(let k=0;k<zD.length;k++){const z=zD[k];let r=rDentro(z);if(z>ZC){const f=lee(zE,gE,z);if(k>0&&zD[k-1]>ZC)r=limita(gD[k-1],r,z-zD[k-1]);r=r.map((x,i)=>Math.max(.5,Math.min(x,f[i]-Math.min(.7,pared*.8))))}gD.push(r);if(cerrada&&z>H*.5&&Math.min(...r)<1.2){zD.length=k+1;break}}
  function tubo(z0,z1,tapaArriba){ // trozo de pantalla cerrado, entre dos alturas
    const V=[],I=[],pon=(rs,z)=>{const k=V.length/3;for(let i=0;i<nA;i++)V.push(rs[i]*Math.cos(A[i]),rs[i]*Math.sin(A[i]),z);return k},cose=(a,b,inv)=>{for(let i=0;i<nA;i++){const j=(i+1)%nA;inv?I.push(a+i,b+j,a+j,a+i,b+i,b+j):I.push(a+i,a+j,b+j,a+i,b+j,b+i)}};
    const E=[],J=[];let cima=0;zE.forEach((z,k)=>{if(z>=z0&&z<=z1)E.push(pon(gE[k],z))});zD.forEach((z,k)=>{if(z>=z0&&z<=z1){J.push(pon(gD[k],Math.abs(z-ZC)<1e-5?ZC:z));cima=z}});
    for(let k=0;k<E.length-1;k++)cose(E[k],E[k+1]);for(let k=0;k<J.length-1;k++)cose(J[k],J[k+1],1);cose(E[0],J[0],1);
    if(tapaArriba){const u=E[E.length-1],c=V.push(0,0,H)/3-1,w=J[J.length-1],d=V.push(0,0,cima)/3-1;for(let i=0;i<nA;i++){const j=(i+1)%nA;I.push(u+i,u+j,c,w+j,w+i,d)}}else cose(E[E.length-1],J[J.length-1]);
    return{V,I}}
  const pantalla=zs.slice(1).map((z,i)=>({c:i%2,m:tubo(zs[i],z,cerrada&&i===zs.length-2)}));
  // ---------- base ----------
  const hr=cable?e.cable+1.2:0,hb=Math.max(e.pie,hl-3.7,hr+2.2),alto2=ZC-.3,zf=hb+alto2-hl,zc=cable?Math.min(hb-hr,zf):zf,w=e.cable/2+.8,rB=rCol-e.holg,base=[];
  const contorno=Array.from(gE[0]).map((r,i)=>[r*Math.cos(A[i]),r*Math.sin(A[i])]);
  const angs=(r,ribs,med)=>{const o=[];if(cable){const d=Math.asin(Math.min(.9,w/r));for(let i=0;i<=180;i++)o.push(Math.PI/2+d+(TAU-2*d)*i/180)}else for(let i=0;i<180;i++)o.push(Math.PI/2+i/180*TAU);if(ribs)for(let k=0;k<ribs;k++){const c=Math.PI/2+(k+.5)/ribs*TAU;for(const x of[-med/r,0,med/r])o.push(c+x)}return[...new Set(o)].sort((a,b)=>a-b)};
  const redondo=(r,ribs,sal,med=.9)=>angs(r,ribs,med).map(a=>{let s=0;for(let k=0;k<ribs;k++){const c=Math.PI/2+(k+.5)/ribs*TAU,d=Math.abs(a-c)*r;if(d<med)s=Math.max(s,sal*(1-d/med))}return[(r+s)*Math.cos(a),(r+s)*Math.sin(a)]});
  const libre=(()=>{ // contorno de fuera con la ranura del cable
    if(!cable)return contorno;const p=contorno.filter(([x,y])=>!(y>0&&Math.abs(x)<w)),k=p.findIndex(([x,y],i)=>{const q=p[(i+1)%p.length];return y>0&&q[1]>0&&x>0&&q[0]<0}),o=[...p.slice(k+1),...p.slice(0,k+1)],yy=s=>{let m=0;contorno.forEach(([x,y],i)=>{const q=contorno[(i+1)%contorno.length];if((x-s*w)*(q[0]-s*w)<=0&&y>0&&x!==q[0])m=Math.max(m,y+(q[1]-y)*(s*w-x)/(q[0]-x))});return m};return[[-w,yy(-1)],...o,[w,yy(1)]]})();
  const ojo=e.luz==='vela'?11:7,ce=circulo(0,0,ojo,40),q=.02,fila=Math.max(ojo+1.5,rHueco-16);
  const anilloC=(out,ext,int,z0,z1)=>cable?prisma(out,[...ext,...int.slice().reverse()],[],z0,z1):prisma(out,ext,[int],z0,z1);
  const encogido=contorno.map(([x,y])=>{const r=Math.hypot(x,y);return[x*(r-.8)/r,y*(r-.8)/r]});
  prisma(base,encogido,[ce],0,.8);prisma(base,contorno,[ce],.8-q,zc);
  if(zf-zc>.05)cable?prisma(base,[...libre,[w,fila],[-w,fila]],[ce],zc-q,zf):0;
  const hueco=redondo(rHueco,6,-.42),fuera=redondo(rB,8,.27);
  anilloC(base,libre,hueco,Math.max(zc,zf)-q,hb);anilloC(base,fuera,hueco,hb-q,hb+alto2);
  // ---------- tapa de arriba ----------
  let tapa=null;const rt=[H-.01,H-1.5,H-3,H-4.2].map(z=>lee(zD,gD,z)),rmin=A.map((_,i)=>Math.min(...rt.map(r=>r[i])));
  if(!cerrada&&e.tapa){if(Math.min(...rmin)<13)av.push('Arriba es muy estrecha para llevar tapa.');else{const s=A.length>240?2:1,pt=(f)=>A.filter((_,i)=>i%s===0).map((a,k)=>{const r=f(k*s);return[r*Math.cos(a),-r*Math.sin(a)]}),ext=gE.at(-1);tapa=[];prisma(tapa,pt(i=>ext[i]),[],0,1.2);prisma(tapa,pt(i=>rmin[i]-e.holg-.05),[pt(i=>rmin[i]-1.6)],1.2-q,5)}}
  const vol=m=>{let v=0;const{V,I}=m;for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;v+=V[a]*(V[b+1]*V[c+2]-V[b+2]*V[c+1])-V[a+1]*(V[b]*V[c+2]-V[b+2]*V[c])+V[a+2]*(V[b]*V[c+1]-V[b+1]*V[c])}return v/6};
  const mb=indexa(base),mt=tapa?indexa(tapa):null;
  if(conDib&&e.texto.trim()&&letra<6)av.push('La letra sale muy pequeña: usa menos texto o una lámpara más grande.');
  return{hr,base:mb,pantalla,tapa:mt,H,hb,zf,D,hl,rCol,ancho:Math.max(...radios(H*.5,A).t,...radios(0,A).t,ancho),alto:hb+H+(tapa?1.2:0),av,cerrada,cable,giro,
    gramos:{pantalla:pantalla.reduce((s,p)=>s+vol(p.m),0)*1.24e-3,base:vol(mb)*1.24e-3*.45,tapa:mt?vol(mt)*1.24e-3:0},
    vista:{A,zE,gE,radio:z=>lee(zE,gE,z),dentro:z=>z>=zD.at(-1)?gE.at(-1).map(()=>0):lee(zD,gD,z),ancho},cortes:zs};
}
lampara.lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})};

function stlDe(m){const n=m.I.length/3,b=new ArrayBuffer(84+50*n),v=new DataView(b),{V,I}=m;v.setUint32(80,n,true);for(let i=0;i<n;i++){const p=[0,1,2].map(k=>{const j=I[i*3+k]*3;return[V[j],V[j+1],V[j+2]]}),u=p[1].map((x,k)=>x-p[0][k]),w=p[2].map((x,k)=>x-p[0][k]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...N)||1,o=84+50*i;N.forEach((x,k)=>v.setFloat32(o+4*k,x/l,true));p.flat().forEach((x,k)=>v.setFloat32(o+12+4*k,x,true))}return new Uint8Array(b)}
async function zipDe(archivos){ // [[nombre, texto o bytes]], comprimido si el navegador sabe
  const T=new TextEncoder(),ps=[],dir=[];let off=0;
  for(const[nom,dat]of archivos){const n=T.encode(nom),d=typeof dat==='string'?T.encode(dat):dat;let c=~0;for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);c=~c>>>0;let z=d,met=0;
    if(typeof CompressionStream!=='undefined'){try{z=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());met=8}catch{z=d}}
    const cab=D=>{const v=new DataView(new ArrayBuffer(D?46:30));let p=0;const w=(x,l)=>{l===4?v.setUint32(p,x,true):v.setUint16(p,x,true);p+=l};w(D?0x02014b50:0x04034b50,4);if(D)w(20,2);w(20,2);w(0x800,2);w(met,2);w(0,2);w(0x5d96,2);w(c,4);w(z.length,4);w(d.length,4);w(n.length,2);w(0,2);if(D){w(0,2);w(0,2);w(0,2);w(0,4);w(off,4)}return new Uint8Array(v.buffer)};
    dir.push(cab(true),n);const h=cab(false);ps.push(h,n,z);off+=h.length+n.length+z.length}
  const L=dir.reduce((a,b)=>a+b.length,0),v=new DataView(new ArrayBuffer(22));v.setUint32(0,0x06054b50,true);v.setUint16(8,archivos.length,true);v.setUint16(10,archivos.length,true);v.setUint32(12,L,true);v.setUint32(16,off,true);return new Blob([...ps,...dir,new Uint8Array(v.buffer)]);
}
async function modeloDe(piezas,titulo){ // [{nombre, partes:[{nombre, m, color}]}]
  const col=[...new Set(piezas.flatMap(p=>p.partes.map(q=>q.color)))],obj=[],items=[],f=x=>+x.toFixed(4)+'';let id=2,x=0;
  const malla=({V,I})=>{const a=[],b=[];for(let i=0;i<V.length;i+=3)a.push(`<vertex x="${f(V[i])}" y="${f(V[i+1])}" z="${f(V[i+2])}"/>`);for(let i=0;i<I.length;i+=3)b.push(`<triangle v1="${I[i]}" v2="${I[i+1]}" v3="${I[i+2]}"/>`);return`<mesh><vertices>${a.join('')}</vertices><triangles>${b.join('')}</triangles></mesh>`};
  for(const p of piezas){let x0=1e9,x1=-1e9,y0=1e9;for(const q of p.partes)for(let i=0;i<q.m.V.length;i+=3){x0=Math.min(x0,q.m.V[i]);x1=Math.max(x1,q.m.V[i]);y0=Math.min(y0,q.m.V[i+1])}
    const ids=p.partes.map(q=>{const n=id++;obj.push(`<object id="${n}" name="${q.nombre}" type="model" pid="1" pindex="${col.indexOf(q.color)}">${malla(q.m)}</object>`);return n});let r=ids[0];if(ids.length>1){r=id++;obj.push(`<object id="${r}" name="${p.nombre}" type="model"><components>${ids.map(n=>`<component objectid="${n}"/>`).join('')}</components></object>`)}
    items.push(`<item objectid="${r}" transform="1 0 0 0 1 0 0 0 1 ${f(x-x0)} ${f(-y0)} 0"/>`);x+=x1-x0+6}
  const C='<?xml version="1.0" encoding="UTF-8"?>\n';
  return zipDe([['[Content_Types].xml',C+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],['_rels/.rels',C+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],
    ['3D/3dmodel.model',C+`<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">${titulo}</metadata><metadata name="Designer">NANOHUMANO LABS</metadata><resources><basematerials id="1">${col.map((c,i)=>`<base name="Color ${i+1}" displaycolor="${c.toUpperCase()}FF"/>`).join('')}</basematerials>${obj.join('')}</resources><build>${items.join('')}</build></model>`]]);
}
