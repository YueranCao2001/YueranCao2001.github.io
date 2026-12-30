import {build} from './geometry.js?v=prism-39';

// Geometry is sampled into particles. Preserve selectable labels plus fine
// dimension guides on orthographic drawings, never an image of the model.
const renderers=new WeakMap();
// The route owns its observers. Only the detached GPU surface is reusable.
let spare=null;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const tones=[
  [[28,53,89],[23,90,203],[1,114,108],[187,65,15],[78,112,158]],
  [[194,222,255],[103,204,255],[92,235,218],[255,173,98],[138,173,214]]
];
function gpu(canvas){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:true,depth:false,powerPreference:'low-power'});
  if(!gl)return null;
  const program=gl.createProgram();
  const shader=(type,code)=>{
    const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);gl.deleteShader(s);
  };
  shader(gl.VERTEX_SHADER,`
    precision highp float;
    attribute vec4 a_pos;
    attribute vec4 a_from;
    attribute vec4 a_ink;
    attribute vec4 a_move;
    uniform vec4 u_view;
    uniform vec4 u_input;
    uniform vec3 u_palette[5];
    varying vec4 v_rgba;
    float ease(float u){u=clamp(u,0.,1.);return u*u*u*(u*(6.*u-15.)+10.);}
    void main(){
      float t=u_view.z;
      float u=clamp((t-a_move.x)/a_move.y,0.,1.);
      float f=ease(u);
      float envelope=4.*f*(1.-f);
      vec3 p=mix(a_from.xyz,a_pos.xyz,f);
      vec2 delta=a_pos.xy-a_from.xy;
      p.xy+=vec2(-delta.y,delta.x)*a_move.z*envelope;
      // The leading edge follows the chart's sample clock or the actual
      // parameterized stroke. A hovered measurement never shifts on its axis.
      vec2 local=p.xy-u_input.xy;
      float hit=u_input.z*exp(-dot(local,local)/1120.);
      float beam=a_move.w*smoothstep(.38,.73,u)*(1.-smoothstep(.79,1.,u));
      vec3 color=u_palette[int(a_ink.x)];
      if(a_ink.x<2.5)color=mix(color,u_palette[2],min(.68,.53*hit+.39*beam));
      float alpha=mix(a_from.w,a_ink.y,smoothstep(.03,.81,u));
      float scale=clamp(1.+p.z*.003,.82,1.16);
      gl_Position=vec4(2.*p.x/u_view.x-1.,1.-2.*p.y/u_view.y,0.,1.);
      gl_PointSize=max(1.5,u_view.w*a_pos.w*scale*(1.+.17*hit+.19*beam));
      v_rgba=vec4(color,min(1.,alpha*(1.+.37*beam+.17*hit)*a_ink.z));
    }
  `);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec4 v_rgba;
    void main(){
      float dist=length(gl_PointCoord-vec2(.5));
      float alpha=v_rgba.a*(1.-smoothstep(.24,.5,dist));
      gl_FragColor=vec4(v_rgba.rgb*alpha,alpha);
    }
  `);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  ['a_pos','a_from','a_ink','a_move'].forEach((name,i)=>{
    const a=gl.getAttribLocation(program,name);gl.vertexAttribPointer(a,4,gl.FLOAT,false,64,i*16);gl.enableVertexAttribArray(a);
  });
  const uniform=k=>gl.getUniformLocation(program,k);
  const view=uniform('u_view'),input=uniform('u_input'),palette=uniform('u_palette[0]');
  let count=0;
  const swatch=tones.map(row=>new Float32Array(row.flat().map(v=>v/255)));
  return {
    upload(data){count=data.length/16;gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW)},
    draw({width,height,id},t,touch,night){
      gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(view,width,height,t,canvas.width/width);
      gl.uniform4f(input,touch.x,touch.y,touch.amount,id==='retrieval'?124:width*.5);
      gl.uniform3fv(palette,swatch[night]);gl.drawArrays(gl.POINTS,0,count);
    },
    usable:()=>!gl.isContextLost(),
    destroy(){gl.deleteBuffer(buffer);gl.deleteProgram(program)}
  };
}
// The compact examples use 2D point drawing to avoid a WebGL context per row.
function software(canvas){
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Canvas unavailable');
  const palette=tones.map(row=>row.map(v=>'rgb('+v.join(',')+')'));
  let points;
  return {
    upload(v){points=v},
    draw({width,height,id,mini},t,touch,night){
      const s=canvas.width/width,ox=id==='retrieval'?124:width/2;
      ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,width,height);
      const d=points;
      let last=-1;
      if(!mini){
        const pt=[];
        for(let j=0;j<d.length;j+=16){
          position(d,j,t,pt);
          if(pt[4]<.025)continue;
          if(pt[3]!==last){last=pt[3];ctx.fillStyle=palette[night][last]}
          const dx=pt[0]-touch.x,dy=pt[1]-touch.y;
          const hit=touch.amount*Math.exp(-(dx*dx+dy*dy)/1120);
          ctx.globalAlpha=Math.min(1,pt[4]*(1+.17*hit+.37*pt[6]));
          ctx.beginPath();ctx.arc(pt[0],pt[1],pt[5]*.41*(1+.17*hit+.19*pt[6]),0,Math.PI*2);ctx.fill();
        }
        return;
      }
      for(let j=0;j<d.length;j+=16){
        const delay=d[j+12]*.55;
        const u=Math.min(1,Math.max(0,(t*(d[j+9]===0?1.4:1.09)-delay)/(1-delay)));
        const f=u*u*(3-2*u),a=d[j+7]*(1-f)+d[j+9]*f;
        if(a<.035)continue;
        const dx=d[j+4]-d[j],dy=d[j+5]-d[j+1],curl=4*f*(1-f)*d[j+14];
        const theta=(1-f)*d[j+15];
        let x=d[j]+dx*(1-f)-dy*curl,y=d[j+1]+dy*(1-f)+dx*curl;
        if(Math.abs(dx)+Math.abs(dy)>1){
          const rise=d[j+9]===0?Math.min(1,t*5):1;
          y+=Math.sin(d[j+13]+t*5.2)*(1-f)*6*rise*rise*(3-2*rise);
        }
        if(theta)x+=(Math.cos(theta)-1)*(d[j]-ox)-Math.sin(theta)*d[j+2];
        if(touch.amount>.005){
          const vx=x-touch.x,vy=y-touch.y,mag=touch.amount*.34*Math.exp(-(vx*vx+vy*vy)/1350);
          x+=vx*mag;y+=vy*mag;
        }
        if(d[j+8]!==last){last=d[j+8];ctx.fillStyle=palette[night][last]}
        ctx.globalAlpha=Math.min(1,a*d[j+10]);
        const r=d[j+3]*.41;
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
      }
    },
    destroy(){}
  };
}
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=u=>u*u*(3-2*u);
// Same local coordinate interpolation as the shader for a handoff at any frame.
function position(d,j,t,p){
  const u=clamp((t-d[j+12])/d[j+13]),f=u*u*u*(u*(u*6-15)+10);
  const bend=4*f*(1-f)*d[j+14];
  const x=d[j+4],y=d[j+5],z=d[j+6],dx=d[j]-x,dy=d[j+1]-y;
  p[0]=x+dx*f-dy*bend;
  p[1]=y+dy*f+dx*bend;
  p[2]=z+(d[j+2]-z)*f;
  p[3]=d[j+8];
  p[4]=d[j+7]+(d[j+9]-d[j+7])*smooth(clamp((u-.03)/.78));
  p[5]=d[j+3];
  p[6]=d[j+15]*smooth(clamp((u-.38)/.35))*(1-smooth(clamp((u-.79)/.21)));
}
function visiblePoints(d,model,t){
  const cols=[],p=[];
  for(let j=0;j<d.length;j+=16){
    // Keep visible outgoing grains on interrupted transitions, bounded across rapid clicks.
    if(d[j+9]===0&&cols.length>=12000)continue;
    position(d,j,t,p);
    if(p[4]>.055)cols.push(p.slice(0,6));
  }
  return {...model,cols};
}
function diagramParticles(cloud,before){
  const {cols,width,height,id,kind,n}=cloud;
  const key=p=>(Math.round(p[0]*5)*2048+Math.round(p[1]*5))*5+p[3];
  const prior=new Map();
  const related=before?.id===id;
  if(related)for(const p of before.cols)prior.set(key(p),p);
  const buffer=new Float32Array((cols.length+(before?.cols.length||0))*16);
  let j=0;
  const spatial=kind===2||(id==='generation'&&n>=2);
  const sweep=kind===1;
  // Reveal in the order a visitor would read the experiment. Navigation
  // direction must never reverse the measured signal or a request/reply.
  const report=id==='systems'&&n===3;
  const timed=id==='forecast'||id==='alignment'||id==='integration';
  for(const p of cols){
    const [x,y,z,c,a,size,along]=p,match=prior.get(key(p));
    const nx=x/width,ny=y/height;
    // Deterministic microvariation prevents a rigid wipe while keeping whole
    // groups together. Motion never departs more than a local part's scale.
    const hash=Math.imul(Math.round(x*51),73856093)^Math.imul(Math.round(y*73),19349663);
    const r=(hash>>>0)/4294967296,k=((hash>>>9)&1023)/1023;
    const signal=along!=null;
    const guide=c===4&&!signal;
    const reply=id==='systems'&&signal&&n<3&&y>=145;
    const reverse=report||reply;
    const axis=reverse?1-nx:nx;
    let phase=spatial ? .72*(1-ny)+.28*axis:sweep?nx:.73*axis+.27*ny;
    let dxScale=1,dyScale=0;
    if(timed){
      // Shared timestamps enter together, with a short delay for feedback.
      phase=.88*nx+.12*ny;
      dxScale=.28;
    }else if(id==='transfer'){
      // Source row, traveling blocks, then confirmed destination writes.
      phase=.64*ny+.36*nx;dxScale=0;dyScale=-.78;
    }else if(id==='systems'){
      phase=report?1-nx:reply?.54+.46*(1-nx):.63*nx+.12*ny;
    }else if(id==='vision'&&n>=2){
      phase=n===2?.82*ny+.18*nx:.62*nx+.38*ny;
      dxScale=n===2?.2:.75;
    }else if(id==='decisions'){
      // Read down the risk axis for each candidate before comparing cost.
      phase=n===2?.54*nx+.46*(1-ny):.84*nx+.16*ny;
      dxScale=0;dyScale=.78;
    }else if(id==='workspace'&&n===2){
      phase=.63*nx+.37*ny;dxScale=.34;dyScale=-.72;
    }else if(id==='efficiency'||id==='retrieval'&&n===3){
      phase=.57*nx+.43*ny;
      if(id==='efficiency'&&n===2&&signal)phase=.7*(1-nx)+.3*ny;
    }else if(id==='assembly'&&n===0){
      phase=Math.abs(.5-nx)*1.55+.2*ny;dxScale=(.5-nx)*1.7;
    }else if(id==='deployment'&&n===2){
      phase=.46*ny+.54*nx;
    }
    if(signal&&!timed)phase=.62*phase+.38*along;
    const held=match&&Math.abs(match[0]-x)+Math.abs(match[1]-y)<.3;
    const span=held? .28:guide? .30:signal? .34: .46;
    let delay=guide ? .12*phase:signal ? .25+.39*phase+.015*k:.43*phase+.045*r;
    if(before&&!held)delay+=.035;
    else if(!before&&!signal)delay=Math.max(0,delay-.085);
    delay=held?0:Math.min(delay,.985-span);
    const distance=(before ? .72:1)*(guide?4:signal?8:13+8*r);
    const drift=(k-.5)*(signal?1.8:3.6);
    let dx=(reverse?1:-1)*distance*dxScale,dy=drift+dyScale*distance;
    if(spatial&&!(id==='assembly'&&n===0)){
      dx=(nx-.5)*distance*.7+drift;
      dy=distance*.81;
    }else if(!sweep&&!dyScale){
      dy=drift+(ny-.5)*distance*.68;
    }
    const datum=!before&&guide;
    const sx=held?match[0]:datum?x:x+dx,sy=held?match[1]:datum?y:y+dy;
    if(held)prior.delete(key(p));
    const pulse=held||guide?0:signal?1:.66;
    buffer.set([x,y,z,size,sx,sy,held?match[2]:z-12,held?match[4]:datum?a*.52:!before&&!signal&&r<.22?a*.24:0,
      c,a,1,phase,delay,span,held||guide?0:(r-.5)*.29,pulse],j);
    j+=16;
  }
  if(before){
    for(const [x,y,z,c,a,size] of related?prior.values():before.cols){
      // Keep the previous silhouette until the incoming wave reaches it.
      const yBias=(y/height-.5)*3;
      buffer.set([x+(report?-2:2),y+yBias,z,size,x,y,z,a,c,0,1,0,.025+.14*(report?1-x/width:x/width),.55,0,0],j);
      j+=16;
    }
  }
  return buffer.subarray(0,j);
}
function compactSnapshot(d,model,t){
  const cols=[],ox=model.id==='retrieval'?124:model.width/2;
  for(let j=0;j<d.length;j+=16){
    const target=d[j+9],delay=d[j+12]*.55;
    const f=smooth(clamp((t*(target===0?1.4:1.09)-delay)/(1-delay)));
    const a=d[j+7]*(1-f)+target*f;
    if(a<.024)continue;
    const dx=d[j+4]-d[j],dy=d[j+5]-d[j+1],curl=4*f*(1-f)*d[j+14];
    const theta=(1-f)*d[j+15];
    let x=d[j]+dx*(1-f)-dy*curl,y=d[j+1]+dy*(1-f)+dx*curl;
    if(Math.abs(dx)+Math.abs(dy)>1)y+=Math.sin(d[j+13]+t*5.2)*(1-f)*6*(target===0?smooth(Math.min(1,t*5)):1);
    if(theta)x+=(Math.cos(theta)-1)*(d[j]-ox)-Math.sin(theta)*d[j+2];
    cols.push([x,y,d[j+2]*f+d[j+6]*(1-f),d[j+8],a,d[j+3]]);
  }
  return {...model,cols};
}
// The initial positions encode how to read each miniature. On a change of
// step, points shared by both plates remain in place as landmarks.
const motions=new Map([
  ['sweep',['time-series-process-forecast-optimization','left_file_sharing','transfer-queue','local-inference','2D_Game_Space_Fighter']],
  ['compare',['legalbert-kd-ner','chart-vlm','cnn-approx-compression','cnn-model-design-tradeoffs','employee-attrition-prediction','ENLP_Project_Group3','DP_Final_Project']],
  ['trace',['Kaggle-EV-Purchase-Prediction','rag-baseline','intent-routing','industrial-maintenance','industrial-data-analyst','TripWeaverAgent','JobPilotAgent','text-mining-tfidf-pipeline','sft-extraction','reservation']],
  ['assemble',['computer_graphics','vr-survival-crafting-game','hybrid-3d-human-reconstruction','COSC-5455-Group-Project-Team7','Java_Data_Structure']],
  ['scatter',['election-integrity-analytics']]
].flatMap(([type,list])=>list.map(id=>[id,type])));
function compactParticles(cloud,before){
  const {cols,width:w,height:h,id,kind,n}=cloud,keep=before?.id===id;
  const mode=id==='legalbert-kd-ner'&&n===0?'trace':id==='Kaggle-EV-Purchase-Prediction'&&n===2?'compare':motions.get(id);
  const key=p=>((Math.round(p[0]*5)*2048+Math.round(p[1]*5))*5+p[3]);
  const prior=new Map();
  // Multiple samples can share one coordinate (occluded edges and seams).
  if(keep)for(const p of before.cols){
    const k=key(p),bucket=prior.get(k);
    if(bucket)bucket.push(p);else prior.set(k,[p]);
  }
  let seed=311;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const data=new Float32Array((cols.length+(before?.cols.length||0))*16);
  let j=0;
  function place(p,leaving){
    const [x,y,z,c,a,size]=p;
    const phase=rand()*Math.PI*2,r=rand(),k=rand();
    const held=!leaving&&prior.get(key(p))?.pop();
    const nx=x/w,ny=y/h;
    let sx,sy,sz,spin=0,delay,arc;
    if(mode==='sweep'){
      // Left-to-right timelines grow from the last available sample.
      sx=x*(.55+.08*k);sy=h*.55+(y-h*.55)*.23;sz=z;
      delay=nx*.76+.05*r;arc=.025*Math.sin(phase);
    }else if(mode==='compare'){
      // Assemble one measure at a time from a shared reference edge.
      sx=Math.min(x,w*.18)+3*k;sy=y+(k-.5)*10;sz=z;
      delay=ny*.49+nx*.29+.04*r;arc=.036*Math.sin(phase);
    }else if(mode==='trace'){
      sx=x-Math.min(x,w*.26)*(1-.22*k);sy=y+(ny-.5)*24+8*Math.sin(phase);sz=z;
      delay=.51*nx+.23*ny+.07*r;arc=.07*Math.cos(phase);
    }else if(mode==='assemble'){
      const a=1.27+.22*k;
      sx=w*.5+(x-w*.5)*a;sy=h*.5+(y-h*.5)*a;sz=sinDepth(phase)*.24;
      delay=.51*(1-ny)+.12*r;spin=.22*(nx-.5);arc=.055*Math.sin(phase);
    }else if(mode==='scatter'){
      sx=w*.42+Math.cos(phase)*19;sy=h*.52+Math.sin(phase)*19;sz=z;
      delay=.81*Math.hypot(nx-.42,ny-.52)+.05*k;arc=.06;
    }else if(id==='transfer'&&x>139&&x<348&&y>76&&y<118){
      sx=130+r*10;sy=97+Math.sin(phase)*8;sz=z;delay=.42*nx;arc=.04*Math.sin(phase);
    }else if(kind===1){
      // The acquisition front moves with the sample clock.
      sx=-w*.08+nx*w*.34+r*34;
      sy=h*(.52+.21*Math.sin(sx*.038+ny*2.5))+(k-.5)*26;
      sz=(r-.5)*110;delay=.52*nx+.1*r;arc=.16*Math.sin(phase);
    }else if(id==='retrieval'&&x<176&&y<225){
      const lead=ny*24+phase*.18;
      sx=124+Math.cos(lead)*(62+19*k);sy=25+ny*232+Math.sin(lead)*19+r*13;sz=62*Math.sin(lead);
      spin=y<163?4.4:1.3;delay=(1-ny)*.26+.1*r;arc=(k-.5)*.34;
    }else if(id==='assembly'&&n<2){
      const shaft=x<=(n?181:199);
      sx=x+(shaft?-126:138);sy=149+(y-149)*1.37+Math.cos(phase)*42;
      sz=sinDepth(phase);delay=(shaft ? .21:0)+.18*r+.08*ny;arc=.21*Math.cos(phase);
    }else if(kind===2){
      const a=phase*.42+nx*4.3+ny*1.9;
      sx=w*.5+Math.cos(a)*w*(.3+.14*r);
      sy=h*(.67+.2*Math.sin(a))+(k-.5)*44;sz=sinDepth(a);
      spin=(id==='workspace' ? .93:.38)*(k+.35);
      delay=(1-ny)*.32+.17*r;arc=.25*Math.cos(phase);
    }else{
      // Documents and ranked results pass through the source column.
      const source=id==='retrieval' ? .67 : .3;
      const a=nx*4.5+ny*4.8+phase*.13;
      sx=w*(source+.26*Math.cos(a))+(r-.5)*31;
      sy=h*(.5+.28*Math.sin(a*2.)-.12*Math.cos(a))+(k-.5)*28;sz=sinDepth(a);
      delay=.27*nx+.14*ny+.14*k;arc=.23*Math.sin(phase);
    }
    const sourceAlpha=before ? 0:mode ? .04+.08*r : .27+.23*r;
    const beam=id==='systems'&&n===3?1-nx:kind===1?nx:kind===2?1-ny:nx*.56+ny*.44;
    if(held){
      [sx,sy,sz]=held;spin=0;arc=0;delay=0;
    }
    if(leaving){
      data.set([sx,sy,sz,size,x,y,z,a,c,0,1,beam,0,phase,-arc,0],j);
    }else{
      const level=held?held[4]:sourceAlpha;
      data.set([x,y,z,size,sx,sy,sz,level,c,a,1,beam,delay,phase,arc,spin],j);
    }
    j+=16;
  }
  for(const p of cols)place(p,false);
  if(keep){for(const bucket of prior.values())for(const p of bucket)place(p,true)}
  else if(before)for(const p of before.cols)place(p,true);
  return data.subarray(0,j);
}
function sinDepth(v){return Math.sin(v)*94}

function keepAnnotations(svg,id,n){
  const section=(id==='assembly'||id==='graphics')&&n>=2;
  if(svg.viewBox.baseVal.width===520){
    for(const label of svg.querySelectorAll('text')){
      const fill=label.getAttribute('fill')||'';
      if(fill[0]==='#')label.setAttribute('fill',/^(#65380b|#72350b|#ffae52)$/i.test(fill)?'var(--d-hot)':'var(--d-ink)');
    }
  }
  for(const el of svg.querySelectorAll('defs,path,rect,ellipse,circle,polygon,line,clipPath')){
    const stroke=el.getAttribute('stroke');
    if(section&&['var(--accent)','var(--flag)','var(--text)','var(--muted)'].includes(stroke)){
      // A fine reference remains registered while particles respond to input.
      el.setAttribute('fill','none');
      el.setAttribute('stroke-width','.7');
      el.setAttribute('vector-effect','non-scaling-stroke');
      el.setAttribute('opacity',stroke==='var(--muted)'?'.22':'.38');
    }else el.remove();
  }
  for(const group of svg.querySelectorAll('g')){
    if(!group.querySelector('text,[stroke]'))group.remove();
    else group.removeAttribute('filter');
  }
}

function create(host){
  const frame=document.createElement('div');
  frame.className='instrument';
  let canvas=document.createElement('canvas'),driver=null,model=null,current=null;
  let request=0,buildId=0,elapsed=0,began=0,last=0,duration=0,active=false,closed=false;
  let samples;
  // A recent step or comparison can replay without walking its paths again.
  const geometryCache=new Map();
  let cachedPoints=0;
  const finger={x:-80,y:-80,amount:0,until:0};
  const compact=host.classList.contains('trace-plate');
  let pendingBuild=null,near=false,warmTimer=0;
  // Delay only the first cold, below-fold study on a route change.
  // Explicit step selection and deep links should remain immediate.
  const warmAfter=!compact && !spare && !motion.matches && host.closest('.route-change') && !location.hash.includes('/flow')
    ? performance.now()+130 : 0;
  if(!compact&&spare){
    if(spare.driver.usable()){
      canvas=spare.canvas;driver=spare.driver;canvas.hidden=true;
    }else spare.driver.destroy();
    spare=null;
  }
  const fallback=()=>{
    const replacement=document.createElement('canvas');
    canvas.replaceWith(replacement);canvas=replacement;
    canvas.setAttribute('aria-hidden','true');driver=software(canvas);
  };
  canvas.setAttribute('aria-hidden','true');
  frame.append(canvas);host.replaceChildren(frame);
  const paint=()=>{
    if(!driver||!model)return;
    const night=Number(document.documentElement.dataset.theme==='dark');
    driver.draw(model,Math.min(1,elapsed/duration),finger,night);
  };
  const resize=()=>{
    if(!model||closed)return;
    const ratio=Math.min(devicePixelRatio||1,2.5);
    const px=Math.max(model.width*2,Math.round(frame.clientWidth*ratio));
    if(px!==canvas.width){
      canvas.width=px;canvas.height=Math.round(px*model.height/model.width);
      paint();
    }
  };
  const queue=()=>{if(!request&&active&&!closed&&model&&!document.hidden)request=requestAnimationFrame(tick)};
  function tick(now){
    request=0;
    if(!active||closed||!host.isConnected)return;
    if(!began){began=now;last=now}
    elapsed=Math.min(duration,elapsed+Math.min(64,Math.max(0,now-last)));
    const strength=now<finger.until?1:0;
    finger.amount+=(strength-finger.amount)*(1-Math.exp(-Math.max(1,now-last)*.012));
    if(!strength&&finger.amount<.006)finger.amount=0;
    last=now;
    if(elapsed>=duration*(compact ? .61:duration>2000 ? .20:.34))frame.classList.add('labeled');
    if(elapsed===duration)samples=null;
    paint();
    if(elapsed<duration||finger.amount>0||strength)queue();
    else frame.classList.add('resolved');
  }
  function start(next,prev,instant){
    const still=instant||motion.matches;
    if(!still&&prev&&elapsed<duration&&samples)prev=(compact?compactSnapshot:visiblePoints)(samples,prev,elapsed/duration);
    duration=compact?(prev?1150:1560):prev?1550:2480;
    began=last=0;elapsed=instant||motion.matches?duration:0;
    finger.until=finger.amount=0;
    samples=(compact?compactParticles:diagramParticles)(next,still?null:prev);
    driver.upload(samples);
    model=next;
    frame.classList.toggle('labeled',elapsed===duration);
    frame.classList.toggle('resolved',elapsed===duration);
    frame.dataset.count=String(next.cols.length);
    resize();paint();
    if(elapsed<duration)queue();
  }
  function view(entries){
    // A fast scroll can deliver both exit and re-entry for this host at once.
    active=entries[entries.length-1].isIntersecting;
    if(active){began=0;queue()}
    else {cancelAnimationFrame(request);request=0}
  }
  // Avoid compiling a diagram below the fold while the user is navigating.
  function scheduleBuild(){
    if(!pendingBuild||!near||closed||buildId)return;
    if(warmAfter>performance.now()&&!model&&!host.closest('.flow-lab')?.contains(document.activeElement)){
      if(!warmTimer)warmTimer=setTimeout(()=>{warmTimer=0;scheduleBuild()},Math.ceil(warmAfter-performance.now()));
      return;
    }
    buildId=requestAnimationFrame(()=>{
      buildId=0;
      if(!near||closed)return;
      const run=pendingBuild;pendingBuild=null;run?.();
    });
  }
  const proximity=new IntersectionObserver(entries=>{
    near=entries[entries.length-1].isIntersecting;
    scheduleBuild();
  },{rootMargin:'180px 0px'});
  proximity.observe(host);
  const io=new IntersectionObserver(view,{threshold:0});
  const ro=new ResizeObserver(resize);
  const colors=new MutationObserver(paint);
  const changed=()=>{
    if(motion.matches&&model)start(model,null,true);
  };
  io.observe(host);ro.observe(frame);
  colors.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  motion.addEventListener('change',changed);
  const touch=e=>{
    if(compact||motion.matches||!model||elapsed<duration)return;
    const b=frame.getBoundingClientRect();
    finger.x=(e.clientX-b.left)*model.width/b.width;finger.y=(e.clientY-b.top)*model.height/b.height;
    finger.until=performance.now()+210;queue();
  };
  host.addEventListener('pointermove',touch,{passive:true});
  host.addEventListener('pointerdown',touch,{passive:true});
  const resume=()=>{if(!document.hidden){began=0;queue()}};
  document.addEventListener('visibilitychange',resume);
  const lost=event=>{
    event.preventDefault();if(closed)return;
    fallback();if(model)start(model,null,true);
  };
  canvas.addEventListener('webglcontextlost',lost);
  return {
    show(markup,id,n,instant,spacing){
      if(current)current.remove();
      frame.insertAdjacentHTML('beforeend',markup);
      const svg=current=frame.lastElementChild;
      svg.classList.add('sampling');
      const construct=()=>{
        if(closed||!svg.isConnected)return;
        try{
          if(!driver){
            if(!compact)try{driver=gpu(canvas)}catch{driver=null}
            if(!driver)fallback();
          }
          const key=!compact&&[id,n,spacing,markup].join('|');
          let next=key&&geometryCache.get(key);
          if(!next){
            next=build(svg,id,n,spacing);
            if(key&&next.cols.length){
              geometryCache.set(key,next);cachedPoints+=next.cols.length;
              while(cachedPoints>58000||geometryCache.size>10){
                const first=geometryCache.keys().next().value;
                cachedPoints-=geometryCache.get(first).cols.length;
                geometryCache.delete(first);
              }
            }
          }
          if(!next.cols.length)throw Error('Missing geometry');
          start(next,model,instant);
          keepAnnotations(svg,id,n);
          svg.classList.add('point-labels');canvas.hidden=false;
        }catch(e){
          frame.classList.add('labeled');canvas.hidden=true;
          console.warn('Using accessible vector fallback',e.message);
        }finally{svg.classList.remove('sampling')}
      };
      pendingBuild=construct;scheduleBuild();
    },
    replay(){if(model&&!motion.matches)start(model,null,false)},
    close(){
      closed=true;cancelAnimationFrame(request);cancelAnimationFrame(buildId);clearTimeout(warmTimer);
      io.disconnect();proximity.disconnect();pendingBuild=null;ro.disconnect();colors.disconnect();motion.removeEventListener('change',changed);
      host.removeEventListener('pointermove',touch);host.removeEventListener('pointerdown',touch);
      document.removeEventListener('visibilitychange',resume);
      canvas.removeEventListener('webglcontextlost',lost);
      if(!compact&&driver?.usable?.()&&!spare){
        canvas.remove();spare={canvas,driver};
      }else driver?.destroy();
      renderers.delete(host);
    }
  };
}
export function plot(host,markup,id,n,instant=false,spacing=32){
  if(!renderers.has(host))renderers.set(host,create(host));
  renderers.get(host).show(markup,id,n,instant,spacing);
}
export function replay(host){renderers.get(host)?.replay()}
export function dispose(host){renderers.get(host)?.close()}
