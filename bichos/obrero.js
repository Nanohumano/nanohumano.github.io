// Hace los bichos en segundo plano, para que la página no se pare
import Modulo from './manifold.js';import{bichero}from'./bicho.js?v=46';
let B=null,U=null,ult=null;const listo=(async()=>{const M=await Modulo();M.setup();U=M.Manifold;B=bichero(M)})();
const malla=(m,plano)=>{if(m.isEmpty())return null;const g=(plano?m:m.calculateNormals(0,38)).getMesh(),n=g.numProp,k=g.numVert,V=new Float32Array(k*3),N=plano?null:new Float32Array(k*3);for(let i=0;i<k;i++)for(let j=0;j<3;j++){V[i*3+j]=g.vertProperties[i*n+j];if(N)N[i*3+j]=g.vertProperties[i*n+3+j]}return{V,N,I:new Uint32Array(g.triVerts)}};
onmessage=async({data:{id,que,e,letras}})=>{try{await listo;
  if(que==='haz'){const r=ult=B({...e,trazos:l=>letras[l]||[]}),S=[],K=r.K,lp=e.estilo==='lowpoly';
    const Z=r.Z.map(z=>({j:z.j&&z.j.map(x=>x*K),p:z.p,brazo:z.brazo,partes:Object.fromEntries(Object.entries(z.partes).map(([k,m])=>{const q=malla(m,lp);if(q){for(let i=0;i<q.V.length;i++)q.V[i]*=K;S.push(q.V.buffer,q.I.buffer);if(q.N)S.push(q.N.buffer)}return[k,q]}))}));
    let b=null,v=0;for(const z of r.Z){const q=z.entero.boundingBox();v+=z.entero.volume();b=b?{min:b.min.map((x,i)=>Math.min(x,q.min[i])),max:b.max.map((x,i)=>Math.max(x,q.max[i]))}:{min:[...q.min],max:[...q.max]}}
    postMessage({id,Z,caja:{min:b.min.map(x=>x*K),max:b.max.map(x=>x*K)},vol:v*K**3},S)}
  else{const J=(...k)=>{const l=ult.Z.flatMap(z=>k.map(q=>q==='entero'?z.entero:z.partes[q])).filter(m=>!m.isEmpty());return l.length?malla(U.union(l).scale(ult.K),true):null};
    postMessage({id,m:que==='uno'?{todo:J('entero')}:{lomo:J('lomo'),barriga:J('barriga','detalle'),ojos:J('ojos'),brillo:J('brillo'),lengua:J('lengua')}})}
}catch(x){postMessage({id,error:String(x&&x.message||x)})}};
