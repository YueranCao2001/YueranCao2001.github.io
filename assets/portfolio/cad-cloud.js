// Sample once in local face coordinates. Moving a control changes the
// solids, not an image stretched over the original projection.
export function sampleCloud(){
  const faces=[];
  let seed=31;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(const [part,nx,ny,nz] of [[0,126,3,24],[1,126,32,2],[2,126,3,24],[3,4,38,29],[4,4,38,29]]){
    const n=[nx,ny,nz];
    for(let d=0;d<3;d++)for(const side of [-1,1]){
      const m=n[(d+1)%3],k=n[(d+2)%3],pts=[];
      for(let i=0;i<=m;i++)for(let j=0;j<=k;j++){
        const p=[];
        p[d]=side/2;p[(d+1)%3]=i/m-.5;p[(d+2)%3]=j/k-.5;
        const r=.1+random()*.86,a=2*Math.PI*random();
        pts.push(p[0],p[1],p[2],+(i===0||j===0||i===m||j===k),r*Math.cos(a),r*Math.sin(a));
      }
      faces.push({d,side,part,data:new Float32Array(pts),projected:new Float32Array(pts.length/2)});
    }
  }
  return {faces,depth:new Float32Array(0)};
}

export function renderCloud(canvas,cloud,v){
  const ctx=canvas.getContext('2d');
  if(!ctx||!canvas.clientWidth||!canvas.clientHeight)return;
  const ratio=Math.min(2.5,window.devicePixelRatio||1);
  const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.clearRect(0,0,w,h);
  const {span,height,b,t,web,yaw,pitch,explode,bend,limit,force,formed,warning}=v;
  const dark=document.documentElement.dataset.theme==='dark';
  const [body,edge,green,amber,ghost]=dark
    ?['#87bafc','#d3edff','#67f0ce','#ffb76c','#98b9d5']
    :['#225799','#143964','#008575','#bc4a08','#476c96'];
  const cs=Math.cos(yaw),sn=Math.sin(yaw),up=Math.cos(pitch),tilt=Math.sin(pitch);
  const sx=Math.abs(cs),sz=Math.abs(sn);
  const width=b+.1,cap=.095,gap=.45*explode;
  const total=span+2*(cap+gap);
  const high=Math.max(height+.13+.24*force,limit+.07);
  const vertical=high+bend+(total*sz+width*sx)*Math.abs(tilt);
  const scale=Math.min(.91*w/Math.max(3.72,total*sx+width*sz),.92*h/Math.max(2.3,vertical));
  const ox=w/2,oy=h/2+scale*(high-bend)*up/2;
  const px=Math.max(1,scale*.012);
  const parts=[
    [0,t/2,span,t,b],[0,height/2,span,height-2*t,web],[0,height-t/2,span,t,b],
    [-(span+cap)/2-gap,height/2,cap,height,width],
    [(span+cap)/2+gap,height/2,cap,height,width]
  ];
  function project(x,y,z){
    return [ox+scale*(cs*x+sn*z),oy+scale*((cs*z-sn*x)*tilt-y*up)];
  }
  function trace(a,b,c,alpha,dash=false,r=1){
    const [x,y]=project(...a),[u,l]=project(...b);
    const count=Math.max(1,Math.ceil(Math.hypot(u-x,l-y)/(px*1.7)));
    ctx.fillStyle=c;ctx.globalAlpha=alpha*formed;
    for(let i=0;i<=count;i++){
      if(dash&&i%6>2)continue;
      const k=i/count;
      ctx.fillRect(x+k*(u-x)-px*r/2,y+k*(l-y)-px*r/2,px*r,px*r);
    }
  }
  const L=span/2,Z=width/2;
  const guide=height>limit+.0001?amber:green;
  // A fixed plane above the lower datum follows the installation limit.
  for(const sign of [-1,1]){
    trace([-L,limit,sign*Z],[L,limit,sign*Z],guide,.68,true);
    trace([sign*L,limit,-Z],[sign*L,limit,Z],guide,.68,true);
    trace([sign*L,0,-Z],[sign*L,limit,-Z],ghost,.48,true);
    if(explode>.01)for(const y of [t/2,height-t/2]){
      trace([sign*L,y,0],[sign*(L+gap),y,0],ghost,.88,true);
    }
  }
  if(bend>.001)for(const edge of [0,height])trace([-L,edge,0],[L,edge,0],ghost,.92,true);
  const cell=Math.max(1,scale*.027),cols=Math.ceil(w/cell)+1,rows=Math.ceil(h/cell)+1;
  if(cloud.depth.length!==cols*rows)cloud.depth=new Float32Array(cols*rows);
  const depth=cloud.depth;depth.fill(-Infinity);
  const normal=[-sn*up,tilt,cs*up];
  for(const face of cloud.faces){
    const {d,side,part,data,projected}=face;
    const [cx,cy,l,dy,dz]=parts[part];
    const facing=normal[d]*side;
    face.show=facing>-.01||formed<.99;
    if(!face.show)continue;
    let j=0;
    for(let i=0;i<data.length;i+=6){
      const x=cx+data[i]*l,z=data[i+2]*dz,f=Math.max(0,.5-Math.abs(x)/span);
      const y=cy+data[i+1]*dy-bend*f*(3-4*f*f);
      const q=z*cs-x*sn,D=q*up+tilt*y;
      let X=ox+scale*(x*cs+z*sn),Y=oy+scale*(q*tilt-y*up);
      if(formed<1){
        const rx=data[i+4],ry=data[i+5];
        const len=Math.min((1-formed)*scale,(w/2-4-Math.sign(rx)*(X-w/2))/(Math.abs(rx)||1e-6),
          (h/2-4-Math.sign(ry)*(Y-h/2))/(Math.abs(ry)||1e-6));
        X+=rx*len;Y+=ry*len;
      }
      projected[j++]=X;projected[j++]=Y;projected[j++]=D;
      const k=Math.floor(X/cell)+cols*Math.floor(Y/cell);
      if(D>depth[k])depth[k]=D;
    }
  }
  let last='';
  for(const face of cloud.faces){
    if(!face.show)continue;
    const {d,part,data,projected}=face;
    const accent=warning>.5?amber:green;
    const shade=[.58,.62,.42][d];
    for(let j=0;j<projected.length;j+=3){
      const x=projected[j],y=projected[j+1],D=projected[j+2];
      const k=Math.floor(x/cell)+cols*Math.floor(y/cell);
      if(D<depth[k]-.044)continue;
      const rim=data[j*2+3],r=px*(rim?1.4:1.05);
      const c=part>=3?accent:rim?edge:body;
      if(last!==c){ctx.fillStyle=c;last=c}
      ctx.globalAlpha=(rim ? .98 : shade)*(.12+.88*formed);
      ctx.fillRect(x-r/2,y-r/2,r,r);
    }
  }
  const y=height-bend+.035;
  const loadInk=warning>.5?amber:body;
  trace([0,y+.12+.24*force,0],[0,y,0],loadInk,1,false,1.7);
  for(const dir of [-1,1])trace([dir*.075*cs,y+.09,dir*.075*sn],[0,y,0],loadInk,1,false,1.7);
  ctx.globalAlpha=1;
}
