// Portfolio adaptation of the authorized WebGL particle renderer.
// Geometry, camera framing, theme and gallery integration are specific to this site.
import {cloud} from './workshop.js?v=prism-100';
const galleryIds=["workspace","generation","retrieval","vision","efficiency","alignment","forecast","decisions","assembly","graphics","systems","integration","transfer","deployment","immersive","fleet","sectionBase","sectionTrial"];
// A gallery and the contact drawing are never mounted twice at the same time.
// Keep their canvases and GPU buffers across routes, but release page references.
const parked = new Map();
export function cloudViewer(viewport,onRest,ids=galleryIds,edition=null){
  const key=ids.join(',');
  let renderer,dead=false,pending,paused=false,visible=false,frame,timer;
  function mount(){
    if(dead||!pending||!viewport.isConnected)return;
    renderer=edition?edition.pool.pop():parked.get(key);
    if(!edition)parked.delete(key);
    if(renderer && renderer.reusable())renderer.attach(viewport,onRest);
    else renderer=createViewer(viewport,onRest,ids,pending[0],edition);
    renderer.pause(paused);
    renderer.show(...pending);
    renderer.visible(visible);
  }
  // Paint navigation, text and controls before starting a new WebGL context.
  // A first visit may need an expensive shader compile. Let quick onward
  // navigation cancel cold secondary canvases before they acquire a context.
  const coldSecondary=edition?!edition.pool.length:ids.length===1&&!parked.has(key);
  frame=requestAnimationFrame(()=>{timer=setTimeout(mount,coldSecondary && viewport.closest('.route-change')?140:0)});
  return {
    show(...args){pending=args;renderer?.show(...args)},
    pause(value){paused=value;renderer?.pause(value)},
    visible(value){visible=value;renderer?.visible(value)},
    touch(event){renderer?.touch(event)},
    // Touch generates pointerleave on release. Let the short impulse decay naturally.
    leave(event){if(event?.pointerType!=='touch')renderer?.leave()},
    destroy(){
      dead=true;cancelAnimationFrame(frame);clearTimeout(timer);
      if(!renderer)return;
      if(renderer.reusable()){
        renderer.park();
        if(!edition)parked.set(key,renderer);
        else if(edition.pool.length<3)edition.pool.push(renderer);
        else renderer.destroy();
      }else renderer.destroy();
      renderer=null;
    }
  };
}
function createViewer(viewport,onRest,ids,initial,edition){
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  viewport.replaceChildren(canvas);
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let disposed=false,initialized=false,reported=false;
  const lowPower=innerWidth<600||(navigator.hardwareConcurrency||8)<=4||navigator.connection?.saveData;
  const dprLimit=lowPower?1.75:2;
  // WebKit can stop compositing a preserved WebGL surface after reallocation.
  // The artboard stays at 720:442. Keep a single backing surface there and
  // update the logical viewport and point scale when the phone rotates.
  const stableSurface=CSS.supports('-webkit-hyphens','auto');
  const targetWidth=Math.min(screen.width,screen.height)<600?448:660;
  let surfaceReady=false;
  let width=0,height=0,dpr=1,clock=reduceMotion.matches?10:0,lastFrame=0,frameId=0,paused=false,visible=false,finished=reduceMotion.matches,fallback=false;
  
  const pointer={x:0,y:0,targetX:0,targetY:0,amount:0,until:0};
  let seed=1207;
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};
  const mix=(a,b,t)=>a+(b-a)*t;
  let points=[],lines=[];
  function point(x,y,z,accent=false,tank=0){points.push({x,y,z,accent,tank,order:0,signal:-1,sx:(random()-.5)*690,sy:(random()-.5)*450,sz:(random()-.5)*330,phase:random()*Math.PI*2,delay:random()*.7,size:.6+random()*.6});return points.length-1;}

  // Compute the reading order once per model. Use the inverse isometric
  // projection to keep physical layers level even in the tilted camera view.
  const clamp01=x=>Math.min(1,Math.max(0,x));
  function sequence(id,x,h,y){
    switch(id){
      case 'aisle': return x<.36?.16+.45*x:.29+.39*x+.32*y;
      case 'education': case 'honors': case 'teaching': return .76*(1-y)+.24*x;
      case 'research': return y>.72?.72+.28*x:.65*x+.08*y;
      case 'survey': case 'product': case 'practice': return .77*x+.23*y;
      case 'vision': return x<.56?.67*x:.56+.39*y;
      case 'efficiency': return x<.59?.58*h+.12*x:.58+.5*(x-.59)+(y>.5?.18:0);
      case 'alignment': return .9*x+.1*y;
      case 'forecast': return y>.49?.36*h+.09*x:.46+.54*x;
      case 'decisions': return .68*h+.32*x;
      case 'assembly': return .92*Math.abs(x*2-1)+.08*y;
      case 'graphics': return .88*h+.12*x;
      case 'systems': return x<.52?.83*x+.1*h:.53+.27*y+.2*x;
      case 'integration': return .82*x+.18*y;
      case 'transfer': return x;
      case 'deployment': return x<.48?.8*x:.42+.29*x+.29*y;
      case 'immersive': return y>.74?.76+.22*(1-x):.58*Math.abs(x*2-1)+.22*y;
      default: return .72*x+.28*h;
    }
  }
  const forms=new Array(ids.length);
  function prepare(i){
    if(forms[i])return forms[i];
    const id=ids[i],model=(edition?.model||cloud)(id);
    seed=1207+i*1237;
    const oldPoints=points;points=[];
    let floor=Infinity,roof=-Infinity,left=Infinity,right=-Infinity;
    for(const [u,v,d] of model.pts){
      const h=.475*d-.88*v;
      floor=Math.min(h,floor);roof=Math.max(h,roof);
      left=Math.min(left,u);right=Math.max(right,u);
    }
    const width=right-left||1,height=roof-floor||1;
    for(const [u,v,d,c,phase,channel=0,slide=0] of model.pts){
      // Undo camera foreshortening so technical drawings keep their measured proportions.
      const depth=-.51*d,zoom=1+depth/900,rx=u*zoom,ry=v*zoom;
      const rz=(depth*.955-ry*.22)/.960425,y=(ry*.955+depth*.22)/.960425;
      const x=rx*.98558477-rz*.16918235,z=rx*.16918235+rz*.98558477;
      const index=point(x,y,z,c===2,u< -94?1:u>94?2:0),p=points[index];
      p.size*=c===0?.64:c===2?1.13:.9;
      p.channel=channel;p.slide=slide;
      // The hall has a per-particle foundation instead of a generic motif.
      if(model.floorPlan){
        p.foot=model.floorPlan[index];
        // Keep the dense steelwork fine on small screens and accents readable.
        p.size*=c===2 ? 1.06 : .88;
      }
      const order=phase??sequence(id,(u-left)/width,(.475*d-.88*v-floor)/height,clamp01(.5+v/349));
      if(model.sequenced){
        // Keep each tool, its connectors and its result together as the
        // shape resolves. A value above 2 identifies a timed trace in
        // the existing signal attribute; no extra GPU buffer is needed.
        p.order=.94*order+(c===0?.05:0);
        if(c!==0)p.signal=2+order;
      }else{
        p.order=.8*order+(c===0?.2:c===3?.09:c===2?.055:0);
        if(c===2||c===3)p.signal=order;
      }
    }
    const [dx,dy]=model.axis||[0,0];
    const rz=-dy*.22/.960425;
    const axis=[dx*.98558477-rz*.16918235,dy*.955/.960425,dx*.16918235+rz*.98558477];
    forms[i]={points,lines:model.edges,id,model,axis};
    points=oldPoints;
    return forms[i];
  }
  // A shared slot budget keeps morphs consistent without eager model generation.
  let selected=Math.max(0,ids.indexOf(initial));
  const pointCount=ids.length===1?prepare(selected).points.length:10000;
  ({points,lines}=prepare(selected));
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
  let lineStart=1,lineAge=0,lineGain=1;
  let morph=1,morphing=false,signalClock=1.8,elapsed=0,outgoing=null;
  // Keep the same choreography on 60, 90 and 120 Hz displays.
  const formationMs=edition?4900:7600,transitionMs=edition?3250:5400;
  // The three currents separate only the loose cloud. During capture, every
  // point turns about a common origin, including edges across the old bands.
  const turnAngle=.45, pullback=.095, bridgeDensity=.40;
  function arrival(p,t){
    return ease((t-3.31-1.28*p.order)/3.23);
  }
  // Generate a schematic for each field. A grain keeps its slot all the way
  // from the outgoing drawing through the moving schematic to the next drawing.
  const motifs=new Map();
  function motif(group){
    if(motifs.has(group))return motifs.get(group);
    let state=971+group;
    const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
    const data=new Float32Array(pointCount*4),tau=Math.PI*2;
    const levels=[3,5,5,3],rows=(j,k)=>(k-(levels[j]-1)/2)*(levels[j]===3?82:56);
    for(let i=0;i<pointCount;i++){
      let x=0,y=0,a=0,b=0;
      const u=rand(),v=rand(),r=rand(),angle=tau*rand();
      if(group===11){
        // A command and an acknowledgement lead the measured process response.
        const row=Math.floor(3*u),offset=56*row-120;
        x=444*v-222;
        const elapsed=Math.max(0,x-offset);
        y=(row-1)*77+14-(row<2?(elapsed>0&&elapsed<32?37:0):39*(1-Math.exp(-elapsed/60)*Math.cos(elapsed/42)));
        if(r<.14&&row<2){x=offset+(r<.07?0:32);y=(row-1)*77+14-v*37}
        if(r>.93){x=offset;y=(row-1)*77-5+v*55}
        a=10;
      }else if(group===0){
        // Forward pass: nodes and pulses moving along the links between layers.
        if(u<.48){
          const j=Math.floor(rand()*4),k=Math.floor(v*levels[j]);
          const radius=r<.58?13:8*Math.sqrt(rand());
          x=132*(j-1.5)+radius*Math.cos(angle);y=rows(j,k)+radius*Math.sin(angle);
        }else{
          const j=Math.floor(r*3),l=rows(j,Math.floor(rand()*levels[j])),h=rows(j+1,Math.floor(rand()*levels[j+1]));
          const t=.095+.81*v;
          x=132*(j-1.5+t);y=mix(l,h,t);
          a=55*t*(1-t);b=a*(h-l)/132;
        }
      }else if(group===1){
        // Meshing gears share a pitch. The smaller wheel turns in reverse.
        const big=u<.59,teeth=big?14:10,R=8*teeth;
        let phi=angle,radius=R;
        if(v<.43){
          const f=Math.abs((phi*teeth/tau+.5)%1-.5);
          radius+=7.8*Math.max(-1,Math.min(1,(.25-f)*10));
        }else if(v<.62)radius-=15;
        else if(v<.79)radius=R*(r<.38?.16:.25);
        else{
          const dist=.25+.62*r;
          phi=Math.floor(rand()*6)*tau/6+(rand()<.5?-1:1)*.062/dist;
          radius=R*dist;
        }
        if(!big)phi+=Math.PI/teeth;
        x=radius*Math.cos(phi);y=radius*Math.sin(phi);
        a=big?-80:112;b=big?1:-1.4;
      }else if(group>=4){
        [x,y,a,b]=edition.bridge(group,u,v,r,angle);
      }else if(group===3){
        // Three great circles and an oblique relay orbit lead into the globe.
        const ring=Math.floor(u*4),axis=[0,.95,-.95,-.32][ring];
        const c=Math.cos(axis),s=Math.sin(axis);
        const R=ring===3?212:115,H=ring===3?49:36;
        const along=R*Math.cos(angle),across=H*Math.sin(angle);
        x=c*along-s*across;y=s*along+c*across;
        a=-8*c*Math.sin(angle);b=-8*s*Math.sin(angle);
      }else{
        // A code mark with packets travelling through the surrounding traces.
        const side=rand()<.5?-1:1;
        if(u<.48){
          x=side*(132-64*Math.abs(2*v-1));y=(2*v-1)*74;
          x+=(r<.5?-1:1)*6;
        }else if(u<.70){
          x=37-74*v+(r<.5?-1:1)*6;y=190*v-95;
        }else{
          const row=Math.floor(r*7)-3;
          x=side*(164+v*(80-8*Math.abs(row)));y=22*row;
          a=v*(1-v)*45;
          if(rand()<.22){x=side*159+5*Math.cos(angle);y+=5*Math.sin(angle);a=0}
        }
      }
      const jitter=rand()<.89?1.6:10;
      data.set([x+jitter*(rand()-.5),y+jitter*(rand()-.5),a,b],4*i);
    }
    motifs.set(group,data);return data;
  }
  const currents=ids.map(id=>id.startsWith('section')?0:id==='fleet'?10:id==='integration'?11:id==='contact'?3:edition?.flows[id]??Math.floor(Math.max(0,galleryIds.indexOf(id))/5));
  const currentPhase=new Float32Array(4);
  function motion(group,t){
    const u=(t-.47)*1.85;
    currentPhase[0]=group===1?Math.cos(u):Math.sin(u*4.8);
    currentPhase[1]=group===1?Math.sin(u):0;
    currentPhase[2]=group===1?Math.cos(-1.4*u):0;
    currentPhase[3]=group===1?Math.sin(-1.4*u):0;
    return currentPhase;
  }
  function formationTime(ms){
    const u=Math.min(1,ms/formationMs);
    return 10*u+1.9*u*(1-u)*(1-u);
  }
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10);};

  // A position snapshot is computed only when the visitor switches scenes,
  // including mid-intro or mid-morph. No particle positions are updated per frame.
  // The replay and the transition share a subject-specific intermediate form.
  // This mirror is used only if a visitor interrupts a replay.
  // Use the same rigid translation for the shader and an interrupted transition.
  // Both clocks end with a brief hold at the model's exact resting position.
  function slidePhase(){
    return clock<10?1-ease((clock-7.58)/2.14):morphing?1:1-ease((signalClock-.07)/1.34);
  }
  function positionAt(p,t,j,bridge,m){
    let x=p.x,y=p.y,z=p.z;
    if(p.slide){
      const axis=forms[selected].axis,s=p.slide*slidePhase();
      x+=s*axis[0];y+=s*axis[1];z+=s*axis[2];
    }
    if(t>=10)return[x,y,z];
    const flow=ease((t-.12-p.delay*.4)/3.08);
    const converge=arrival(p,t),settle=ease((t-5.56)/2.94);
    const px=bridge[j],py=bridge[j+1],a=bridge[j+2],b=bridge[j+3];
    let sx=px+a*m[0],sy=py+b*m[0];
    if(Math.abs(a)>70){
      const c=b>0?m[0]:m[2],s=b>0?m[1]:m[3];
      sx=a+px*c-py*s;sy=px*s+py*c;
    }
    const current=[.98558477*sx+.03875*sy,.99435*sy,.16918235*sx-.22576*sy];
    const chaotic=[p.sx*.8+Math.sin(t*.4+p.phase)*19,p.sy*.78+Math.cos(t*.32+p.phase)*16,p.sz*.78+Math.sin(t*.28+p.phase)*28];
    const wave=4*(flow*(1-flow)+(p.foot ? .08:1)*converge*(1-converge));
    const shift=[wave*25*Math.cos(p.phase),wave*21*Math.sin(p.phase),wave*.24*p.sz];
    const release=(1-settle)*(p.foot ? .23:1),turn=release*turnAngle,ct=Math.cos(turn),st=Math.sin(turn),scale=1-release*pullback;
    const contour=[(x*ct-z*st)*scale,y*scale,(x*st+z*ct)*scale];
    return contour.map((v,i)=>mix(mix(chaotic[i],current[i],flow),v,converge)+shift[i]);
  }
  // A click can interrupt the release, the current or the rebuild. Evaluate
  // the same path as the vertex shader just once to seed the next transition.
  const carry={size:1,tint:0,alpha:1,surface:1,bridge:0};
  function snapshot(p,k,initialAlpha,bridge,m){
    const [x,y,z]=clock<10||p.slide?positionAt(p,clock,k/2,bridge,m):[p.x,p.y,p.z];
    carry.surface=1;carry.bridge=0;
    if(!morphing){
      fromData[k]=x;fromData[k+1]=y;fromData[k+2]=z;
      carry.size=1;carry.alpha=1;carry.tint=0;
      if(clock<10){
        const settled=arrival(p,clock);
        carry.surface=settled;
        carry.bridge=.82*(1-settled);
        carry.size=mix(.96,1,settled);
        carry.alpha=mix(initialAlpha,1,settled);
      }
      return 1;
    }
    const u=morph;
    const exit=Math.min(1,Math.max(0,.5+fromData[k]/640));
    const lift=ease((u-.025-.14*exit-.05*p.delay)/.246);
    const land=ease((u-.42-.232*p.order-.05*p.delay)/.29);
    const j=k/2,px=bridge[j],py=bridge[j+1],a=bridge[j+2],b=bridge[j+3];
    let sx=px+a*m[0],sy=py+b*m[0];
    if(Math.abs(a)>70){
      const c=b>0?m[0]:m[2],s=b>0?m[1]:m[3];
      sx=a+px*c-py*s;sy=px*s+py*c;
    }
    const sz=.16918235*sx-.22576*sy;
    sx=.98558477*sx+.03875*sy;sy*=.99435;
    const wake=4*lift*(1-lift)+(p.foot ? .32:4)*land*(1-land);
    fromData[k]=mix(mix(fromData[k],sx,lift),x,land)+wake*22*Math.cos(p.phase);
    fromData[k+1]=mix(mix(fromData[k+1],sy,lift),y,land)+wake*27*Math.sin(p.phase);
    fromData[k+2]=mix(mix(fromData[k+2],sz,lift),z,land)+wake*.31*p.sz;
    const loose=lift*(1-land),v=Math.min(1,Math.abs(Math.sin(p.phase+u*3.2))/.37);
    carry.bridge=loose*.78;
    carry.size=1+loose*.09+wake*.065;
    carry.alpha=1-loose*.31;
    carry.tint=loose*(.28+.52*(1-v*v*(3-2*v)));
    return .5*(lift+land);
  }


  // Switching the upper unit on/off retains the camera and both skids.
  // Fade the route at its source, then update the corresponding trace.
  let fault=0,previousFault=0;
  const isolatePhase=()=>mix(previousFault,fault,ease(signalClock/1.08));
  function report(){
    const ready=finished&&!morphing;
    const state=canvas.dataset,scene=ids[selected],phase=ready?'ready':morphing?'morph':clock<1.8?'scatter':clock<6.3?'flow':'assembly';
    const interaction=pointer.amount>0?'active':'idle';
    if(scene==='fleet'){
      const link=fault?'isolated':'connected';
      if(state.link!==link)state.link=link;
    }else if(state.link)delete state.link;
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
    const source=forms[selected],initialAlpha=document.documentElement.dataset.theme==='dark'?.58:.66;
    // Retain the current line envelope across interruptions. A partly
    // released frame still refers to the *previous* index buffer.
    if(morph>=.702&&clock>6.8){
      outgoing=source;lineStart=morph;lineAge=0;
      lineGain=ease((clock-6.8)/1.9)*ease((clock-5.56)/2.94);
    }else if(outgoing&&lineAge+morph<.221){
      lineAge+=morph;
    }else outgoing=null;
    const m=motion(currents[selected],clock<10?clock*.148:morph);
    if(!fallback)for(let i=0;i<pointCount;i++){
      const p=source.samples[i],k=i*8;
      const progress=snapshot(p,k,initialAlpha,source.bridge,m);
      fromData[k+3]=mix(mix(fromData[k+3],source.mask[i],progress),bridgeDensity,carry.bridge)*carry.alpha;
      if(p.channel)fromData[k+3]*=p.channel===1?1-isolatePhase():isolatePhase();
      fromData[k+4]=mix(fromData[k+4],p.size,progress)*carry.size;
      fromData[k+5]=mix(mix(fromData[k+5],Number(p.accent),progress),1,carry.tint);
      fromData[k+6]=mix(fromData[k+6],p.tank?1:0,progress);
      const localZ=p.z-(p.tank===0?-44:p.tank===1?100:104);
      fromData[k+7]=mix(fromData[k+7],mix(1,.64+.36*ease((65-localZ)/130),carry.surface),progress);
    }
    pointer.until=0;stop();selected=index;points=forms[index].points;lines=forms[index].lines;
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
    viewport.closest('.work-plate')?.classList.add('static-scene');
    viewport.querySelector('svg')?.remove();
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 720 442');svg.setAttribute('aria-hidden','true');
    const a=forms[selected].model.pts;
    const shown=i=>!a[i][5]||a[i][5]===(fault?-1:1);
    const xy=a.map(([x,y])=>(x+360).toFixed(1)+' '+(y+221).toFixed(1));
    for(const accent of [false,true]){
      const node=document.createElementNS(ns,'path');
      node.setAttribute('d',lines.filter(l=>l[2]===accent&&shown(l[0])&&shown(l[1])).map(([a,b])=>'M'+xy[a]+'L'+xy[b]).join(''));
      node.setAttribute('fill','none');node.setAttribute('stroke',accent?'var(--accent)':'var(--sea)');
      node.setAttribute('stroke-width',accent?'2.1':'1.3');svg.append(node);
    }
    const dots=document.createElementNS(ns,'path');
    dots.setAttribute('d',xy.filter((_,i)=>shown(i)).map(coord=>'M'+coord+'h.1').join(''));
    dots.setAttribute('stroke','var(--sea)');dots.setAttribute('stroke-width','1.8');dots.setAttribute('stroke-linecap','round');
    svg.append(dots);
    if(fault){
      const alarm=document.createElementNS(ns,'path');
      alarm.setAttribute('d',lines.filter(([i])=>a[i][5]<0).map(([i,j])=>'M'+xy[i]+'L'+xy[j]).join(''));
      alarm.setAttribute('fill','none');alarm.setAttribute('stroke-width','2.4');
      alarm.setAttribute('class','hall-alarm');svg.append(alarm);
    }
    viewport.prepend(svg);report();
  }
  let gl,program,sourceBuffer,uniforms,attributes;
  // Upload a scene only on first display. The transition source keeps the shared point count.
  function upload(form){
    mapSlots(form);
    const data=new Float32Array(pointCount*18);
    form.bridge=form.model.floorPlan?new Float32Array(pointCount*4):motif(currents[selected]);
      for(let i=0;i<pointCount;i++){
        const present=form.mask[i],p=form.samples[i];
        if(p.foot)form.bridge.set(p.foot,i*4);
        data.set([p.x,p.y,p.z,p.sx,p.sy,p.sz,p.phase,p.delay,present?p.size:-p.size,p.slide||p.channel,Number(p.accent),p.tank,p.order,p.signal],i*18);
        for(let j=0;j<4;j++)data[i*18+14+j]=form.bridge[i*4+j];
      }
      form.vertexBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,form.vertexBuffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      const indices=new Uint16Array(form.lines.length*2);form.lines.forEach(([a,b],i)=>indices.set([form.slot[a],form.slot[b]],i*2));
      form.indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,form.indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  }
  function bindForm(){
    if(!forms[selected].vertexBuffer)upload(forms[selected]);
    gl.bindBuffer(gl.ARRAY_BUFFER,forms[selected].vertexBuffer);
    for(const[name,size,offset]of[['a_target',3,0],['a_scatter',3,12],['a_seed',4,24],['a_meta',4,40],['a_bridge',4,56]])gl.vertexAttribPointer(attributes[name],size,gl.FLOAT,false,72,offset);
    // A rapid second click can interrupt a partial assembly. Reuse the
    // outgoing vertex buffer's order so unreached edges stay invisible.
    gl.bindBuffer(gl.ARRAY_BUFFER,(outgoing||forms[selected]).vertexBuffer);
    gl.vertexAttribPointer(attributes.a_previousOrder,1,gl.FLOAT,false,72,48);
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
      attribute float a_previousOrder;
      attribute vec4 a_bridge;
      attribute vec4 a_from;
      attribute vec4 a_style;
      uniform vec4 u_layout;
      uniform vec4 u_pointer;
      uniform float u_time;
      uniform vec3 u_previous;
      uniform float u_night;
      uniform float u_morph;
      uniform vec4 u_current;
      uniform float u_signal;
      uniform float u_fault;
      uniform float u_hall;
      uniform vec3 u_slide;
      uniform mediump float u_lines;
      varying vec4 v_color;
      // Zero velocity and acceleration at each boundary keep the overlapping stages soft.
      float ease(float x){x=clamp(x,0.0,1.0);return x*x*x*(x*(x*6.0-15.0)+10.0);}
      void main(){
        float phase=a_seed.x,delay=a_seed.y,pointSize=a_seed.z,channel=a_seed.w;
        float accent=a_meta.x,tank=a_meta.y,order=a_meta.z,signal=a_meta.w,t=min(u_time,10.0);
        float side=step(.5,tank),right=step(1.5,tank),ribbon=tank-1.0;
        vec3 center=vec3(mix(0.0,mix(-137.0,147.0,right),side),0.0,mix(-44.0,mix(100.0,104.0,right),side));
        vec3 local=a_target-center;
        float converge=1.0,settle=1.0;
        vec3 target=a_target+channel*u_slide;
        vec3 p=target;
        if(t<10.0){
        float flow=ease((t-.12-delay*.4)/3.08);
        converge=ease((t-3.31-1.28*order)/3.23);
        settle=ease((t-5.56)/2.94);
        vec2 q=a_bridge.xy+a_bridge.zw*u_current.x;
        if(abs(a_bridge.z)>70.0){
          vec2 cs=a_bridge.w>0.0?u_current.xy:u_current.zw;
          q=vec2(a_bridge.z,0.0)+mat2(cs.x,cs.y,-cs.y,cs.x)*a_bridge.xy;
        }
        vec3 current=vec3(.98558477*q.x+.03875*q.y,.99435*q.y,.16918235*q.x-.22576*q.y);
        vec3 chaotic=a_scatter*vec3(.8,.78,.78)+vec3(sin(t*.4+phase)*19.0,cos(t*.32+phase)*16.0,sin(t*.28+phase)*28.0);
        float wave=4.0*(flow*(1.0-flow)+(1.0-.92*u_hall)*converge*(1.0-converge));
        // Capture follows a curved, slowly unwinding path around each model, not a straight snap.
        float release=(1.0-settle)*(1.0-.77*u_hall),turn=release*${turnAngle};
        float ct=cos(turn),st=sin(turn),scale=1.0-release*${pullback};
        vec3 contour=vec3(target.x*ct-target.z*st,target.y,target.x*st+target.z*ct)*scale;
        p=mix(mix(chaotic,current,flow),contour,converge)+wave*vec3(25.0*cos(phase),21.0*sin(phase),.24*a_scatter.z);
        }
        // A travelling release, then a brief shared motif before the next assembly.
        float morph=1.0,loose=0.0,wake=0.0;
        float exitX=clamp(.5+a_from.x/640.0,0.0,1.0);
        if(u_morph<1.0){
          float lift=ease((u_morph-.025-.14*exitX-.05*delay)/.246);
          float land=ease((u_morph-.42-.232*order-.05*delay)/.29);
          morph=.5*(lift+land);
          loose=lift*(1.0-land);
          wake=4.0*lift*(1.0-lift)+4.0*(1.0-.92*u_hall)*land*(1.0-land);
          if(u_lines<.5){
            vec2 q=a_bridge.xy+a_bridge.zw*u_current.x;
            if(abs(a_bridge.z)>70.0){
              vec2 cs=a_bridge.w>0.0?u_current.xy:u_current.zw;
              q=vec2(a_bridge.z,0.0)+mat2(cs.x,cs.y,-cs.y,cs.x)*a_bridge.xy;
            }
            vec3 current=vec3(.98558477*q.x+.03875*q.y,.99435*q.y,.16918235*q.x-.22576*q.y);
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
        // On a staged drawing the first inputs are already settled before
        // the last result. Trace them during assembly, then come to rest.
        float staged=step(2.,signal);
        signal-=2.*staged;
        float traceStart=mix(8.7,6.9,staged);
        float trace=(t-traceStart)/mix(1.08,2.92,staged);
        float pulse=(1.0-smoothstep(.025,mix(.16,.11,staged),abs(signal-trace)))*step(0.0,signal)*ease((t-traceStart)/.15)*(1.0-ease((t-9.7)/.3));
        pulse=max(pulse,(1.0-smoothstep(.02,.14,abs(signal-u_signal/1.5)))*step(0.0,signal)*ease(u_signal/.18)*(1.0-ease((u_signal-1.5)/.3)));
        pulse*=mix(1.,.38+.62*accent,staged);
        float size=mix(a_style.x,abs(pointSize),morph);
        gl_PointSize=max(1.25,size*3.1*u_layout.w*perspective*mix(.96,1.0,converge)*(1.0+touch*.045+pulse*.16+loose*.09+wake*.065));
        float surface=mix(a_style.w,mix(.64,1.0,ease((65.0-local.z)/130.0)),morph);
        float alpha=mix(1.0,.55,side)*mix(mix(.66,.58,u_night),1.0,converge)*clamp(1.0-depth/680.0,.45,1.0)*mix(1.0,surface,converge);
        alpha*=1.0-loose*.31;
        float glint=loose*(1.0-smoothstep(.0,.37,abs(sin(phase+u_morph*3.2))));
        accent=mix(accent,1.0,.28*loose+.52*glint);
        vec3 ink=mix(vec3(.13,.20,.34),vec3(.14,.32,.67),accent);
        ink=mix(ink,vec3(.2,.48,.95),max(pulse,touch*.12));
        vec3 night=mix(vec3(.74,.86,.99),vec3(.34,.87,1.),accent);
        ink=mix(ink,mix(night,vec3(.94,.99,1.),pulse),u_night);
        // Reveal connections only when their particles have arrived; avoid flying diagonal wires.
        if(u_lines>.5){
          // Follow the same arrival order as the points. A left-to-right
          // wipe drew floating strokes ahead of late controls and labels.
          float reveal=ease((u_morph-.702-.226*order)/.072);
          if(u_lines>1.5){
            float previous=ease((u_previous.x-.702-.226*a_previousOrder)/.072)*a_from.w;
            reveal=previous*u_previous.z*(1.0-ease((u_morph+u_previous.y-.116*exitX)/.105));
          }
          alpha*=mix(.43,.7,accent)*ease((t-6.8)/1.9)*ease((converge-.95)/.05)*settle*reveal;
        }
        alpha=min(1.0,alpha*(1.0+pulse*.65)*(1.0+.22*u_night));
        // Match opacity through the shared motif even for sparse diagrams.
        float coverage=mix(a_from.w,step(0.0,pointSize),morph);
        alpha*=mix(coverage,${bridgeDensity},max(.78*loose,.82*(1.0-converge)));
        if(u_hall>.5 && abs(channel)>.5 && u_lines<1.5){
          float isolate=smoothstep(.28*order,.7+.28*order,u_fault);
          float shown=channel>0.0?1.0-isolate:isolate;
          alpha*=mix(1.0,shown,morph*converge);
          if(channel<0.0)ink=mix(ink,mix(vec3(.75,.27,.03),vec3(1.,.70,.34),u_night),morph*converge);
        }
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
    for(const name of['a_target','a_scatter','a_seed','a_meta','a_from','a_style','a_bridge','a_previousOrder']){attributes[name]=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(attributes[name]);}
    sourceBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sourceBuffer);gl.bufferData(gl.ARRAY_BUFFER,fromData,gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(attributes.a_from,4,gl.FLOAT,false,32,0);
    gl.vertexAttribPointer(attributes.a_style,4,gl.FLOAT,false,32,16);
    uniforms={slide:gl.getUniformLocation(program,'u_slide'),hall:gl.getUniformLocation(program,'u_hall'),fault:gl.getUniformLocation(program,'u_fault'),previous:gl.getUniformLocation(program,'u_previous'),current:gl.getUniformLocation(program,'u_current'),night:gl.getUniformLocation(program,'u_night'),layout:gl.getUniformLocation(program,'u_layout'),time:gl.getUniformLocation(program,'u_time'),morph:gl.getUniformLocation(program,'u_morph'),signal:gl.getUniformLocation(program,'u_signal'),lines:gl.getUniformLocation(program,'u_lines'),pointer:gl.getUniformLocation(program,'u_pointer')};
    // Accumulate coverage separately from RGB; using SRC_ALPHA for alpha faded small dots twice.
    gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  }catch{
    // mount() calls show() immediately with the requested link state. Build
    // the SVG there once, instead of first drawing the default connected view.
    fallback=true;
  }
  function draw(){
    if(!viewport||!initialized||fallback||!width||!height)return;
    report();
    gl.uniform1f(uniforms.night,document.documentElement.dataset.theme==='dark'?1:0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const sizeCap=width>720&&forms[selected].model.floorPlan?Math.min(1.49,1.05+(width-720)/1200):1.05;
    const dots=(canvas.width/width)*Math.min(sizeCap,Math.max(edition ? .63 : .72,width/660));
    gl.uniform4f(uniforms.layout,width,height,Math.min(width/720,height/442)*(edition?1.032:1),dots);
    gl.uniform1f(uniforms.time,clock);gl.uniform1f(uniforms.morph,morph);
    gl.uniform1f(uniforms.signal,signalClock);
    gl.uniform1f(uniforms.hall,forms[selected].model.floorPlan?1:0);
    gl.uniform1f(uniforms.fault,isolatePhase());
    const axis=forms[selected].axis,offset=slidePhase();
    gl.uniform3f(uniforms.slide,axis[0]*offset,axis[1]*offset,axis[2]*offset);
    gl.uniform4fv(uniforms.current,motion(currents[selected],clock<10?clock*.148:morph));
    gl.uniform4f(uniforms.pointer,pointer.x,pointer.y,pointer.amount,Math.min(64,width*.11));
    gl.uniform1f(uniforms.lines,0);gl.drawArrays(gl.POINTS,0,pointCount);
    if(outgoing&&lineAge+morph<.221){
      gl.uniform3f(uniforms.previous,lineStart,lineAge,lineGain);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,outgoing.indexBuffer);
      gl.uniform1f(uniforms.lines,2);gl.drawElements(gl.LINES,outgoing.lines.length*2,gl.UNSIGNED_SHORT,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,forms[selected].indexBuffer);
    }
    if(clock>6.8&&morph>.702){gl.uniform1f(uniforms.lines,1);gl.drawElements(gl.LINES,lines.length*2,gl.UNSIGNED_SHORT,0);}
  }
  function resize(){
    if(fallback||!viewport||!initialized)return;
    const r=viewport.getBoundingClientRect(),nextDpr=Math.min(Math.max(1.5,devicePixelRatio||1),dprLimit);
    if(width===r.width&&height===r.height&&dpr===nextDpr)return false;
    if(!r.width||!r.height)return false;
    width=r.width;height=r.height;dpr=nextDpr;
    if(!stableSurface||!surfaceReady||width*dpr>canvas.width*1.2){
      const w=stableSurface?Math.max(targetWidth,width):width;
      canvas.width=Math.round(w*dpr);
      canvas.height=Math.round((stableSurface?w*442/720:height)*dpr);
      surfaceReady=true;
    }
    gl.viewport(0,0,canvas.width,canvas.height);
    draw();return true;
  }
  function frame(now){
    frameId=0;if(paused||!visible||document.hidden||fallback)return;
    const delta=lastFrame?Math.min(64,Math.max(0,now-lastFrame)):0;
    if(!finished){
      elapsed+=delta;
      clock=formationTime(elapsed);
      // A link change during assembly starts its own signal pulse. Let the
      // shared resting check finish both clocks before releasing this frame.
      if(clock>=10)finished=true;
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
  const lost=event=>{event.preventDefault();if(viewport)staticFallback();else fallback=true};
  canvas.addEventListener('webglcontextlost',lost);
  return {
    reusable(){return !fallback&&!disposed&&gl&&!gl.isContextLost()},
    park(){
      visible=false;stop();initialized=false;
      resizer.disconnect();observer.disconnect();
      pointer.amount=0;pointer.until=0;outgoing=null;
      canvas.remove();viewport=null;onRest=null;
    },
    attach(host,callback){
      viewport=host;onRest=callback;reported=false;
      viewport.replaceChildren(canvas);
      resizer.observe(viewport);
      observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    },
    show(key,replay=false,snap=false,offline=false){
      const i=ids.indexOf(key);if(i<0)return;
      prepare(i);
      const nextFault=Number(key==='fleet'&&offline);
      if(initialized&&key==='fleet'&&i===selected&&fault!==nextFault&&!replay&&!snap&&!paused&&!fallback&&!reduceMotion.matches){
        previousFault=finished&&!morphing?isolatePhase():nextFault;
        fault=nextFault;reported=false;signalClock=0;
        draw();start();return;
      }
      if(forms[i].points.length>pointCount){
        selected=i;lines=forms[i].lines;staticFallback();return;
      }
      if(initialized&&i!==selected&&!snap&&!fallback&&!replay){
        changeForm(i);
        previousFault=fault=nextFault;draw();return;
      }
      previousFault=fault=nextFault;
      initialized=true;resetPointer();stop();selected=i;
      ({points,lines}=forms[i]);outgoing=null;morph=1;morphing=false;signalClock=1.8;reported=false;
      finished=paused||snap||reduceMotion.matches;
      elapsed=finished?formationMs:0;
      clock=formationTime(elapsed);
      if(fallback){staticFallback();return}
      bindForm();if(!resize())draw();start();
    },
    pause(v){paused=v;if(v)stop();else if(initialized)start()},
    visible(v){visible=v;if(v)start();else{resetPointer();stop()}},
    touch(e){
      if(paused||!viewport||reduceMotion.matches||!finished||morphing||!visible||fallback)return;
      const r=viewport.getBoundingClientRect();disturb(e.clientX-r.left,e.clientY-r.top);
      if(e.pointerType==='touch')pointer.until=performance.now()+300;
    },
    leave(){pointer.until=0},
    destroy(){
      disposed=true;stop();observer.disconnect();resizer.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      if(gl&&!gl.isContextLost()){
        for(const form of forms){
          if(!form)continue;
          if(form.vertexBuffer)gl.deleteBuffer(form.vertexBuffer);
          if(form.indexBuffer)gl.deleteBuffer(form.indexBuffer);
        }
        if(sourceBuffer)gl.deleteBuffer(sourceBuffer);if(program)gl.deleteProgram(program);
      }
    }
  };
}
