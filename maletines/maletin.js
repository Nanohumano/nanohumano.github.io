// Maletines: caja dura con cierres de palanca, asa y bandejas. Medidas en mm. Todo se construye montado y luego se tumba para imprimir
function maletero(M){const{Manifold:S,CrossSection:X}=M,PI=Math.PI,un=a=>S.union(a);
const PA=2.4,SU=2.2,FL=3,FH=6,RP=2.5,RL=5.2,UE=5.8,VA=-8,VC=6.6,RB=7.1,FIB=17*PI/180,HP=.22,W={ba:14,me:3.6,g:.35,or:4.2},LP=2*(W.ba/2+W.g+W.me+W.g+W.or);
const circ=(u,v,r,n=36)=>[...Array(n)].map((_,i)=>[u+r*Math.cos(2*PI*i/n),v+r*Math.sin(2*PI*i/n)]);
const der=p=>p.reduce((a,q,i)=>{const w=p[(i+1)%p.length];return a+q[0]*w[1]-w[0]*q[1]},0)<0?p.slice().reverse():p,cs=(p,f='Positive')=>new X(Array.isArray(p[0][0])?p:[der(p)],f),hu=(...l)=>X.hull(l.map(p=>cs(p)));
// dibujos con agujeros: cada contorno se orienta según lo hondo que está dentro de los demás
const den=([x,y],c)=>{let d=false;for(let i=0,j=c.length-1;i<c.length;j=i++){const[a,b]=c[i],[p,q]=c[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)d=!d}return d};
const letras=l=>{const C=l.filter(c=>c.length>2).map(der);return new X(C.map((c,i)=>C.reduce((n,o,j)=>n+(j!==i&&den(c[0],o)?1:0),0)%2?c.slice().reverse():c))};
return function maletin(e){
  const ix=e.largo,iy=e.ancho,hT=e.alto,hl=Math.max(15,Math.min(34,Math.round(hT*.27))),hb=hT-hl,P=SU+hb,Z=P+hl+SU,K=5; // hb: hondo de la base; hl: hondo de la tapa; P: altura de la junta
  const rin=e.esquina==='redonda'?X.square([ix-2*8,iy-2*8],true).offset(8,'Round',2,64):cs([[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([a,b],i)=>{const p=[a*ix/2,b*(iy/2-K)],q=[a*(ix/2-K),b*iy/2];return i%2?[q,p]:[p,q]}));
  const co=o=>o?rin.offset(o,e.esquina==='redonda'?'Round':'Miter',4,96):rin,lo=(c,z,h=.02)=>c.extrude(h).translate([0,0,z]);
  const X0=ix/2+PA+FL,Y0=iy/2+PA+FL; // cara de fuera del borde
  // lleva un perfil (u hacia fuera, v altura desde la junta) a la cara de delante (s=-1) o de detrás (s=1)
  const pon=(c,a,b,s)=>c.extrude(b-a).transform([0,s,0,0, 0,0,1,0, 1,0,0,0, a,s*Y0,P,1]);
  // ---- cuerpo y tapa ----
  let base=un([S.hull([lo(co(PA-1.6),0),lo(co(PA),1.6),lo(co(PA),P-.02)]),S.hull([lo(co(PA),P-FH-FL),lo(co(PA+FL),P-FH),lo(co(PA+FL),P-.02)])]).subtract(rin.extrude(P).translate([0,0,SU]));
  let tapa=un([S.hull([lo(co(PA),P),lo(co(PA),Z-2.6),lo(co(PA-2.6),Z-.02)]),S.hull([lo(co(PA+FL),P),lo(co(PA+FL),P+FH-1),lo(co(PA),P+FH-1+FL)])]).subtract(rin.extrude(hl).translate([0,0,P-.01]));
  base=base.subtract(co(4.05).subtract(co(1.45)).extrude(4).translate([0,0,P-3.3]));tapa=tapa.add(co(3.65).subtract(co(1.85)).extrude(2.3).translate([0,0,P-2]));
  // ---- sitios de los herrajes ----
  const util=ix/2-(e.esquina==='redonda'?6:3),nC=ix>=104?2:1,xC=nC===2?[-1,1].map(s=>s*(util-LP/2-1)):[0],xB=ix>=104?[-1,1].map(s=>s*(util-LP/2-1)):[0],hueco=nC===2?2*(util-LP-1)-5:0,hB=P;
  const al=Math.min(42,hB+VA-5),asa=e.asa&&nC===2&&hueco>=76&&al>=29?{w:Math.min(hueco,118),al}:null;
  const oreja=(v,s)=>{const d=UE+RL*Math.SQRT1_2+FL+.4,q=v-s*RL*Math.SQRT1_2;return hu(circ(UE,v,RL),[[-FL-.4,v+s*RL*.9],[-FL-.4,q-s*d],[UE+RL*Math.SQRT1_2,q]])};
  const cil=(u,v,r,a,b,s)=>pon(cs(circ(u,v,r)),a,b,s),L2=LP/2,L1=L2-W.or;
  const limA=lo(co(60),P,300),recT=S.cube([999,999,Z],true).translate([0,0,Z/2]);
  const obs=[],obt=[],agb=[],agt=[];
  for(const x of xC){const o=oreja(VA,1),c=oreja(VC,-1);for(const[a,b]of[[-L2,-L1],[L1,L2]]){obs.push(pon(o,x+a,x+b,-1));obt.push(pon(c,x+a,x+b,-1))}for(const[g,v]of[[agb,VA],[agt,VC]])g.push(cil(UE,v,RP+.12,x-L2+1.2,x+L2+1,-1))}
  // bisagra: caja, tapa, caja; el mismo pasador
  for(const x of xB){const kb=hu(circ(UE,0,RL),[[-FL-.4,1.2-FH],[-FL-.4,-RL*.7071-UE-RL*.7071-FL-.4],[UE+RL*.7071,-RL*.7071]]).subtract(cs([[-9,-.02],[.6,-.02],[.6,9],[-9,9]])),kt=hu(circ(UE,0,RL),[[-FL-.4,FH-1.2],[-FL-.4,RL*.7071+UE+RL*.7071+FL+.4],[UE+RL*.7071,RL*.7071]]).subtract(cs([[-9,.02],[.6,.02],[.6,-9],[-9,-9]]));
    for(const[a,b]of[[-L2,-L2+8],[L2-8,L2]])obs.push(pon(kb,x+a,x+b,1));obt.push(pon(kt,x-L2+8.4,x+L2-8.4,1));agb.push(cil(UE,0,RP+.12,x-L2+1.2,x+L2+1,1));agt.push(cil(UE,0,RP+HP,x-L2+1,x+L2+1,1));
    // hueco en el borde contrario para que gire
    const r0=cs(circ(UE,0,RL+.35));agt.push(pon(r0,x-L2-.35,x-L2+8.35,1),pon(r0,x+L2-8.35,x+L2+.35,1));agb.push(pon(r0,x-L2+8.05,x+L2-8.05,1))}
  if(asa)for(const s of[-1,1]){const c=s*(asa.w/2-8.2);obs.push(pon(oreja(VA,1),...(s>0?[c-7.6,c-3.6]:[c+3.6,c+7.6]),-1),pon(oreja(VA,1),...(s>0?[c+3.6,c+7.6]:[c-7.6,c-3.6]),-1));agb.push(cil(UE,VA,RP+.12,...(s>0?[c-6.4,c+9]:[c-9,c+6.4]),-1))}
  else if(e.asa)obs.push(S.hull([lo(cs(circ(0,0,1.8)),0)]).translate([0,0,-99])); // sin sitio para el asa: lleva argolla a un lado
  const argo=e.asa&&!asa;if(argo){const o=hu(circ(UE+1.5,-3-6,6.4),[[-FL-.4,-4],[-FL-.4,-9-4.525-UE-1.5-4.525-FL-.4],[UE+1.5+4.525,-9-4.525]]).subtract(cs(circ(UE+1.9,-9,3.4)));obs.push(o.extrude(5).transform([-1,0,0,0, 0,0,1,0, 0,1,0,0, -X0,-2.5,P,1]))}
  // ---- adornos de las paredes ----
  const zona=(s)=>{const o=s<0?[...xC.map(x=>[x-L2-2,x+L2+2]),...(asa?[[-asa.w/2-2,asa.w/2+2]]:[])]:xB.map(x=>[x-L2-2,x+L2+2]);o.sort((a,b)=>a[0]-b[0]);const l=[];let a=-ix/2+7;for(const[p,q]of o){if(p-a>9)l.push([a,p]);a=Math.max(a,q)}if(ix/2-7-a>9)l.push([a,ix/2-7]);return l};
  const caras=[...zona(-1).map(([a,b])=>({a,b,t:[1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,-iy/2-PA,0,1]})),...zona(1).map(([a,b])=>({a:-b,b:-a,t:[-1,0,0,0, 0,0,1,0, 0,1,0,0, 0,iy/2+PA,0,1]})),...[1,-1].flatMap(s=>(argo&&s<0?[[-iy/2+7,-8],[8,iy/2-7]]:[[-iy/2+7,iy/2-7]]).filter(([a,b])=>b-a>9).map(([a,b])=>({a,b,t:[0,s,0,0, 0,0,1,0, s,0,0,0, s*(ix/2+PA),0,0,1]})))];
  const rect=(a,c,b,d)=>cs([[a,c],[b,c],[b,d],[a,d]]),z0=4.5,z1=P-FH-FL-1.5,tz=(w,r)=>w.slice(1).map((p,i)=>hu(circ(...w[i],r,16),circ(...p,r,16)));
  const relieve=(c,h=1)=>un([...Array(5)].map((_,i)=>c.offset(-i*.2,'Miter',2).extrude(h*(i+1)/5+.3).translate([0,0,-.3])));
  const dibu=(a,b,c,d)=>{const w=b-a,h=d-c,L=[];if(e.estilo==='panal'){const R=5.2,q=R*Math.sqrt(3)/2,nx=Math.floor((w-.5)/(2*q)),ny=Math.max(1,Math.floor((h-2*R)/(1.5*R))+1),x0=(a+b)/2-(nx-1)*q,y0=(c+d)/2-(ny-1)*.75*R;for(let j=0;j<ny;j++)for(let i=0;i<nx-(j%2);i++)L.push(cs([...Array(6)].map((_,k)=>[x0+i*2*q+(j%2)*q+(R-1)*Math.cos(PI/6+k*PI/3),y0+j*1.5*R+(R-1)*Math.sin(PI/6+k*PI/3)])))}
    else if(e.estilo==='circuito'){const n=Math.max(1,Math.floor(w/9)),p=w/n;for(let i=0;i<n;i++){const x=a+p*(i+.5),k=(i*7+3)%4,s=i%2?1:-1,o=Math.min(p*.32,3.2)*s,y=c+h*(.3+.12*k);L.push(...tz([[x-o/2,d],[x-o/2,Math.min(d-1,y+Math.abs(o))],[x+o/2,y],[x+o/2,c+4+k*1.5]],.75),cs(circ(x+o/2,c+4+k*1.5,2.3,24)))}}
    else if(e.estilo==='blindado'){const n=Math.max(2,Math.round(w/17)+1),r=2.6;for(let i=0;i<n;i++){const x=a+r+(w-2*r)*i/(n-1);L.push(cs([[x,c],[x+r,c+r],[x+r,d],[x-r,d],[x-r,c+r]]))}}
    return L.length?X.union(L).intersect(rect(a,c,b,d)):null};
  if(e.estilo!=='liso')for(const f of caras){const c=z1-z0>9&&dibu(f.a,f.b,z0,z1);if(c&&!c.isEmpty())obs.push(relieve(c,e.estilo==='blindado'?2:1).transform(f.t))}
  base=base.add(un(obs)).subtract(un(agb));tapa=tapa.add(un(obt).intersect(recT)).subtract(un(agt));
  if(argo||asa||1)base=base.intersect(S.cube([999,999,400],true).translate([0,0,200]));
  // los agujeros de los pasadores se abren con una entrada un poco más ancha
  // ---- dibujo de la tapa (cara de arriba) ----
  const pro=.6,mar=co(PA-2.6-4);let arte=null;{const T=[];if(e.dibujo?.length){const c=letras(e.dibujo);T.push(c)}
    const m=e.estilo!=='liso'?mar.subtract(mar.offset(-1.4,'Miter',4)):null;if(m){const lim=T.length?X.union(T).offset(3,'Round',2,24):null,b=[m];if(e.estilo==='circuito'){const w=ix/2-7.4,h=iy/2-7.4,D=Math.min(w,h)*.55;for(const sx of[1,-1])for(const sy of[1,-1])for(const k of[0,1,2]){const q=6+k*5;b.push(...tz([[sx*(w-q*1.6),sy*h],[sx*(w-q*1.6),sy*(h-3-k*2)],[sx*(w-q*1.6-4),sy*(h-7-k*2)]],.7),cs(circ(sx*(w-q*1.6-4),sy*(h-7-k*2),1.7,20)),...tz([[sx*w,sy*(h-q-5)],[sx*(w-4-k*2),sy*(h-q-5)]],.7),cs(circ(sx*(w-4-k*2),sy*(h-q-5),1.7,20)))}}
      if(e.estilo==='panal'){const R=4.6,q=R*Math.sqrt(3)/2;for(const sx of[1,-1])for(const sy of[1,-1])for(const[i,j]of[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2]])b.push(cs([...Array(6)].map((_,k)=>[sx*(ix/2-13-i*2*q-(j%2)*q)+(R-.7)*Math.cos(PI/6+k*PI/3),sy*(iy/2-13.5-j*1.5*R)+(R-.7)*Math.sin(PI/6+k*PI/3)])))}
      if(e.estilo==='blindado')for(const sx of[1,-1])for(const sy of[1,-1])for(const k of[0,1,2]){const x=ix/2-12-k*5,y=iy/2-7.6;b.push(cs([[sx*x,sy*y],[sx*(x-2.4),sy*y],[sx*(x-7.4),sy*(y-7)],[sx*(x-5),sy*(y-7)]].slice()[sx*sy>0?'reverse':'slice']()))}
      let g=X.union(b).intersect(mar);if(lim)g=g.subtract(lim).add(m);T.push(g)}
    if(T.length){arte=X.union(T).intersect(mar).extrude(pro).translate([0,0,Z-pro]);tapa=tapa.subtract(arte.scale([1,1,1.001]).translate([0,0,-Z*.001+.0]))
      arte=arte.intersect(S.cube([999,999,pro],true).translate([0,0,Z-pro/2]))}}
  if(e.marca?.length){const m=letras(e.marca).mirror([1,0]).scale([4,4]);base=base.subtract(m.extrude(.4).translate([0,0,-.01]))}
  // ---- cierre: palanca y gancho, en el plano (u,v) ----
  const B=[UE-RB*Math.sin(FIB),VA-RB*Math.cos(FIB)],C=[UE,VC],apr={flojo:-.1,normal:.12,fuerte:.32}[e.apriete]??.12,Dc=Math.hypot(C[0]-B[0],C[1]-B[1]),Ln=Dc-.25-HP-apr;
  const uP=6.4,gr=4.2,yt=B[1]-5.2,yb=-Math.min(40,hB-3),yn=B[1]-13.6,yc=(yn+yb)/2,caP=X.union([hu(circ(UE,VA,4.6),circ(...B,4.6),[[uP+gr,VA-.8],[uP+gr,yt-5],[uP,yt-5]]),hu(circ(...B,4.6),[[uP,yt-5],[uP+gr,yt-5],[uP+gr,yt+1]]),cs([[B[0]-1,B[1]-2.2],[-FL+.12,B[1]-2.2],[-FL+.12,B[1]-6],[uP,B[1]-6],[uP,B[1]-2.2]])]);
  const chapa=cs([[uP,yt],[uP,yb+3],[uP+1.5,yb],[uP+gr,yb],[uP+gr,yt]]);
  const pr=(c,a,b)=>c.extrude(b-a).translate([0,0,a]),q0=W.ba/2+W.g,q1=q0+W.me;
  let pal=un([pr(caP,-q1,-q0),pr(caP,q0,q1),pr(chapa,-q1,q1).subtract(pr(cs([[-20,yn],[60,yn],[60,60],[-20,60]]),-q0,q0))]);pal=pal.subtract(un([pr(cs(circ(UE,VA,RP+HP)),-q1-1,q1+1),pr(cs(circ(...B,RP+.1)),-q1+1,q1+1)]));
  {// carita en la palanca
    const o=[[-4.4,yc+1.9],[4.4,yc+1.9]].map(([x,y])=>pr2(circ(x,y,1.25,20))),so=[];for(let i=0;i<9;i++){const a=PI*(1.18+.64*i/9),b=PI*(1.18+.64*(i+1)/9);so.push(hu(circ(4*Math.cos(a),yc+1.9-.4+4*Math.sin(a),.55,12),circ(4*Math.cos(b),yc+1.9-.4+4*Math.sin(b),.55,12)))}
    function pr2(p){return cs(p)}const f=X.union([...o,...so]).extrude(.61).transform([0,0,1,0, 0,1,0,0, 1,0,0,0, uP+gr-.6,0,0,1]);pal=pal.subtract(f)}
  const dx=(C[0]-B[0])/Dc,dy=(C[1]-B[1])/Dc,CR=[B[0]+dx*Ln,B[1]+dy*Ln]; // centro del gancho en reposo
  const ri=RP+.25,gg=3,arco=[];for(let i=0;i<=30;i++){const a=(-62+(224*i/30))*PI/180;arco.push(a)}const gan0=X.union([cs([...arco.map(a=>[CR[0]+ri*Math.cos(a),CR[1]+ri*Math.sin(a)]),...arco.slice().reverse().map(a=>[CR[0]+(ri+gg)*Math.cos(a),CR[1]+(ri+gg)*Math.sin(a)])].reverse())]);
  const uB=UE+RP+HP+.7+1.6,cam=[[B[0]+3.2,B[1]+.6],[uB-1.2,VA-3.6],[uB,VA-.6],[uB,VA+5],[CR[0]+ri+gg/2+.3,CR[1]-3]];
  let gan=X.union([cs(circ(...B,4.35)),...cam.slice(1).map((p,i)=>hu(circ(...cam[i],1.6,20),circ(...p,1.6,20))),hu(circ(...cam.at(-1),1.5,20),circ(CR[0]+(ri+gg/2)*Math.cos(-.5),CR[1]+(ri+gg/2)*Math.sin(-.5),1.45,20)),gan0]).subtract(X.union([cs(circ(...B,RP+HP)),cs(circ(...CR,ri))])).subtract(cs(circ(UE,VA,RP+HP+.35)));
  // la boca del gancho queda abierta hacia la caja y hacia abajo
  gan=gan.offset(-.35,'Round',2,16).offset(.35,'Round',2,16);const gancho=pr(gan,-W.ba/2,W.ba/2);
  // pasadores tumbados, con la panza plana para que se peguen a la cama
  const pasa=l=>{const c=cs(circ(0,0,RP,40)).intersect(cs([[-9,-RP+.45],[9,-RP+.45],[9,9],[-9,9]]));const m=c.extrude(l);const k=S.cylinder(l,RP*.72,RP*.72,24);return m.intersect(S.hull([lo(cs(circ(0,0,RP-.7,40)),0),lo(cs(circ(0,0,RP,40)),.8),lo(cs(circ(0,0,RP,40)),l-.82),lo(cs(circ(0,0,RP-.7,40)),l-.02)]))};
  const pinL=pasa(LP-1.6),pinC=pasa(2*q1-1.6),pinA=pasa(13.6);
  // ---- asa ----
  let mango=null;if(asa){const a=asa.w/2-8.2,g=6.4,l=asa.al-g,E=[],s=l-9;for(const k of[1,-1])E.push(cs([[k*a-3.25,-s],[k*a+3.25,-s],[k*a+3.25,4.4],[k*a-3.25,4.4]]),hu([[k*a-3.25,-s],[k*a+3.25,-s]].concat([[k*a,-s-1]]),circ(k*(a-6),-l,g*.86)));E.push(hu(circ(a-9,-l,g*.86),circ(9-a,-l,g*.86)));const pl=X.union(E).offset(.9,'Round',2,16).offset(-.9,'Round',2,16);
    const G=6.4,ped=(h,o)=>pl.offset(-o,'Round',2,16).extrude(h);mango=un([ped(G,0).translate([0,0,0])]);// brazos de 6.4 de grueso; el puño, más gordo
    const pu=S.hull([X.square([2*(a-14),11.4],true).extrude(1).translate([0,-l,0]),X.square([2*(a-14),14],true).extrude(5).translate([0,-l,2.2]),X.square([2*(a-14),10],true).extrude(1).translate([0,-l,9])]);mango=mango.add(pu);
    for(const k of[1,-1])mango=mango.subtract(S.cylinder(30,RP+HP,RP+HP,36,true).rotate([0,90,0]).translate([k*a,0,G/2]).intersect(S.cube([20,20,20],true).translate([k*a,0,G/2])));
    // la oreja del asa mide 6,4 de ancho por 7,2 menos la holgura
    mango=mango.intersect(un([S.cube([2*(a+3.25),400,60],true),S.cube([1,1,1],true)]))}
  // ---- por dentro ----
  const band=[],ht=Math.min(hT-1,Math.floor(hb+iy*.3)),g0=co(-.45);let rejilla=null;
  const bandeja=(h,c,f,z,dedo)=>{const PB=1.2,as=Math.max(0,z+h-P),dq=as?as*as/(2*(iy+2*PA+2*FL+UE))+.25:0,G1=dq?g0.intersect(g0.translate([0,dq])):g0;let b=G1.extrude(h).subtract(G1.offset(-PB,'Miter',4).extrude(h).translate([0,0,1.2]));const w=[];for(let i=1;i<c;i++)w.push(S.cube([PB,iy,h-1.2],true).translate([-ix/2+ix*i/c,0,(h+1.2)/2-.05]));for(let j=1;j<f;j++)w.push(S.cube([ix,PB,h-1.2],true).translate([0,-iy/2+iy*j/f,(h+1.2)/2-.05]));if(w.length)b=b.add(un(w).intersect(G1.extrude(h)));
    if(dedo)b=b.subtract(un([1,-1].map(s=>S.cylinder(12,9,9,40,true).rotate([0,90,0]).scale([1,1,.7]).translate([s*ix/2,0,h]))));return{m:b,z}};
  const HU={aa:[14.9,20,'r'],aaa:[10.9,18,'r'],p18:[18.9,26,'r'],puntas:[7.5,11,'h'],sd:[24.8,14,'s']};
  if(e.dentro==='una')band.push(bandeja(ht,e.c1,e.f1,SU+.2,0));
  if(e.dentro==='dos'){const h1=Math.round(ht*.55);band.push(bandeja(h1,e.c1,e.f1,SU+.2,0),bandeja(ht-h1-.2,e.c2,e.f2,SU+.4+h1,1))}
  if(HU[e.dentro]){const[d,h,t]=HU[e.dentro],px=t==='s'?d+2:d+1.7,py=t==='s'?5:t==='h'?d*1.155+1.7:d+1.7,nx=Math.max(1,Math.floor((ix-5)/px)),ny=Math.max(1,Math.floor((iy-5)/py)),H=Math.min(h,hb-4),a=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=(i-(nx-1)/2)*px,y=(j-(ny-1)/2)*py;if(co(-2).intersect(rect(x-px/2+.8,y-py/2+.8,x+px/2-.8,y+py/2-.8)).area()<(px-1.6)*(py-1.6)*.985)continue;a.push(t==='s'?X.square([d,2.7],true).translate([x,y]):cs(circ(x,y,t==='h'?d/2/Math.cos(PI/6):d/2,t==='h'?6:40).map(p=>p)))}
    band.push({m:g0.extrude(H).subtract(X.union(a).extrude(H).translate([0,0,1.6])),z:SU+.2,n:a.length})}
  if(e.dentro==='grid'){const nx=Math.floor((ix+.01)/42),ny=Math.floor((iy+.01)/42),sq=(l,r)=>X.square([l-2*r,l-2*r],true).offset(r,'Round',2,40),hs=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const t=[(i-(nx-1)/2)*42,(j-(ny-1)/2)*42,0];hs.push(un([S.hull([lo(sq(36.3,1.15),0),lo(sq(37.7,1.85),.7)]),lo(sq(37.7,1.85),.68,1.86),S.hull([lo(sq(37.7,1.85),2.5),lo(sq(42,4),4.65)]),lo(sq(42,4),4.64,1)]).translate([...t.slice(0,2),.8]))}
    rejilla=g0.extrude(5.45).subtract(un(hs));band.push({m:rejilla,z:SU+.2,n:nx*ny,nx,ny})}
  const junta=co(3.75).subtract(co(1.75)).extrude(1.5);
  return{base,tapa,arte,uf:uP+gr,pal,gancho,pinL,pinC,pinA,mango,band,junta,xC,xB,asa,argo,P,Z,X0,Y0,hb,hl,B,C,UE,VA,VC,LP,ix,iy,Ln,q1,W,Dc,
    fuera:[ix+2*(PA+FL)+(argo?UE+7.9:0),iy+2*(PA+FL)+12.6+UE+RL,Z],cama:[ix+2*(PA+FL),iy+2*(PA+FL)+2*(UE+RL)],
    poner:(m,x,s=-1)=>m.transform([0,s,0,0, 0,0,1,0, 1,0,0,0, x,s*Y0,P,1])};
}}

export{maletero};
