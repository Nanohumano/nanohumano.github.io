// Hace los maletines en segundo plano, para que la página no se pare
import Modulo from '/bichos/manifold.js';import{maletero}from'./maletin.js?v=58';
let F=null,ult=null;const listo=(async()=>{const M=await Modulo();M.setup();F=maletero(M);F.S=M.Manifold})();
const malla=(m,plano,ang=32)=>{if(!m||m.isEmpty())return null;const g=(plano?m:m.calculateNormals(0,ang)).getMesh(),n=g.numProp,k=g.numVert,V=new Float32Array(k*3),N=plano?null:new Float32Array(k*3);for(let i=0;i<k;i++)for(let j=0;j<3;j++){V[i*3+j]=g.vertProperties[i*n+j];if(N)N[i*3+j]=g.vertProperties[i*n+3+j]}return{V,N,I:new Uint32Array(g.triVerts)}};
const boca=(m,z)=>m.transform([1,0,0,0, 0,-1,0,0, 0,0,-1,0, 0,0,z,1]),tumba=m=>m.transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,2.05,1]);
onmessage=async({data:{id,que,e}})=>{try{await listo;
  if(que==='haz'){const r=ult=F(e),S=[],q=m=>{const g=malla(m,false);if(g)S.push(g.V.buffer,g.I.buffer,g.N.buffer);return g},w=m=>r.poner(m,0),mg=r.mango&&r.mango.translate([0,0,-3.2]).transform([1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1]);
    const p={base:q(r.base),tapa:q(r.tapa),arte:q(r.arte),pal:q(w(r.pal)),gancho:q(w(r.gancho)),pin:q(r.pinL.transform([0,1,0,0, 0,0,1,0, 1,0,0,0, -r.LP/2+1.3,0,0,1])),mango:q(mg),band:r.band.map(b=>({z:b.z,m:q(b.m)}))};
    const vol=[r.base,r.tapa,r.pal,r.gancho,r.mango,...r.band.map(b=>b.m)].reduce((a,m)=>a+(m?m.volume():0),0)+(r.xC.length-1)*(r.pal.volume()+r.gancho.volume());
    postMessage({id,p,vol,...Object.fromEntries(['xC','xB','asa','argo','P','Z','X0','Y0','hb','hl','B','C','UE','VA','VC','LP','ix','iy','fuera','cama','Ln'].map(k=>[k,r[k]])),n:r.band.map(b=>b.n||0)},S)}
  else{const r=ult,m={};const mete=(k,x)=>{if(x)m[k]=malla(x,true)};
    if(que==='prueba'){const x=r.xC[0],C=F.S.cube([r.LP+5,26,r.P+20-Math.max(0,r.P-48)],true).translate([x,-r.Y0+4,r.P-10+0]),a=r.base.intersect(F.S.cube([r.LP+5,30,52],true).translate([x,-r.Y0+2,r.P-26])),b=r.tapa.intersect(F.S.cube([r.LP+5,30,60],true).translate([x,-r.Y0+2,r.P+26])),za=a.boundingBox().min[2];mete('base',a.translate([-x,r.Y0,-za]));mete('tapa',boca(b,r.Z).translate([-x,-r.Y0,0]))}
    else{mete('base',r.base);mete('tapa',boca(r.tapa,r.Z));if(r.arte)mete('arte',boca(r.arte,r.Z));mete('mango',r.mango);r.band.forEach((b,i)=>mete('band'+(i+1),b.m));mete('junta',r.junta)}
    mete('palanca',r.pal.transform([0,0,-1,0, 0,1,0,0, 1,0,0,0, 0,0,r.uf,1]));mete('gancho',r.gancho.translate([0,0,7]));mete('pin',tumba(r.pinL));mete('pinC',tumba(r.pinC));mete('pinA',tumba(r.pinA));
    postMessage({id,m,nc:que==='prueba'?1:r.xC.length,nb:r.xB.length,asa:!!r.asa})}
}catch(x){postMessage({id,error:String(x&&x.message||x)})}};
