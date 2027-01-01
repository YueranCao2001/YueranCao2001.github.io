// Parametric point sets in arbitrary units. All illustrations are schematic.
import {fleetModel} from './fleet.js?v=prism-87';
const fields=new Map();
export function cloud(topic){
  if(fields.has(topic))return fields.get(topic);
  if(topic==='fleet'){fields.set(topic,fleetModel());return fields.get(topic)}
  const pts=[],edges=[];
  function point(x,y,z,c=1){
    const a=.9*x-.436*z,d=.436*x+.9*z;
    pts.push([a,-.88*y+.475*d,.475*y+.88*d,c]);
  }
  function line(a,b,c=1){
    const [x,y,z]=a,u=b[0]-x,v=b[1]-y,w=b[2]-z;
    const n=Math.max(1,Math.ceil(Math.hypot(u,v,w)/(c===0?5.8:c===2?3.7:4.9)));
    for(let i=0;i<=n;i++){
      if(i&&c!==0)edges.push([pts.length-1,pts.length,c===2]);
      point(x+u*i/n,y+v*i/n,z+w*i/n,c);
    }
  }
  function path(p,c=1){for(let i=1;i<p.length;i++)line(p[i-1],p[i],c)}
  function circle(x,y,z,r,c=1,plane='xz'){
    const n=Math.max(9,Math.round(2*Math.PI*r/(c===0?5.8:c===2?3.5:4.4)));
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n,b=Math.cos(a)*r,d=Math.sin(a)*r;
      if(c!==0)edges.push([pts.length,i===n-1?pts.length-i:pts.length+1,c===2]);
      point(x+(plane==='yz'?0:b),y+(plane==='xz'?0:d),z+(plane==='xy'?0:plane==='yz'?b:d),c);
    }
  }
  function tank(x,y,z,r,h,c=1){
    circle(x,y,z,r,c);circle(x,y+h,z,r,c);
    const n=Math.ceil(Math.PI*2*r/6);
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;
      line([X,y,Z],[X,y+h,Z],Math.abs(Math.cos(a+.45))>.985?c:0);
    }
    for(let i=6;i<r-3;i+=6)circle(x,y+h,z,i,0);
  }
  function box(x,y,z,w,h,d,c=1,fillFace=true){
    const l=x-w/2,r=x+w/2,b=z-d/2,f=z+d/2,t=y+h;
    for(const j of [y,t])path([[l,j,b],[r,j,b],[r,j,f],[l,j,f],[l,j,b]],c);
    for(const i of [l,r])for(const k of [b,f])line([i,y,k],[i,t,k],c);
    for(let X=l+5;X<r-2;X+=5)for(let Z=b+5;Z<f-2;Z+=5)point(X,t,Z,0);
    for(let Y=y+5;Y<t-2;Y+=5){
      if(fillFace)for(let X=l+5;X<r-2;X+=5)point(X,Y,f,0);
      for(let Z=b+5;Z<f-2;Z+=5)point(r,Y,Z,0);
    }
  }
  // Mark construction phases in drawing order. The renderer can then trace
  // dependencies across panels without sorting the projected points by x.
  let cursor=0;
  function sweep(start,end){
    const n=pts.length-cursor;
    for(let i=0;i<n;i++)pts[cursor+i][4]=start+(end-start)*i/Math.max(n-1,1);
    cursor=pts.length;
  }
  // Keep the final drawing as the canonical geometry, including the SVG fallback.
  // Each moving group shares one displacement so outlines and hatching stay together.
  const slide=(distance,build)=>{
    const start=pts.length;build();
    for(let i=start;i<pts.length;i++)pts[i][6]=distance;
  };
  const g={point,line,path,box,tank,circle,sweep,slide};
  if(topic==='sectionBase'||topic==='sectionTrial')sectionPreview(g,topic==='sectionTrial');
  else {lab(topic,g);plant(topic,g);modules(topic,g);engineering(topic,g);}
  if(topic==='contact'){
    for(let y=-72;y<=72;y+=12)circle(-60,y,0,Math.sqrt(84*84-y*y),y===0?3:0);
    for(let k=0;k<12;k++){
      const phi=k*Math.PI/12;
      for(let j=0;j<130;j++){
        const a=j*Math.PI/65;
        point(-60+84*Math.sin(a)*Math.cos(phi),84*Math.cos(a),84*Math.sin(a)*Math.sin(phi),k%3?0:3);
      }
    }
    // Share the exact tail anchor with both ends of the orbit. A partial
    // turn leaves a loose end in front of the globe at most camera angles.
    const flight=[],steps=112,tailAngle=6.075;
    for(let j=0;j<steps;j++){
      const a=tailAngle+2*Math.PI*j/steps;
      flight.push([-42+Math.cos(a)*158,26+Math.cos(a)*56+Math.sin(a)*33,Math.sin(a)*126]);
    }
    const tail=flight[0],[x,y,z]=tail,tip=[x+79,y+58,z-36];
    path([...flight,tail],3);
    const fold=[x+7,y-7,z],wing=[x+26,y-27,z];
    const joint=fold.map((v,k)=>v+.45*(wing[k]-v));
    path([tip,[x-22,y+18,z],tail,tip,wing,joint,fold,tip],2);
    path([tail,[x+3,y-32,z],joint],1);
    for(let j=0;j<=14;j++){
      const a=j/14;
      line([x+79*a,y+58*a,z-36*a],[x+26+53*a,y-27+85*a,z-36*a],0);
    }
  }
  const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
  for(const v of pts)for(let j=0;j<3;j++){
    low[j]=Math.min(low[j],v[j]);high[j]=Math.max(high[j],v[j]);
  }
  const scale=Math.min(619/(high[0]-low[0]),349/(high[1]-low[1]));
  for(const v of pts)for(let j=0;j<3;j++)v[j]=(v[j]-(high[j]+low[j])/2)*scale;
  const model={pts,edges,sequenced:cursor>0};
  if(g.axis)model.axis=g.axis.map(v=>v*scale);
  fields.set(topic,model);return model;
}

function lab(topic,g){
  const {line,path,box,tank,circle,point}=g;
  const ring=(x,y,z,r,c)=>circle(x,y,z,r,c,'xy');
  const rect=(x,y,z,w,h,c=1)=>path([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z]],c);
  if(topic==='workspace'){
    // Engineering model in the preview pane.
    function preview({line,path,box,tank,circle}){
    const ring=(x,y,z,r,c)=>circle(x,y,z,r,c,'xy');
    const joint=(x,y,z,r)=>{
      ring(x,y,z+15,r,1);
      ring(x,y,z+16,r*.54,2);
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,b=x+r*Math.cos(a),d=y+r*Math.sin(a);
        line([b,d,z-15],[b,d,z+15],i%4===0?3:0);
      }
    };
    const link=(x,y,X,Y,r,R)=>{
      const a=Math.atan2(Y-y,X-x),u=Math.cos(a),v=Math.sin(a);
      // Stop the infill at the pivot bores. Showing the hidden rear face
      // through the front otherwise makes each joint opaque at phone scale.
      for(const d of [-12,12]){
        for(let k=0;k<=5;k++){
          const j=k*.4-1;
          const front=Math.sqrt(Math.max(0,1-j*j)),A=r*front,B=R*front;
          const edge=k===0||k===5;
          if(d<0&&!edge)continue;
          line([x+u*A-v*r*j,y+v*A+u*r*j,15+d],[X-u*B-v*R*j,Y-v*B+u*R*j,15+d],edge?1:0);
        }
      }
      for(let k=0;k<=10;k++){
        const i=k/10;
        const t=r+(R-r)*i,b=x+(X-x)*i-v*t,f=y+(Y-y)*i+u*t;
        line([b,f,3],[b,f,27],0);
      }
    };
    box(-118,0,15,106,9,98);tank(-118,9,15,42,16,3);tank(-118,25,15,34,12);
    circle(-118,20,15,43,2);box(-118,37,15,43,27,39);
    link(-118,61,-177,165,22,17);joint(-118,61,15,25);
    link(-177,165,-41,208,17,13);joint(-177,165,15,21);
    link(-41,208,2,145,11,9);joint(-41,208,15,17);joint(2,145,15,13);
    tank(2,118,15,13,14,3);box(2,108,15,48,10,21,1);
    for(const side of [-1,1])for(const z of [10,20]){
      const x=2+side*21;
      path([[x,108,z],[x,90,z],[x-side*7,84,z],[x-side*7,74,z]],2);
      line([x+side*3,108,z],[x+side*3,89,z],1);
    }
    box(2,53,15,25,24,25,2);
    box(2,0,15,65,12,61,3);box(2,12,15,49,5,47);
    }
    const viewport=q=>[q[0]*.54+47,q[1]*.54+89,q[2]*.20+24];
    preview({
      line:(a,b,c)=>line(viewport(a),viewport(b),c),
      path:(q,c)=>path(q.map(viewport),c),
      circle:(x,y,z,r,c,p)=>circle(...viewport([x,y,z]),r*.54,c,p),
      tank:(x,y,z,r,h,c)=>tank(...viewport([x,y,z]),r*.54,h*.54,c),
      box:(x,y,z,w,h,d,c)=>box(...viewport([x,y,z]),w*.54,h*.54,d*.23,c)
    });
    g.sweep(.21,.54);
    // Workspace frame, navigator, prompt and pinned review panel.
    // Clip the rear window against the overhanging review sheet in
    // projected space. Its frame must not cut the progress indicator.
    for(const z of [0,-8]){
      const rise=(28-z)*.475*(.9+.436*.436/.9)/.88;
      path([[201,80-rise,z],[201,0,z],[-199,0,z],[-199,252,z],[201,252,z],[201,217-rise,z]],z?3:1);
    }
    for(const x of [-199,201])for(const y of [0,252])line([x,y,0],[x,y,-8],1);
    line([-199,229,0],[201,229,0]);line([-101,229,0],[-101,0,0],1);
    for(let j=0;j<3;j++)ring(-184+11*j,240,0,3.1,j?1:2);
    line([-55,240,0],[78,240,0],3);
    for(let j=0;j<6;j++){
      const y=201-j*25,k=j===2?2:1;
      if(j===2)rect(-190,y-9,1,80,19,2);
      path([[-183,y+5,1],[-178,y,1],[-183,y-5,1]],k);
      line([-167,y,1],[-124-(j%3)*10,y,1],k);
    }
    ring(-177,21,1,8,3);line([-160,21,1],[-125,21,1],1);
    rect(-81,15,1,261,40,3);line([-67,26,1],[-67,44,1],2);
    for(const [x,w] of [[-57,13],[-40,39],[5,27],[37,45]])line([x,35,1],[x+w,35,1],1);
    ring(159,35,1,11,2);path([[154,35,1],[159,40,1],[164,35,1]],2);line([159,39,1],[159,29,1],2);
    rect(-81,73,1,150,140,3);
    g.sweep(.01,.21);
    // The arm pivots define the span, with witness lines anchored
    // on their centre axes. The right rail inspects the highlighted span.
    const y=220,z=27,axis=[-177,-41].map(x=>viewport([x,0,15])[0]);
    for(const [j,x] of axis.entries()){
      const sign=j?-1:1;
      line([x,j?212:193,z],[x,y+5,z],3);
      path([[x+6*sign,y-3,z],[x,y,z],[x+6*sign,y+3,z]],2);
    }
    line([axis[0],y,z],[axis[1],y,z],2);
    path([[axis[1],y,z],[54,y,z],[80,176,z],[101,176,28]],2);
    g.sweep(.54,.70);
    rect(94,80,28,151,137);
    path([[94,217,28],[94,217,22],[245,217,22],[245,80,22],[245,80,28]],3);
    line([94,194,28],[245,194,28],1);
    for(let j=0;j<3;j++){
      const y=176-j*26;
      ring(109,y,28,6,j===2?2:1);
      if(j<2)path([[106,y,28],[109,y-3,28],[114,y+4,28]],2);
      line([125,y+4,28],[216-13*j,y+4,28],1);
      line([125,y-4,28],[186+9*j,y-4,28],3);
    }
    rect(107,94,28,124,9,1);
    for(let j=0;j<=8;j+=2)line([108,94+j,28],[193,94+j,28],2);
    g.sweep(.70,.97);
  }
  if(topic==='generation'){
    // Read the request and the selected clause, calculate, check the
    // constraints, then dimension the exported geometry independently.
    const frame=(x,y,w,h,c=1)=>rect(x,y,0,w,h,c);
    const pen=(q,c=1,z=0)=>path(q.map(([x,y,d=z])=>[x,y,d]),c);
    const wire=(q,c=2)=>{pen(q,c);const [x,y]=q.at(-1),[u,v]=q.at(-2);
      const a=Math.atan2(y-v,x-u),i=7*Math.cos(a),j=7*Math.sin(a);
      pen([[x-i+j*.64,y-j-i*.64],[x,y],[x-i-j*.64,y-j+i*.64]],c);
    };
    // One nominal width appears in both the solver display and the
    // measured export. Both annotations and the plate use the same value.
    const span=96;
    const widthTag=(x,y,z)=>{
      const digits={
        9:[[0,0],[8,0],[10,2],[10,15],[8,17],[2,17],[0,15],[0,10],[2,8],[10,8]],
        6:[[10,17],[2,17],[0,15],[0,2],[2,0],[8,0],[10,2],[10,7],[8,9],[0,9]]
      };
      [...String(span)].forEach((d,i)=>pen(digits[d].map(([u,v])=>[x-13+16*i+u,y-8.5+v]),2,z));
    };
    // Prompt and source sheet.
    pen([[-238,210],[-131,210],[-131,154],[-198,154],[-217,139],[-217,154],[-238,154],[-238,210]],1);
    pen([[-218,196],[-214,186],[-203,182],[-214,178],[-218,168],[-222,178],[-232,182],[-222,186],[-218,196]],2);
    for(const [i,n] of [50,42,31].entries())pen([[-195,193-11*i],[-195+n,193-11*i]],1);
    wire([[-177,154],[-177,119]]);
    pen([[-222,107],[-222,7],[-139,7],[-139,87],[-159,107],[-222,107]],1);
    pen([[-159,107],[-159,87],[-139,87]],1);
    for(let i=0;i<2;i++)pen([[-215,3-i*4],[-134+i*4,3-i*4],[-134+i*4,78-i*3]],3);
    for(const [i,n] of [38,61,48,57,53,44].entries()){
      const y=90-i*14;
      pen([[-211,y],[-211+n,y]],i===3?2:1);
    }
    frame(-216,41,71,14,2);
    g.sweep(.03,.22);
    // A single request can depend on both inputs. The calculation is
    // a separate tool, represented by its display, keys and operator pad.
    pen([[-131,182],[-105,182],[-105,151]],2);
    pen([[-139,48],[-105,48],[-105,151]],2);
    ring(-105,151,0,4,2);
    wire([[-101,151],[-70,151]]);
    frame(-62,108,85,99,1);
    pen([[-62,207],[-62,207,-7],[23,207,-7],[23,108,-7],[23,108]],3);
    for(const y of [207,108])line([23,y,0],[23,y,-7],1);
    frame(-53,172,67,28,1);
    widthTag(-8,186,0);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)frame(-52+i*17,118+j*17,11,10,1);
    frame(0,118,14,44,2);
    pen([[3,138],[11,138]],2);pen([[3,143],[11,143]],2);
    g.sweep(.22,.42);
    // A pass through three explicit bounded ranges precedes model output.
    wire([[-20,108],[-20,85]]);
    frame(-74,0,118,76);
    for(let i=0;i<3;i++){
      const y=61-23*i,x=[-22,-36,-10][i];
      pen([[-61,y],[6,y]],3);
      for(const t of [-47,-1])pen([[t,y-5],[t,y+5]],1);
      for(let t=-3;t<=3;t+=3)pen([[-47,y+t],[-1,y+t]],0);
      ring(x,y,0,5,2);
      ring(26,y,0,8,1);
      pen([[22,y],[25,y-3],[31,y+4]],2);
    }
    wire([[44,38],[69,38],[69,111],[98,111]]);
    g.sweep(.42,.63);
    frame(105,2,142,205);line([105,184,0],[247,184,0],3);
    for(let k=0;k<3;k++)ring(119+10*k,195,0,2.5,k===0?2:3);
    pen([[192,195],[232,195]],1);
    // The front and rear bearing faces share a bore. The horizontal
    // dimension is bound to the base plate, not the floating control panel.
    const bracket=(x,y,z)=>[175+x,y,z];
    for(const z of [-13,13]){
      const rim=[];
      for(let j=0;j<=24;j++){
        const a=Math.PI*j/24;
        rim.push(bracket(36*Math.cos(a),119+36*Math.sin(a),z));
      }
      path([bracket(42,74,z),...rim,bracket(-42,74,z)],z>0?1:3);
      ring(175,119,z,18,2);
      for(let dx=-32;dx<=32;dx+=6)line(bracket(dx,75,z),bracket(dx,95,z),0);
    }
    for(let i=0;i<=16;i++){
      const a=Math.PI*i/16;
      for(const r of [18,36])line(bracket(r*Math.cos(a),119+r*Math.sin(a),-13),bracket(r*Math.cos(a),119+r*Math.sin(a),13),i%8?0:1);
    }
    const left=175-span/2,right=175+span/2;
    box(175,58,0,right-left,16,40,1);
    g.sweep(.63,.82);
    for(const x of [left,right]){
      line([x,56,20],[x,32,20],3);
      const dx=x===left?9:-9;
      path([[x+dx,36,20],[x,41,20],[x+dx,46,20]],2);
    }
    line([left,41,20],[157,41,20],2);
    widthTag(175,41,20);
    line([193,41,20],[right,41,20],2);
    g.sweep(.82,.97);
  }
  if(topic==='vision'){
    for(let i=0;i<3;i++){
      const x=-144-i*8,y=12+i*12,z=55-i*45;
      if(!i)rect(x,y,z,202,142);
      else path([[x,y+105,z],[x,y+142,z],[x+202,y+142,z],[x+202,y,z],[x+189,y,z]],3);
      for(let j=0;j<10;j++)for(const b of i?[130]:[4,130])rect(x+6+19.6*j,y+b,z,12,7,i===0?1:0);
    }
    // Freeze a video frame at the tip of two instruments. The outlined
    // region points at one matching caption, not at the surrounding film.
    for(const [x,y,u,v] of [[-141,121,-70,83],[-135,36,-64,72]]){
      const dy=y>v?1:-1;
      for(const h of [-6,0,6])line([x,y+h,55],[u,v+h,55],h?1:0);
      ring(u,v,55,5,2);
      path([[u-1,v+3,55],[u+12,v+5-6*dy,55],[u+23,v+3-8*dy,55]],1);
      path([[u-1,v-3,55],[u+13,v-5-6*dy,55],[u+23,v-3-8*dy,55]],1);
    }
    const contour=[];
    for(let k=0;k<=51;k++){
      const a=k/51*2*Math.PI;
      contour.push([-6+37*Math.cos(a)+6*Math.sin(2*a),78+38*Math.sin(a)+5*Math.cos(3*a),55]);
    }
    path(contour,3);
    for(let i=0;i<14;i+=2)line(contour[i],contour[50-i],0);
    rect(-80,55,56,63,46,2);
    // Seven ranked descriptions. The annotated phase is third in the
    // example, even though the first two candidates scored more highly.
    for(let i=0;i<7;i++){
      const y=175-28*i,c=i===2?2:1;
      const length=[100,89,76,66,54,42,26][i];
      ring(121,y,-14,7,c);
      if(i===2){
        rect(106,y-12,-14,143,24,2);
        path([[117,y,-13],[120,y-3,-13],[126,y+4,-13]],2);
        path([[-17,78,56],[78,78,56],[93,y,-14],[106,y,-14]],2);
      }
      line([139,y+4,-13],[139+length,y+4,-13],c);
      line([139,y-3,-13],[139+length*.67,y-3,-13],i===2?2:3);
    }
  }
}

function modules(topic,g){
  const {line,path,box,tank,circle}=g, tau=Math.PI*2;
  if(topic==='retrieval'){
    // Cards share a gentle tilt. Depth stays independent so the source
    // markers, lens and index remain distinct as the camera moves.
    const at=(x,y,d=0)=>{
      const k=.475*y+.88*d;
      return [.9*x+.436*k,-.88*y+.475*d,-.436*x+.9*k];
    };
    const stroke=(points,c=1)=>path(points.map(p=>at(...p)),c);
    const panel=(x,y,z,tilt)=>{
      const p=(u,v,d=0)=>at(x+u,y+v+tilt*u,z+d-u*.22);
      const pen=(points,c=1)=>path(points.map(a=>p(...a)),c);
      const rect=(u,v,w,h,c=1,d=0)=>pen([[u,v,d],[u+w,v,d],[u+w,v+h,d],[u,v+h,d],[u,v,d]],c);
      const rule=(u,v,w,c=1,d=0)=>line(p(u,v,d),p(u+w,v,d),c);
      const tag=(u,v,n)=>{
        const ring=Array.from({length:25},(_,i)=>p(u+16*Math.cos(tau*i/24),v+16*Math.sin(tau*i/24),5));
        path(ring,2);
        const num=n===1?[[-4,-4],[1,-8],[1,8],[-4,8],[5,8]]:[[-5,-5],[-2,-8],[3,-8],[6,-5],[5,-2],[-5,8],[6,8]];
        path(num.map(([a,b])=>p(u+1.24*a,v+1.24*b,6)),3);
      };
      return {p,pen,rect,rule,tag};
    };
    // Original text and table. Repeat each source ID next to the cited claim.
    for(const n of [1,2]){
      const a=n===1,y=a?-154:7;
      const {p,pen,rect,rule,tag}=panel(-292,y,-6,.13);
      for(let i=1;i<=3;i++)pen([[4*i,0,-5*i],[4*i,-4*i,-5*i],[165+4*i,-4*i,-5*i],[165+4*i,116-4*i,-5*i],[165,116-4*i,-5*i]],i===3?1:0);
      rect(0,0,165,116,3);
      rule(14,16,52,3);rule(14,20,52,1);
      for(let i=0;i<3;i++)rule(134+i*7,17,2,2);
      if(a){
        for(const [i,len] of [128,102,0,0,119,73].entries())if(len)rule(14,33+i*14,len);
        rect(9,54,120,22,2);
        for(let t=57;t<=73;t+=4)rule(12,t,114,0);
        rule(15,65,104,2);
      }else{
        rect(13,32,112,69);
        for(const t of [49,84])pen([[t,32],[t,101]]);
        for(const t of [50,76])rule(13,t,112);
        for(const t of [41,63,88])for(const u of [20,56,91])rule(u,t,u===56?13:22,t===63?2:3);
        rect(9,52,120,22,2);
      }
      tag(147,a?65:63,n);
      // The two cited fragments enter distinct rows of the same index.
      const row=a?84:134;
      path([p(163,a?65:63,5),at(-101,a?-68:89),at(-101,row-19),at(-88,row),at(-74,row,-26)],2);
      stroke([[-82,row-5,-22],[-74,row,-26],[-82,row+5,-22]],2);
    }

    g.sweep(.03,.24);
    // A three-tier search index below the lens, with ports and a dotted top.
    const rim=(y,r,a,b,c)=>{
      const count=Math.ceil((b-a)*r/4);
      path(Array.from({length:count+1},(_,i)=>{
        const angle=a+(b-a)*i/count;
        return at(-9+r*Math.cos(angle),y+.29*r*Math.sin(angle),r*Math.sin(angle)-26);
      }),c);
    };
    for(let i=0;i<3;i++){
      const y=76+i*25;
      rim(y,65,0,i?tau/2:tau,3);rim(y+17,65,0,tau/2,3);
      for(let j=0;j<=48;j++){
        const u=Math.PI*j/48,x=-9+65*Math.cos(u),v=y+19*Math.sin(u),d=65*Math.sin(u)-26;
        stroke([[x,v,d],[x,v+17,d]],!j||j===48?3:j>33&&j<40?2:0);
      }
      rim(y+8,54,.31,1.29,2);
    }
    for(let r=7;r<63;r+=6)rim(76,r,0,tau,0);
    g.sweep(.24,.36);
    // Keyword and vector candidates travel up separate feeds. All hits
    // share one reranking lens and keep their source anchors on output.
    for(const x of [-26,20]){
      stroke([[x,75,7],[x,40,12]],2);
      stroke([[x-5,48,12],[x,40,12],[x+5,48,12]],2);
      for(const d of [0,5])stroke([[x-5,76+d,7],[x+5,76+d,7]],2);
    }
    g.sweep(.36,.47);
    // Bevelled search lens. Two selected matches rise out of a field of candidates.
    const lens=(r,d,c,start=0,end=tau)=>{
      const count=Math.ceil((end-start)*r/4);
      path(Array.from({length:count+1},(_,i)=>{
        const a=start+(end-start)*i/count;
        return at(-6+r*Math.cos(a),-42+r*Math.sin(a),d);
      }),c);
    };
    lens(77,12,3);lens(74,15,1);lens(66,17,2);
    for(let i=1;i<4;i++)lens(77-i*2,13,0,.9,3.8);
    lens(70,16,2,3.52,4.58);
    const handle=(u,v)=>at(-6+.66*u-.75*v,-42+.75*u+.66*v,16);
    for(let j=-11;j<=11;j+=2)line(handle(76,j),handle(138,j),Math.abs(j)===11?3:0);
    for(const t of [78,84,89,134,138])line(handle(t,-11),handle(t,11),t===89?2:3);
    const hits=[[-26,-73],[20,-12]];
    for(let i=1;i<158;i++){
      const r=4.88*Math.sqrt(i),x=-6+r*Math.cos(i*2.4),y=-42+r*Math.sin(i*2.4);
      if(hits.every(([u,v])=>Math.hypot(x-u,y-v)>15))g.point(...at(x,y,8+Math.sin(i)*14),i%4?0:1);
    }
    for(const [i,[x,y]] of hits.entries()){
      path(Array.from({length:21},(_,j)=>at(x+10*Math.cos(tau*j/20),y+10*Math.sin(tau*j/20),17)),2);
      for(const t of [-2,0,2])stroke([[x-3,y+t,18],[x+3,y+t,18]],2);
      stroke([[x,40,12],[x,y+10,17]],2);
    }
    g.sweep(.47,.72);
    // Keep the two routes separate through the answer and its references.
    const {pen,rect,rule,tag,p}=panel(122,-118,4,.13);
    for(let i=1;i<=2;i++)pen([[164,26,-6*i],[164+i*5,33,-6*i],[164+i*5,226+4*i,-6*i],[6,226+4*i,-6*i],[0,226,-6*i]],i===1?0:1);
    pen([[0,0],[136,0],[164,28],[164,226],[0,226],[0,0]],3);
    pen([[136,0],[136,28],[164,28]],3);
    for(let i=4;i<28;i+=4)rule(136,i,i,0);
    for(let i=0;i<3;i++)rule(16,20+i*3,79,3);
    rule(16,39,106,1);
    for(const [i,[x,y]] of hits.entries()){
      const v=75+76*i,Y=-118+v+2;
      path([at(x+10,y,17),at(i?51:75,y,16),at(94,Y,4),p(11,v,4)],2);
      stroke([[105,Y-6,5],[113,Y,5],[105,Y+6,5]],2);
      tag(26,v,i+1);
      for(const [j,len] of [96,78,93,59].entries())rule(50,v-6+12*j,len,j===0?2:1);
      pen([[21,v+30],[25,v+34],[34,v+24]],2);
    }
    rule(14,206,137,0);
    g.sweep(.72,.97);
  }
  if(topic==='efficiency'){
    box(0,0,0,204,10,204,1);box(0,50,0,169,8,169,3);
    box(0,92,0,138,9,138,1);box(0,127,0,85,17,85,2);
    for(const x of [-18,18])for(const z of [-18,18])box(x,144,z,31,3,31,2);
    for(let i=0;i<4;i++){
      const a=i*tau/4;
      const v=(x,y,z)=>[x*Math.cos(a)-z*Math.sin(a),y,x*Math.sin(a)+z*Math.cos(a)];
      for(let j=-5;j<=5;j++){
        const t=j*14,u=t*1.32,r=149+((j+5)%3)*13,c=j===0?2:3;
        path([v(t,9,102),v(t,9,113),v(u,9,132),v(u,9,r)],c);
        circle(...v(u,9,r),3,c);line(v(t,50,84),v(t,41,84),1);
        if(Math.abs(j)<4)line(v(t,101,50),v(t,101,63),3);
      }
      for(const y of [14,26,38,62,74,86])line(v(66,y,66),v(66,y+5,66),0);
    }
    // Two matched benchmarks on the same CPU. Outlined FP32 vs. filled INT8.
    // Project onto a lightly tilted measurement plane next to the 3D package.
    const view=(x,y,d=0)=>{
      const z=30+d-.16*(x-200),k=.475*(y+.12*(x-200))+.88*z;
      return [.9*x+.436*k,-.88*(y+.12*(x-200))+.475*z,-.436*x+.9*k];
    };
    const pen=(p,c=1)=>path(p.map(([x,y,d])=>view(x,y,d)),c);
    const ring=(x,y,r,c=1)=>pen(Array.from({length:33},(_,j)=>[x+r*Math.cos(j*tau/32),y+r*Math.sin(j*tau/32)]),c);
    const bar=(y,width,accent)=>{
      const x=275,r=x+width,c=accent?2:1;
      pen([[x,y],[r,y],[r,y+17],[x,y+17],[x,y]],c);
      for(let j=4;j<width-2;j+=5)pen([[x+j,y+3],[x+j,y+14]],accent?2:0);
    };
    const size=170,base=29;
    pen([[101,-82],[142,-82],[176,-116],[211,-116]],3);
    pen([[110,45],[173,45],[189,base],[205,base]],3);
    for(const [x,y] of [[101,-82],[110,45]])ring(x,y,5,2);
    // File size and stopwatch symbols sit beside the two bar pairs.
    pen([[211,-146],[239,-146],[254,-131],[254,-89],[211,-89],[211,-146]]);
    pen([[239,-146],[239,-131],[254,-131]],2);
    for(let i=0;i<3;i++)pen([[220,-120+i*9],[244-i*3,-120+i*9]],3);
    ring(231,base,26);ring(231,base,22,3);
    pen([[231,3],[231,-5],[225,-5],[237,-5]]);
    pen([[250,10],[255,5],[252,2],[258,8]]);
    pen([[231,base-16],[231,base],[244,base+6]],2);ring(231,base,3,2);
    for(const [y,a,b] of [[-116,2.006,.507],[base,.0474,.1605]]){
      pen([[268,y-37],[268,y+37]],3);
      bar(y-25,size*a/Math.max(a,b),false);
      bar(y+6,size*b/Math.max(a,b),true);
    }
  }
  if(topic==='systems'){
    // Persistent store, application service, operator view and sign-off.
    for(let j=0;j<3;j++){
      const y=11+j*37;
      tank(-190,y,-32,43,32,1);
      circle(-190,y+5,-32,43,3);
      for(const a of [-.33,-.1,.13]){
        circle(-190+44*Math.sin(a),y+18,-32+44*Math.cos(a),2.6,2,'xy');
      }
    }
    g.sweep(.01,.18);
    path([[-190,11,9],[-190,4,64],[-92,4,64],[-92,4,2]],2);
    {
      const x=-92;
      box(x,0,-32,78,185,67,1);
      for(let j=0;j<7;j++){
        const y=10+j*22;
        path([[x-32,y,3],[x+32,y,3],[x+32,y+16,3],[x-32,y+16,3],[x-32,y,3]],3);
        line([x-25,y+8,4],[x+3,y+8,4],1);
        for(const dx of [16,24])circle(x+dx,y+8,4,2,j%3===0?2:1,'xy');
      }
      for(let k=0;k<4;k++)line([x-28,166+k*3,3],[x+28,166+k*3,3],0);
      path([[x,4,2],[x,4,64],[32,4,64],[32,4,0],[119,4,0]],2);
    }
    g.sweep(.18,.46);
    box(119,0,0,87,5,41,3);box(119,5,0,17,29,12,1);
    box(119,34,0,211,147,10,1,false);
    const f=(x,y)=>[x,y,7];
    path([f(22,43),f(216,43),f(216,172),f(22,172),f(22,43)],3);
    line(f(22,113),f(216,113),1);
    g.sweep(.46,.62);
    path([129,138,133,154,135,142,138,149,135,161,148,153,142,149].map((y,i)=>f(33+i*13,y)),2);
    for(let i=0;i<3;i++){
      const y=99-i*21;
      path([f(34,y-6),f(46,y-6),f(46,y+6),f(34,y+6),f(34,y-6)],1);
      if(i<2)path([f(34,y+2),f(40,y-3),f(51,y+8)],2);
      line(f(61,y),f(133-i*11,y),1);line(f(154,y),f(201,y),i===2?3:2);
    }
    box(119,1,69,149,4,36,1);
    for(let j=0;j<3;j++)line([52,6,59+j*10],[186,6,59+j*10],3);
    g.sweep(.62,.98);
  }
}

function plant(topic,g){
  const {line,path,box,tank,circle,point}=g;
  if(topic==='forecast'){
    for(const [x,z,r] of [[-91,27,77],[83,21,64],[132,-93,25]]){
      tank(x,0,z,r,35,1); circle(x,39,z,r,3);
      for(let q=12;q<r-3;q+=7)for(let j=0;j<q*1.75;j++){
        const a=2*Math.PI*j/(q*1.75);
        point(x+q*Math.cos(a),32+1.7*Math.sin(.18*q+2*a),z+q*Math.sin(a),3);
      }
      tank(x,32,z,7,22,1);
      for(const d of [-4,4]){
        line([x-r,44,z+d],[x+r,44,z+d],1);
        line([x-r,53,z+d],[x+r,53,z+d],0);
        for(let u=-r;u<=r;u+=18)line([x+u,44,z+d],[x+u,53,z+d],3);
      }
      line([x,39,z],[x,39,z+r-4],2);
      box(x,54,z,15,7,12,2);
    }
    g.sweep(.01,.30);
    // Use the same trace as the eight-step replay. Keep the chart upright
    // on the isometric backdrop, then mark actual and estimated peaks.
    const history=[16,21,17,23,35,33,27,39,42,53];
    const observed=[53,65,75,86,78,63,57,53,47],predicted=[53,61,68,77,86,90,84,72,65];
    const plot=(i,v)=>[-183+20*i,72+4.7*i+v*.92,-91];
    path([plot(0,105),plot(0,0),plot(17,0)],3);
    // Trace each instrument to the shared timeline.
    for(const [x,z] of [[-91,27],[83,21],[132,-93]]){
      const i=(.9*x-.436*z+125.024)/18;
      const end=plot(i,0);
      line([x,63,z],end,0);
      circle(...end,3.6,2,'xy');
    }
    g.sweep(.30,.42);
    line(plot(9,0),plot(9,98),3);
    path(history.map((v,i)=>plot(i,v)));
    history.forEach((v,i)=>{
      line(plot(i,v),plot(i,0),0);
      circle(...plot(i,v),2.8,1,'xy');
    });
    g.sweep(.42,.57);
    path(observed.map((v,i)=>plot(i+9,v)),1);
    for(let i=1;i<=8;i++)circle(...plot(i+9,observed[i]),i===3?6:2.7,1,'xy');
    g.sweep(.57,.70);
    for(let i=1;i<=8;i++){
      const a=predicted[i-1],b=predicted[i];
      for(const f of [0,.5])line(plot(i+8+f,a+(b-a)*f),plot(i+8+f+.32,a+(b-a)*(f+.32)),2);
      line(plot(i+9,b),plot(i+9,observed[i]),0);
      circle(...plot(i+9,b),i===5?6:2.7,2,'xy');
    }
    g.sweep(.70,.89);
    const roof=plot(12,109);
    path([plot(12,95),roof,plot(14,109),plot(14,99)],2);
    g.sweep(.89,.98);
  }
  if(topic==='decisions'){
    // One physical circuit feeds the comparison. Keep the pipes distinct
    // from the plot, including at the narrowest mobile scale.
    const vessels=[[-169,-36,39,157],[-55,-31,35,116],[49,-56,38,169]];
    for(const [x,z,r,h] of vessels){
      tank(x,12,z,r,h-12,1);
      for(const dy of [0,6,12,17])circle(x,h+dy,z,r*Math.sqrt(1-(dy/18)**2),3);
      tank(x,h+17,z,7,10,1);
      for(const y of [22,h-17])circle(x,y,z,r+2,3);
      for(const s of [-1,1])box(x+s*r*.6,0,z,9,12,14,1);
      path([[x,36,z+r],[x,36,66],[x,16,66]],3);
    }
    g.sweep(.01,.24);
    path([[-169,184,-36],[-169,204,-36],[-55,204,-31],[-55,176,-31],[-55,143,-31]],1);
    path([[-55,176,-31],[5,176,-31],[5,212,-56],[49,212,-56],[49,196,-56]],3);
    for(const z of [66,76])line([-184,16,z],[82,16,z],1);
    for(const x of [-114,-2]){
      path([[x-12,7,76],[x+12,25,76],[x+12,7,76],[x-12,25,76],[x-12,7,76]],2);
      line([x,16,76],[x,48,76],2);circle(x,48,76,12,2);
    }
    path([[82,16,66],[82,16,76],[102,16,76],[102,63,76],[170,63,76]],3);
    g.sweep(.24,.37);
    // Cost on the horizontal axis, risk on the vertical. A wider monitor
    // leaves the two rows of candidates legible without decorative sliders.
    box(278,42,69,216,177,14,1,false);
    box(278,7,69,28,35,12,3);
    box(278,0,69,102,7,32,1);
    const plot=(x,y)=>[x,y,77];
    path([plot(192,202),plot(192,65),plot(368,65)],1);
    path([plot(186,194),plot(192,202),plot(198,194)],1);
    path([plot(360,71),plot(368,65),plot(360,59)],1);
    g.sweep(.37,.48);
    // Same six candidates and default risk limit as the walkthrough.
    const costs=[12,18,24,30,36,42],nominal=[82,67,48,35,22,10],after=[93,76,61,45,33,18],limit=55;
    const mark=(i,r)=>plot(206+(costs[i]-12)*5,65+1.32*r);
    const choice=after.findIndex(r=>r<=limit);
    for(let i=0;i<6;i++){
      const a=mark(i,nominal[i]);
      circle(...a,3,3,'xy');
      if(i>0)line(mark(i-1,nominal[i-1]),a,0);
    }
    g.sweep(.48,.60);
    for(let i=0;i<6;i++){
      const a=mark(i,nominal[i]),b=mark(i,after[i]);
      line(a,b,0);
      if(i>0)line(mark(i-1,after[i-1]),b,1);
      circle(...b,4,1,'xy');
    }
    g.sweep(.60,.76);
    const ceiling=mark(0,limit)[1];
    for(let x=192;x<368;x+=13)line(plot(x,ceiling),plot(x+7,ceiling),2);
    g.sweep(.76,.89);
    const result=mark(choice,after[choice]);
    circle(...result,10,2,'xy');circle(...result,3,2,'xy');
    line(result,mark(choice,0),0);
    path([plot(result[0]-5,59),mark(choice,0),plot(result[0]+5,59)],2);
    g.sweep(.89,.98);
  }
  if(topic==='graphics'){
    box(0,-5,0,365,5,196,0);
    for(let x=-168;x<=168;x+=56){
      for(const s of [-1,1]){
        box(x,0,s*89,6,126,6,1);
        path([[x,126,s*89],[x,170,0],[x,126,0]],1);
        line([x,126,s*89],[x,126,0],3);
        path([[x,126,s*59],[x,148,s*44],[x,126,s*27],[x,170,0]],3);
      }
    }
    for(const z of [-89,0,89])line([-168,z?126:170,z],[168,z?126:170,z],1);
    for(let z=-89;z<=0;z+=6)line([-168,192+.494*z,z],[168,192+.494*z,z],0);
    for(const x of [-168,0,168])line([x,170,0],[x,192,0],2);
    for(let x=-168;x<0;x+=56){
      for(const y of [50,88])line([x,y,89],[x+56,y,89],3);
      for(let u=14;u<56;u+=14)line([x+u,50,89],[x+u,88,89],0);
    }
    for(const x of [-120,-62,-4])tank(x,0,-43,21,65,3);
    for(const x of [46,110])box(x,0,4,44,53,56,1);
    path([[-120,65,-43],[-120,81,-43],[110,81,-43],[110,81,4],[110,53,4]],2);
    path([[0,0,90],[0,126,90],[0,170,0],[0,126,-90],[0,0,-90]],2);
  }
}

// Additional portfolio models. Shapes illustrate methods without reproducing hardware.
function engineering(topic,g){
  const {box,point,line,path,tank,circle}=g;
  const rect=(x,y,z,w,h,c=1)=>path([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z]],c);
  const arrow=(x,y,z,s=1)=>path([[x-9*s,y+6,z],[x,y,z],[x-9*s,y-6,z]],2);
  const dot=(x,y,z,r=4,c=2)=>circle(x,y,z,r,c,'xy');
  const check=(x,y,z,s=1)=>path([[x-10*s,y,z],[x-3*s,y-7*s,z],[x+11*s,y+8*s,z]],2);
  if(topic==='alignment'){
    // Two sampling rates and one delayed lab report. A missing observation
    // leaves an open interval rather than a spurious interpolated reading.
    const values=[[2,11,4,-6,2,-11,9,13,1],[-11,1,10,-2,5,7,null,-5,10]];
    for(let row=0;row<3;row++){
      const y=162-65*row;
      rect(-209,y-26,2,145,55,3);
      line([-60,y,0],[-8,y,0],2);arrow(-8,y,0);
      if(row<2)for(const [start,step] of [[-196,15],[31,20]]){
        let last=null;
        for(let i=0;i<9;i+=row+1){
          const v=values[row][i],x=start+step*i;
          if(v===null){rect(x-5,y-5,2,10,10,2);last=null;continue}
          const p=[x,y+v,2];
          if(last)line(last,p,1);
          dot(...p,3.5,i===4?2:1);last=p;
          if(start<0&&row===1&&i===2)dot(x,y+v+10,2,3.5,2);
        }
      }
    }
    rect(11,7,0,202,182);
    for(let i=0;i<9;i++){
      const x=31+20*i;
      line([x,8,0],[x,189,0],i===4?2:0);
    }
    for(const [a,b] of [[-191,-81],[31,191]]){
      dot(a,32,2,6,1);dot(b,32,2,9,2);
      path([[b,38,2],[b,32,2],[b+5,30,2]],2);
      for(let x=a+9;x<b-10;x+=11)line([x,32,2],[x+6,32,2],3);
    }
    for(const y of [61,126])line([11,y,0],[213,y,0],3);
    line([11,-6,0],[213,-6,0],1);arrow(213,-6,0);
  }
  if(topic==='assembly'){
    // An exploded bearing assembly with dashed construction and dimension lines.
    for(let x=-218;x<216;x+=13)line([x,98,0],[x+6,98,0],0);
    function sleeve(x,r,w,bore,c=1){
      for(const i of [x,x+w]){
        circle(i,98,0,r,c,'yz');circle(i,98,0,bore,c,'yz');
        for(let a=0;a<6.28;a+=Math.PI/18){
          const p=[i,98+r*Math.cos(a),r*Math.sin(a)];
          if(i===x)line(p,[x+w,p[1],p[2]],0);
          else line(p,[i,98+bore*Math.cos(a),bore*Math.sin(a)],0);
        }
      }
    }
    // Start with the faces together, then separate the four outer components.
    g.axis=[.9,.475*.436];
    const ports=x=>{
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        circle(x,98+51*Math.cos(a),51*Math.sin(a),6,1,'yz');
      }
    };
    g.slide(89,()=>sleeve(-192,49,54,20));
    g.slide(52,()=>{sleeve(-101,65,25,25,3);ports(-75)});
    sleeve(-24,42,29,24,2);
    g.slide(-49,()=>{sleeve(54,67,24,26);ports(79)});
    g.slide(-102,()=>sleeve(131,29,69,11,3));
    for(const x of [-192,200]){
      line([x,138,0],[x,212,0],0);line([x,196,0],[x,212,0],1);
    }
    line([-192,204,0],[200,204,0],1);
    arrow(-192,204,0,-1);arrow(200,204,0,1);
    // Give the central ring its own two witness lines and paired arrows.
    for(const x of [-24,5])line([x,55,0],[x,3,0],0);
    line([-24,12,0],[5,12,0],2);arrow(-24,12,0,-1);arrow(5,12,0);
    for(const z of [-48,48])for(let x=-72;x<56;x+=12)line([x,98,z],[x+5,98,z],0);
  }
  if(topic==='integration'){
    // Interface cabinet and a display with paired state signals.
    box(-137,0,-5,107,186,58,1);
    for(let i=0;i<3;i++){
      let y=15+i*54;rect(-182,y,25,91,43,3);
      for(let j=0;j<6;j++){
        rect(-176+13*j,y+4,26,9,33,1);
        dot(-171.5+13*j,y+29,27,1.8,j===i?2:3);
        line([-171+13*j,y+9,27],[-171+13*j,y+15,27],3);
      }
    }
    // Commands travel from the terminal to the cabinet. Feedback returns below.
    for(let j=0;j<2;j++){
      const y=136-j*48;
      path([[-82,y,12],[-41,y,12],[-24,y-14,12],[39,y-14,12]],2);
      arrow(j?39:-82,j?y-14:y,12,j?1:-1);
      dot(-32.5,y-7,12,4,3);
    }
    box(130,48,0,169,113,11,1,false);
    box(130,7,0,21,41,18,3);box(130,0,0,84,7,49);
    rect(54,56,7,151,97,3);
    // The default walkthrough and the README use the same 0, 1 and 4 s events.
    const at=sec=>70+15*sec;
    for(const [row,sec] of [[126,0],[97,1],[65,4]]){
      const x=at(sec),color=sec===1?2:1;
      line([x,62,8],[x,146,8],0);
      if(sec<4){
        path([[61,row,8],[x,row,8],[x,row+17,8],[x+8,row+17,8],[x+8,row,8],[194,row,8]],color);
        dot(x,row+17,8,2.4,2);
      }else{
        const response=[[61,row,8],[x,row,8]];
        for(let i=1;i<=16;i++){
          const t=i/16;
          response.push([x+64*t,row+19*(1-(1+7*t)*Math.exp(-7*t)),8]);
        }
        path(response,2);
        dot(x,row,8,2.6,2);
      }
    }
    for(let sec=0;sec<=8;sec++)line([at(sec),59,8],[at(sec),61,8],3);
  }
  if(topic==='transfer'){
    const file=(x,z)=>{
      path([[x,5,z],[x,159,z],[x+73,159,z],[x+102,130,z],[x+102,5,z],[x,5,z]]);
      path([[x+73,159,z],[x+73,130,z],[x+102,130,z]],3);
      for(let i=0;i<5;i++){
        const y=109-i*21;
        rect(x+13,y-8,z,12,12,i===2?2:1);line([x+32,y,z],[x+88-i%2*12,y,z],3);
      if(x<0||i<2)check(x+19,y-2,z,.44);
      }
    };
    file(-220,0);g.sweep(.01,.14);
    file(118,0);g.sweep(.14,.28);
    g.axis=[0,-.88];
    // The missing block drops into the saved position on the transfer line.
    line([-114,48,0],[115,48,0],1);arrow(115,48,0);
    line([-114,115,0],[-29,115,0],0);line([29,115,0],[115,115,0],0);
    for(let i=0;i<5;i++){
      const x=(i-2)*43;
      if(i!==2){
        box(x,70,0,25,25,25,i<2?1:3);
        if(i<2)check(x,82,14,.75);
      }else{
        // Corner marks remain aligned with the third slot during the drop.
        for(const dx of [-1,1])for(const dy of [-1,1]){
          const u=x+19*dx,v=82.5+19*dy;
          path([[u-7*dx,v,0],[u,v,0],[u,v-7*dy,0]],2);
        }
      }
    }
    g.sweep(.28,.63);
    g.slide(74,()=>box(0,70,0,25,25,25,2));
    g.sweep(.64,.77);
    // A separate path to the acknowledgement row identifies the resume offset.
    path([[0,58,0],[0,30,0],[108,30,0],[108,65,0],[131,65,0]],2);
    arrow(131,65,0);g.sweep(.78,.98);
  }
  if(topic==='deployment'){
    // Independent release slots. The active host serves the browser
    // while the earlier version stays available for rollback.
    for(const [y,c] of [[29,1],[96,2]]){
      box(-143,y,1,123,38,73,c,false);
      rect(-198,y+6,39,49,26,c);
      for(let k=0;k<4;k++)line([-193,y+10+k*5,40],[-155,y+10+k*5,40],3);
      dot(-104,y+19,39,8,c);
      dot(-104,y+19,39,3,c);
      for(let k=0;k<3;k++)dot(-139+8*k,y+19,39,2,c);
      for(let k=0;k<8;k++)line([-178,39+y,-24+6*k],[-111,39+y,-24+6*k],0);
    }
    // A crossed-out globe marks the unavailable public network.
    dot(-24,153,0,25,1);
    for(let side of [-1,1]){
      const arc=[];
      for(let j=0;j<=12;j++){
        const a=Math.PI*j/12;
        arc.push([-24+side*11*Math.sin(a),153+25*Math.cos(a),0]);
      }
      path(arc,3);
      line([-46,153+side*10,0],[-2,153+side*10,0],3);
    }
    line([-45,132,0],[-3,174,0],2);
    line([-24,124,0],[-24,115,0],0);
    path([[-81,112,0],[-69,112,0],[-58,96,0]],2);
    line([-81,47,0],[-58,47,0],3);
    line([-58,96,0],[26,96,-4],2);arrow(26,96,-4);
    // Installation and rollback are separate paths.
    path([[26,60,-4],[-8,60,0],[-21,47,0],[-58,47,0]],3);
    path([[-49,53,0],[-58,47,0],[-49,41,0]],3);
    box(100,18,-8,148,107,8,1,false);
    rect(32,25,-2,136,93,3);
    box(100,9,42,156,9,104,3);
    for(let j=0;j<4;j++)for(let i=0;i<10;i++)rectKey(38+14*i,6+j*15);
    function rectKey(x,z){path([[x,20,z],[x+10,20,z],[x+10,20,z+9],[x,20,z+9],[x,20,z]],0)}
    for(let i=0;i<3;i++){const y=98-i*27;dot(54,y,0,8,1);check(54,y,0,.48);line([75,y,0],[143-i%2*16,y,0],2)}
    path([[149,159,-8],[182,172,-8],[215,159,-8],[215,129,-8],[206,111,-8],[182,95,-8],[158,111,-8],[149,129,-8],[149,159,-8]],2);
    check(182,138,-8,1.5);
  }
  if(topic==='immersive'){
    // Rounded headset shell, rear strap and two tracked controllers.
    function visor(z,w,h,c){
      const o=[];
      for(let j=0;j<=104;j++){
        let a=j*Math.PI/52,cs=Math.cos(a),sn=Math.sin(a);
        const x=w*Math.sign(cs)*Math.pow(Math.abs(cs),.52);
        const y=h*Math.sign(sn)*Math.pow(Math.abs(sn),.63)+(sn<0?18*Math.exp(-x*x/410):0);
        o.push([x,100+y,z-x*x*.0018]);
      }
      path(o,c);return o;
    }
    let a=visor(53,101,52,1),b=visor(1,109,57,3);
    for(let i=0;i<104;i+=3)line(a[i],b[i],0);
    visor(59,91,43,3);
    for(const x of [-73,0,73]){dot(x,105,63-x*x*.0018,10,2);dot(x,105,64-x*x*.0018,5,1)}
    for(const y of [101,124]){
      const arc=[];
      for(let i=0;i<=54;i++){let a=i*Math.PI/54;arc.push([107*Math.cos(a),y+22*Math.sin(a),-16-123*Math.sin(a)])}path(arc,1);
    }
    for(const x of [-13,13])path([[x,157,0],[x,183,-53],[x,179,-98],[x,146,-136]],3);
    for(const s of [-1,1]){
      const x=s*170;
      for(const z of [26,34])dot(x,80,z,34);
      for(let a=0;a<6.27;a+=.32)line([x+34*Math.cos(a),80+34*Math.sin(a),26],[x+34*Math.cos(a),80+34*Math.sin(a),34],0);
      dot(x,71,35,17,3);dot(x-3,75,36,7,2);
      path([[x-15,62,30],[x-10,-7,33],[x+10,-7,33],[x+15,62,30]],1);
      for(let z=0;z<4;z++)line([x-10+z*6,55,32],[x-8+z*5,0,33],0);
    }
    // A controller selects a floating object. The ray terminates on its face.
    // The footprint is projected onto the placement plane below it.
    const cx=17,cz=88,s=44;
    box(cx,-21,cz,s,s,s,2);
    const target=[cx+s/2,2,cz+6];
    line([167,75,36],target,2);
    circle(...target,6,2,'yz');
    for(const i of [-1,1])for(const j of [-1,1]){
      const x=cx+i*28,z=cz+j*28;
      path([[x-i*10,-42,z],[x,-42,z],[x,-42,z-j*10]],3);
      line([cx+i*22,-21,cz+j*22],[cx+i*22,-42,cz+j*22],0);
    }
    circle(cx,-42,cz,37,3);
  }
}
// The two workbench states share a camera, datum and section thickness.
// Only the flange tips move. Dimensions refer to this illustrative part.
function sectionPreview(g,trial){
  const {line,path,circle,point}=g;
  const edge=(x,y,X,Y,c=1,z=0)=>line([x,y,z],[X,Y,z],c);
  const rect=(x,y,w,h,c=1,z=0)=>path([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z]],c);
  const ring=(x,y,r,c=1,z=0)=>circle(x,y,z,r,c,'xy');
  function arrow(x,y,dx,c,z){
    path([[x+dx*6,y+3,z],[x,y,z],[x+dx*6,y-3,z]],c);
  }
  function dimension(x,y,w,z){
    const ends=[x-w/2,x+w/2],c=trial?2:1;
    for(const [i,e] of ends.entries()){
      const sign=i?-1:1;
      edge(e,y+4,e,y+25,3,z);
      edge(e,y+20,x-sign*22,y+20,c,z);
      arrow(e,y+20,sign,c,z);
    }
    // Monoline numerals drawn from points at the same scale as the edges.
    for(const [i,d] of [...String(w)].entries()){
      const left=x-18+13*i,bt=y+13;
      const strokes=d==='1'?[[1,10],[5,14],[5,0]]:d==='2'?
        [[0,12],[2,14],[7,14],[9,12],[9,9],[0,0],[9,0]]:
        [[0,2],[0,12],[2,14],[7,14],[9,12],[9,2],[7,0],[2,0],[0,2]];
      path(strokes.map(([u,v])=>[left+u,bt+v,z]),c);
    }
  }
  // Window chrome, drawing index, selected clause and command input.
  rect(-236,0,472,260);rect(-236,0,472,260,3,-8);
  for(const x of [-236,236])for(const y of [0,260])line([x,y,0],[x,y,-8]);
  for(let j=0;j<3;j++)ring(-221+12*j,247,3.2,j?1:2);
  edge(-236,234,236,234);edge(-139,0,-139,234);
  edge(-52,247,57,247,3);
  for(let j=0;j<5;j++){
    const y=207-29*j,ink=j===1?2:1;
    if(j===1)rect(-227,y-11,80,22,2,1);
    path([[-219,y+5,1],[-214,y,1],[-219,y-5,1]],ink);
    edge(-206,y+3,-158-j%3*10,y+3,ink,1);
    edge(-206,y-4,-176-j%2*9,y-4,3,1);
  }
  ring(-215,24,8,3);edge(-198,24,-162,24);
  rect(-120,12,329,33,3);
  edge(-104,21,-104,36,2);for(const [a,b] of [[-93,-54],[-47,20],[29,46],[54,112]])edge(a,28,b,28);
  ring(190,28,10,2);path([[185,29,0],[190,34,0],[195,29,0]],2);edge(190,34,190,23,2);
  g.sweep(.01,.20);
  // Solid I section. Draw only the faces visible from above and from the right.
  // The front face is hatched, the two proposed extensions use the accent.
  const w=trial?120:100,a=w/2,x=-29,y=75,z=19,back=-38,h=104,t=14,b=8;
  const profile=[[-a,h],[a,h],[a,h-t],[b,h-t],[b,t],[a,t],[a,0],[-a,0],[-a,t],[-b,t],[-b,h-t],[-a,h-t]];
  const xyz=(u,v,d)=>[x+u,y+v,d];
  const front=profile.map(([u,v])=>xyz(u,v,z));
  path([...front,front[0]],1);
  // Clip the web below the top flange and the far half of the bottom flange
  // behind the web, in the same oblique projection as point().
  const shearX=.436/.9,shearY=.475*(.9+.436*shearX)/.88;
  const partial=(u,v,c)=>line(xyz(u,v,z),xyz(u,v,z-Math.min(z-back,c)),0);
  for(let v=t+4;v<h-t;v+=4)partial(b,v,(h-t-v)/shearY);
  line(xyz(b,t,back),xyz(b,h-t-(z-back)*shearY,back),1);
  for(let u=-a+4;u< -b;u+=4)partial(u,t,(-b-u)/shearX);
  path([xyz(-a,t,z),xyz(-a,t,back),xyz(-b-(z-back)*shearX,t,back)],1);
  for(const i of [0,1,4,5]){
    const [u,v]=profile[i],[U,V]=profile[i+1];
    const far=xyz(u,v,back),end=xyz(U,V,back);
    path([front[i],far,end,front[i+1]],i===0&&trial?2:1);
    const n=Math.ceil(Math.hypot(U-u,V-v)/5);
    for(let j=1;j<n;j++){
      const s=u+(U-u)*j/n,q=v+(V-v)*j/n;
      line(xyz(s,q,z),xyz(s,q,back),0);
    }
  }
  for(let q=t+4;q<h-t;q+=5)edge(x-b,y+q-4,x+b,y+q+1,0,z);
  for(const v of [0,h-t]){
    for(let u=-a+3;u<a-8;u+=6)edge(x+u,y+v+2,x+u+7,y+v+t-2,0,z);
    if(trial)for(const s of [-1,1]){
      rect(x+(s===1?50:-60),y+v,10,t,2,z);
      for(const d of [2,6,10])edge(x+s*50,y+v+d,x+s*60,y+v+d,2,z);
    }
  }
  g.sweep(.20,.50);
  dimension(x,y+h,w,back);
  g.sweep(.50,.62);
  // The sheet and its orthographic section always follow the chosen width.
  const X=107,Y=72,Z=11;
  rect(X,Y,124,149,3,Z-7);rect(X,Y,124,149,1,Z);
  edge(X,197,X+124,197,1,Z);edge(X+13,209,X+66,209,2,Z);
  for(let i=0;i<3;i++)ring(X+92+i*10,209,2,1,Z);
  // Join the selected geometry to its drawing, leaving a gap at each end.
  const join=trial?2:3;
  edge(42,152,82,152,join,0);
  arrow(82,152,-1,join,0);
  g.sweep(.62,.72);
  const ref=profile.map(([u,v])=>[X+35+.37*u,139+.37*v,Z]);
  path([...ref,ref[0]],trial?2:1);
  for(let k=0;k<4;k++)edge(X+70,179-k*12,X+111-(k%2)*12,179-k*12,k===1&&trial?2:1,Z);
  for(let k=0;k<2;k++){
    const v=115-23*k;ring(X+18,v,7,trial?2:1,Z);
    if(trial){edge(X+18,v+4,X+18,v,2,Z);edge(X+18,v-3,X+18,v-4,2,Z)}
    else path([[X+14,v,Z],[X+17,v-3,Z],[X+22,v+4,Z]],2);
    edge(X+32,v+2,X+107-k*12,v+2,1,Z);edge(X+32,v-5,X+78,v-5,3,Z);
  }
  g.sweep(.72,.97);
}
