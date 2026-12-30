// Conceptual twin of two independent control paths, not a plant drawing.
// Coordinates are camera-space samples. Depth is retained for the 3D turn.
// channel +1 appears when connected, -1 when isolated, 0 in both states.
export function fleetModel(){
  const pts=[],edges=[],tau=Math.PI*2;
  let phase=.1,channel=0;
  function stroke(points,c=1,pitch=c===0?5:c===2?3.05:3.7,advance=0){
    let prev;
    for(let j=1;j<points.length;j++){
      const [x,y,z=0]=points[j-1],[u,v,d=0]=points[j];
      const n=Math.max(1,Math.ceil(Math.hypot(x-u,y-v,.45*(d-z))/pitch));
      for(let i=j===1?0:1;i<=n;i++){
        const t=i/n,k=pts.length;
        pts.push([x+(u-x)*t,y+(v-y)*t,z+(d-z)*t,c,phase+advance*(j-1+t)/(points.length-1),channel]);
        if(c&&prev!==undefined)edges.push([prev,k,c===2]);
        prev=k;
      }
    }
  }
  function ellipse(x,y,rx,ry,z,c=1,half=false,depth=0){
    const n=Math.max(10,Math.ceil((half?.8:1.6)*(rx+ry)/3));
    stroke(Array.from({length:n+1},(_,j)=>{
      const a=(half?Math.PI:tau)*j/n;
      return [x+rx*Math.cos(a),y+ry*Math.sin(a),z+depth*Math.sin(a)]
    }),c,5);
  }
  function box(x,y,w,h,z,c=1,r=0){
    const q=[[r,0],[w-r,0],[w,r],[w,h-r],[w-r,h],[r,h],[0,h-r],[0,r],[r,0]];
    stroke(q.map(([a,b])=>[x+a,y+b,z]),c);
  }
  // Offset skids keep pipework visible in a shallow, three-quarter view.
  function skid(y,z){
    const top=[[-312,y,z],[-258,y-24,z-54],[-93,y-6,z-54],[-147,y+20,z],[-312,y,z]];
    // Break the rear edge where it passes behind the equipment.
    stroke([top[0],[-296,y-7,z-16]]);
    stroke([[-228,y-21,z-48],[-207,y-19,z-48]]);
    stroke([[-156,y-13,z-54],top[2],top[3],top[4]]);
    stroke([top[0],[-312,y+9,z],[-147,y+29,z],[-93,y+3,z-54],top[2]]);
    stroke([top[3],[-147,y+29,z]]);
    for(let i=0;i<4;i++){
      const x=-301+42*i;
      stroke([[x,y+6+i*5,z],[x+18,y+8+i*5,z]],3);
    }
  }
  function vessel(x,y,r,h,z){
    const a=y-h;
    ellipse(x,a,r,.33*r,z,1,false,r);
    ellipse(x,a-1,r*.83,.255*r,z,0,false,r*.8);
    for(const k of [-1,1])stroke([[x+k*r,a,z],[x+k*r,y,z]]);
    for(const dy of [0,5,h*.4,h*.75,h-5,h])ellipse(x,a+dy,r,.33*r,z,dy===5?3:1,true,r);
    for(let i=-3;i<=3;i++){
      const b=i*.265,s=Math.sqrt(1-b*b);
      stroke([[x+r*b,a+6+.33*r*s,z+r*s],[x+r*b,y-4+.33*r*s,z+r*s]],0,6.3);
    }
    ellipse(x,a-8,r*.37,r*.13,z,2,false,r*.36);
    ellipse(x,a-2,r*.37,r*.13,z,1,true,r*.36);
    for(const k of [-1,1])stroke([[x+k*r*.37,a-8,z],[x+k*r*.37,a-2,z]]);
  }
  function cabinet(x,y,z){
    const h=48,w=32;
    stroke([[x,y-h,z],[x+17,y-h-9,z-18],[x+w+17,y-h-5,z-18],[x+w,y-h+4,z],[x,y-h,z],[x,y,z],[x+w,y+4,z],[x+w+17,y-5,z-18],[x+w+17,y-h-5,z-18]]);
    stroke([[x+w,y-h+4,z],[x+w,y+4,z]]);
    box(x+6,y-h+10,19,10,z,2,1);
    for(let i=0;i<4;i++)stroke([[x+6,y-21+i*5,z],[x+24,y-19+i*5,z]],1);
    for(let i=0;i<3;i++)stroke([[x+w+4+i*4,y-h+5-i*2,z-5-i*4],[x+w+4+i*4,y-3-i*2,z-5-i*4]],0);
  }
  phase=.02;
  skid(-50,-34);skid(134,68);
  for(const [y,z] of [[-50,-34],[134,68]]){
    phase=.09;
    const upper=y<0;
    // Overhead manifold and front return. Build pipe pairs before the vessels.
    const h=upper?91:69;
    for(const b of [0,6]){
      stroke([[-263+b,y-h-13,z-13],[-263+b,y-h-21+b,z-13],[-255+b,y-h-28+b,z-13],[-191-b,y-h-21+b,z-13],[-185-b,y-h-13+b,z-13],[-185-b,y-(upper?72:56),z-13]],1);
      stroke([[-228,y-18-b,z+16],[-214,y-16-b,z+16],[-208,y-21-b,z+16],[-208,y-34+b,z+16],[upper?-196:-205,y-33+b,z+16]],3);
    }
    phase=.16;vessel(-262,y-6,34,h,z-12);
    if(upper)vessel(-181,y-10,25,54,z-27);
    else{
      // Compressor housing and coupling, seen from the driven end.
      const cy=y-29;
      ellipse(-188,y-56,7,2.8,z-13,1);
      for(const k of [-1,1])stroke([[-188+6*k,y-56,z-13],[-188+6*k,y-51,z-11]],1);
      for(const k of [-1,1])stroke([[-190,cy+k*24,z],[-170,cy-9+k*24,z-20],[-159,cy-6+k*23,z-20]],1);
      for(let j=0;j<4;j++)ellipse(-176+j*5,cy-7+j*.65,18,23,z-23,1);
      ellipse(-185,cy,21,25,z,1);ellipse(-185,cy,15,18,z,2);ellipse(-185,cy,5,6,z,1);
      for(let j=0;j<6;j++){
        const a=j*tau/6;
        stroke([[-185+5*Math.cos(a),cy+6*Math.sin(a),z],[-185+14*Math.cos(a+.45),cy+17*Math.sin(a+.45),z]],3)
      }
    }
    phase=.28;cabinet(-157,y+6,z+3);
    ellipse(-108,y-22,5,5,z-15,2);
  }
  // Two separate traces, terminated at distinct input jacks. The unbroken
  // lower trace has the same particles and sample positions in both states.
  for(const upper of [true,false]){
    const y=upper?-72:112,port=upper?-70:42;
    phase=.34;
    stroke(upper?[[-103,y],[-73,port]]:[[-103,y],[-91,y],[-70,port]],3,3.2,.06);
    if(upper){
      channel=-1;phase=.47;
      stroke([[-50,port-18],[-32,port],[-50,port+18],[-68,port],[-50,port-18]],2,2.65);
      stroke([[-50,port-9],[-50,port+2]],2,1.8);
      ellipse(-50,port+8,1.45,1.45,1,2);
      channel=1;
    }
    phase=.4;
    stroke([[upper?-73:-70,port],[-24,port],[9,port]],2,2.8,.17);
    stroke([[-5,port-7],[5,port],[-5,port+7]],2);
    channel=0;
    ellipse(14,port,5,5,0,1);
  }
  // Bezel, pedestal and a divided control display.
  phase=.47;
  stroke([[139,94,0],[135,122,8],[101,134,34],[100,139,34],[230,139,34],[229,134,34],[193,122,8],[189,94,0]]);
  stroke([[101,134,34],[229,134,34]]);
  for(let y=100;y<124;y+=5)stroke([[140,y,8],[188,y,8]],0);
  box(20,-136,288,230,0,1,10);box(28,-128,272,198,1,1,5);
  stroke([[24,-132,0],[31,-140,-11],[38,-143,-11],[304,-143,-11],[315,-133,-11],[315,79,-11],[305,91,0]]);
  stroke([[305,-132,0],[313,-138,-11]],0);
  ellipse(165,82,3,3,1,2);
  phase=.53;
  stroke([[29,-105],[300,-105]]);
  for(let i=0;i<3;i++)ellipse(42+i*11,-116,2.5,2.5,2,i?1:2);
  for(let i=0;i<3;i++)stroke([[245+i*15,-116],[255+i*15,-116]],3);
  stroke([[29,-18],[300,-18]]);
  for(const upper of [true,false]){
    const y=upper?-62:26;
    phase=.58;
    for(let i=-1;i<=1;i++)stroke([[92,y+i*22],[280,y+i*22]],0,6);
    for(let i=0;i<=6;i++)stroke([[94+i*31,y-28],[94+i*31,y+28]],0,6);
    if(upper){
      channel=-1;phase=.68;
      // Freeze the last valid samples, leaving a blank interval, never a false zero.
      stroke([[50,y-6],[50,y-14],[54,y-19],[64,y-19],[68,y-14],[68,y-6]],2);
      box(44,y-6,30,23,1,2,3);stroke([[59,y+2],[59,y+10]],2);
      for(let i=-23;i<28;i+=9)stroke([[163,y+i],[163,y+i+4]],2);
      channel=1;
    }
    phase=.57;
    ellipse(59,y,17,17,1,2);
    stroke([[50,y],[57,y+7],[69,y-8]],2,2.3);
    channel=0;
    const trace=i=>[94+i*3,y+ (upper?9*Math.sin(i*.24)-19*Math.exp(-((i-19)**2)/12)+13*Math.exp(-((i-35)**2)/17):15*Math.cos(i*.22)*Math.exp(-i/47)+(1-8*Math.tanh((i-19)/1.4))+3*Math.sin(i*.48)),3];
    for(let i=0;i<62;i++){
      channel=upper&&i>=23?1:0;phase=.61+.36*i/62;
      stroke([trace(i),trace(i+1)],2,3.7);
    }
    phase=.99;ellipse(...trace(62).slice(0,2),4,4,4,2);
    channel=0;
  }
  return {pts,edges};
}
