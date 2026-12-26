// NH-NODO Bolsillo: placa encima, batería debajo y GPS de pie junto a la antena. Medidas en mm.
const BOL={"plana":{"L":72.9,"A":41.6,"Z":26.26,"zj":23.06,"zt":13.8,"px":2.77,"py":8.1,"cy":20.8,"zP":20.96,"xs":62.47,"ys":29.15,"zs":8.2,"xp":64.8,"xe":70.5,"yg":23.1,"gw":20.5,"gh":18.4,"xb":56.0,"zc":11.45,"tx":67.3,"ty":35.8,"zd":[53.57,3.2,69.7,31.5],"za":[4.6,4.6,68.3,37.0],"zs_":[53.57,3.2,69.7,38.4]},"14500":{"L":78.1,"A":35.0,"Z":30.66,"zj":27.46,"zt":18.8,"px":2.77,"py":4.8,"cy":17.5,"zP":25.36,"xs":69.4,"ys":27.2,"zs":8.2,"xp":70.0,"xe":75.7,"yg":21.0,"gw":18.4,"gh":20.5,"xb":61.7,"zc":9.35,"tx":72.5,"ty":29.2,"zd":[53.57,3.2,74.9,24.9],"za":[4.6,4.6,73.5,30.4],"zs_":[53.57,3.2,74.9,31.8]},"18650":{"L":94.6,"A":35.0,"Z":33.16,"zj":29.96,"zt":21.3,"px":2.77,"py":4.8,"cy":17.5,"zP":27.86,"xs":85.9,"ys":27.2,"zs":8.2,"xp":86.5,"xe":92.2,"yg":21.0,"gw":18.4,"gh":20.5,"xb":78.2,"zc":11.45,"tx":89.0,"ty":29.2,"zd":[53.57,3.2,84.6,31.8],"za":[4.6,4.6,90.0,30.4],"zs_":[53.57,3.2,91.4,31.8]}};
// Los dibujos se leen con la caja de pie: arriba es el extremo de la antena (+x). z = arte, 0,6 mm
function hundido(d,[x0,y0,x1,y1]){
  const cx=(x0+x1)/2,cy=(y0+y1)/2,S=.02,cs=d.cs.map(p=>p.map(([u,v])=>[cx+v,cy+u])),placa=[],arte=[];
  const niv=cs.map((p,i)=>cs.filter((o,j)=>j!==i&&dentro(p[0],o)).length),hijos=i=>cs.filter((p,j)=>niv[j]===niv[i]+1&&dentro(p[0],cs[i]));
  prisma(placa,rect(x0-S,y0-S,x1+S,y1+S),cs.filter((_,j)=>!niv[j]),0,.6+S);
  cs.forEach((p,j)=>niv[j]%2?prisma(placa,p,hijos(j),0,.6+S):prisma(arte,p,hijos(j),0,.6));
  return{placa,arte,letra:d.letra,mod:d.modulo,logo:0};
}
const zonaTapa=e=>{const P=BOL[e.bat],[x0,y0,x1,y1]=e.cierre==='tornillo'?P.zd:P.zs_;return[x0,P.A-y1,x1,P.A-y0]};
function dibujosBol(e){
  const P=BOL[e.bat],zt=zonaTapa(e),za=P.za,w=z=>z[3]-z[1]-1.2,h=z=>z[2]-z[0]-1.2,limpio={...e,texto:'',qrTexto:e.qrTexto};
  const D={nada:{icono:'nada',texto:''},nh:{icono:'nh',texto:''},mpwrd:{icono:'mpwrd',texto:''},nombre:{icono:e.icono==='mpwrd'?'nh':e.icono,texto:e.texto},qr:{icono:'qr',texto:e.texto}}[e.detras];
  const f=hundido(dibujo(limpio,w(zt),h(zt)),zt),ta=dibujo({...e,...D},w(za),h(za)),a=hundido(ta,za);
  if(e.detras==='mpwrd'&&ta.cs.length){const b=caja2([ta.cs[0]]);a.logo=b[3]-b[1]}
  return{frente:f,atras:a};
}
// Para colgarla: se suma por fuera, el interior no cambia
function extrasBol(e){
  const P=BOL[e.bat],caja=[],L=P.L,A=P.A;
  // vista de frente: la derecha es y=0 y la izquierda y=A; a la izquierda va por debajo de la salida de antena
  if(e.colgar==='derecha')prisma(caja,[[L-21,2.2],...arcoP(L-13,-4.6,6.6,180,360,28),[L-5,2.2]],[circulo(L-13,-4.6,3.4,32)],0,7);
  if(e.colgar==='izquierda'){const x=P.xs-15.6;prisma(caja,[[x+8,A-2.2],...arcoP(x,A+4.6,6.6,0,180,28),[x-8,A-2.2]],[circulo(x,A+4.6,3.4,32)],0,7)}
  if(e.colgar==='arriba'){const y=12;prisma(caja,[[L-2.2,y-8],...arcoP(L+4.6,y,6.6,-90,90,28),[L-2.2,y+8]],[circulo(L+4.6,y,3.4,32)],0,7)}
  if(e.colgar==='correa'){const c=L/2-3,l=(x,y,w,h,r)=>contorno({esquina:'redonda',ex:w,ey:h,r},0).map(([u,v])=>[u+x,v+y]);
    for(const s of[1,-1])prisma(caja,l(c,s>0?A+3.4:-3.4,33,11.2,3),[l(c,s>0?A+4.6:-4.6,27,4.2,1.5)],0,5)}
  return caja;
}
