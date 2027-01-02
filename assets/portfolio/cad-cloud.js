// Parameter-space samples stay attached to the same part during a solve,
// rotation or explosion. Coordinates and loads are all relative units.
const tau=Math.PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const mix=(a,b,f)=>a+(b-a)*f;
const joinAt=u=>ease((u-.77)/.18);

function samples(compact){
  const points=[];
  let seed=31;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  const counts=compact?[[47,1,8],[47,13,1],[47,1,8],[2,15,9],[2,15,9]]:
    [[74,1,12],[74,19,1],[74,1,12],[2,21,13],[2,21,13]];
  // Keep a separate row of fine particles on each arris. A long face and
  // its narrow edge should never have competing bands of the same weight.
  function add(part,p,axis){
    const end=part>2,edge=axis<0;
    const along=end?1:Math.abs(p[0]*2);
    const order=end?.39+.077*(p[1]+.5):.316*along+[.055,0,.095][part];
    const phase=tau*random(),radius=.28+.72*random();
    points.push({part,x:p[0],y:p[1],z:p[2],axis,edge,
      order:order+(edge?0:.045)+.052*random(),
      radius,phase,size:.83+.32*random(),tail:random(),along});
  }
  counts.forEach((n,part)=>{
    for(let d=0;d<3;d++){
      const u=(d+1)%3,v=(d+2)%3;
      const p=[];
      for(const side of [-.5,.5]){
        p[d]=side;
        if(n[u]>1&&n[v]>1){
          for(let i=1;i<n[u];i++)for(let j=1;j<n[v];j++){
            p[u]=(i+.29*(random()-.5))/n[u]-.5;
            p[v]=(j+.29*(random()-.5))/n[v]-.5;
            add(part,p,d);
          }
        }
        // Sample one edge only once, including shared corners.
        for(const other of [-.5,.5]){
          p[u]=other;
          const steps=Math.max(3,Math.round(n[v]*1.68));
          for(let i=0;i<=steps;i++){
            if(v!==0&&(i===0||i===steps))continue;
            p[v]=i/steps-.5;add(part,p,-1-v);
          }
        }
      }
    }
  });
  return points;
}
export function sampleCloud(){return {}}

// Subpixel, radially feathered point sprites, like the gallery shader.
// A single pixel buffer avoids allocating another WebGL context on phones.
function raster(ctx,cloud,w,h){
  if(cloud.image?.width!==w||cloud.image.height!==h)cloud.image=ctx.createImageData(w,h);
  const out=cloud.image.data;
  out.fill(0);
  return (x,y,r,color,alpha)=>{
    if(alpha<.012)return;
    const r2=r*r,falloff=1/(.78*r2);
    const lo=Math.max(0,Math.floor(x-r)),hi=Math.min(w-1,Math.floor(x+r));
    for(let j=Math.max(0,Math.floor(y-r)),end=Math.min(h-1,Math.floor(y+r));j<=end;j++){
      const dy=j+.5-y;
      for(let i=lo;i<=hi;i++){
        const dx=i+.5-x;
        const k=(r2-dx*dx-dy*dy)*falloff;
        if(k<=0)continue;
        const offset=(j*w+i)*4;
        const a=alpha*(k>=1?1:k*k*(3-2*k));
        const old=out[offset+3]*(1-a),sum=255*a+old;
        const f=255*a/sum;
        for(let ch=0;ch<3;ch++)out[offset+ch]+=f*(color[ch]-out[offset+ch]);
        out[offset+3]=sum;
      }
    }
  };
}

// Orthographic depth envelope. Solid faces occlude rear points even in
// the gaps between samples. No filled mesh is painted on the canvas.
function surface(cloud,w,h,project,parts,bend,span){
  const step=Math.max(1,w/400),cols=Math.ceil(w/step)+1,rows=Math.ceil(h/step)+1;
  if(cloud.depth?.length!==rows*cols)cloud.depth=new Float32Array(rows*cols);
  const depth=cloud.depth;depth.fill(-Infinity);
  function triangle(a,b,c){
    const x=a[0]/step,y=a[1]/step;
    const u=b[0]/step-x,v=b[1]/step-y,s=c[0]/step-x,t=c[1]/step-y;
    const det=u*t-v*s;
    if(Math.abs(det)<1e-6)return;
    const near=Math.max(0,Math.ceil(Math.min(0,u,s)+x));
    const far=Math.min(cols-1,Math.floor(Math.max(0,u,s)+x));
    const low=Math.max(0,Math.ceil(Math.min(0,v,t)+y));
    const high=Math.min(rows-1,Math.floor(Math.max(0,v,t)+y));
    const du=b[2]-a[2],dv=c[2]-a[2];
    for(let j=low;j<=high;j++)for(let i=near;i<=far;i++){
      const m=((i-x)*t-(j-y)*s)/det,n=((j-y)*u-(i-x)*v)/det;
      if(m<0||n<0||m+n>1)continue;
      const k=j*cols+i;
      depth[k]=Math.max(depth[k],a[2]+m*du+n*dv);
    }
  }
  const quad=(a,b,c,d)=>{triangle(a,b,c);triangle(a,c,d)};
  for(const [cx,cy,l,dy,dz] of parts){
    let prev;
    const pieces=bend&&l===span?18:1;
    for(let i=0;i<=pieces;i++){
      const x=cx+l*(i/pieces-.5),y=cy-sag(x,span,bend);
      const corners=[project(x,y-dy/2,-dz/2),project(x,y+dy/2,-dz/2),
        project(x,y+dy/2,dz/2),project(x,y-dy/2,dz/2)];
      if(i===0||i===pieces)quad(...corners);
      if(prev)for(let k=0;k<4;k++){
        const n=(k+1)%4;
        quad(prev[k],prev[n],corners[n],corners[k]);
      }
      prev=corners;
    }
  }
  return (x,y)=>depth[Math.round(x/step)+cols*Math.round(y/step)];
}
function sag(x,span,bend){
  const f=Math.max(0,.5-Math.abs(x)/span);
  return bend*f*(3-4*f*f);
}

export function renderCloud(canvas,cloud,v){
  const ctx=canvas.getContext('2d');
  if(!ctx||!canvas.clientWidth||!canvas.clientHeight)return;
  const compact=canvas.clientWidth<435;
  const ratio=Math.max(1.5,Math.min(2,window.devicePixelRatio||1));
  const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const dot=raster(ctx,cloud,w,h);
  const points=compact?(cloud.small??=samples(true)):(cloud.large??=samples(false));
  const {span,height,b,t,web,yaw,pitch,bend,limit,force,formed,warning}=v;
  const dark=document.documentElement.dataset.theme==='dark';
  const [body,edge,accent,guide,amber,ghost,light]=dark
    ?[[167,207,255],[204,231,255],[92,219,255],[94,231,204],[255,185,108],[153,185,220],[241,252,255]]
    :[[46,77,125],[24,46,83],[31,87,180],[0,120,111],[174,68,11],[68,91,131],[24,104,240]];
  const cs=Math.cos(yaw),sn=Math.sin(yaw),up=Math.cos(pitch),tilt=Math.sin(pitch);
  const normal=[-sn*up,tilt,cs*up],sx=Math.abs(cs),sz=Math.abs(sn);
  const width=b+.1,cap=.095,L=span/2,Z=width/2;
  const assembly=joinAt(formed);
  const gap=.5*(1-(1-v.explode)*assembly);
  const total=span+2*(cap+gap),lift=.15+.24*force;
  const def=v.deflect??+(bend>.001);
  const high=Math.max(height+lift-bend+.04,height+.045,limit*(1-def)+.035);
  const below=Math.max(.19,bend+.05);
  const vertical=(high+below)*up+(total*sz+width*sx)*Math.abs(tilt);
  const scale=Math.min(.9*w/Math.max(3.85,total*sx+width*sz),.91*h/Math.max(2.2,vertical));
  const ox=w/2,oy=h/2+scale*(high-below)*up/2;
  const size=ratio*(compact?.9:1.04);
  const parts=[
    [0,t/2,span,t,b],[0,height/2,span,height-2*t,web],[0,height-t/2,span,t,b],
    [-L-cap/2-gap,height/2,cap,height,width],[L+cap/2+gap,height/2,cap,height,width]
  ];
  function project(x,y,z){
    const q=cs*z-sn*x;
    return [ox+scale*(cs*x+sn*z),oy+scale*(q*tilt-y*up),q*up+y*tilt];
  }
  const cover=surface(cloud,w,h,project,parts,bend,span);
  const ink=warning>.5?amber:accent;
  const fade=ease((formed-.49)/.21);
  const settled=ease((formed-.8)/.17);
  const signal=v.signal??1;
  function trace(a,b,color,alpha,dash=false,r=1){
    if(alpha<=0)return;
    const [x,y]=project(...a),[u,l]=project(...b);
    const count=Math.max(1,Math.ceil(Math.hypot(u-x,l-y)/(size*2.65)));
    for(let i=0;i<=count;i++){
      if(dash&&i%6>=3)continue;
      const k=i/count;
      dot(mix(x,u,k),mix(y,l,k),size*r,color,alpha);
    }
  }
  // Show only the reference for the selected check. Alignment guides
  // follow the mating faces when the end plates move apart.
  for(const sign of [-1,1]){
    const x=L*sign;
    const c=height>limit+.0001?amber:guide;
    trace([-L,limit,sign*Z],[L,limit,sign*Z],c,.75*settled*(1-def),true);
    trace([x,limit,-Z],[x,limit,Z],c,.75*settled*(1-def),true);
    trace([x,0,-Z],[x,limit,-Z],ghost,.45*settled*(1-def),true);
    for(const y of [t/2,height-t/2]){
      trace([x,y,0],[x+sign*gap,y,0],accent,fade*ease(gap/.17)*.94,true);
    }
    if(def>0){
      for(const side of [-1,1])trace([x,-.015,0],[x+side*.08,-.12,0],ghost,.95*fade*def);
      trace([x-.105,-.12,0],[x+.105,-.12,0],ghost,.95*fade*def);
      if(sign>0)trace([x-.13,-.17,0],[x+.13,-.17,0],ghost,.72*fade*def);
    }
  }

  const focus=v.focus,reach=.145*w;
  const reveal=1.12*formed+.052;
  const align=ease(.24+formed/.24),bank=-.165*Math.sin(yaw)*Math.cos(pitch);
  for(const p of points){
    const [cx,cy,len,dy,dz]=parts[p.part];
    const x=cx+p.x*len,z=p.z*dz,y=cy+p.y*dy-sag(x,span,bend);
    const q=z*cs-x*sn,D=q*up+tilt*y;
    let X=ox+scale*(x*cs+z*sn),Y=oy+scale*(q*tilt-y*up);
    const gapDepth=cover(X,Y)-D;
    const end=p.part>=3;
    const facing=p.edge?Math.sqrt(Math.max(0,1-normal[-1-p.axis]**2)):normal[p.axis]*Math.sign(p.axis===0?p.x:p.axis===1?p.y:p.z);
    const lit=clamp(facing*2);
    const attenuation=1-ease((gapDepth-.018)/.045)*(p.edge?.87:.98);
    const visibility=(p.edge?.28+.72*lit:.07+.93*lit)*attenuation;
    // The web grows out of midspan. Flanges resolve along the same axis,
    // then the two plates register on their respective sides and close.
    const local=formed<1?ease((reveal-p.order)/.309):1;
    const loose=1-local;
    let strength=0;
    if(loose>0){
      const theta=p.phase+(end?-1:1)*(formed*3.5+local*1.32);
      const ex=(end?Math.sign(cx)*.25:p.x*.38)*(1-p.radius*.65);
      // Streams follow the projected span. Samples stay on their own
      // half of the member as they spiral into their final cross section.
      const side=end?Math.sign(cx):(p.x<0?-1:1);
      const u=side*(.035+.86*p.tail);
      const angle=6*u-formed*8.3+(p.part%3)*tau/3+.19*Math.sin(theta);
      const radius=(.33-.17*Math.abs(u))*(.67+.33*p.radius);
      const px=ox+w*mix(ex+.38*p.radius*Math.cos(theta),
        (.442*u*cs+.046*u+.04*Math.cos(angle)*p.radius),align);
      const py=h*(.5+mix(.44*p.radius*Math.sin(theta+.32),bank*u+radius*Math.sin(angle),align));
      X=mix(X,px,loose);Y=mix(Y,py,loose);
      strength=.28+.52*ease(1-Math.abs(Math.sin(theta))*2.2);
    }
    const shine=clamp(1-Math.abs(p.along-(formed-.68)*4.2)*5);
    const pulse=clamp(1-Math.abs(p.along-(signal*1.6-.22))*3.8);
    let glow=Math.max(shine,pulse);
    if(focus?.weight>0){
      const dx=X-focus.x*w,dy=Y-focus.y*h;
      glow=Math.max(glow,focus.weight*ease(1-(dx*dx+dy*dy)/(reach*reach)));
    }
    const color=glow>.58?light:end?ink:p.edge?edge:strength>.62?accent:body;
    const surfaceShade=.5+.22*Math.max(0,facing)+.13*p.y;
    const density=p.edge?.98:surfaceShade;
    const alpha=mix((.10+.29*strength)*(.36+.64*p.tail),density*visibility,ease(local));
    const r=size*p.size*(p.edge?1.32:1.03)*(1+.28*glow+.17*loose);
    if(glow>.02)dot(X,Y,r*2.3,ink,.125*glow*alpha);
    dot(X,Y,r,color,Math.min(1,alpha*(1+.55*glow)));
  }
  // Arrow stays normal to the unloaded beam. In the comparison view
  // mark the measured offset at midspan rather than a second height rail.
  const start=height-bend+.035;
  trace([0,start+lift,0],[0,start,0],ink,settled,false,1.52);
  for(const dir of [-1,1]){
    trace([dir*.076*cs,start+.095,dir*.076*sn],[0,start,0],ink,settled,false,1.48);
  }
  if(def>0){
    for(const y of [0,height])trace([-L,y,0],[L,y,0],body,def*fade*.96,true,1.2);
    const mark=warning>.5?amber:guide;
    trace([0,0,0],[0,-bend,0],mark,settled*def,false,1.1);
    for(const y of [0,-bend]){
      trace([-.065*cs,y,-.065*sn],[.065*cs,y,.065*sn],mark,settled*def,false,1.15);
      const [x,k]=project(0,y,0);
      dot(x,k,size*2.35,mark,settled*def);
    }
  }
  ctx.putImageData(cloud.image,0,0);
}
