// Cajas de madera para láser, solas o mezcladas con piezas impresas. Medidas en mm. Usa caja.js y fuentes.js.
const FP=2.4, FS=2.4, HG=.3, ALA=10; // pared y suelo de las esquinas impresas, holgura de la ranura y lo que abraza la madera
const MODELOS={madera:'Todo madera',mixta:'Madera y esquinas en 3D',tapa:'Caja 3D y tapa de madera',posavasos:'Posavasos',llavero:'Llavero'};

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
  const l=e.largo,a=e.ancho,h=e.alto,hs=Math.max(8,h*e.nivel/100);

  if(e.modelo==='madera'){
    const X=l+2*t,Y=a+2*t,Z=h+t,dx=dientes(X,t,e.diente),dy=dientes(Y,t,e.diente),dz=dientes(Z,t,e.diente),en=(v,L)=>v<t||v>L-t;
    const F=silueta([0,t,X-t,X,...dx.c],[0,t,Z,...dz.c],(x,z)=>en(x,X)?dz.par(z)&&(z>t||dx.par(x)):z>t||dx.par(x))[0];
    const S=silueta([0,t,Y-t,Y,...dy.c],[0,t,Z,...dz.c],(y,z)=>en(y,Y)?z>t&&!dz.par(z):z>t||dy.par(y))[0];
    const B=silueta([0,t,X-t,X,...dx.c],[0,t,Y-t,Y,...dy.c],(x,y)=>en(x,X)?!en(y,Y)&&!dy.par(y):!en(y,Y)||!dx.par(x))[0];
    pon('Suelo',B,[],PLANO(X,Y,0),[0,0,-1]);const f=pon('Frente',F,[],FRENTE(X,Y,t),[0,-1,0]);pon('Trasera',F,[],DETRAS(X,Y,t),[0,1,0]);pon('Lado izquierdo',S,[],IZQ(X,Y,t),[-1,0,0]);pon('Lado derecho',S,[],DER(X,Y,t),[1,0,0]);
    cruces(l,a,t,Math.min(hs,h-(e.tapa?t+.5:0)));
    if(e.tapa){const T=pon('Tapa',redondo(X,Y,3).map(([x,y])=>[x+X/2,y+Y/2]),[],PLANO(X,Y,Z),[0,0,3.4]);pon('Guía de la tapa',redondo(l-.8,a-.8,2).map(([x,y])=>[x+l/2,y+a/2]),[],PLANO(l,a,Z-t),[0,0,2.7]);graba(T,X-14,Y-14,X/2,Y/2)}
    else graba(f,X-4*t-8,h-10,X/2,t+h/2);
    return fin(X,Y,Z+(e.tapa?t:0));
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
    const f=pon('Frente',R(p,Z),[],(u,v,w)=>[u+mx-X/2,t-w-Y/2+hol,z0+v],[0,-1.3,0]);pon('Trasera',R(p,Z),[],(u,v,w)=>[X/2-mx-u,Y/2-t+w-hol,z0+v],[0,1.3,0]);
    pon('Lado izquierdo',R(q,Z),[],(u,v,w)=>[t-w-X/2+hol,Y/2-my-u,z0+v],[-1.3,0,0]);pon('Lado derecho',R(q,Z),[],(u,v,w)=>[X/2-t+w-hol,u+my-Y/2,z0+v],[1.3,0,0]);
    const suelo=(j,z,nom,d)=>{const w=l-2*j,k=a-2*j,c=A-g+.4-j+.0;return pon(nom,silueta([0,c,w-c,w],[0,c,k-c,k],(x,y)=>!((x<c||x>w-c)&&(y<c||y>k-c)))[0],[],PLANO(w,k,z),d)};
    suelo(.3,z0,'Suelo',[0,0,-.7]);
    // los separadores se acortan para no chocar con las esquinas solo si caen encima; el reparto normal cae lejos
    cruces(l-.6,a-.6,z0+t,Math.min(hs,h-(e.tapa?t+.5:0)));
    const T0=z0+Z;
    if(e.cols>1&&l/e.cols<ALA+FP+t||e.filas>1&&a/e.filas<ALA+FP+t)mal.push('Hay demasiados huecos: el primer separador choca con la esquina impresa. Quita alguno o agranda la caja.');
    if(e.tapa){const w=X+2*FP,k=Y+2*FP,T=pon('Tapa',redondo(w,k,3).map(([x,y])=>[x+w/2,y+k/2]),[],PLANO(w,k,T0),[0,0,3.4]);suelo(.7,T0-t,'Guía de la tapa',[0,0,2.7]);graba(T,w-14,k-14,w/2,k/2)}
    else graba(f,p-8,h-10,p/2,t+h/2);
    return fin(X+2*FP,Y+2*FP,T0+(e.tapa?t:0));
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
  if(e.modelo==='posavasos'){
    const d=e.lado,cont=e.forma==='cuadrado'?redondo(d,d,8):e.forma==='hexagono'?poligono(0,0,d/2,6,30):circulo(0,0,d/2,96);
    for(let i=0;i<e.copias;i++){const p=pon('Posavasos',cont,[],(u,v,z)=>[u,v,i*(t+.4)+z],[0,0,i*.9]);const k=e.forma==='cuadrado'?.8:.66;graba(p,d*k,d*k*.86,0,0)}
    return fin(d,d,e.copias*(t+.4));
  }
  // llavero
  const w=e.llargo,k=e.lancho,r=Math.min(k/2-.01,8),x0=-w/2+Math.max(5.5,k*.22);
  for(let i=0;i<e.copias;i++){const p=pon('Llavero',redondo(w,k,r),[circulo(x0,0,2.2,32)],(u,v,z)=>[u,v,i*(t+.4)+z],[0,0,i*.9]);const iz=x0+4.4,de=w/2-4;graba(p,de-iz,k-6,(iz+de)/2,0)}
  return fin(w,k,e.copias*(t+.4));

  function fin(X,Y,Z){return{piezas:P,impresas:D,fuera:[X,Y,Z],mal,letra:Math.max(0,...P.map(p=>p.letra||0)),conLetra:e.texto.trim().length>0}}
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
