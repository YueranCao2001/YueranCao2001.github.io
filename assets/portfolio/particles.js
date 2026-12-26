// Portfolio adaptation of the authorized WebGL particle renderer.
// Geometry, camera framing, theme and gallery integration are specific to this site.
import {cloud} from './workshop.js?v=folio-7';
const galleryIds=["workspace","generation","retrieval","vision","efficiency","alignment","forecast","decisions","assembly","graphics","systems","integration","transfer","deployment","immersive"];
export function cloudViewer(viewport,onRest,ids=galleryIds){
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  viewport.replaceChildren(canvas);
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let disposed=false,initialized=false,reported=false;
  const lowPower=innerWidth<600||(navigator.hardwareConcurrency||8)<=4||navigator.connection?.saveData;
  const dprLimit=lowPower?1.75:2;
  let width=0,height=0,dpr=1,clock=reduceMotion.matches?10:0,lastFrame=0,frameId=0,paused=false,visible=false,finished=reduceMotion.matches,fallback=false;
  
  const pointer={x:0,y:0,targetX:0,targetY:0,amount:0,until:0};
  let seed=1207;
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};
  const mix=(a,b,t)=>a+(b-a)*t;
  let points=[],lines=[],detail=0;
  function point(x,y,z,accent=false,tank=0){points.push({x,y,z,accent,tank,detail,signal:-1,sx:(random()-.5)*690,sy:(random()-.5)*450,sz:(random()-.5)*330,phase:random()*Math.PI*2,delay:random()*.7,size:.6+random()*.6});return points.length-1;}

  const forms=ids.map(id=>{
    const model=cloud(id);
    points=[];lines=model.edges;
    for(const [u,v,d,c] of model.pts){
      // Undo camera foreshortening so technical drawings keep their measured proportions.
      const depth=-.51*d,zoom=1+depth/900,rx=u*zoom,ry=v*zoom;
      const rz=(depth*.955-ry*.22)/.960425,y=(ry*.955+depth*.22)/.960425;
      const x=rx*.98558477-rz*.16918235,z=rx*.16918235+rz*.98558477;
      detail=c===0?1:c===3?.5:0;
      const index=point(x,y,z,c===2,u< -94?1:u>94?2:0),p=points[index];
      p.size*=c===0?.64:c===2?1.13:.9;
      if(c===2||c===3)p.signal=Math.min(1,Math.max(0,(u+310)/620));
    }
    return {points,lines,id,model};
  });
  points=forms[0].points;lines=forms[0].lines;
  const pointCount=Math.max(...forms.map(form=>form.points.length));
  // Match equal-population regions in screen space. Extra slots share a neighbour's
  // position with zero coverage. Only the GPU order changes, never the model or its edges.
  function mapSlots(form){
    const xy=form.model.pts,n=xy.length,order=Array.from({length:n},(_,i)=>i);
    function split(lo,hi,axis){
      const sorted=order.slice(lo,hi).sort((i,j)=>xy[i][axis]-xy[j][axis]||xy[i][1-axis]-xy[j][1-axis]);
      for(let j=lo;j<hi;j++)order[j]=sorted[j-lo];
      if(hi-lo<=24)return;
      const mid=(lo+hi)>>1;
      split(lo,mid,1-axis);split(mid,hi,1-axis);
    }
    split(0,n,0);
    const slot=new Uint16Array(n),mask=new Uint8Array(pointCount),samples=new Array(pointCount);
    for(let i=0;i<pointCount;i++)samples[i]=form.points[order[Math.floor((i+.5)*n/pointCount)]];
    order.forEach((id,rank)=>{
      const i=Math.floor((rank+.5)*pointCount/n);
      slot[id]=i;mask[i]=1;samples[i]=form.points[id];
    });
    Object.assign(form,{slot,mask,samples});
  }
  const fromData=new Float32Array(pointCount*8);
  let selected=0,morph=1,morphing=false,signalClock=1.8,elapsed=0,outgoing=null;
  // Keep the same choreography on 60, 90 and 120 Hz displays.
  const formationMs=7600,transitionMs=5400;
  // A different pitch, inclination and handedness for each destination.
  const currents=ids.map((_,i)=>[3.45+.8*Math.sin(i*1.73),.17*Math.cos(i*2.4),i%2?1:-1,Math.floor(i/5)]);
  function formationTime(ms){
    const u=Math.min(1,ms/formationMs);
    return 10*u+1.9*u*(1-u)*(1-u);
  }
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10);};

  // A position snapshot is computed only when the visitor switches scenes,
  // including mid-intro or mid-morph. No particle positions are updated per frame.
  function positionAt(p,t){
    if(t>=10)return[p.x,p.y,p.z];
    const side=p.tank>=.5?1:0,right=p.tank>=1.5?1:0,center=[side?(right?147:-137):0,0,side?(right?104:100):-44];
    const local=[p.x-center[0],p.y,p.z-center[2]],azimuth=Math.atan2(local[2],local[0]),ribbon=p.tank-1;
    const flow=ease((t-.35-p.delay*.2)/3.1),heightDelay=Math.max(0,Math.min(1,(p.y+215)/450))*.45;
    const converge=ease((t-3.35-p.tank*.42-heightDelay-p.detail*.55)/3.6),settle=ease((t-5.6-p.tank*.26-p.detail*.18)/2.6);
    const theta=azimuth+local[1]*.012+t*.24+ribbon*.38,radius=181+ribbon*24+local[1]*.1+22*Math.sin(theta*2+t*.16+ribbon),fx=Math.cos(theta)*radius;
    const current=[fx+22*Math.sin(theta*2)+p.sx*.017,Math.sin(theta)*82+Math.sin(theta*2+ribbon*.32)*34-fx*.24+ribbon*19+local[1]*.075+p.sy*.017+Math.sin(p.phase*3+t*.38)*3,Math.sin(theta)*91+Math.cos(theta*2+ribbon)*42+p.sz*.017];
    const chaotic=[p.sx+Math.sin(t*.4+p.phase)*30,p.sy+Math.cos(t*.32+p.phase)*27,p.sz+Math.sin(t*.28+p.phase)*32];
    const turn=(1-settle)*(.82+side*.16),ct=Math.cos(turn),st=Math.sin(turn),spread=1+(1-settle)*.38;
    const contour=[center[0]+(local[0]*ct-local[2]*st)*spread,local[1],center[2]+(local[0]*st+local[2]*ct)*spread];
    return contour.map((v,i)=>mix(mix(chaotic[i],current[i],flow),v,converge));
  }
  // A click can interrupt the release, the current or the rebuild. Evaluate
  // the same path as the vertex shader just once to seed the next transition.
  const carry={size:1,tint:0,alpha:1};
  function snapshot(p,k,initialAlpha){
    const [x,y,z]=positionAt(p,clock);
    if(!morphing){
      fromData[k]=x;fromData[k+1]=y;fromData[k+2]=z;
      carry.size=1;carry.alpha=1;carry.tint=0;
      if(clock<10){
        const h=Math.max(0,Math.min(1,(p.y+215)/450))*.45;
        const settled=ease((clock-3.35-p.tank*.42-h-p.detail*.55)/3.6);
        carry.size=mix(.78,1,settled);
        carry.alpha=mix(initialAlpha,1,settled);
      }
      return 1;
    }
    const u=morph,[pitch,tilt,turn,group]=currents[selected],q=p.sx/345;
    const exit=Math.min(1,Math.max(0,.5+fromData[k]/640));
    const enter=Math.min(1,Math.max(0,.5+x/640));
    const lift=ease((u-.02-.14*exit-.065*p.delay)/.292);
    const land=ease((u-.36-.205*enter-.08*p.detail-.055*p.delay)/.303);
    const lane=Math.floor(p.delay*4.28)-1;
    const angle=pitch*q+turn*(u-.48)*5.2+lane*2.0944+.07*Math.sin(p.phase);
    const spread=.026+.36*ease((p.delay-.537)/.163);
    const radius=80+9*Math.cos(p.phase+q*2.2);
    let sx=242*q+18*Math.sin(angle+.8)+6*Math.cos(p.phase);
    let sy=radius*Math.sin(angle)+sx*tilt+spread*p.sy;
    let sz=95*Math.cos(angle)+.11*p.sz;
    if(group===1){
      const a=3.14159265*q+turn*(u-.48)*3.6+lane*.54;
      const r=187+lane*35+12*Math.cos(p.phase+2*a)+.28*spread*p.sx;
      sx=r*Math.cos(a);sy=r*.44*Math.sin(a)+tilt*sx+11*Math.sin(3*a+lane)+spread*p.sy;
      sz=81*Math.sin(a)+lane*23+.09*p.sz;
    }else if(group===2){
      const a=q*2.45+turn*(u-.48)*4.2;
      sx=254*q+9*Math.cos(p.phase);
      sy=51*Math.sin(a)+lane*(49+27*Math.cos(3*q-a))+.65*tilt*sx+spread*p.sy;
      sz=75*Math.cos(a+lane)+.11*p.sz;
    }
    const wake=4*lift*(1-lift)+4*land*(1-land);
    fromData[k]=mix(mix(fromData[k],sx,lift),x,land)+wake*22*Math.cos(p.phase);
    fromData[k+1]=mix(mix(fromData[k+1],sy,lift),y,land)+wake*27*Math.sin(p.phase);
    fromData[k+2]=mix(mix(fromData[k+2],sz,lift),z,land)+wake*.31*p.sz;
    const loose=lift*(1-land),v=Math.min(1,Math.abs(Math.sin(p.phase+u*3.2))/.37);
    carry.size=1+loose*.09+wake*.065;
    carry.alpha=1-loose*.31;
    carry.tint=loose*(.28+.52*(1-v*v*(3-2*v)));
    return .5*(lift+land);
  }

  function report(){
    const ready=finished&&!morphing;
    const state=canvas.dataset,scene=ids[selected],phase=ready?'ready':morphing?'morph':clock<1.8?'scatter':clock<6.3?'flow':'assembly';
    const interaction=pointer.amount>0?'active':'idle';
    if(state.scene!==scene)state.scene=scene;
    if(state.phase!==phase)state.phase=phase;
    if(state.interaction!==interaction)state.interaction=interaction;
    if(ready){if(state.ready!==scene)state.ready=scene}
    else if(state.ready!==undefined)delete state.ready;
  }
  function scheduleAuto(){
    if(!reported&&finished&&!morphing&&signalClock>=1.8&&!paused&&!fallback&&!reduceMotion.matches){
      reported=true;onRest();
    }
  }
  function changeForm(index){
    if(disposed||!Number.isInteger(index)||index<0||index>=forms.length)return;
    reported=false;
    if(index===selected)return;
    const source=forms[selected],initialAlpha=document.documentElement.dataset.theme==='dark'?.34:.46;
    outgoing=clock>=8.9&&morph>=.96?source:null;
    if(!fallback)for(let i=0;i<pointCount;i++){
      const p=source.samples[i],k=i*8;
      const progress=snapshot(p,k,initialAlpha);
      fromData[k+3]=mix(fromData[k+3],source.mask[i],progress)*carry.alpha;
      fromData[k+4]=mix(fromData[k+4],p.size,progress)*carry.size;
      fromData[k+5]=mix(mix(fromData[k+5],Number(p.accent),progress),1,carry.tint);
      fromData[k+6]=mix(fromData[k+6],p.tank?1:0,progress);
      const localZ=p.z-(p.tank===0?-44:p.tank===1?100:104);
      fromData[k+7]=mix(fromData[k+7],.64+.36*ease((65-localZ)/130),progress);
    }
    resetPointer();stop();selected=index;points=forms[index].points;lines=forms[index].lines;
    clock=10;finished=true;morph=0;morphing=true;signalClock=1.8;report();
    if(fallback){morph=1;morphing=false;staticFallback();return;}
    bindForm();gl.bindBuffer(gl.ARRAY_BUFFER,sourceBuffer);gl.bufferData(gl.ARRAY_BUFFER,fromData,gl.DYNAMIC_DRAW);
    if(paused||reduceMotion.matches){morph=1;morphing=false;}
    draw();start();
  }
  function stop(){if(frameId)cancelAnimationFrame(frameId);frameId=0;lastFrame=0;report();}

  // A non-animated rendering of the selected scene survives hardware or context loss.
  function staticFallback(){
    fallback=true;finished=true;clock=10;morph=1;morphing=false;stop();
    canvas.hidden=true;
    viewport.closest('.work-plate').classList.add('static-scene');
    viewport.querySelector('svg')?.remove();
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 720 442');svg.setAttribute('aria-hidden','true');
    const a=forms[selected].model.pts,xy=a.map(([x,y])=>(x+360).toFixed(1)+' '+(y+221).toFixed(1));
    for(const accent of [false,true]){
      const node=document.createElementNS(ns,'path');
      node.setAttribute('d',lines.filter(l=>l[2]===accent).map(([a,b])=>'M'+xy[a]+'L'+xy[b]).join(''));
      node.setAttribute('fill','none');node.setAttribute('stroke',accent?'var(--accent)':'var(--sea)');
      node.setAttribute('stroke-width',accent?'2.1':'1.3');svg.append(node);
    }
    const dots=document.createElementNS(ns,'path');
    dots.setAttribute('d',xy.map(coord=>'M'+coord+'h.1').join(''));
    dots.setAttribute('stroke','var(--sea)');dots.setAttribute('stroke-width','1.8');dots.setAttribute('stroke-linecap','round');
    svg.append(dots);viewport.prepend(svg);report();
  }
  let gl,program,sourceBuffer,uniforms,attributes;
  // Upload a scene only on first display. The transition source keeps the shared point count.
  function upload(form){
    mapSlots(form);
    const centers=[[0,-44],[-137,100],[147,104]];
      const data=new Float32Array(pointCount*14);
      for(let i=0;i<pointCount;i++){
        const present=form.mask[i],p=form.samples[i];
        const[cx,cz]=centers[p.tank],azimuth=Math.atan2(p.z-cz,p.x-cx);
        data.set([p.x,p.y,p.z,p.sx,p.sy,p.sz,p.phase,p.delay,present?p.size:-p.size,azimuth,Number(p.accent),p.tank,p.detail,p.signal],i*14);
      }
      form.vertexBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,form.vertexBuffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      const indices=new Uint16Array(form.lines.length*2);form.lines.forEach(([a,b],i)=>indices.set([form.slot[a],form.slot[b]],i*2));
      form.indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,form.indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  }
  function bindForm(){
    if(!forms[selected].vertexBuffer)upload(forms[selected]);
    gl.bindBuffer(gl.ARRAY_BUFFER,forms[selected].vertexBuffer);
    for(const[name,size,offset]of[['a_target',3,0],['a_scatter',3,12],['a_seed',4,24],['a_meta',4,40]])gl.vertexAttribPointer(attributes[name],size,gl.FLOAT,false,56,offset);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,forms[selected].indexBuffer);
  }
  try{
    gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:false});
    if(!gl)throw new Error('GPU acceleration unavailable');
    const vertexSource=`
      precision highp float;
      attribute vec3 a_target;
      attribute vec3 a_scatter;
      attribute vec4 a_seed;
      attribute vec4 a_meta;
      attribute vec4 a_from;
      attribute vec4 a_style;
      uniform vec4 u_layout;
      uniform vec4 u_pointer;
      uniform float u_time;
      uniform float u_night;
      uniform float u_morph;
      uniform vec4 u_current;
      uniform float u_signal;
      uniform mediump float u_lines;
      varying vec4 v_color;
      // Zero velocity and acceleration at each boundary keep the overlapping stages soft.
      float ease(float x){x=clamp(x,0.0,1.0);return x*x*x*(x*(x*6.0-15.0)+10.0);}
      void main(){
        float phase=a_seed.x,delay=a_seed.y,pointSize=a_seed.z,azimuth=a_seed.w;
        float accent=a_meta.x,tank=a_meta.y,detail=a_meta.z,signal=a_meta.w,t=min(u_time,10.0);
        float side=step(.5,tank),right=step(1.5,tank),ribbon=tank-1.0;
        vec3 center=vec3(mix(0.0,mix(-137.0,147.0,right),side),0.0,mix(-44.0,mix(100.0,104.0,right),side));
        vec3 local=a_target-center;
        float converge=1.0,settle=1.0;
        vec3 p=a_target;
        if(t<10.0){
        float flow=ease((t-.35-delay*.2)/3.1);
        float heightDelay=clamp((a_target.y+215.0)/450.0,0.0,1.0)*.45;
        converge=ease((t-3.35-tank*.42-heightDelay-detail*.55)/3.6);
        settle=ease((t-5.6-tank*.26-detail*.18)/2.6);

        // Broad, folded ribbons share a slow current, with depth and a soft irregular edge.
        // No fixed rows: the current continues moving while the model starts to emerge.
        float theta=azimuth+local.y*.012+t*.24+ribbon*.38;
        float radius=181.0+ribbon*24.0+local.y*.1+22.0*sin(theta*2.0+t*.16+ribbon);
        float fx=cos(theta)*radius;
        vec3 current=vec3(
          fx+22.0*sin(theta*2.0),
          sin(theta)*82.0+sin(theta*2.0+ribbon*.32)*34.0-fx*.24+ribbon*19.0+local.y*.075,
          sin(theta)*91.0+cos(theta*2.0+ribbon)*42.0
        );
        current+=a_scatter*.017+vec3(0.0,sin(phase*3.0+t*.38)*3.0,0.0);
        vec3 chaotic=a_scatter+vec3(sin(t*.4+phase)*30.0,cos(t*.32+phase)*27.0,sin(t*.28+phase)*32.0);

        // Capture follows a curved, slowly unwinding path around each model, not a straight snap.
        float release=1.0-settle,turn=release*(.82+side*.16);
        float ct=cos(turn),st=sin(turn),spread=1.0+release*.38;
        vec3 contour=center+vec3((local.x*ct-local.z*st)*spread,local.y,(local.x*st+local.z*ct)*spread);
        p=mix(mix(chaotic,current,flow),contour,converge);
        }
        // Let the old drawing unravel, then catch the individual grains in
        // the current. Frame points dock before the finer detail.
        float morph=1.0,loose=0.0,wake=0.0;
        float exitX=clamp(.5+a_from.x/640.0,0.0,1.0);
        float enterX=clamp(.5+a_target.x/640.0,0.0,1.0);
        if(u_morph<1.0){
          float lift=ease((u_morph-.02-.14*exitX-.065*delay)/.292);
          float land=ease((u_morph-.36-.205*enterX-.08*detail-.055*delay)/.303);
          morph=.5*(lift+land);
          loose=lift*(1.0-land);
          wake=4.0*lift*(1.0-lift)+4.0*land*(1.0-land);
          if(u_lines<.5){
            float q=a_scatter.x/345.0,lane=floor(delay*4.28)-1.0;
            float angle=u_current.x*q+u_current.z*(u_morph-.48)*5.2+lane*2.0944+.07*sin(phase);
            float spread=.026+.36*ease((delay-.537)/.163);
            float radius=80.0+9.0*cos(phase+q*2.2);
            float sx=242.0*q+18.0*sin(angle+.8)+6.0*cos(phase);
            vec3 current=vec3(sx,radius*sin(angle)+sx*u_current.y+spread*a_scatter.y,95.0*cos(angle)+.11*a_scatter.z);
            // AI: twisting strands. Industrial: orbit. Software: parallel streams.
            if(u_current.w==1.0){
              float a=3.14159265*q+u_current.z*(u_morph-.48)*3.6+lane*.54;
              float r=187.0+lane*35.0+12.0*cos(phase+2.0*a)+.28*spread*a_scatter.x;
              sx=r*cos(a);
              current=vec3(sx,r*.44*sin(a)+u_current.y*sx+11.0*sin(3.0*a+lane)+spread*a_scatter.y,
                           81.0*sin(a)+lane*23.0+.09*a_scatter.z);
            }else if(u_current.w==2.0){
              float a=q*2.45+u_current.z*(u_morph-.48)*4.2;
              sx=254.0*q+9.0*cos(phase);
              current=vec3(sx,51.0*sin(a)+lane*(49.0+27.0*cos(3.0*q-a))+.65*u_current.y*sx+spread*a_scatter.y,
                           75.0*cos(a+lane)+.11*a_scatter.z);
            }
            p=mix(mix(a_from.xyz,current,lift),p,land)+wake*vec3(22.0*cos(phase),27.0*sin(phase),.31*a_scatter.z);
          }else if(u_lines>1.5){
            p=a_from.xyz;
          }
        }
        accent=mix(a_style.y,accent,morph);
        side=mix(a_style.z,side,morph);
        float c=.98558477,s=-.16918235;
        float rx=p.x*c-p.z*s,rz=p.x*s+p.z*c,ry=p.y*.955-rz*.22,depth=p.y*.22+rz*.955;
        float perspective=900.0/(900.0+depth);
        vec2 pixel=vec2(u_layout.x*.5,u_layout.y*.5)+vec2(rx,ry)*u_layout.z*perspective;
        // The pointer field is evaluated in the same two GPU batches, never per point on the CPU.
        vec2 delta=pixel-u_pointer.xy;
        float distance=max(length(delta),1.0),field=1.0-smoothstep(0.0,u_pointer.w,distance);
        // A light surface response: preserve structural lines and most of the silhouette.
        float responsive=step(.36,delay)*(1.0-step(.5,u_lines))*(1.0-side*.4);
        float touch=field*field*u_pointer.z*responsive;
        pixel+=delta/distance*7.0*touch;
        gl_Position=vec4(pixel.x/u_layout.x*2.0-1.0,1.0-pixel.y/u_layout.y*2.0,0.0,1.0);
        float pulse=(1.0-smoothstep(.025,.16,abs(signal-(t-8.7)/1.08)))*step(0.0,signal)*ease((t-8.7)/.15)*(1.0-ease((t-9.7)/.3));
        pulse=max(pulse,(1.0-smoothstep(.02,.14,abs(signal-u_signal/1.5)))*step(0.0,signal)*ease(u_signal/.18)*(1.0-ease((u_signal-1.5)/.3)));
        float size=mix(a_style.x,abs(pointSize),morph);
        gl_PointSize=max(1.25,size*3.1*u_layout.w*perspective*mix(.78,1.0,converge)*(1.0+touch*.045+pulse*.16+loose*.09+wake*.065));
        float surface=mix(a_style.w,mix(.64,1.0,ease((65.0-local.z)/130.0)),morph);
        float alpha=mix(1.0,.55,side)*mix(mix(.46,.34,u_night),1.0,converge)*clamp(1.0-depth/680.0,.45,1.0)*mix(1.0,surface,converge);
        alpha*=1.0-loose*.31;
        float glint=loose*(1.0-smoothstep(.0,.37,abs(sin(phase+u_morph*3.2))));
        accent=mix(accent,1.0,.28*loose+.52*glint);
        vec3 ink=mix(vec3(.13,.20,.34),vec3(.14,.32,.67),accent);
        ink=mix(ink,vec3(.2,.48,.95),max(pulse,touch*.12));
        vec3 night=mix(vec3(.74,.86,.99),vec3(.34,.87,1.),accent);
        ink=mix(ink,mix(night,vec3(.94,.99,1.),pulse),u_night);
        // Reveal connections only when their particles have arrived; avoid flying diagonal wires.
        if(u_lines>.5){
          float reveal=u_lines>1.5?1.0-ease((u_morph-.116*exitX)/.105):ease((u_morph-.687-.202*enterX)/.111);
          alpha*=mix(.43,.7,accent)*ease((t-6.8)/1.9)*ease((converge-.86)/.14)*settle*reveal;
        }
        alpha=min(1.0,alpha*(1.0+pulse*.65)*(1.0+.22*u_night));
        alpha*=mix(a_from.w,step(0.0,pointSize),morph);
        v_color=vec4(ink,alpha);
      }`;
    const fragmentSource=`
      precision mediump float;
      uniform mediump float u_lines;
      varying vec4 v_color;
      void main(){
        float edge=1.0;
        if(u_lines<.5)edge=1.0-smoothstep(.255,.5,length(gl_PointCoord-vec2(.5)));
        gl_FragColor=vec4(v_color.rgb,v_color.a*edge);
      }`;
    function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const error=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw new Error(error);}return sh;}
    const vs=shader(gl.VERTEX_SHADER,vertexSource),fs=shader(gl.FRAGMENT_SHADER,fragmentSource);
    program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    if(pointCount>10000)throw new Error('Geometry exceeds particle budget');
    attributes={};
    for(const name of['a_target','a_scatter','a_seed','a_meta','a_from','a_style']){attributes[name]=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(attributes[name]);}
    sourceBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sourceBuffer);gl.bufferData(gl.ARRAY_BUFFER,fromData,gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(attributes.a_from,4,gl.FLOAT,false,32,0);
    gl.vertexAttribPointer(attributes.a_style,4,gl.FLOAT,false,32,16);
    bindForm();
    uniforms={current:gl.getUniformLocation(program,'u_current'),night:gl.getUniformLocation(program,'u_night'),layout:gl.getUniformLocation(program,'u_layout'),time:gl.getUniformLocation(program,'u_time'),morph:gl.getUniformLocation(program,'u_morph'),signal:gl.getUniformLocation(program,'u_signal'),lines:gl.getUniformLocation(program,'u_lines'),pointer:gl.getUniformLocation(program,'u_pointer')};
    // Accumulate coverage separately from RGB; using SRC_ALPHA for alpha faded small dots twice.
    gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  }catch{staticFallback();}
  function draw(){
    if(fallback||!width||!height)return;
    report();
    gl.uniform1f(uniforms.night,document.documentElement.dataset.theme==='dark'?1:0);
    gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(uniforms.layout,width,height,Math.min(width/720,height/442),dpr*Math.min(1.05,Math.max(.72,width/660)));gl.uniform1f(uniforms.time,clock);gl.uniform1f(uniforms.morph,morph);
    gl.uniform1f(uniforms.signal,signalClock);
    gl.uniform4fv(uniforms.current,currents[selected]);
    gl.uniform4f(uniforms.pointer,pointer.x,pointer.y,pointer.amount,Math.min(64,width*.11));
    gl.uniform1f(uniforms.lines,0);gl.drawArrays(gl.POINTS,0,pointCount);
    if(outgoing&&morph<.221){
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,outgoing.indexBuffer);
      gl.uniform1f(uniforms.lines,2);gl.drawElements(gl.LINES,outgoing.lines.length*2,gl.UNSIGNED_SHORT,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,forms[selected].indexBuffer);
    }
    if(clock>6.8&&morph>.687){gl.uniform1f(uniforms.lines,1);gl.drawElements(gl.LINES,lines.length*2,gl.UNSIGNED_SHORT,0);}
  }
  function resize(){
    if(fallback)return;
    const r=viewport.getBoundingClientRect(),nextDpr=Math.min(Math.max(1.5,devicePixelRatio||1),dprLimit);
    if(width===r.width&&height===r.height&&dpr===nextDpr)return;
    width=r.width;height=r.height;dpr=nextDpr;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);gl.viewport(0,0,canvas.width,canvas.height);draw();
  }
  function frame(now){
    frameId=0;if(paused||!visible||document.hidden||fallback)return;
    const delta=lastFrame?Math.min(64,Math.max(0,now-lastFrame)):0;
    if(!finished){
      elapsed+=delta;
      clock=formationTime(elapsed);
    }
    lastFrame=now;
    if(morphing)morph=Math.min(1,morph+delta/transitionMs);
    else if(signalClock<1.8)signalClock=Math.min(1.8,signalClock+delta/1350);
    const target=finished&&!morphing&&now<pointer.until?1:0,approach=1-Math.exp(-delta*.009);
    pointer.amount+=(target-pointer.amount)*approach;
    pointer.x+=(pointer.targetX-pointer.x)*approach;pointer.y+=(pointer.targetY-pointer.y)*approach;
    if(!target&&pointer.amount<.004)pointer.amount=0;
    const resting=finished&&!morphing&&signalClock>=1.8&&!pointer.amount&&now>=pointer.until;
    draw();
    if(!finished&&clock>=10){finished=true;stop();report();scheduleAuto();return;}
    if(morphing&&morph>=1){morphing=false;signalClock=0;report();}
    if(resting){stop();report();scheduleAuto();return;}
    frameId=requestAnimationFrame(frame);
  }
  function start(){if(!disposed&&!frameId&&!paused&&visible&&!document.hidden&&(!finished||morphing||signalClock<1.8||pointer.amount>0||pointer.until>performance.now())&&!fallback){lastFrame=0;frameId=requestAnimationFrame(frame);}scheduleAuto();report();}
  function resetPointer(){const active=pointer.amount>0;pointer.amount=0;pointer.until=0;if(active)draw();}
  function disturb(x,y){
    if(!finished||morphing||reduceMotion.matches||fallback||!visible||document.hidden)return;
    pointer.targetX=Math.max(0,Math.min(width,x));pointer.targetY=Math.max(0,Math.min(height,y));
    if(!pointer.amount){pointer.x=pointer.targetX;pointer.y=pointer.targetY;}
    pointer.until=performance.now()+235;if(!frameId)start();
  }

  const resizer=new ResizeObserver(resize);resizer.observe(viewport);
  const observer=new MutationObserver(()=>draw());
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  const lost=event=>{event.preventDefault();staticFallback()};
  canvas.addEventListener('webglcontextlost',lost);
  return {
    show(key,replay=false,snap=false){
      const i=ids.indexOf(key);if(i<0)return;
      if(initialized&&i!==selected&&!snap&&!fallback&&!replay){changeForm(i);return}
      initialized=true;resetPointer();stop();selected=i;
      ({points,lines}=forms[i]);outgoing=null;morph=1;morphing=false;signalClock=1.8;reported=false;
      finished=paused||snap||reduceMotion.matches;
      elapsed=finished?formationMs:0;
      clock=formationTime(elapsed);
      if(fallback){staticFallback();return}
      bindForm();resize();draw();start();
    },
    pause(v){paused=v;if(v)stop();else if(initialized)start()},
    visible(v){visible=v;if(v)start();else{resetPointer();stop()}},
    touch(e){
      if(paused)return;
      const r=viewport.getBoundingClientRect();disturb(e.clientX-r.left,e.clientY-r.top);
      if(e.pointerType==='touch')pointer.until=performance.now()+300;
    },
    leave(){pointer.until=0},
    destroy(){
      disposed=true;stop();observer.disconnect();resizer.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      if(gl&&!gl.isContextLost()){
        for(const form of forms){
          if(form.vertexBuffer)gl.deleteBuffer(form.vertexBuffer);
          if(form.indexBuffer)gl.deleteBuffer(form.indexBuffer);
        }
        if(sourceBuffer)gl.deleteBuffer(sourceBuffer);if(program)gl.deleteProgram(program);
      }
    }
  };
}
