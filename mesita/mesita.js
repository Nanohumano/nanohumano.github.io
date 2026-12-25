// Soporte para la mesita de noche: solo cálculos. Medidas en mm. x: ancho, y: fondo (+ atrás), z: alto. Usa caja.js y lampara.js
const CARG={iman:['Magnético',56,5.6],grande:['Redondo grande',100,10],otro:['Otro',60,7]};
const INC=17*Math.PI/180, FM=2.4; // inclinación del móvil y suelo
const redon=(x0,y0,x1,y1,r)=>[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]].flatMap(([x,y,g])=>Array.from({length:9},(_,i)=>{const a=(g+90*i/8)*Math.PI/180;return[x+r*Math.cos(a),y+r*Math.sin(a)]}));
function letrasEn(o,cs,z0,z1){const nv=cs.map((p,i)=>cs.filter((q,j)=>j!==i&&dentro(p[0],q)).length);cs.forEach((p,j)=>{if(nv[j]%2===0)prisma(o,p,cs.filter((q,i)=>nv[i]===nv[j]+1&&dentro(q[0],p)),z0,z1)})}
function mesita(e){
  const C=CARG[e.cargador],D=e.cargador==='otro'?e.cD:C[1],h=e.cargador==='otro'?e.cH:C[2],av=[],S=.02,g=6,H=e.alto,h2=e.holg,T=h+2.2; // T: grueso de la placa del móvil
  const pie=e.movil==='pie'||e.movil==='cargador',tumb=e.movil==='tumbado',con=e.movil==='cargador';
  const PW=pie?Math.max(76,con?D+12:0):tumb?Math.max(80,D+12):0,RW=e.reloj?50:0,t=con?T:5;
  const LW=e.llaves?e.llavesW:0,zonas=[PW,RW,LW].filter(x=>x),W=Math.max(e.gafas?172:0,zonas.reduce((a,b)=>a+b,0)+g*(zonas.length+1)),FG=e.gafas?46:0,FA=Math.max(pie?72:0,tumb?Math.max(D+14,84):0,RW?46:0,LW?70:0),DD=FA+FG+g*((FA?1:0)+(FG?1:0)+1);
  if(!zonas.length&&!e.gafas)return{vacia:true,av:['Elige al menos una zona.']};
  const X=W/2,Y=DD/2,ext=redon(-X,-Y,X,Y,10),huecos=[],caja=[],piezas=[],arte=[],ya=Y-g,yb=ya-FA; // zona de atrás: de yb a ya
  // reparto de las zonas de atrás; lo que sobra se da a las llaves
  let sob=W-zonas.reduce((a,b)=>a+b,0)-g*(zonas.length+1),x=-X+g;const LL=LW?LW+sob:0;if(!LW&&sob>0)x+=sob/2;
  let zM,zR,zL;if(PW){zM=[x,x+PW];x+=PW+g}if(RW){zR=[x,x+RW];x+=RW+g}if(LW){zL=[x,x+LL]}
  let ran=null;
  if(pie){ // hueco rectangular que se rellena con dos cuñas: entre ellas queda la ranura inclinada
    const x0=(zM[0]+zM[1])/2-PW/2-.0,x1=x0+PW,k=Math.tan(INC),gr=(t+2*h2)/Math.cos(INC),yf=ya-14-(H-FM)*k-gr,f=z=>yf+(z-FM)*k; // cara de delante de la placa, a la altura z
    huecos.push(rect(x0,yb,x1,ya));const lab=17;
    prismaX(caja,[[yb-S*5,FM-.05],[f(FM),FM-.05],[f(H-5),H-5],[f(H-5)-lab,H-5],[f(H-5)-lab,H],[yb-S*5,H]],[],x0-S*5,x1+S*5,0,1);
    prismaX(caja,[[f(FM)+gr,FM-.05],[ya+S*5,FM-.05],[ya+S*5,H],[f(H)+gr,H]],[],x0-S*5,x1+S*5,0,1);
    // la placa se imprime tumbada
    const p=[],pw=PW-6,L=con?Math.max(112,e.centro+D/2+8+22):e.placa,cy=con?(H-5-FM)/Math.cos(INC)+e.centro:0,LL2=con?Math.max(L,cy+D/2+7):L+18,co=redon(-pw/2,0,pw/2,LL2,8);co.splice(18,18);co.push([-pw/2,LL2-8],[-pw/2,0],[pw/2,0]);const cont=[[-pw/2,0],[pw/2,0],...redon(-pw/2,0,pw/2,LL2,8).slice(9,27)];
    if(con){const v=rect(-8,cy-D/2-9,8,cy-D/2+3),c=circulo(0,cy,D/2+h2+.1,90),fr=c.filter(q=>!(q[1]<cy&&Math.abs(q[0])<8)),i0=fr.findIndex((q,i)=>{const o=fr[(i+1)%fr.length];return q[1]<cy&&o[1]<cy&&q[0]<0&&o[0]>0}),r=[...fr.slice(i0+1),...fr.slice(0,i0+1)],yy=cy-Math.sqrt((D/2+h2+.1)**2-64);prisma(p,cont,[v],0,T-h);prisma(p,cont,[[[8,yy],...r,[-8,yy],[-8,cy-D/2-9],[8,cy-D/2-9]]],T-h-S,T)}
    else prisma(p,cont,[],0,t);
    ran={x:(x0+x1)/2,y:f(FM+t*Math.sin(INC))+h2/Math.cos(INC),k:INC};piezas.push({id:'placa',nombre:'Respaldo del móvil',m:p,pon:(u,v,w)=>{const c=Math.cos(INC),s=Math.sin(INC),q=t-w;return[ran.x+u,ran.y+v*s+q*c,FM+.03+t*s+v*c-q*s]},alto:LL2})}
  if(tumb){const cx=(zM[0]+zM[1])/2,cy=(ya+yb)/2;ran={cx,cy}}
  if(zR){const cx=(zR[0]+zR[1])/2,cy=ya-23;huecos.push(rect(cx-TALLO/2,cy-TALLO/2,cx+TALLO/2,cy+TALLO/2));const q=soporteReloj(H-FM-.6);piezas.push({id:'reloj',nombre:'Soporte del reloj',m:q,pon:(u,v,w)=>[cx-8+w,cy+u,FM+.62+v]})}
  if(zL)huecos.push(redon(zL[0],yb,zL[1],ya,7));
  if(e.gafas)huecos.push(redon(-X+g,-Y+g,X-g,-Y+g+FG,9));
  prisma(caja,redon(-X+.8,-Y+.8,X-.8,Y-.8,9.2),[],0,.8);prisma(caja,ext,[],.8-S,FM);
  if(tumb){ // el cargador va enrasado arriba y el cable sale por detrás
    const{cx,cy}=ran,zc=H-h-.2,R=D/2+h2+.2,w=4;if(zc<FM)av.push('Sube el alto: el cargador es muy grueso.');const zz=Math.max(zc,FM);prisma(caja,ext,huecos,FM-S,zz);
    const ci=circulo(cx,cy,R,90).filter(q=>!(q[1]>cy&&Math.abs(q[0]-cx)<w)),i0=ci.findIndex((q,i)=>{const o=ci[(i+1)%ci.length];return q[1]>cy&&o[1]>cy&&q[0]>cx&&o[0]<cx}),r=[...ci.slice(i0+1),...ci.slice(0,i0+1)],yy=cy+Math.sqrt(R*R-w*w); // de la izquierda de la ranura, dando la vuelta, a la derecha
    const E=ext.slice(),k=E.findIndex((q,i)=>{const o=E[(i+1)%E.length];return q[1]>0&&Math.abs(q[1]-Y)<1e-6&&Math.abs(o[1]-Y)<1e-6}),c=[...E.slice(k+1),...E.slice(0,k+1)];
    prisma(caja,[...c,[cx+w,Y],[cx+w,yy],...r.slice().reverse(),[cx-w,yy],[cx-w,Y]],huecos,zz-S,H)}
  else prisma(caja,ext,huecos,FM-S,H);
  // nombre en el fondo de la bandeja
  let letra=9;const sitio=zL?[(zL[0]+zL[1])/2,(yb+ya)/2,LL-10,FA-14]:e.gafas?[0,-Y+g+FG/2,W-2*g-20,FG-12]:null;
  if(sitio&&(e.icono!=='nada'||e.texto.trim())){const d=dibujo({icono:e.icono,texto:e.texto,letra:e.letra,propio:[]},sitio[2],sitio[3]);letra=d.letra||9;letrasEn(arte,d.cs.map(c=>c.map(([u,v])=>[u+sitio[0],v+sitio[1]])),FM-.2,FM+.8);if(letra<5)av.push('La letra sale muy pequeña: usa menos texto o una bandeja más grande.')}
  if(W>250||DD>250)av.push('Pasa de 250 mm. Comprueba que cabe en tu impresora.');
  const vol=t=>{let v=0;for(let i=0;i<t.length;i+=9){const[a,b,c,d,e,f,g,h,k]=t.slice(i,i+9);v+=a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g)}return Math.abs(v/6)},alt=pie?FM+piezas[0].alto*Math.cos(INC)+t*Math.sin(INC):e.reloj?H+78:H;
  return{base:caja,arte,piezas,W,D:DD,H,alto:Math.max(alt,e.reloj?H+78:0),av,con,cD:D,cH:h,ran,tumb,pie,t,gramos:(vol(caja)*.4+piezas.reduce((s,p)=>s+vol(p.m),0)*.55)*1.24e-3,centro:con?(H-5-FM)/Math.cos(INC)+e.centro:0}
}
