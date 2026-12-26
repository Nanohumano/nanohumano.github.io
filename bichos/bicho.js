// Bichos articulados: cada trozo lleva detrás una lengüeta con un ojal y delante un hueco con un pivote. Se imprime todo junto, montado y sin soportes.
// Medidas en mm a tamaño 1. El bicho mira hacia -x. Al ampliar, las holguras no crecen.
const BICHOS={gecko:'Gecko',serpiente:'Serpiente',arana:'Araña',pulpo:'Pulpo',dragon:'Dragón',ajolote:'Ajolote',cocodrilo:'Cocodrilo',tiburon:'Tiburón',oruga:'Oruga',ciempies:'Ciempiés',hormiga:'Hormiga',cucaracha:'Cucaracha',mariquita:'Mariquita',abeja:'Abeja',escorpion:'Escorpión',cangrejo:'Cangrejo',tortuga:'Tortuga',calamar:'Calamar',manta:'Manta',mero:'Mero',morena:'Morena',fredi:'Fredi'};
const TAMBI={n:1,g:1.35,x:1.7},LARGOS={gecko:[6,8,10],serpiente:[7,10,13],arana:[2,3,4],pulpo:[3,4,5],dragon:[7,9,11],ajolote:[5,7,8],cocodrilo:[7,9,11],tiburon:[4,5,7],oruga:[6,8,11],ciempies:[8,11,15],hormiga:[5,6,7],cucaracha:[5,6,8],mariquita:[3,4,5],abeja:[4,5,6],escorpion:[8,10,12],cangrejo:[1,2,3],tortuga:[1,2,3],calamar:[3,4,5],manta:[2,3,3],mero:[4,5,6],morena:[8,11,14],fredi:[4,5,7]};
function bichero(M){
const{Manifold:S,CrossSection:X}=M,PI=Math.PI,gr=PI/180;
return function bicho(e){
const K=TAMBI[e.tam]||1,H=.4/K,HZ=.5/K,HC=.9/Math.sqrt(K),lp=e.estilo==='lowpoly',TA=Math.tan(12*gr),NE=lp?8:44,zb=Math.round((e.zb||2.6)*K/.2)*.2/K;
const A0={r1:1.25,r0:2.15,ro:3.65,ht:3,cu:1.5},A1={r1:1.7,r0:2.8,ro:4.7,ht:3.8,cu:2.1},DE=j=>j.r0+1.7;
const un=a=>S.union(a),nube=p=>S.hull(p),basta=[];
const esf=(x,y,z,r,sx=1,sy=1,sz=1,n=NE)=>S.sphere(r,n).scale([sx,sy,sz]).translate([x,y,z]);
const junta=(...a)=>S.hull(a);// envuelve varias formas
const inter=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i],t=(x-a)/(c-a),s=lp?t:t*t*(3-2*t);return b+(d-b)*s}return P.at(-1)[1]};
// sección en forma de huevo con la barriga plana
const sec=(w,h,ex)=>{const n=lp?7:30,o=[],a0=.16*PI,s0=Math.sin(a0),z0=h*.34;for(let i=0;i<=n;i++){const a=-a0+(PI+2*a0)*i/n,c=Math.cos(a),s=Math.sin(a),y=w/2*Math.sign(c)*Math.abs(c)**(2/ex),z=s>0?z0+(h-z0)*s**(2/ex):z0-z0*(Math.abs(s)/s0)**(2/ex);o.push([y,Math.max(0,z)])}o.push([0,0],[0,h]);return o};
// trozo en cuña por delante y por detrás, con los cantos matados
const trozo=(xa,xb,W,A,o={})=>{const m=o.m??(lp?1:4),p=[],b=o.b??1.4,ex=o.ex||2.35,ta=o.ta??TA,del=o.del??1,det=o.det??1,xs=[[xa,.86,-1*del],[xa+b*.4,.955,-1*del]];for(let i=0;i<=m;i++)xs.push([xa+b+(xb-xa-2*b)*i/m,1,i/m<.5?-del:det]);xs.push([xb-b*.4,.955,det],[xb,.86,det]);
  for(const[x,k,d]of xs)for(const[y,z]of sec(W(x)*k,A(x)*(1-(1-k)*.9),ex))p.push([x-d*Math.abs(y)*ta,y,z]);return nube(p)};
const cil=(h,a,b,z=0,n=30)=>S.cylinder(h,a,b,n).translate([0,0,z]);
const pivote=(j,g,top)=>un([cil(.5,j.r0+(g||-.35),j.r0+g),cil(.4+g*.42,j.r0+g,j.r0+g,.499),cil(j.r0-j.r1,j.r0+g,j.r1+g,.898+g*.42),cil(top,j.r1+g,j.r1+g)]);
const lengueta=(j,l)=>{const c=.4,pl=(q,z,h)=>S.cube([l,2*(j.cu-q),h]).translate([-l,-j.cu+q,z]);return un([cil(c,j.ro-.35,j.ro),cil(j.ht-c,j.ro,j.ro,c-.001),pl(.3,0,c),pl(0,c-.001,j.ht-c)]).subtract(pivote(j,H,j.ht+1).translate([0,0,-.002]))};
const hueco=j=>{const r=j.ro+H,h=j.ht+HZ;return un([cil(h+1,r,r,-1,36),S.cube([30,2*r,h+1]).translate([-30,-r,-1])]).subtract(pivote(j,0,h+3))};
const pon=(m,x,y=0,g=0)=>m.rotate([0,0,g]).translate([x,y,0]);
// ---- piezas: {cu cuerpo, de[] detalles, oj[] ojos, bri[] brillos, j [x,y] articulación con la anterior, p padre}
const Z=[];
const pieza=(cu,o={})=>{Z.push({cu,de:[],oj:[],j:null,p:-1,...o});return Z.length-1};
// cadena de trozos desde el punto (x0,y0), en la dirección g (grados)
function cadena(padre,x0,y0,g,n,P,W,A,js,o={}){
  let x=0,p=padre;const ids=[],Lf=o.fin||16;
  // la lengüeta del padre
  Z[padre].len=(Z[padre].len||[]);if(o.brazo===undefined&&x0===0){const c=-DE(js(0))-HC,l=Math.hypot(1,TA);for(const t of[TA,-TA])Z[padre].cu=Z[padre].cu.trimByPlane([-1/l,-t/l,0],-c/l)}const j0=js(0);Z[padre].len.push(pon(lengueta(j0,DE(j0)+HC+2.2),x0,y0,g));
  for(let i=0;i<n;i++){const j=js(i),ult=i===n-1,j2=ult?null:js(i+1),L=ult?Lf:P(i),xa=x-DE(j),xb=ult?x+Lf:x+L-DE(j2)-HC,w=q=>W(q),a=q=>A(q);
    let c=ult&&!o.romo?(()=>{const f=trozo(xa,x+j.ro+H+2.6,w,a,{det:0}),r=o.punta??1.6;return un([f,junta(trozo(x+2,x+j.ro+H+2.6,w,a,{det:0,del:0}),esf(x+Lf-r,0,r*.8,r))])})():trozo(xa,xb,w,a,ult?{...o.t,det:0}:o.t);
    const q={cu:c,x0:x,xa,xb,w:W(x),i,n,ult,med:(xa+xb)/2,de:[],oj:[],extra:[]};o.cada?.(q);
    if(q.letra&&e.trazos){const cs=e.trazos(q.letra);if(cs.length){let b=[1e9,1e9,-1e9,-1e9];for(const c of cs)for(const[u,v]of c)b=[Math.min(b[0],u),Math.min(b[1],v),Math.max(b[2],u),Math.max(b[3],v)];const Lx=xb-xa-2.6,k=Math.min(9.5,Lx/(b[2]-b[0])),al=A(q.med);
      q.de.push(new X(cs.map(c=>c.map(([u,v])=>[(u-(b[0]+b[2])/2)*k+q.med,(v-(k===9.5?.5:(b[1]+b[3])/2))*k]).reverse())).extrude(al).translate([0,0,al-4.5]).intersect(trozo(xa-.3,xb+.3,z=>w(z)+1.3,z=>a(z)+.8,o.t)))}}
    else if(e.dibujo==='rayas'&&!o.sin){const z=q.cu.intersect(S.cube([q.brazo?2.4:3.4,99,99]).translate([(ult?x+3:q.med)-(q.brazo?1.2:1.7),-49.5,zb+.6]));if(!z.isEmpty())q.de.push(z)}
    else if(e.dibujo==='manchas'&&!o.sin){const al=a(q.med),ww=w(q.med),m=ult?x+4:q.med,k=Math.min(1,ww/20),z=q.cu.intersect(un([esf(m+(i%2?1.6:-1.4),(i%2?1:-1)*ww*.2,al,3.3*k),esf(m+(i%2?-2.4:2.2),(i%2?-1:1)*ww*.3,al*.86,2.3*k)]).trimByPlane([0,0,1],zb+.6));if(!z.isEmpty())q.de.push(z)}
    let m=un([q.cu,...q.extra]);m=m.subtract(hueco(j).translate([x,0,0]));if(!ult)m=m.add(lengueta(j2,DE(j2)+HC+1.6).translate([x+L,0,0]));if(q.fuera)m=m.subtract(q.fuera);
    const lim=hueco(j).translate([x,0,0]);
    const T=z=>pon(z,x0,y0,g),c_=Math.cos(g*gr),s_=Math.sin(g*gr);p=pieza(T(m),{p,j:[x0+x*c_,y0+x*s_],de:q.de.map(z=>T(z.subtract(lim))),oj:q.oj.map(T),bri:q.br&&q.br.map(T),brazo:o.brazo});ids.push(p);x+=L}
  return ids}
const suelo=(x,y,r,f=.72)=>esf(x,y,r*f,r);
// pata: cadera, rodilla, tobillo y dedos
const pata=(P,r,dedos,o={})=>{const b=P.map(([x,y],i)=>suelo(x,y,r[i])),v=[];for(let i=1;i<b.length;i++)v.push(junta(b[i-1],b[i]));const[tx,ty]=P.at(-1);for(const[a,l,q]of dedos)v.push(junta(suelo(tx,ty,o.t||1.6),suelo(tx+l*.8*Math.cos(a*gr),ty+l*.8*Math.sin(a*gr),o.d||1.35)),suelo(tx+l*Math.cos(a*gr),ty+l*Math.sin(a*gr),q||1.9));return un(v)};
const espejo=m=>m.mirror([0,1,0]),dos=m=>un([m,espejo(m)]);
// ojo negro con brillo; q = piel, para que el ojo quede encajado y no flote
function ojo(z,x,y,h,r,o={}){for(const s of[1,-1]){const c=esf(x,s*y,h,r,1,1,1,lp?10:28);z.oj.push(c);const v=o.v||[-.55,.35,.75],l=Math.hypot(...v),b=esf(x+v[0]/l*r*.88,s*(y+v[1]/l*r*.88),h+v[2]/l*r*.88,r*.3,1,1,1,20);z.bri=(z.bri||[]).concat(b)}}
const boca=(c,x1,z,o={})=>{const m=c.boundingBox().max[1],f=o.f||.9,g=o.g||.9,U=[...Array(25)].map((_,i)=>-1.05+i*2.1/24),L=U.map(u=>[u*m,z+(o.sube||0)*u*u]),sub=new X([[...L,...L.slice().reverse().map(([y,q])=>[y,q+g])]],'NonZero').extrude(200).rotate([90,0,90]).translate([x1-200,0,0]);return c.subtract(c.intersect(sub).subtract(c.translate([-x1,0,0]).scale([f,f,1]).translate([x1,0,0])))};
const pua=(x,a,h,z,t=1.1,inc=.45)=>nube([[x-a,-t,z],[x-a,t,z],[x+a,-t,z],[x+a,t,z],[x+a*inc-.25,-.35,z+h],[x+a*inc-.25,.35,z+h],[x+a*inc+.25,-.35,z+h],[x+a*inc+.25,.35,z+h]]);
const placa=(pts,z,h,t=.5)=>{const c=new X([pts],'NonZero');return c.extrude(h).translate([0,0,z])};
const nL=(LARGOS[e.animal]||[5,7,9])[{corto:0,medio:1,largo:2}[e.largo]??1],j1=()=>A1,mixto=(n,c)=>i=>i<n-c?A1:A0;
const cola=n=>i=>i>=n?A0:A1;
const cuello=(w,h,x0,ex)=>trozo(x0,-DE(A1)-HC,()=>w,()=>h,{del:0,ex});
const con=(P)=>x=>inter(P,x);
const anilla=q=>{if(e.argolla&&q.ult){const x=q.x0+(q.fin||16)+2.2;q.extra.push(junta(cil(.4,3.9,4.3),cil(2.6,4.3,4.3,.4)).translate([x,0,0]));q.fuera=cil(8,2.1,2.1,-1).translate([x,0,0])}};
const anilla2=(q,x)=>{if(e.argolla&&q.ult){const X_=q.x0+x-4,y=-9.5;q.extra.push(junta(cil(3,3.9,3.9).translate([X_-6,y,0]),cil(3,3,3).translate([X_-6,-4,0])));q.fuera=cil(8,1.9,1.9,-1).translate([X_-6,y-.4,0])}};
// brazo con pinza
const brazos=(p,x,y,g,n,s,k)=>cadena(p,x,y,g,n,()=>11.8,()=>13,()=>8.6,()=>A0,{fin:34,brazo:9,cada:q=>{if(!q.ult)return;const m=(a,b,c,r)=>esf(q.x0+a*k,s*b*k,c,r*k);q.cu=un([trozo(q.xa,q.x0+8.5,()=>13,()=>8.6,{det:0}),junta(m(6,0,4,5.2),m(14,0,4.8,7.4)),junta(m(17,-3.6,4.4,4.2),m(25,-6,3.6,3.2)),junta(m(25,-6,3.6,3.2),m(32,-2.2,2.4,1.4)),junta(m(17,4,4,3.8),m(24,6.2,3.2,2.7)),junta(m(24,6.2,3.2,2.7),m(29.5,3,2.2,1.3))]).trimByPlane([0,0,1],0).trimByPlane([1,0,0],q.x0-20)}});
const pez=(n,P,W,Al,cola_,cr)=>cadena(0,0,0,0,n,()=>P,W,Al,j1,{fin:15,punta:3,cada:q=>{q.fin=15;const al=Al(q.med),a=q.xa+1.8,b=q.xb-1.8,lam=(p,t)=>nube(p.flatMap(([x,z,g])=>[[x,-(g??t),Math.max(0,z)],[x,g??t,Math.max(0,z)]]));
  if(!q.ult)q.de.push(lam([[a,al-2.4,1.5],[b,al-2.4,1.5],[a+2.2,al+cr*(q.i?.8:.55),.6],[b-.4,al+cr*(q.i===n-2?.55:.85),.6]]));
  if(q.i===0)q.de.push(dos(junta(suelo(q.med-2,W(q.med)*.34,2.2),suelo(q.med+2.5,W(q.med)*.34,2.2),suelo(q.med+9,W(q.med)*.5+8,1.6),suelo(q.med+4,W(q.med)*.5+9,1.5))));
  if(q.ult){const x=q.x0;q.cu=q.cu.add(lam([[x+4,0,2.6],[x+4,al-2,2.2],[x+15,0,1.8],[x+15,9,1.6]]));if(cola_==='abanico')q.de.push(lam([[x+12,0,1.6],[x+12,9,1.5],[x+21,0,1.3],[x+22,17,.7],[x+27,3,1],[x+27,13,.7]]));else q.de.push(lam([[x+12,0,1.6],[x+12,9,1.5],[x+18,0,1.4],[x+18,11,1.1]]),lam([[x+14,7,1.3],[x+18,8,1.2],[x+29,23,.5],[x+27.4,23.4,.5]]),lam([[x+14,0,1.6],[x+18,5,1.3],[x+29,0,.9],[x+27,2,.8]]))}
  if(e.argolla&&q.i===Math.min(1,n-2)){q.extra.push(S.cylinder(3,3.6,3.6,28).rotate([90,0,0]).translate([q.med,1.5,al+1.6]));q.fuera=S.cylinder(30,1.7,1.7,20).rotate([90,0,0]).translate([q.med,15,al+2.3]);q.de=q.de.map(m=>m.subtract(q.fuera))}}});
const A={
gecko(){const n=nL,P=i=>i<n-3?13:11.5,L=13*(n-3)+34;
  const h={de:[],oj:[]},c=un([junta(esf(-14,5.6,5.2,6.4,1.1,1,.95),esf(-14,-5.6,5.2,6.4,1.1,1,.95),esf(-25,3,4.2,4.6),esf(-25,-3,4.2,4.6),esf(-9,0,4.6,5.6,1,1.25,1)),cuello(16,9.5,-14),...[1,-1].map(s=>esf(-15.5,s*6.4,9.2,4.7))]);ojo(h,-16.3,7.6,9.9,4);
  h.cu=boca(c,-13,3.6,{sube:1.6}).subtract(un([1,-1].map(s=>esf(-29,s*2,6.6,.75,1,1,1,10))));pieza(h.cu,h);
  const W=con([[-5,16],[8,20],[13*(n-4)*.6,22],[13*(n-3),16.5],[L-22,13],[L,12]]),Al=con([[-5,9.8],[13,12],[13*(n-3),10],[L-18,8],[L,7.4]]),dd=[[-70,6.2],[-35,6.8],[0,7],[35,6.8],[70,6.2]].reverse();
  const pd=pata([[0,7],[-2.5,17],[-10,21]],[3.4,2.8,2.1],dd.map(([a,l])=>[a+128,l])),pt=pata([[0,7],[4,17.5],[12.5,20]],[3.4,2.8,2.1],dd.map(([a,l])=>[a+48,l]));
  cadena(0,0,0,0,n,P,W,Al,cola(n-3),{fin:26,cada:q=>{q.fin=26;if(q.i===0)q.extra.push(dos(pd.translate([q.med,0,0])));if(q.i===n-4)q.extra.push(dos(pt.translate([q.med,0,0])));if(e.dibujo&&!q.ult)q.motas=1;anilla(q)}})},
serpiente(){const N=[...(e.texto||'').trim()].slice(0,12),n=N.length?Math.max(6,N.length+2):nL,P=()=>14,L=14*(n-1)+26;
  const h={de:[],oj:[]};h.cu=un([junta(esf(-15,6,5,5.8,1.2,1,.95),esf(-15,-6,5,5.8,1.2,1,.95),esf(-27,2.6,4,4.2),esf(-27,-2.6,4,4.2),esf(-8,0,5,6)),cuello(16.5,10.5,-12)]);ojo(h,-20,6.6,7.6,3.1,{v:[-.4,.6,.7]});
  h.cu=boca(h.cu,-14,3.1,{sube:1.2}).subtract(un([1,-1].map(s=>esf(-31,s*1.7,5.8,.7,1,1,1,10))));h.le=placa([[-28,1.5],[-37,1.3],[-42,4.2],[-43,3],[-39.4,0],[-43,-3],[-42,-4.2],[-37,-1.3],[-28,-1.5]],0,1.6);pieza(h.cu,h);
  const W=con([[-5,17],[14,20],[L*.55,20],[L-40,16.5],[L,14.8]]),Al=con([[-5,10.8],[14,12.2],[L*.6,12],[L-26,10],[L,9]]);
  cadena(0,0,0,0,n,P,W,Al,j1,{fin:30,cada:q=>{q.fin=30;const l=N[q.i-(n-N.length>1?1:0)];if(l&&l!==' ')q.letra=l;anilla(q)}})},
cocodrilo(){const n=nL,P=i=>i<n-3?13.5:12,L=13.5*(n-3)+36;
  const h={de:[],oj:[]};h.cu=un([junta(esf(-13,7,5,6.6),esf(-13,-7,5,6.6),esf(-9,0,5,6.5)),junta(esf(-15,6.5,4.2,6),esf(-15,-6.5,4.2,6),esf(-38,3.6,3.6,4.4),esf(-38,-3.6,3.6,4.4)),cuello(17,10.5,-13),...[1,-1].flatMap(s=>[junta(esf(-15,s*5.4,9.6,3.9),esf(-10,s*5,7,3.4)),esf(-39.5,s*2.7,7,1.9)])]);ojo(h,-16.3,6.6,10.6,3.2);
  h.de.push(dos(un([0,1,2,3].map(i=>{const x=-37+i*5,y=7.6+i*1.2;return S.cylinder(3.6,1.6,.35,lp?5:14).rotate([-6,0,0]).translate([x,y,zb+.2])}))));pieza(h.cu,h);
  const W=con([[-5,18],[10,24],[13.5*(n-3)*.5,26],[13.5*(n-3),19],[L-24,14],[L,12.5]]),Al=con([[-5,10.5],[13,11.5],[13.5*(n-3),10],[L-24,8.6],[L,7.6]]);
  const D=[[-40,5.4],[0,6],[40,5.4]],pd=pata([[0,8],[-.5,16.5],[-2.5,20.5]],[3.8,3.2,2.6],D.map(([a,l])=>[a+128,l,1.6])),pt=pata([[0,8],[3.5,17.5],[1,20.5]],[4.2,3.5,2.6],D.map(([a,l])=>[a+120,l,1.6]));
  cadena(0,0,0,0,n,P,W,Al,cola(n-2),{fin:30,cada:q=>{q.fin=30;const al=Al(q.med);if(q.i===0)q.extra.push(dos(pd.translate([q.med,0,0])));if(q.i===n-4)q.extra.push(dos(pt.translate([q.med,0,0])));if(q.i<n-2)q.de.push(dos(pua(q.med,3.1,3.6,al-1.7,1.3).translate([0,3.8,0])));else q.de.push(pua(q.ult?q.x0+3:q.med,3,4,al-1.4,1.2));anilla(q)}})},
dragon(){const n=nL,P=i=>i<n-3?13:12,L=13*(n-3)+34;
  const h={de:[],oj:[]};h.cu=un([junta(esf(-13,5.6,6,6.4),esf(-13,-5.6,6,6.4),esf(-9,0,5.4,6.2)),junta(esf(-15,4.6,5.2,5.6),esf(-15,-4.6,5.2,5.6),esf(-28,3.4,4,4.4),esf(-28,-3.4,4,4.4)),cuello(16,10.5,-13),...[1,-1].flatMap(s=>[esf(-30,s*3,6.8,2.1),junta(esf(-20,s*5.4,10.4,1.7),esf(-10.5,s*7,11.2,2.2))])]).subtract(un([1,-1].map(s=>esf(-31.6,s*3.3,7.4,.85,1,1,1,10))));ojo(h,-16.6,8,8.2,3.3,{v:[-.5,.7,.45]});
  h.de.push(dos(un([junta(esf(-11,4.6,10,2.3),esf(-5.5,6.2,14.4,1.6)),junta(esf(-5.5,6.2,14.4,1.6),esf(-2,7,19.6,.6))])),pua(-13,2.4,3.6,10.8,1,.6));pieza(h.cu,h);
  const W=con([[-5,16.5],[10,20.5],[13*(n-3)*.5,22],[13*(n-3),17],[L-22,13.4],[L,12]]),Al=con([[-5,10.5],[13,13],[13*(n-3),11],[L-22,8.8],[L,7.6]]);
  const D=[[-38,5.6],[0,6.4],[38,5.6]],pd=pata([[0,7],[-2.5,15],[-8,17.5]],[3.6,3,2.3],D.map(([a,l])=>[a+150,l,1.5])),pt=pata([[0,7],[4,16],[2,20]],[4,3.3,2.4],D.map(([a,l])=>[a+110,l,1.5]));
  const ala=[[-2.6,5],[-3.4,16],[-7,32],[-3,46],[3,40],[8,45],[9.5,34],[16,36],[13.5,25],[19,24],[10,13],[2.6,8],[2.6,5]].map(([x,y])=>[x,y]);
  cadena(0,0,0,0,n,P,W,Al,cola(n-2),{fin:24,punta:1.8,cada:q=>{q.fin=24;const al=Al(q.med);if(q.i===0)q.extra.push(dos(pd.translate([q.med,0,0])));if(q.i===n-4)q.extra.push(dos(pt.translate([q.med,0,0])));
    if(q.i===(n<9?1:2)){const a=placa(ala.slice().reverse(),0,2),v=[[-7,31.5],[-2.6,45],[8,44],[15.4,35.4]].map(([x,y])=>junta(esf(-1,14,1.8,1.5),esf(x*.97,y*.97,1.6,1)));q.extra.push(dos(junta(esf(0,6,2.6,3),esf(-1,14,1.9,1.9)).add(un(v)).translate([q.med,0,0])));q.de.push(dos(a.subtract(un(v)).translate([q.med,0,0])))}
    q.de.push(pua(q.ult?q.x0+2.5:q.med-.4,q.i<n-2?3.6:2.6,q.i<n-2?6:4,al-1.5,1.2,1));
    if(q.ult&&!e.argolla)q.de.push(placa([[q.x0+21,0],[q.x0+20,-6.5],[q.x0+34,0],[q.x0+20,6.5]],0,2.6));anilla(q)}})},
ajolote(){const n=nL,P=i=>i<2?13:12,L=26+12*(n-3)+28;
  const h={de:[],oj:[]};h.cu=un([junta(esf(-15,8,5.6,7.6,1.1,1,.95),esf(-15,-8,5.6,7.6,1.1,1,.95),esf(-23,5,4.8,6),esf(-23,-5,4.8,6),esf(-9,0,5.4,6.4)),cuello(16.5,10.5,-13)]);ojo(h,-19.5,11.2,8.4,2.6,{v:[-.6,.5,.7]});
  const R=(a,l)=>{const t=[],f=q=>[-11+(11+q)*Math.cos(a*gr),(11+q)*Math.sin(a*gr)];const p0=f(0),p1=f(l);t.push(junta(suelo(p0[0],p0[1],2.5),suelo(p1[0],p1[1],1.7)));for(let i=0;i<3;i++)for(const s of[1,-1]){const b=f(4+i*(l-5)/2.4),g=(a+s*48)*gr,m=4.6-i*.7;t.push(junta(suelo(b[0],b[1],1.3),suelo(b[0]+m*Math.cos(g),b[1]+m*Math.sin(g),1.25)))}return un(t)};
  h.cu=boca(h.cu,-15,4.2,{sube:2,g:1});h.de.push(dos(un([R(128,14),R(101,17),R(74,16)])));pieza(h.cu,h);
  const W=con([[-5,17],[10,20],[26,20],[38,16],[L-24,13],[L,12]]),Al=con([[-5,10.5],[13,12],[30,11],[L-24,9],[L,8]]),D=[[-50,4.6],[-17,5.4],[17,5.4],[50,4.6]],pd=pata([[0,7],[1,14],[-1,19]],[3.3,2.8,2.1],D.map(([a,l])=>[a+115,l,1.4])),pt=pata([[0,7],[2,14],[5,18]],[3.3,2.8,2.1],D.map(([a,l])=>[a+65,l,1.4]));
  cadena(0,0,0,0,n,P,W,Al,cola(3),{fin:26,cada:q=>{q.fin=26;const al=Al(q.med);if(q.i===1)q.extra.push(dos(pd.translate([q.med,0,0])));if(q.i===2)q.extra.push(dos(pt.translate([q.med,0,0])));if(q.i>2){const a=q.xa+1.6,b=q.ult?q.x0+20:q.xb-1.6,z=al-1.4,t=q.ult?1.5:4+Math.min(2,q.i-3);q.de.push(nube([1,-1].flatMap(s=>[[a,s*1.2,z],[b,s*1.2,q.ult?3:z],[a+1.2,s*.5,z+(q.ult?5.5:t)],[q.ult?q.x0+9:b-1.2,s*.5,z+(q.ult?3.5:t)]])))}anilla(q)}})},
tiburon(){const n=nL,P=()=>14,L=14*(n-1)+20;
  const h={de:[],oj:[]};h.cu=un([junta(esf(-12,5,7,7.4,1.1,1,1),esf(-12,-5,7,7.4,1.1,1,1),esf(-34,0,5.6,3.6),esf(-24,4,4.6,5),esf(-24,-4,4.6,5)),cuello(21,14.5,-14)]);ojo(h,-20.5,8.2,8,2.5,{v:[-.4,.75,.5]});
  h.cu=h.cu.subtract(dos(un([0,1,2].map(i=>S.cube([.8,4,6.5]).rotate([0,14,0]).translate([-13.4+i*2.3,10.9,4.6])))));h.cu=boca(h.cu,-20,3.4,{sube:1.4});pieza(h.cu,h);
  const W=con([[-5,22],[10,24.5],[L*.45,22],[L-28,16],[L,14.5]]),Al=con([[-5,14.8],[12,17],[L*.5,15],[L-26,10.5],[L,8.6]]),al2=[[-4,8],[4,8],[13,29],[11,30.5],[6.5,27]];
  cadena(0,0,0,0,n,P,W,Al,j1,{fin:16,romo:0,punta:3,cada:q=>{q.fin=16;const al=Al(q.med),al_=(pts,t)=>nube(pts.flatMap(([x,z,g])=>[[x,-(g??t),z],[x,g??t,z]]));
    if(q.i===0)q.extra.push(dos(junta(suelo(q.med-2.5,8,2.4),suelo(q.med+2.5,8,2.2),suelo(q.med+9,27,1.5),suelo(q.med+5.5,24,1.6))));
    if(q.i===1)q.extra.push(al_([[q.med-5,al-2,1.5],[q.med+4.6,al-2,1.2],[q.med+3.6,al+11,.6],[q.med+5.6,al+11,.5],[q.med-.6,al+7,.9]]));
    if(q.i===n-2&&n>4)q.extra.push(dos(junta(suelo(q.med-2,5,2),suelo(q.med+2,5,1.8),suelo(q.med+5,14.5,1.3))));
    if(q.ult)q.extra.push(al_([[q.x0+5,2,1.8],[q.x0+16,0,1.6],[q.x0+17,3,1.4],[q.x0+20,14,.8],[q.x0+17,12,.9]]),al_([[q.x0+17,12,.9],[q.x0+20,14,.8],[q.x0+27,24,.5],[q.x0+25,24,.5]]),junta(suelo(q.x0+13,0,2.2),suelo(q.x0+21,9,1.3)),junta(suelo(q.x0+13,0,2.2),suelo(q.x0+21,-9,1.3)));
    if(e.argolla&&q.i===1)q.fuera=S.cylinder(30,1.6,1.6,20).rotate([90,0,0]).translate([q.med+1.4,15,al+3.6])}})},
oruga(){const n=nL,P=()=>13.5;const h={de:[],oj:[]};h.cu=un([esf(-14.5,0,7.3,11.6,1,1.04,.94),cuello(17,12,-12)]).trimByPlane([0,0,1],0);ojo(h,-21.6,5.4,10.4,3.7,{v:[-.7,.25,.65]});
  h.de.push(dos(un([junta(suelo(-22,4,1.9),suelo(-29,7,1.5)),junta(suelo(-29,7,1.5),suelo(-34,12,1.4)),suelo(-34.6,12.8,3)])));h.cu=boca(h.cu,-19,4.4,{sube:4,g:1.1,f:.86});pieza(h.cu,h);
  const W=()=>20,Al=()=>14;cadena(0,0,0,0,n,P,W,Al,j1,{romo:1,fin:9.5,t:{ex:2.05,b:2.4},cada:q=>{q.fin=9.5;q.xb=q.ult?q.x0+9.5:q.xb;const x=(q.xa+q.xb)/2;q.extra.push(dos(junta(suelo(x,7,2.6),suelo(x,13,2.1))));q.de.push(dos(junta(suelo(x,14.6,2.7),suelo(x-1.8,16,2.3))));anilla(q)}})},
pulpo(){const n=nL,R=19.5,a=R+DE(A0)+HC;const h={de:[],oj:[]};const oc=S.cylinder(60,R/Math.cos(22.5*gr),R/Math.cos(22.5*gr),8).translate([0,0,0]).rotate([0,0,0]);
  h.cu=un([esf(0,0,4,20.6,1,1,.5),esf(3,0,18,17.5,1.04,1,1),]).trimByPlane([0,0,1],0).intersect(oc);h.cu=un([h.cu,junta(cil(6,R*.9,R*.93),esf(2,0,14,16)).intersect(oc)]);ojo(h,-12.6,7.4,18.6,4.3,{v:[-.75,.3,.6]});
  h.cu=h.cu.subtract(S.cylinder(4,3.2,3.2,24).subtract(S.cylinder(6,2.1,2.1,24).translate([0,0,-1])).intersect(S.cube([8,8,8]).translate([-8,-4,-2])).rotate([0,90,0]).translate([-19,0,16.6]));pieza(h.cu,h);
  const W=con([[-4,13],[10,12.6],[11.5*(n-1),11.8],[11.5*n+10,11.6]]),Al=con([[-4,9],[11.5*(n-1),7.4],[11.5*n+10,7]]);
  for(let k=0;k<8;k++){const g=22.5+45*k;cadena(0,a*Math.cos(g*gr),a*Math.sin(g*gr),g,n,()=>11.5,W,Al,()=>A0,{fin:20,brazo:k,punta:2,cada:q=>{q.fin=20;if(k===0)anilla(q)}})}},
arana(){const n=nL,R=20.5,a=R+DE(A0)+HC,h={de:[],oj:[]};const po=[];
  const G=[41,74,107,140];const plano=g=>(m,r)=>m.trimByPlane([-Math.cos(g*gr),-Math.sin(g*gr),0],-r);
  let c=un([junta(esf(0,0,5,20,1.1,1.1,.45),esf(-4,0,7,14,1,1,.85)),junta(esf(-16,6,6,6),esf(-16,-6,6,6),esf(-6,0,8,9))]).trimByPlane([0,0,1],0);for(const g of G)for(const s of[1,-1])c=plano(s*g)(c,R);c=plano(0)(c,R-1);c=un([c,trozo(4,R-1,()=>19,()=>11.5,{del:0})]);h.cu=c;
  ojo(h,-18.4,5.2,11,4.2,{v:[-.75,.2,.6]});for(const s of[1,-1])h.oj.push(esf(-13.6,s*3.2,lp?14.6:15.9,lp?2:1.7),esf(-13.4,s*10,lp?11.4:12.6,lp?2.2:1.9));
  h.de.push(dos(junta(suelo(-20,3.6,2.4),suelo(-26,3.2,1.6))));pieza(h.cu,h);
  const xa=R-1+DE(A1)+HC;cadena(0,xa,0,0,1,()=>14,con([[-5,19],[4,26]]),con([[-5,11],[4,16]]),j1,{romo:1,sin:1,fin:12,t:{},cada:q=>{q.cu=un([trozo(q.xa,q.x0+8,con([[-5,19],[6,24]]),con([[-5,11],[6,15]]),{det:0}),junta(esf(14,0,9.5,13.5,1.15,1.1,.95),esf(6,0,7,9.5)).trimByPlane([0,0,1],0)]).trimByPlane([1,0,0],-30);const cz=un([0,1,2].map(i=>esf(7+i*7.6,0,20.6-Math.abs(i-.9)*1.1,3.1-.5*i,.9,1.25,.7)));q.de.push(cz);if(e.argolla){q.extra.push(junta(cil(3,4.3,4.3).translate([32.5,0,0]),cil(3,4.3,4.3).translate([26,0,0])));q.fuera=cil(8,2.1,2.1,-1).translate([33,0,0])}}});
  for(const s of[1,-1])for(const g of G){const W=x=>{const i=Math.max(0,Math.min(n-1,Math.floor((x+4)/12.5))),t=(x-i*12.5+4)/12;return 12.4-Math.max(0,Math.min(1,t))*2.6},Al=con([[-4,8.6],[12.5*(n-1),7.4],[12.5*n+10,7]]);cadena(0,a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,n,()=>12.5,W,Al,()=>A0,{fin:22,brazo:g,punta:1.7,t:{m:4}})}},
hormiga(){const n=nL,h={de:[],oj:[]};h.cu=un([junta(esf(-13,5,6.4,7.6,1.1,1,.95),esf(-13,-5,6.4,7.6,1.1,1,.95),esf(-21,2.5,5.4,5.4),esf(-21,-2.5,5.4,5.4)),cuello(15.5,10,-12)]);h.cu=boca(h.cu,-20,4,{sube:.6});ojo(h,-17.5,lp?8:9.6,lp?8.6:9.4,3.6,{v:[-.6,.55,.6]});
  h.de.push(dos(un([junta(suelo(-24,3.4,2.2),suelo(-30,5.4,1.8)),junta(suelo(-30,5.4,1.8),suelo(-32.5,1.7,1))])),dos(un([junta(suelo(-17.5,6.5,2.2),suelo(-24,17,1.7)),junta(suelo(-24,17,1.7),suelo(-34,22,1.5)),suelo(-34.5,22.2,2.1)])));pieza(h.cu,h);
  const T=3,L=x=>x<T*12.5+6,g0=T*12.5+12,g1=g0+13*(n-T-2)+20,W=x=>L(x)?inter([[-5,15.5],[12,17.5],[32,15],[44,14.6]],x):inter([[g0-8,16],[g0+4,25],[g0+12,27],[g1-10,22],[g1,12]],x),Al=x=>L(x)?inter([[-5,9.8],[12,12],[36,10]],x):inter([[g0-8,11],[g0+8,18],[g1-10,15],[g1,8]],x),
  pat=(d,l)=>dos(un([junta(suelo(0,6,2.6),suelo(d*.35,14,2.3)),junta(suelo(d*.35,14,2.3),suelo(d*.9,l-7,1.9)),junta(suelo(d*.9,l-7,1.9),suelo(d*1.25,l,1.7))]));
  cadena(0,0,0,0,n,()=>12.8,W,Al,j1,{fin:22,punta:3.4,cada:q=>{q.fin=22;if(q.i<T)q.extra.push(pat([-13,2,15][q.i],[25,27,29][q.i]).translate([q.med,0,0]));anilla(q)}})},
cucaracha(){const n=nL,h={de:[],oj:[]},L=13*(n-1)+18;h.cu=un([junta(esf(-15,0,5.4,7.4,1.05,1.1,.86),esf(-19,3,4.6,5),esf(-19,-3,4.6,5)),cuello(24,10,-9.5),junta(esf(-8.5,8,5.6,5,.8,1,.9),esf(-8.5,-8,5.6,5,.8,1,.9))]);h.cu=boca(h.cu,-19,3.6,{sube:.8});ojo(h,-18.4,6.2,7.6,2.8,{v:[-.6,.45,.65]});
  const an=[[-21,3.4],[-31,9],[-38,19],[-38,31],[-31,41],[-22,47]];h.de.push(dos(un(an.slice(1).map((p,i)=>junta(suelo(an[i][0],an[i][1],1.7-i*.06),suelo(p[0],p[1],1.6-i*.06))))));pieza(h.cu,h);
  const W=con([[-5,27],[8,33],[L*.5,34],[L-18,27],[L,16]]),Al=con([[-5,10.4],[10,12.4],[L*.6,11.6],[L,8]]),pat=(d,l)=>dos(un([junta(suelo(0,13,2.8),suelo(d*.4,20,2.4)),junta(suelo(d*.4,20,2.4),suelo(d*1.1,l,1.9)),...[.35,.7].map(t=>junta(suelo(d*(.4+.7*t),20+(l-20)*t,1.6),suelo(d*(.4+.7*t)+(d<0?-3:3),20+(l-20)*t+1,1)))]));
  cadena(0,0,0,0,n,()=>13,W,Al,j1,{fin:17,punta:5,cada:q=>{q.fin=17;if(q.i<3)q.extra.push(pat([-12,0,9][q.i],[29,31,33][q.i]).translate([q.med,0,0]));if(q.ult)q.extra.push(dos(junta(suelo(q.x0+12,4,2),suelo(q.x0+22,9,1.3))));
    if(e.dibujo==='liso')q.de.push(q.cu.intersect(S.cube([99,1.3,9]).translate([q.x0-40,-.65,Al(q.med)-1.1])));anilla(q)}})},
mariquita(){const n=nL,P=12.8,L=P*(n-1)+15,h={de:[],oj:[]};h.cu=un([junta(esf(-13.5,4.5,6.4,8,1,1,.95),esf(-13.5,-4.5,6.4,8,1,1,.95)),cuello(20,11.5,-11)]);h.cu=boca(h.cu,-17,3.8,{sube:1.6,f:.86});ojo(h,-18.4,6.4,9.6,3.5,{v:[-.65,.35,.65]});
  h.de.push(dos(un([junta(suelo(-19,4,1.8),suelo(-26,8,1.5)),suelo(-26.8,8.5,2.5)])));pieza(h.cu,h);const m=L*.45,W=x=>Math.max(14.8,37*Math.sqrt(Math.max(.03,1-((x-m)/(m+11))**2))),Al=x=>Math.max(8.2,18.5*Math.sqrt(Math.max(.03,1-((x-m)/(m+13))**2)));
  cadena(0,0,0,0,n,()=>P,W,Al,j1,{romo:1,fin:13,sin:1,cada:q=>{q.fin=13;const w=W(q.med),al=Al(q.med);if(q.i<3||q.i<n-1)q.extra.push(dos(junta(suelo(q.med,w*.36,2.6),suelo(q.med+(q.i-1)*3,w*.5+5.5,2.1))));
    const g=[];for(const s of[1,-1])g.push(esf(q.med+(q.i%2?1:-1)*.8,s*w*.27,al*.9,4.1));q.de.push(q.cu.intersect(un(g).trimByPlane([0,0,1],zb+.6)),q.cu.intersect(S.cube([99,1.5,9]).translate([q.x0-40,-.75,al-2.4])));anilla(q)}})},
abeja(){const n=nL,P=13,L=P*(n-1)+20,h={de:[],oj:[]};h.cu=un([junta(esf(-13.5,4,7,8.4,1,1,.95),esf(-13.5,-4,7,8.4,1,1,.95)),cuello(18,12,-11)]);h.cu=boca(h.cu,-17,4.2,{sube:1.8,f:.86});ojo(h,-18,7,10,3.9,{v:[-.6,.4,.65]});
  h.de.push(dos(un([junta(suelo(-19,3.6,1.8),suelo(-26,7,1.5)),suelo(-27,7.5,2.4)])));pieza(h.cu,h);const W=con([[-5,18.5],[8,24],[L*.55,25],[L-14,18],[L,12]]),Al=con([[-5,12],[8,16],[L*.55,17],[L-14,12],[L,7]]);
  const al1=(d,l,a)=>junta(suelo(0,8,2.4,.6),esf(d,l,1.4,a,1,1.25,.32),esf(d*.6,l*.62,1.3,a*.66,1,1,.32));
  cadena(0,0,0,0,n,()=>P,W,Al,j1,{fin:19,punta:1.6,sin:1,cada:q=>{q.fin=19;if(q.i===0)q.extra.push(dos(al1(-7,31,8.6).translate([q.med,0,0])));if(q.i===1)q.extra.push(dos(al1(5,25,5).translate([q.med,0,0])));
    const z=q.cu.intersect(S.cube([5,99,99]).translate([(q.ult?q.x0+3.4:q.med)-2.5,-49.5,zb+.6]));if(!z.isEmpty())q.de.push(z);anilla(q)}})},
escorpion(){const n=nL,B=5,h={de:[],oj:[]},g=152,R=21.5;let c=un([junta(esf(-12,6,5.6,7.4,1.1,1,.9),esf(-12,-6,5.6,7.4,1.1,1,.9),esf(-21,6.5,4.8,6),esf(-21,-6.5,4.8,6)),cuello(20,11,-12)]);
  const cx=-9;for(const s of[1,-1]){const u=[Math.cos(g*gr),s*Math.sin(g*gr)],b=trozo(-8,14.4,()=>14.5,()=>9.2,{del:0}).rotate([0,0,s*g]).translate([cx,0,0]);c=c.trimByPlane([-u[0],-u[1],0],-(14.4+cx*u[0]));c=c.add(b)}h.cu=c.add(dos(junta(esf(-13.5,3.7,8.5,3.9),esf(-16.5,3.7,9.6,3.3))));ojo(h,-17.4,4.1,11.2,3.1,{v:[-.7,.15,.6]});pieza(h.cu,h);
  const T=B*13,L=T+12*(n-B-1)+26,W=con([[-5,20],[14,25],[T*.6,25],[T-3,17],[T+6,14.8],[L,14.6]]),Al=con([[-5,11],[16,13],[T,10.5],[L,9]]),pat=(d,l)=>dos(un([junta(suelo(0,8,2.7),suelo(d*.3,17,2.4)),junta(suelo(d*.3,17,2.4),suelo(d,l,1.7))]));
  cadena(0,0,0,0,n,i=>i<B?13:12.8,W,Al,j1,{fin:28,punta:1.5,cada:q=>{q.fin=28;if(q.i<4)q.extra.push(pat([-7,-1,6,13][q.i],[25,27,28,28][q.i]).translate([q.med,0,0]));if(q.ult){q.cu=un([trozo(q.xa,q.x0+9,W,Al,{det:0}),junta(esf(11,0,6,7.6,1.2,1,.85).translate([q.x0,0,0]),esf(q.x0+4,0,5,6))]).trimByPlane([0,0,1],0);q.cu=q.cu.trimByPlane([1,0,0],q.x0-20);q.de.push(un([junta(suelo(q.x0+18,0,4.4),suelo(q.x0+27,4,2.6)),junta(suelo(q.x0+27,4,2.6),suelo(q.x0+35,1.5,1))]))}
    else q.de.push(pua(q.med,3,2.4,Al(q.med)-1.4,1.4,0));if(e.argolla&&q.i===n-2){}anilla2(q,20)}});
  for(const s of[1,-1]){const a=14.4+DE(A0)+HC;brazos(0,cx+a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,2,s,1.05)}},
cangrejo(){const n=nL,R=20.5,a=R+DE(A0)+HC,h={de:[],oj:[]},G=[33,67,101,143];let c=un([junta(esf(0,0,5,20.5,1.02,1.16,.5),esf(2,0,9,15,1,1.2,.72))]).trimByPlane([0,0,1],0);for(const g of G)for(const s of[1,-1])c=c.trimByPlane([-Math.cos(g*gr),-s*Math.sin(g*gr),0],-R);
  h.cu=un([c,dos(junta(esf(-14.5,5,8,3.4),esf(-16.5,5.4,17,3.2)))]);h.cu=boca(h.cu,-13,5.2,{sube:3,f:.9,g:1.1});ojo(h,-17.6,5.6,18.2,3.5,{v:[-.8,.1,.55]});h.de.push(h.cu.intersect(un([esf(6,0,19,4,1,1,1),esf(-1,8,18.4,3),esf(-1,-8,18.4,3)])));pieza(h.cu,h);
  for(const s of[1,-1]){G.slice(0,3).forEach((g,i)=>cadena(0,a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,n,()=>11.8,con([[-4,12.6],[11.8*n,11.8]]),con([[-4,8.6],[11.8*n,7]]),()=>A0,{fin:20,brazo:i,punta:1.6,cada:q=>{q.fin=20;if(s===1&&i===0)anilla(q)}}));const g=G[3];brazos(0,a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,2,s,1.12)}},
tortuga(){const n=nL,R=23,a=R+DE(A0)+HC,h={de:[],oj:[]},G=[42,132];let c=un([esf(0,0,5,24,1.08,1.02,.3),esf(0,0,4,22.6,1.08,1,.86)]).trimByPlane([0,0,1],0);for(const g of G)for(const s of[1,-1])c=c.trimByPlane([-Math.cos(g*gr),-s*Math.sin(g*gr),0],-R);const ax=R-.5;c=c.trimByPlane([1,0,0],-ax).trimByPlane([-1,0,0],-ax);
  h.cu=un([c,trozo(-ax,-4,()=>19,()=>11,{det:0}),trozo(4,ax,()=>15.5,()=>10,{del:0})]);const hx=(x,y,r)=>S.cylinder(40,r,r,6).translate([x,y,9]),pl=[hx(0,0,6.6),...[0,60,120,180,240,300].map(g=>hx(13*Math.cos((g+30)*gr),13*Math.sin((g+30)*gr),6.2))];h.de.push(h.cu.intersect(un(pl)).subtract(h.cu.translate([0,0,-1.6])));pieza(h.cu,h);
  const xa=ax+DE(A1)+HC;cadena(0,-xa,0,180,1,()=>14,()=>18,()=>11,j1,{romo:1,fin:20,cada:q=>{let k=un([trozo(q.xa,q.x0+9,()=>18,()=>11,{det:0}),junta(esf(12,3.4,7.4,8.2,1,1,.95),esf(12,-3.4,7.4,8.2,1,1,.95),esf(20,0,6,6.4))]).trimByPlane([0,0,1],0).trimByPlane([1,0,0],-30);const z={oj:[]};k=boca(k.mirror([1,0,0]),-14,4.8,{sube:1.8}).mirror([1,0,0]);ojo(z,-17,7,10.2,3.1,{v:[-.6,.5,.6]});q.cu=k;q.oj=z.oj.map(m=>m.mirror([1,0,0]));q.br=z.bri.map(m=>m.mirror([1,0,0]))}});
  cadena(0,ax+DE(A0)+HC,0,0,1,()=>11,()=>12.6,()=>8,()=>A0,{fin:17,punta:1.8,cada:q=>{q.fin=17;anilla(q)}});
  G.forEach((g,i)=>{for(const s of[1,-1])cadena(0,a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,i?n:Math.max(1,n-1),()=>11.6,()=>13,()=>7.6,()=>A0,{fin:i?26:20,brazo:i,cada:q=>{if(!q.ult)return;const f=i?26:20,d=s*(i?1:-1)*(i?6:4);q.cu=un([trozo(q.xa,q.x0+8.5,()=>13,()=>7.6,{det:0}),junta(esf(q.x0+7,0,3.4,5.6,1,1,.7),esf(q.x0+f-10,d*.35,3,6.4,1.1,1,.6),esf(q.x0+f-2,d,2.4,3.6,1,1,.62))]).trimByPlane([0,0,1],0).trimByPlane([1,0,0],q.x0-20)}})})},
ciempies(){const n=nL,P=()=>11.4,L=11.4*(n-1)+18,h={de:[],oj:[]};h.cu=un([junta(esf(-12.5,3.6,4.8,6.6,1.1,1,.9),esf(-12.5,-3.6,4.8,6.6,1.1,1,.9),esf(-19,2.4,4,4.6),esf(-19,-2.4,4,4.6)),cuello(15.5,8.6,-11)]);h.cu=boca(h.cu,-18,3.3,{sube:.6});ojo(h,-15.6,6.6,7.4,3.1,{v:[-.6,.45,.65]});
  const cad=(p,r0,r1)=>un(p.slice(1).map((q,i)=>junta(suelo(p[i][0],p[i][1],r0+(r1-r0)*i/(p.length-1)),suelo(q[0],q[1],r0+(r1-r0)*(i+1)/(p.length-1)))));
  h.de.push(dos(un([cad([[-20,3.4],[-28,8],[-34,15],[-37,24],[-36,33]],1.9,1.4),cad([[-13,8.5],[-20,11.5],[-26,8.6]],2.2,1.1)])));pieza(h.cu,h);
  const W=con([[-4,15.5],[12,18],[L*.6,18],[L-20,14.5],[L,13]]),Al=con([[-4,8.7],[12,9.6],[L*.6,9.4],[L,7.4]]);
  cadena(0,0,0,0,n,P,W,Al,()=>A0,{fin:15,punta:3,cada:q=>{q.fin=15;const w=W(q.med)/2;if(!q.ult)q.de.push(dos(cad([[q.med,w-2.6],[q.med-.6,w+5],[q.med+3.4,w+14]],2.1,1.35)));else q.de.push(dos(cad([[q.x0+9,3.4],[q.x0+17,8],[q.x0+28,10],[q.x0+36,8]],2.1,1.2)));anilla(q)}})},
calamar(){const n=nL,h={de:[],oj:[]},g=124,cx=-9;let c=un([junta(esf(-12,6,6.4,7.6,1.1,1,.9),esf(-12,-6,6.4,7.6,1.1,1,.9),esf(-21,5,5.4,6.4),esf(-21,-5,5.4,6.4)),cuello(20,12.5,-12)]);
  for(const s of[1,-1]){const u=[Math.cos(g*gr),s*Math.sin(g*gr)],b=trozo(-8,14.6,()=>14.5,()=>9.2,{del:0}).rotate([0,0,s*g]).translate([cx,0,0]);c=c.trimByPlane([-u[0],-u[1],0],-(14.6+cx*u[0]));c=c.add(b)}
  const cad=(p,r0,r1)=>un(p.slice(1).map((q,i)=>junta(suelo(p[i][0],p[i][1],r0+(r1-r0)*i/(p.length-1)),suelo(q[0],q[1],r0+(r1-r0)*(i+1)/(p.length-1)))));
  c=c.add(dos(un([cad([[-20,2.3],[-32,2.5],[-42,3.3],[-50,2.5]],2.5,1.4),cad([[-19,4.6],[-30,7],[-38,8.8],[-46,8]],2.3,1.3)])));h.cu=c;ojo(h,-14.5,7.6,12.4,4.1,{v:[-.55,.4,.7]});pieza(h.cu,h);
  const L=13.4*(n-1)+30,W=con([[-5,20],[9,26],[L*.4,26],[L-22,19],[L,13]]),Al=con([[-5,12.5],[9,16.5],[L*.4,16],[L-24,12],[L,7]]);
  cadena(0,0,0,0,n,()=>13.4,W,Al,j1,{fin:34,punta:1.8,cada:q=>{q.fin=34;if(q.ult)q.de.push(dos(placa([[q.x0+1,5],[q.x0+33,1],[q.x0+31,6],[q.x0+17,25],[q.x0+12,24]],0,2.2)));anilla(q)}});
  for(const s of[1,-1]){const a=14.6+DE(A0)+HC;cadena(0,cx+a*Math.cos(g*gr),s*a*Math.sin(g*gr),s*g,Math.min(4,n),()=>11.6,()=>12.8,()=>7.8,()=>A0,{fin:30,brazo:9,cada:q=>{if(!q.ult)return;q.cu=un([trozo(q.xa,q.x0+8.5,()=>12.8,()=>7.8,{det:0}),junta(esf(q.x0+6,0,3.4,5.2,1,1,.8),esf(q.x0+15,0,2.8,4.2,1,1,.75)),junta(esf(q.x0+15,0,2.8,4.2,1,1,.75),esf(q.x0+22,0,3.2,6,1.2,1,.7)),junta(esf(q.x0+22,0,3.2,6,1.2,1,.7),esf(q.x0+33,0,1.8,1.6))]).trimByPlane([0,0,1],0).trimByPlane([1,0,0],q.x0-20)}})}},
manta(){const n=nL,h={de:[],oj:[]},Y=12.5,cw=8;let c=junta(esf(-6,0,5,14,2.1,1,.5),esf(12,0,5,11,1.6,1,.5),esf(0,0,7,11,2.2,1,.62)).trimByPlane([0,0,1],0);c=c.trimByPlane([0,1,0],-10.2).trimByPlane([0,-1,0],-10.2).trimByPlane([-1,0,0],-29);
  const lat=trozo(-6,Y,()=>42,()=>9.4,{del:0,ta:.1,ex:2.1});c=un([c,lat.rotate([0,0,90]).translate([cw-6,0,0]),lat.rotate([0,0,-90]).translate([cw-6,0,0]),trozo(14,29,()=>14,()=>8.4,{del:0})]);const mx=cw-6;
  c=c.add(dos(junta(suelo(-26,8,3.2),suelo(-38,9.5,2),suelo(-36,6.6,1.6))));h.cu=boca(c,-22,3,{g:1});ojo(h,-22,10.2,7.6,2.8,{v:[-.5,.6,.6]});h.de.push(h.cu.intersect(dos(junta(esf(-6,6,12.4,3.2,1.6,1,1),esf(-1,9,11.6,2.6,1.2,1,1))).trimByPlane([0,0,1],zb+1)));pieza(h.cu,h);
  const a=Y+DE(A0)+HC,Lw=12*(n-1)+26,W=con([[-5,42],[4,40],[Lw*.55,27],[Lw-6,13],[Lw,12]]),Al=con([[-5,9.4],[Lw*.5,8.2],[Lw,6.6]]);
  for(const s of[1,-1])cadena(0,mx,s*a,s*90,n,()=>12,W,Al,()=>A0,{fin:26,brazo:5,sin:1,t:{ta:.1,ex:2.1},cada:q=>{if(q.ult)q.cu=un([trozo(q.xa,q.x0+9,W,Al,{det:0,ta:.1,ex:2.1}),junta(trozo(q.x0+2,q.x0+9,W,Al,{det:0,del:0,ex:2.1}),esf(q.x0+25,-s*-6,1.8,1.8))])}});
  cadena(0,29+DE(A0)+HC,0,0,n+2,()=>11,()=>12.4,()=>7.6,()=>A0,{fin:30,punta:1.3,cada:q=>{q.fin=30;anilla(q)}})},
mero(){const n=nL,P=13.4,L=P*(n-1)+14,h={de:[],oj:[]};h.cu=un([junta(esf(-13,3.5,10.4,10.4,1,.8,1.06),esf(-13,-3.5,10.4,10.4,1,.8,1.06),esf(-27,3,6.6,5.8,1,1,1.05),esf(-27,-3,6.6,5.8,1,1,1.05),esf(-13,0,3,8)),cuello(20,19,-14)]);h.cu=boca(h.cu,-20,6.4,{sube:-1.2,g:1.2,f:.88});ojo(h,-20,8,13.4,3.5,{v:[-.5,.6,.55]});pieza(h.cu,h);
  const W=con([[-5,20.5],[8,22.5],[L*.5,20],[L-14,15.4],[L,14.6]]),Al=con([[-5,19.6],[10,22],[L*.55,19],[L-14,13.5],[L,12]]);pez(n,P,W,Al,'abanico',7)},
fredi(){const n=nL,P=13.2,L=P*(n-1)+14,h={de:[],oj:[]};h.cu=un([junta(esf(-13,1.8,8.4,8,1.1,.86,1),esf(-13,-1.8,8.4,8,1.1,.86,1),esf(-28,0,5.4,3.6),esf(-14,0,3.4,7)),cuello(16,15,-14)]);h.cu=boca(h.cu,-24,4.6,{sube:.4,g:.9,f:.86});ojo(h,-18.6,6,10.6,2.8,{v:[-.45,.65,.55]});
  h.de.push(h.cu.intersect(dos(junta(esf(-13,7,12,1.3,1,3,1),esf(-4,8,9,1.3,1,3,1)))));pieza(h.cu,h);const W=con([[-5,16.4],[8,17.4],[L*.5,16.6],[L-12,14.8],[L,14.4]]),Al=con([[-5,15.4],[10,17],[L*.5,16],[L-12,12],[L,11]]);pez(n,P,W,Al,'luna',4)},
morena(){const n=nL,P=13,L=P*(n-1)+26,h={de:[],oj:[]};h.cu=un([junta(esf(-13,3,8.6,8.2,1.15,.86,1.02),esf(-13,-3,8.6,8.2,1.15,.86,1.02),esf(-30,1.8,4.8,4.8),esf(-30,-1.8,4.8,4.8),esf(-12,0,3.4,7.4)),cuello(17,14.5,-13)]);h.cu=boca(h.cu,-15,4.6,{sube:1,g:1.5,f:.82});ojo(h,-24.5,5,9.4,2.3,{v:[-.45,.6,.6]});h.de.push(h.cu.intersect(un([esf(-10,4,16.4,2.6),esf(-15,-3.6,15.4,2.4),esf(-9,-9,8.6,2.6),esf(-14,8.2,7.6,2)])));pieza(h.cu,h);
  const W=con([[-5,17],[10,18],[L*.5,17],[L-24,14.8],[L,14]]),Al=con([[-5,14.6],[10,15.4],[L*.5,14],[L-24,11],[L,8]]);
  cadena(0,0,0,0,n,()=>P,W,Al,j1,{fin:30,punta:1.7,cada:q=>{q.fin=30;const al=Al(q.med),a=q.xa+1.7,b=q.ult?q.x0+22:q.xb-1.7;q.extra.push(nube([1,-1].flatMap(s=>[[a,s*1.5,al-2],[b,s*1.5,q.ult?3.5:al-2],[a+1,s*.6,al+2.4],[q.ult?q.x0+10:b-1,s*.6,q.ult?al+1:al+2.4]])));anilla(q)}})}
};
(A[e.animal]||A.gecko)();
// ---- juntar: cada cosa de su color, sin que dos piezas ocupen el mismo sitio
for(const q of Z){const al0=m=>m.trimByPlane([0,0,1],0);q.de=q.de.map(al0);let c=al0(un([q.cu,...(q.len||[])]));const nada=()=>S.union([]);const oj=q.oj.length?un(q.oj):nada(),br=q.bri?un(q.bri):nada(),le=q.le?q.le.subtract(c):nada();let de=q.de.length?un(q.de):nada();
  // las lengüetas y los huecos mandan
  de=de.subtract(oj);const o2=oj.subtract(br);q.entero=un([c,de,oj,br,le]);c=c.subtract(un([de,oj,br]));
  // la marca de la casa, grabada en la barriga de la cabeza
  if(q===Z[0]&&e.trazos){const cs=e.trazos('NH LABS');if(cs.length){const P=cs.flat(),x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),pl=q.entero.slice(.02).offset(-.7),bb=q.entero.boundingBox();let m=null;
    for(let k=5;k>=1.9&&!m;k-=.2)for(let x=-10;x>bb.min[0]&&!m;x-=1)for(const t of[0,1]){let f=new X(cs.map(c=>c.map(([u,v])=>[(u-(x0+x1)/2)*k,(v-.5)*k]).reverse())).mirror([0,1]);if(t)f=f.rotate(90);f=f.translate([['pulpo','arana','cangrejo','tortuga'].includes(e.animal)?x+10:x,0]);if(f.subtract(pl).area()<.01){m=f;break}}
    if(m){const g=m.extrude(.4/K+.5).translate([0,0,-.5]);c=c.subtract(g);q.entero=q.entero.subtract(g);q.marca=true}}}
  q.partes={lomo:c.trimByPlane([0,0,1],zb),barriga:c.trimByPlane([0,0,-1],-zb),detalle:de,ojos:o2,brillo:br,lengua:le}}
return{Z,K,H,HC,zb,un}}}

export{bichero,BICHOS};
