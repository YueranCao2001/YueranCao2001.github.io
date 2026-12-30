// A cutaway, in arbitrary units. The bays and links illustrate the system
// architecture without reproducing a site's equipment list or floor plan.
export function fleetModel(){
  const pts=[],edges=[],floorPlan=[],paths=[],solids=[],pi=Math.PI;
  const sin=.448,cos=Math.sqrt(1-sin*sin),rise=.505,up=Math.sqrt(1-rise*rise);
  let phase=0,channel=0;
  // World positions [across the hall, towards the viewer, height].
  function project(x,z,h){
    const u=x-270,v=z-180,d=sin*u+cos*v;
    return [cos*u-sin*v,45+rise*d-up*h,.67*(up*d+rise*h)];
  }
  function line(p,c=1,step,travel=0){
    paths.push([p,c,step??(c===0?7:c===2?3.5:4.8),phase,travel,channel]);
  }
  function rect(x,z,w,d,h,c=1){
    line([[x,z,h],[x+w,z,h],[x+w,z+d,h],[x,z+d,h],[x,z,h]],c);
  }
  function block(x,z,w,d,h,b=0,c=1){
    rect(x,z,w,d,b+h,c);
    line([[x,z+d,b+h],[x,z+d,b],[x+w,z+d,b],[x+w,z,b],[x+w,z,b+h]],c);
    line([[x+w,z+d,b],[x+w,z+d,b+h]],c);
    // Suppress fine lines behind opaque machinery but keep the frame open.
    if(h>9)solids.push([x+.6,z+.6,b+.6,x+w-.6,z+d-.6,b+h-.6]);
  }
  function arc(x,z,h,r,c=1,face=false,half=false){
    const n=Math.max(8,Math.ceil((half?pi:2*pi)*r/4.3));
    const start=half?-Math.asin(sin):0;
    const ring=[];
    for(let i=0;i<=n;i++){
      const t=start+(half?pi:2*pi)*i/n,a=r*Math.cos(t),b=r*Math.sin(t);
      ring.push(face?[x+a,z,h+b]:[x+a,z+b,h]);
    }
    line(ring,c,6);
  }
  function panel(x,z,h,w,d,c=1){
    line([[x,z,h],[x+w,z,h],[x+w,z,h+d],[x,z,h+d],[x,z,h]],c);
  }
  // A stepped perimeter and a recessed service aisle define the footprint.
  phase=.01;
  block(0,0,540,360,9,-9);
  for(let x=6;x<539;x+=36)line([[x,360,-5],[x+13,360,-5]],3);
  for(let z=12;z<350;z+=36)line([[540,z,-5],[540,z+13,-5]],3);
  for(let x=18;x<530;x+=42)line([[x,8,0],[x,352,0]],0,11);
  for(let z=18;z<354;z+=42)line([[8,z,0],[532,z,0]],0,11);
  for(const z of [145,215])line([[9,z,1],[528,z,1]],1,6);
  for(let x=22;x<510;x+=28)line([[x,345,1],[x+14,345,1]],0);
  // Rear gantry, open end gable, cross bracing and partial roof purlins.
  phase=.085;
  function truss(a,b,n){
    const at=(i,h=0)=>a.map((v,k)=>v+i*(b[k]-v)/n+(k===2?h:0));
    line([a,b],1,5.2);
    line([at(0,-12),at(n,-12)],1,5.2);
    line(Array.from({length:n+1},(_,i)=>at(i,i%2?-12:0)),1,5.2);
  }
  for(let i=0;i<=5;i++){
    const x=6+i*105;
    line([[x,7,0],[x,7,121],[x,44,130]],1);
    line([[x+5,7,0],[x+5,7,108],[x+5,43,118],[x,44,130]],3);
    line([[x,7,85],[x,28,113]],1);
    if(i===0||i===4){
      line([[x,7,12],[x+105,7,106]],0);
      line([[x,7,106],[x+105,7,12]],0);
    }
  }
  truss([6,7,121],[531,7,121],40);
  line([[6,44,130],[531,44,130]],3,5);
  for(const z of [7,180,353])line([[6,z,0],[6,z,121+(z===180?35:0)]],1);
  truss([6,7,121],[6,180,156],12);
  truss([6,180,156],[6,353,121],12);
  for(const z of [120,241]){
    line([[6,z,0],[6,z,83],[6,z-16,113]],3);
    line([[11,z,0],[11,z,115]],1);
  }
  line([[6,7,109],[6,353,109]],1);
  line([[6,7,74],[6,353,74]],0);
  // Tall process vessels, service ports, two manifold levels and access rails.
  function vessel(x,z,r,h){
    const base=6;
    solids.push([x,z,base,x,z,h-1,r-1]);
    for(const sign of [-1,1]){
      const a=x+sign*cos*r,b=z-sign*sin*r;
      line([[a,b,base],[a,b,h]],1);
    }
    arc(x,z,h,r);arc(x,z,h,r*.77,0);
    for(const y of [base+1,h*.46,h-7])arc(x,z,y,r,1,false,true);
    arc(x,z,h+6,6,2);
    for(const s of [-1,1])line([[x+s*6,z,h],[x+s*6,z,h+6]],1);
    if(r>22){
      for(const a of [0,pi/2,pi,1.5*pi])line([[x+r*Math.sin(a),z+r*Math.cos(a),h],[x+r*Math.sin(a),z+r*Math.cos(a),h+9]],3);
      arc(x,z,h+9,r,3);
    }
    for(const a of [.35,1.35,1.8]){
      const p=[x+r*Math.cos(a),z+r*Math.sin(a)];
      line([[...p,base+5],[...p,h-6]],0,6.2);
    }
  }
  phase=.2;
  block(24,33,190,104,5);
  // Access ladder at the left end of the equipment bank.
  for(const x of [48,59])line([[x,98,5],[x,98,107]],1);
  for(let h=10;h<108;h+=8)line([[48,98,h],[59,98,h]],3);
  for(let i=0;i<3;i++)vessel(58+60*i,72,25,95);
  for(let i=0;i<3;i++){
    const x=58+60*i;
    line([[x,72,102],[x,72,108],[x,65,114],[x,32,114],[x,25,107],[x,25,34]],1);
    line([[x,97,33],[x,107,33],[x,111,29],[x,111,17]],3);
  }
  for(const h of [14,18])line([[35,111,h],[194,111,h]],1,5);
  for(let x=41;x<204;x+=30)line([[x,129,5],[x,129,29]],1);
  line([[41,129,29],[191,129,29]],3);
  // Narrow service stair and rail at the end of the vessel bank. Treads
  // and handrails give the larger equipment a consistent reference scale.
  phase=.24;
  const step=i=>[131-8*i,5+7*i];
  for(const x of [206,224]){
    line([[x,...step(0)],[x,...step(10)],[x,26,75],[x,26,0]],1);
    for(const i of [0,5,10]){
      const [z,h]=step(i);
      line([[x,z,h],[x,z,h+17]],3);
    }
    line([[x,131,22],[x,51,92],[x,26,92],[x,26,75]],1);
  }
  for(let i=0;i<=10;i++)line([[206,...step(i)],[224,...step(i)]],3);
  rect(206,26,18,25,75);
  phase=.31;
  block(229,33,140,104,5);
  for(const x of [255,299,343]){
    vessel(x,64,17,77);
    line([[x,64,83],[x,64,95],[x,75,100],[x,94,100],[x,101,93],[x,101,35]],1);
    block(x-15,98,30,27,31,5);
    panel(x-9,125,20,18,10,2);
    line([[x-9,125,13],[x+9,125,13]],0);
  }
  line([[255,64,88],[343,64,88]],3);
  phase=.38;
  block(385,33,136,104,5);
  for(let i=0;i<2;i++){
    const x=391+i*64;
    block(x,44,56,79,62,5);
    for(const z of [63,101]){
      arc(x+28,z,68,15);arc(x+28,z,68,9,2);
      for(let j=0;j<4;j++){
        const a=pi*.5*j;
        line([[x+28,z,68],[x+28+14*Math.cos(a),z+14*Math.sin(a),68]],3);
      }
    }
    panel(x+7,123,13,42,34);
    for(let j=0;j<5;j++)line([[x+12,123,18+6*j],[x+43,123,18+6*j]],3);
    panel(x+7,123,52,19,8,2);
    for(let j=0;j<5;j++)line([[x+56,54+14*j,13],[x+56,54+14*j,62]],0);
  }
  // Front line. Two jointed arms work along a roller conveyor.
  phase=.47;
  block(26,226,270,103,4);
  block(33,286,253,34,12,17);
  for(let i=0;i<26;i++)line([[38+9.7*i,288,30],[38+9.7*i,318,30]],3);
  for(const x of [44,117,190,261]){
    block(x,300,10,16,13,4);
    block(x-2,294,19,19,13,30);
  }
  function arm(x){
    const z=253;
    block(x-20,z-19,44,40,9,4);
    const limb=(a,b,w)=>{
      const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
      const u=w*(a[1]-b[1])/len,v=w*(b[0]-a[0])/len;
      for(const k of [-1,1])line([[a[0]+u*k,z,a[1]+v*k],[b[0]+u*k,z,b[1]+v*k]],1,3.3);
      line([[a[0],z,a[1]],[b[0],z,b[1]]],0);
    };
    const joints=[[x,22],[x-14,64],[x+24,87],[x+47,64]];
    for(let i=1;i<4;i++)limb(joints[i-1],joints[i],9-i);
    for(let i=0;i<4;i++){
      const [u,v]=joints[i];
      arc(u,z,v,10-i,1,true);arc(u,z,v,5-i/2,2,true);
    }
    line([[x+47,z,60],[x+47,z,51],[x+47,289,51]],3);
    for(const k of [-1,1])line([[x+47,289,51],[x+47+6*k,294,51],[x+47+6*k,294,43]],2);
  }
  arm(69);arm(215);
  block(141,234,38,42,53,4);
  panel(147,276,31,25,17,2);
  for(let i=0;i<3;i++)line([[148,276,14+5*i],[171,276,14+5*i]],1);
  // A scale figure in the service aisle.
  function operator(x,z){
    for(const s of [-1,1]){
      line([[x+4*s,z,1],[x+3*s,z,1],[x+s,z,14],[x+3*s,z,23],[x+5*s,z,21],[x+6*s,z,14]],1,2.7);
    }
    line([[x-3,z,23],[x+3,z,23]],1);
    line([[x-3,z,17],[x+3,z,17]],2,2.4);
    arc(x,z,27,3,1,true);
    line([[x-4,z,28],[x+4,z,28]],2,2.35);
  }
  operator(497,215);
  // Separate cable routes follow the central aisle. Only one is switched.
  phase=.55;
  for(const [i,x] of [117,299,460].entries()){
    const z=i===0?182:164,end=i===0?326:343;
    const branch=i===2?[[x,136,5],[x,164,3],[515,164,3],[526,175,3],[526,306,3],[523,310,6]]:
      [[x,136,5],[x,149,3],[x,z-7,3],[x+7,z,3],[end-7,z,3],[end,z+7,3],[end,270+i*15,3],[end+8,278+i*15,5],[363,278+i*15,6]];
    if(!i)channel=1;
    arc(x,142,6,7,2);
    line(branch,2,3.4,.24);
    channel=0;
  }
  line([[159,235,4],[159,201,4],[309,201,4],[309,328,4],[363,328,4]],2,3,.24);
  // Mark the console inputs on the near side.
  for(const z of [278,293,328]){
    channel=z===278?1:0;
    arc(363,z,8,4,2);
  }
  channel=0;
  // Operator console and I/O rack occupy only the end of the front bay.
  phase=.7;
  block(363,273,160,70,8);
  block(374,303,137,30,13,8);
  block(430,304,23,11,16,21);
  block(368,301,146,12,81,37);
  panel(374,313,42,134,70,1);
  for(let j=0;j<3;j++)panel(388+39*j,333,10,23,6,3);
  for(let j=0;j<3;j++){
    const y=100-22*j;
    phase=.79;
    if(!j)channel=1;
    arc(389,314,y,7,2,true);
    line([[386,314,y],[388,314,y-2],[393,314,y+3]],2);
    const trace=Array.from({length:36},(_,i)=>[404+i*2.8,314,y+(j===0?5*Math.sin(i*.35)+3*Math.sin(i*.8):j===1?6*Math.tanh((i-14)/4)-2*Math.cos(i*.4):5*Math.cos(i*.51))]);
    line(trace,2,4.7,.2);
    channel=0;
  }
  phase=.73;
  channel=-1;
  line([[386,314,106],[386,314,94]],2,2);
  line([[392,314,106],[392,314,94]],2,2);
  line([[404,314,100],[407,314,104],[420,314,96],[429,314,99]],2,2.4);
  line([[429,314,92],[429,314,108]],2,2.4);
  rect(23,31,193,108,7,2);
  for(const x of [58,118,178])arc(x,72,95,25,2);
  // Projected warning beacon sits on the affected equipment, not over other bays.
  const [bx,by,bd]=project(118,72,105);
  channel=0;
  // Cast towards the orthographic camera once at model construction, never
  // per frame. Hidden floor grids and pipes otherwise obscure the smaller bays.
  const dx=sin*up,dz=cos*up,dh=rise;
  function hidden(x,z,h){
    for(const s of solids){
      if(x>=s[3]+(s[6]||0)||z>=s[4]+(s[6]||0)||h>=s[5])continue;
      const lo=Math.max(.01,(s[2]-h)/dh),hi=(s[5]-h)/dh;
      if(s[6]){
        const u=x-s[0],v=z-s[1],t=Math.min(hi,Math.max(lo,-(u*dx+v*dz)/(up*up)));
        if((u+t*dx)**2+(v+t*dz)**2<s[6]*s[6])return true;
      }else if(Math.max(lo,(s[0]-x)/dx,(s[1]-z)/dz)<Math.min(hi,(s[3]-x)/dx,(s[4]-z)/dz))return true;
    }
    return false;
  }
  function sample(p,c,pitch,start,travel,mode,icon=false){
    let prev=-1;
    for(let j=1;j<p.length;j++){
      const [x,z,h]=p[j-1],[X,Z,H]=p[j],dx=X-x,dz=Z-z,dh=H-h;
      const n=Math.max(1,Math.ceil(Math.hypot(dx,dz,dh)/pitch));
      for(let i=j===1?0:1;i<=n;i++){
        const t=i/n,a=x+dx*t,b=z+dz*t,f=h+dh*t;
        if(!icon&&hidden(a,b,f)){prev=-1;continue}
        const pos=icon?[bx+a,by+b,bd+f]:project(a,b,f);
        // Keep a clear area behind the beacon in the isolated state.
        const behind=!icon&&!mode&&(Math.abs(pos[0]-bx)+Math.abs(pos[1]-by+39)<28);
        const k=pts.length,sequence=start+travel*(j-1+t)/(p.length-1);
        pts.push([...pos,c,sequence,behind?1:mode]);
        floorPlan.push(icon?[bx,by+88]:[pos[0],pos[1]+up*f-48]);
        if(prev!==-1&&c)edges.push([prev,k,c===2]);
        prev=k;
      }
    }
  }
  for(const spec of paths)sample(...spec);
  function badge(p){sample(p.map(([x,y])=>[x,.91*y,25]),2,1.95,.46,0,-1,true)}
  badge([[0,-3],[0,-18]]);badge([[0,-18],[-23,-41],[0,-64],[23,-41],[0,-18]]);
  badge([[0,-52],[0,-39]]);badge([[-1,-33],[1,-33],[1,-31],[-1,-31],[-1,-33]]);
  return {pts,edges,floorPlan};
}
