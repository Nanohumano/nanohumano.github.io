// Tiestos para cactus: de uno, de dos o de tres juntos, con plato. Medidas en mm.
const ESTILOS={facetas:'Facetas',diamante:'Diamante',espiral:'Espiral',ondas:'Ondas',tejido:'Tejido',liso:'Liso'};
function tiestero(M){const{Manifold:S,CrossSection:X}=M,PI=Math.PI;
return function tiesto(e){const PA=2.4,SU=3,un=a=>S.union(a);
  // ---- plantas: todas de pie, sin voladizos de más de 45 grados. Abajo llevan una espiga de 5 mm que entra en la tierra
  const costi=(P,n,pr)=>{const V=[],T=[],m=P.length,A=n*10;P.forEach(([r,z])=>{for(let i=0;i<A;i++){const a=2*PI*i/A,k=1-pr*(1-Math.abs(Math.cos(a*n/2)))**1.3;V.push(r*k*Math.cos(a),r*k*Math.sin(a),z)}});V.push(0,0,P[0][1],0,0,P.at(-1)[1]);const b=A*m;for(let j=0;j<m-1;j++)for(let i=0;i<A;i++){const k=(i+1)%A,p=j*A+i,q=j*A+k;T.push(p,q,q+A,p,q+A,p+A)}for(let i=0;i<A;i++){const k=(i+1)%A;T.push(b,k,i,b+1,(m-1)*A+i,(m-1)*A+k)}return new S(new M.Mesh({numProp:3,vertProperties:new Float32Array(V),triVerts:new Uint32Array(T)}))};
  const flor=(r,n=6)=>un([...Array(n)].map((_,k)=>S.hull([S.sphere(r*.2,10).translate([r*.1,0,r*.24]),S.sphere(r*.27,12).scale([1,1,.5]).translate([r*.72,0,r*.72])]).rotate([0,0,k*360/n])).concat(S.cylinder(r*.45,r*.3,r*.42,20)));
  const planta=(t,q)=>{let v,f=null;
    if(t==='cactus'){const a=q*.66,h=q*1.2,P=[];for(let i=0;i<=22;i++){const u=i/22,z=u*h;P.push([Math.max(a*.12,a*Math.min(.66+u*1.35,1)*Math.sqrt(Math.max(0,1-Math.max(0,(u-.42)/.58)**2.4))),z])}v=costi(P,12,.17);const pu=[];for(let c=0;c<12;c++)for(let k=1;k<5;k++){const z=h*(.16+k*.16),j=Math.round((z/h)*22),rr=P[j][0],an=c*30;pu.push(S.hull([S.sphere(1.05,8),S.sphere(.35,6).translate([1.9,0,1.9])]).translate([rr-.35,0,z]).rotate([0,0,an]))}f=un([flor(q*.34).translate([0,0,h-q*.05]),un(pu)])}
    else if(t==='brazos'){const col=(r,h)=>{const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([Math.max(r*.15,r*(u>.8?Math.sqrt(Math.max(0,1-((u-.8)/.2)**2)):1)),u*h])}return costi(P,8,.2)};const r=q*.3,h=q*2,br=(s,z,x,hh,rr)=>un([S.hull([S.sphere(rr*.86,16).translate([s*r*.4,0,z]),S.sphere(rr*.86,16).translate([s*x,0,z+Math.abs(x)-r*.4])]),col(rr,hh).translate([s*x,0,z+Math.abs(x)-r*.4-rr*.1])]);v=un([col(r,h),br(1,h*.3,q*.62,h*.34,q*.17),br(-1,h*.17,q*.6,h*.3,q*.16)]);f=un([flor(q*.24).translate([0,0,h-q*.04]),flor(q*.17,5).translate([q*.62,0,h*.3+q*.62-r*.4+h*.34-q*.05])])}
    else if(t==='tulipan'){const h=q*1.5,c=q*.44,P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([c*(.3+.7*Math.sin(Math.min(1,u*1.7)*PI/2))*(u>.6?1-.16*((u-.6)/.4)**2:1),u*c*2.3])}let k=costi(P,3,.13);const co=S.hull([S.cylinder(.1,.1,.1,24).translate([0,0,c*1.1]),S.cylinder(.1,c*.78,c*.78,24).translate([0,0,c*2.4])]);k=k.subtract(co);const mu=un([0,1,2].map(i=>S.hull([[0,0,c*1.5],[c*1.6,0,c*1.5],[0,-c*.5,c*2.6],[0,c*.5,c*2.6],[c*1.6,-c*.5,c*2.6],[c*1.6,c*.5,c*2.6]]).rotate([0,0,60+i*120])));k=k.subtract(mu);
      const ho=a=>S.hull([S.sphere(q*.1,12).scale([.6,1.3,1]).translate([q*.08,0,0]),S.sphere(q*.14,14).scale([.42,1.3,1.4]).translate([q*.27,0,q*.5]),S.sphere(q*.03,8).translate([q*.5,0,q*1.05])]).rotate([0,0,a]);v=un([S.cylinder(h,Math.max(3,q*.12),Math.max(2.6,q*.095),20),S.cylinder(q*.3,q*.095,c*.34,20).translate([0,0,h-q*.3]),ho(15),ho(195),ho(105)]).trimByPlane([0,0,1],0);f=k.translate([0,0,h-.02])}
    else{const L=[];for(const[n,r0,l,g,an]of[[9,.2,.66,48,0],[8,.15,.62,57,20],[6,.1,.56,67,40],[4,.05,.5,78,10]])for(let k=0;k<n;k++){const ho=S.hull([S.sphere(q*.09,14).translate([0,0,0]),S.sphere(q*.2,16).scale([.5,1,.95]).translate([0,0,q*l*.62]),S.sphere(q*.045,10).translate([0,0,q*l*.98])]);L.push(ho.rotate([0,90-g,0]).translate([q*r0,0,q*.1]).rotate([0,0,k*360/n+an]))}v=un([un(L),S.cylinder(q*.3,q*.34,q*.24,24)]).trimByPlane([0,0,1],0)}
    return{verde:v,flor:f?f.subtract(v):S.union([])}};
  // cada estilo: niveles de altura [0..1] y radio relativo según el ángulo
  const E={
    facetas:{n:8,z:[0,.3,.66,1],r:(a,t,j)=>[.74,.98,1.04,.93][j],gi:j=>j*.5},
    diamante:{n:6,z:[0,.46,1],r:(a,t,j)=>[.68,1.1,.94][j],gi:j=>j*.5},
    espiral:{n:120,z:[...Array(31)].map((_,i)=>i/30),r:(a,t)=>(.8+.2*Math.sin(t*PI/2))*(1+.05*Math.cos(7*(a+t*.95)))},
    ondas:{n:144,z:[...Array(15)].map((_,i)=>i/14),r:(a,t)=>(.84+.16*t)*(1-.045*(1-Math.abs(Math.sin(9*a)))*1.2)},
    tejido:{n:144,z:[...Array(43)].map((_,i)=>i/42),r:(a,t)=>(.82+.18*Math.sin(t*PI/2))*(1+.034*Math.cos(12*a+(Math.floor(t*7*.9999)%2)*PI)*Math.sin((t*7)%1*PI))},
    liso:{n:96,z:[0,.03,.08,...[...Array(8)].map((_,i)=>.15+.85*i/7)],r:(a,t)=>(.88+.12*t)*(t<.08?.955+.045*Math.sqrt(Math.max(0,1-(1-t/.08)**2)):1)}}[e.estilo]||null;
  const D=e.boca,fa={bajo:.72,normal:.95,alto:1.3}[e.alto]||.95,H0=Math.round(D*fa+8),N=e.cuantos,esc=[1,.8,.62];
  const paso=2*PI/E.n,ang=(i,j)=>i*paso+(E.gi?E.gi(j)*paso:0);
  // radio mínimo de cada nivel (en las caras planas la distancia al centro es menor que en las esquinas)
  const llano=E.n<20?Math.cos(PI/E.n):1,minR=E.z.map((t,j)=>llano*Math.min(...[...Array(E.n)].map((_,i)=>E.r(ang(i,j),t,j))));
  const mMin=t=>{let j=1;while(j<E.z.length-1&&E.z[j]<t)j++;const a=E.z[j-1],b=E.z[j],u=(t-a)/(b-a),v=minR[j-1]+(minR[j]-minR[j-1])*u;return E.n<20?v*.985:v};
  const R=(D/2+PA)/minR.at(-1);
  const fuera=(H,mas=0)=>{const V=[],T=[],n=E.n,m=E.z.length;E.z.forEach((t,j)=>{for(let i=0;i<n;i++){const a=ang(i,j),r=R*E.r(a,t,j)+mas;V.push(r*Math.cos(a),r*Math.sin(a),t*H)}});V.push(0,0,0,0,0,H);const b=n*m,c=b+1;
    for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,p=j*n+i,q=j*n+k,r=p+n,s=q+n;if(E.gi)T.push(p,q,r,q,s,r);else T.push(p,q,s,p,s,r)}
    for(let i=0;i<n;i++){const k=(i+1)%n;T.push(b,k,i,c,(m-1)*n+i,(m-1)*n+k)}return new S(new M.Mesh({numProp:3,vertProperties:new Float32Array(V),triVerts:new Uint32Array(T)}))};
  const dentro=H=>{const p=[],K=24;let r=1e9;const rs=[];for(let i=K;i>=0;i--){const z=SU+(H-SU)*i/K;r=Math.min(r,R*mMin(z/H)-PA);rs.unshift([r,z])}return S.revolve(new X([[[0,SU],...rs.map(([r,z],i)=>i===0?[r-2,z]:i===1?[r,Math.max(z,SU+2)]:[r,z]),[rs.at(-1)[0],H+5],[0,H+5]]],'NonZero'),72)};
  // plantas para imprimir: se posan dentro del tiesto con un tapón que imita la tierra
  // sitio de cada uno
  const dist=D+PA*1.35,sitios=N===1?[[0,0]]:N===2?[[-dist/2,0],[dist/2,0]]:e.orden==='fila'?[[-dist,0],[0,0],[dist,0]]:[0,1,2].map(i=>[dist/Math.sqrt(3)*Math.cos(PI/2+i*2*PI/3+PI),dist/Math.sqrt(3)*Math.sin(PI/2+i*2*PI/3+PI)]);
  const orden=N===3&&e.orden==='fila'?[1,0,2]:[0,1,2],Hs=sitios.map((_,i)=>e.escalera&&N>1?Math.round(H0*(N===2?[1,.72]:esc)[orden[i]]):H0);
  const pon=(m,i)=>m.translate([...sitios[i],0]);
  let cu=un(sitios.map((_,i)=>pon(fuera(Hs[i]),i)));const solo=cu;
  // rellena las rendijas estrechas entre dos, donde no entra la boquilla ni la suciedad
  if(N>1){const pu=[];for(let i=0;i<N;i++)for(let k=i+1;k<N;k++){const d=Math.hypot(sitios[i][0]-sitios[k][0],sitios[i][1]-sitios[k][1]);if(d>dist*1.1)continue;const h=Math.min(Hs[i],Hs[k])*.96,g=Math.atan2(sitios[k][1]-sitios[i][1],sitios[k][0]-sitios[i][0])*180/PI;pu.push(S.cube([d*.55,R*.42,h],true).translate([0,0,h/2]).rotate([0,0,g]).translate([(sitios[i][0]+sitios[k][0])/2,(sitios[i][1]+sitios[k][1])/2,0]))}cu=cu.add(un(pu))}
  const vacio=un(sitios.map((_,i)=>pon(dentro(Hs[i]),i)));
  // cara
  let de=null;if(e.cara!=='no'){const q=[],i0=N===3&&e.orden!=='fila'?[1,2,0]:[...Array(N).keys()];const arco=(cx,cy,r,a0,a1,g)=>{const A=[],n=18;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;A.push([cx+(r+g/2)*Math.cos(a),cy+(r+g/2)*Math.sin(a)])}for(let i=n;i>=0;i--){const a=(a0+(a1-a0)*i/n)*PI/180;A.push([cx+(r-g/2)*Math.cos(a),cy+(r-g/2)*Math.sin(a)])}return new X([A],'NonZero')},ci=(x,y,r)=>X.circle(r,28).translate([x,y]);
    for(const i of i0){if(N===3&&e.orden!=='fila'&&sitios[i][1]>1)continue;const H=Hs[i],k=D/60*Math.min(1,H/(D*.62)),cy=H*.6,g=1.5*Math.max(.85,k),P=[];
      for(const s of[1,-1]){P.push(e.cara==='dormido'?arco(s*9.5*k,cy+2.5*k,3.7*k,200,340,g):ci(s*9.5*k,cy+2*k,2.7*k))}P.push(arco(0,cy-1*k,4.4*k,205,335,g));
      const f=X.union(P).extrude(R*1.4).rotate([90,0,0]);q.push(pon(f.intersect(fuera(H,.9)),i))}de=un(q).subtract(vacio);cu=cu.subtract(de)}
  cu=cu.subtract(vacio);
  // agujeros y marca
  const rb=R*minR[0];if(e.agujeros&&!e.escondite){const r=Math.max(9,rb*.62),n=rb>26?6:5;cu=cu.subtract(un(sitios.map((_,i)=>pon(un([...Array(n)].map((_,k)=>S.cylinder(SU+4,2.6,2.6,20).translate([r*Math.cos(2*PI*k/n+PI/2),r*Math.sin(2*PI*k/n+PI/2),-1]))),i))))}
  if(e.trazos){const cs=e.trazos('NH LABS'),P=cs.flat();if(P.length){const x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),an=2*(Math.max(9,rb*.62)-4.2),k=Math.min(6,an/(x1-x0));cu=cu.subtract(pon(new X(cs.map(c=>c.map(([u,v])=>[(u-(x0+x1)/2)*k,(v-.5)*k]).reverse())).mirror([1,0]).extrude(1.5).translate([0,0,-1]),0))}}
  // plato
  let pl=null;if(e.agujeros&&e.plato&&!e.escondite){const HP=9,cs=cu.trimByPlane([0,0,-1],-HP).project().simplify(.12),hu=(N>1?cs.offset(8).offset(-8):cs).simplify(.12),int=hu.offset(1.7).simplify(.1),ext=int.offset(2.2).simplify(.1);pl=ext.extrude(HP).subtract(int.extrude(HP).translate([0,0,2]));const b=int.bounds(),li=[];for(let x=-200;x<=200;x+=11)li.push(S.cube([2,400,1.4]).translate([x-1,-200,1.99]));const n=un(li).intersect(int.offset(-3).simplify(.1).extrude(9));pl=un([pl,n.subtract(un(sitios.map((_,i)=>pon(S.cylinder(9,4.37,4.37,20),i))))])}
  // plantas impresas: cada una con su tierra, que entra por la boca y se apoya
  const pls=[];if(e.escondite){const MEZ=N===1?['cactus']:N===2?['brazos','roseta']:['cactus','brazos','roseta'];const bor=[];sitios.forEach((_,i)=>{const H=Hs[i],hz=7,zt=H-2.6-hz,rz=z=>R*mMin(z/H)-PA,rc=Math.min(...[...Array(25)].map((_,k)=>rz(zt+(H-zt)*k/24))),rt=rc-.4;const t=e.tipo==='mezcla'||!e.tipo?MEZ[i%MEZ.length]:e.tipo,q=planta(t,D/2),zp=hz-1.6;
      let ti=un([S.cylinder(hz-1,rt,rt,72),S.cylinder(1,rt,rt-.8,72).translate([0,0,hz-1.001])]);const bu=[];for(let k=0;k<30;k++){const a=k*2.399,rr=Math.sqrt((k+.5)/30)*(rt-3.2);bu.push(S.sphere(1.5+((k*7)%5)*.28,12).scale([1,1,.7]).translate([rr*Math.cos(a),rr*Math.sin(a),hz-.3]))}ti=ti.add(un(bu).trimByPlane([0,0,1],2));
      const ve=q.verde.translate([0,0,zp]),fl=q.flor.isEmpty()?q.flor:q.flor.translate([0,0,zp]);pls.push({i,zt,tipo:t,partes:{tierra:ti.subtract(un([ve,fl])),verde:ve,flor:fl},entero:un([ti,ve,fl])});
      const ra=rz(zt)+1.2,ri=rc-2.4;bor.push(pon(S.cylinder(ra-ri+.6,ra,ra,72).subtract(un([S.cylinder(ra-ri,ra,ri,72).translate([0,0,-.001]),S.cylinder(9,ri,ri,72)])).translate([0,0,zt-(ra-ri)-.6]),i))});
    cu=cu.add(un(bor));if(de)de=de.subtract(cu)}
  const zb=Math.round(Math.max(...Hs)*(e.cara==='no'?.34:.24)/.2)*.2,nada=S.union([]);
  const parte=e.pintura==='bano'?{cuerpo:cu.trimByPlane([0,0,1],zb),bano:cu.trimByPlane([0,0,-1],-zb)}:{cuerpo:cu,bano:nada};
  return{pls,cu,de,pl,vacio,Hs,sitios,R,H0,zb,boca:D,partes:{...parte,cara:de||nada,plato:pl||nada},entero:de?cu.add(de):cu}}}

export{tiestero,ESTILOS};
