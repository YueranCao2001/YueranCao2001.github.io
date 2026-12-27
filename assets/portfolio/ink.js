import {build} from './geometry.js?v=prism-36';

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
      float release=step(.001,a_from.w)*step(a_ink.y,.00001);
      float delay=a_move.x*.55;
      float progress=clamp((t*mix(1.09,1.4,release)-delay)/(1.-delay),0.,1.);
      float land=mix(ease(progress),progress*(2.-progress),.17);
      vec2 delta=a_from.xy-a_pos.xy;
      float moving=smoothstep(.1,9.,length(delta));
      float swell=sin(3.141593*land)*moving;
      float phase=a_move.y;
      float theta=(1.-land)*(1.-t*.22)*a_move.w;
      float wave=sin(4.*progress+phase);
      vec3 p=mix(a_from.xyz,a_pos.xyz,land);
      // Continue along the infeed curve through the stagger. Shared points
      // have no displacement and remain registered across the transition.
      float travel=moving*(1.-land)*mix(1.,smoothstep(0.,.2,t),release);
      float drive=phase*.83+t*5.2;
      p.xy+=travel*vec2(sin(drive+phase)*9.+21.*sin(t*4.1),sin(drive)*12.0);
      p.xy+=vec2(-delta.y,delta.x)*swell*a_move.z;
      p.z+=swell*31.*a_move.z;
      if(abs(theta)>.0001){
        vec2 r=a_pos.xz-vec2(u_input.w,0.);
        p.xz+=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*r-r;
      }
      vec2 local=p.xy-u_input.xy;
      float hit=u_input.z*exp(-dot(local,local)/1350.);
      p.xy+=u_input.z*p.z*vec2(.073,.055)*(u_input.xy/u_view.xy-.5);
      p.xy+=hit*(local*.34+vec2(cos(phase),sin(phase))*2.);
      p.xy+=(p.xy-u_view.xy*.5)*swell*p.z*.001;
      gl_Position=vec4(2.*p.x/u_view.x-1.,1.-2.*p.y/u_view.y,0.,1.);
      float beam=moving*smoothstep(.5,.85,t)*(1.-smoothstep(.94,1.,t))*(1.-smoothstep(.015,.088,abs((t-.55)*2.6-a_ink.w)));
      vec3 color=u_palette[int(a_ink.x)];
      color=mix(color,u_palette[1],(.34+.24*wave)*swell);
      color=mix(color,u_palette[2],min(.68,hit*.56+beam*.44));
      float alpha=mix(a_from.w,a_ink.y,land)*(1.-swell*.24);
      float scale=clamp(1.+p.z*.003,.76,1.28);
      gl_PointSize=max(1.5,u_view.w*a_pos.w*scale*(1.+.22*hit+.16*beam+.17*swell));
      v_rgba=vec4(color,min(1.,alpha*(1.+.4*beam+.16*hit)*a_ink.z));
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
    draw({width,height,id},t,touch,night){
      const s=canvas.width/width,ox=id==='retrieval'?124:width/2;
      ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,width,height);
      const d=points;
      let last=-1;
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
// A diagram may be interrupted at any frame. Sample the driver only at
// that boundary, so the outgoing points start where the reader saw them.
function visiblePoints(d,model,t,software){
  const cols=[],ox=model.id==='retrieval'?124:model.width/2;
  const smooth=u=>u*u*(3-2*u);
  for(let j=0;j<d.length;j+=16){
    const target=d[j+9],release=target===0,delay=d[j+12]*.55;
    const u=Math.min(1,Math.max(0,(t*(release?1.4:1.09)-delay)/(1-delay)));
    const f=software?smooth(u):.83*u*u*u*(u*(6*u-15)+10)+.17*u*(2-u);
    const a=d[j+7]*(1-f)+target*f;
    if(a<.024)continue;
    const dx=d[j+4]-d[j],dy=d[j+5]-d[j+1],dz=d[j+6]-d[j+2],phase=d[j+13];
    const theta=(1-f)*(software?1:1-t*.22)*d[j+15];
    const moving=smooth(Math.min(1,Math.max(0,(Math.hypot(dx,dy)-.1)/8.9)));
    const swell=software?4*f*(1-f):Math.sin(Math.PI*f)*moving;
    const arc=swell*d[j+14],out=release?smooth(Math.min(1,t*5)):1;
    let x=d[j]+dx*(1-f)-dy*arc,y=d[j+1]+dy*(1-f)+dx*arc,z=d[j+2]+dz*(1-f);
    if(software){
      if(Math.abs(dx)+Math.abs(dy)>1)y+=Math.sin(phase+t*5.2)*(1-f)*6*out;
    }else{
      const drive=phase*.83+t*5.2,travel=moving*(1-f)*out;
      x+=travel*(Math.sin(drive+phase)*9+21*Math.sin(t*4.1));
      y+=travel*Math.sin(drive)*12;
      z+=31*arc;
    }
    if(theta){
      const c=Math.cos(theta)-1,s=Math.sin(theta);
      x+=c*(d[j]-ox)-s*d[j+2];
      if(!software)z+=s*(d[j]-ox)+c*d[j+2];
    }
    if(!software){
      x+=(x-model.width*.5)*swell*z*.001;y+=(y-model.height*.5)*swell*z*.001;
    }
    cols.push([x,y,z,d[j+8],a*(software?1:1-swell*.24),d[j+3]]);
  }
  return {...model,cols};
}
function particles(cloud,before){
  const {cols,width:w,height:h,id,kind,n}=cloud,keep=before?.id===id;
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
    if(id==='transfer'&&x>139&&x<348&&y>76&&y<118){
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
    const sourceAlpha=before ? 0:.27+.23*r;
    const beam=kind===1?nx:kind===2?1-ny:nx*.56+ny*.44;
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
  let samples,usingSoftware=false;
  const finger={x:-80,y:-80,amount:0,until:0};
  const compact=host.classList.contains('trace-plate');
  let pendingBuild=null,near=false;
  if(!compact&&spare){
    if(spare.driver.usable()){
      canvas=spare.canvas;driver=spare.driver;canvas.hidden=true;
    }else spare.driver.destroy();
    spare=null;
  }
  const fallback=()=>{
    const replacement=document.createElement('canvas');
    canvas.replaceWith(replacement);canvas=replacement;
    canvas.setAttribute('aria-hidden','true');driver=software(canvas);usingSoftware=true;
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
    if(elapsed>=duration*.61)frame.classList.add('labeled');
    if(elapsed===duration)samples=null;
    paint();
    if(elapsed<duration||finger.amount>0||strength)queue();
    else frame.classList.add('resolved');
  }
  function start(next,prev,instant){
    const still=instant||motion.matches;
    if(!still&&prev&&elapsed<duration&&samples)prev=visiblePoints(samples,prev,elapsed/duration,usingSoftware);
    duration=compact?1150:prev?1770:2560;
    began=last=0;elapsed=instant||motion.matches?duration:0;
    finger.until=finger.amount=0;
    samples=particles(next,still?null:prev);
    driver.upload(samples);
    model=next;
    frame.classList.toggle('labeled',elapsed===duration);
    frame.classList.toggle('resolved',elapsed===duration);
    frame.dataset.count=String(next.cols.length);
    resize();paint();
    if(elapsed<duration)queue();
  }
  function view(entries){
    active=entries[0].isIntersecting;
    if(active){began=0;queue()}
    else {cancelAnimationFrame(request);request=0}
  }
  // Avoid compiling a diagram below the fold while the user is navigating.
  function scheduleBuild(){
    if(!pendingBuild||!near||closed||buildId)return;
    buildId=requestAnimationFrame(()=>{
      buildId=0;
      if(!near||closed)return;
      const run=pendingBuild;pendingBuild=null;run?.();
    });
  }
  const proximity=new IntersectionObserver(([e])=>{near=e.isIntersecting;scheduleBuild()},{rootMargin:'180px 0px'});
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
          const next=build(svg,id,n,spacing);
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
      closed=true;cancelAnimationFrame(request);cancelAnimationFrame(buildId);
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
