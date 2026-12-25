// Three original parametric drawings. All coordinates are synthetic.
export function landscape(t){
  const scenes=[t('山脊','Ridges'),t('潮汐','Tides'),t('轨道','Orbits')];
  return `<figure class="print" translate="no">
    <div class="print-art"><canvas width="640" height="420" role="img" aria-label="${t('交互式点阵风景画，可在山脊、潮汐和轨道间切换','An interactive point drawing with three forms, ridges, tides and orbits')}"></canvas></div>
    <figcaption><span aria-hidden="true" class="plate-no">FIG. 01</span>
    <div class="print-pick" role="group" aria-label="${t('切换画面','Select artwork')}">${scenes.map((s,i)=>`<button type="button" aria-pressed="${i===0}" data-scene="${i}">${s}</button>`).join('')}</div>
    <button type="button" data-motion></button></figcaption></figure>`;
}

export function mountLandscape(root,t){
  const c=root.querySelector('canvas'),ctx=c.getContext('2d'),motion=root.querySelector('[data-motion]');
  if(!ctx){root.hidden=true;return ()=>{};}
  const buttons=[...root.querySelectorAll('[data-scene]')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,exp,PI}=Math, tau=PI*2, nx=164, ny=59;
  const count=nx*ny, shape=()=>new Float32Array(count*2);
  const base=[shape(),shape(),shape()],colors=new Uint8Array(count),weights=new Float32Array(count);
  // Sample all three surfaces once. Interpolation and pointer influence share the same points.
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const k=j*nx+i, u=i/(nx-1),v=j/(ny-1),x=640*u;
    const bell=(center,width)=>exp(-(((u-center)/width)**2));
    const a=u*tau, b=v*tau;
    const ridge=201+174*v - (141-65*v)*bell(.285+.27*v,.106+.12*v)
      - (94-39*v)*bell(.744+.14*sin(5*v),.116+.05*v)
      + (1-.55*v)*(16*sin(15*u+8*v)+11*cos(31*u-11*v)+5*sin(68*u+10*v)+2.6*cos(113*u+13*v))
      + 36*sin(7*u-6*v+1.2);
    base[0][2*k]=x;
    base[0][2*k+1]=ridge*.9+6;
    base[1][2*k]=x+22*sin(6*v+9*u);
    base[1][2*k+1]=208+(40+85*sin(PI*u))*sin(1.27*a+1.14*b)*(.55+v*.6)
      +52*(v-.5)+42*cos(2.3*a+v*3);
    const r=126+53*cos(3*a)+30*cos(b+3*a),z=60*sin(3*a)+35*sin(b+3*a);
    base[2][2*k]=320+1.28*r*cos(2*a+.35);
    base[2][2*k+1]=201+.73*r*sin(2*a+.35)+z;
    colors[k]=j%13===1?2:j%5===0||i%13===0?1:0;
    weights[k]=1+.54*v+(.3+.32*sin(i*.88+j*3.4))+(j%5===0?.43:0);
  }
  let index=0,frame=0,last=0,clock=0,visible=true,paused=reduced.matches;
  let mouseX=-100,mouseY=-100,disturbance=0,inside=false;
  const mix=[1,0,0],start=mix.slice();
  let progress=1;
  function paint(){
    const dark=document.documentElement.dataset.theme==='dark';
    const palette=dark?['#a0ded5','#d6f3e6','#ffaf78']:['#155354','#102d34','#c65a30'];
    ctx.clearRect(0,0,640,420);
    ctx.save();
    // The sun and its fine orbit lines belong to the landscape plate.
    const sx=419+sin(clock*.3)*6,sy=108+cos(clock*.38)*4;
    if(mix[0]>.001){
      ctx.globalAlpha=mix[0];
      const g=ctx.createLinearGradient(sx,sy-65,sx,sy+65);
      g.addColorStop(0,dark?'#ffd496':'#f49c56');
      g.addColorStop(1,dark?'#ee623b':'#d54d26');
      ctx.fillStyle=g;
      ctx.beginPath();ctx.arc(sx,sy,63,0,tau);ctx.fill();
      ctx.lineWidth=.77;ctx.strokeStyle=dark?'#ffb07268':'#ab562657';
      for(const rad of [72,86,109]){
        ctx.beginPath();ctx.arc(sx,sy,rad,PI*.87,PI*2.15);ctx.stroke();
      }
      ctx.globalAlpha=.45*mix[0];ctx.fillStyle=palette[2];
      for(let i=0;i<43;i++){
        const angle=i*2.39996, r=97+((i*59)%134);
        const x=sx+cos(angle)*r,y=sy+sin(angle)*r*.66;
        if(y>22)ctx.fillRect(x,y,i%7?1.4:2.4,i%7?1.4:2.4);
      }
    }
    ctx.restore();
    const [a,b,d]=mix,l=base[0],m=base[1],n=base[2],theta=clock*.108;
    const cs=cos(theta),sn=sin(theta);
    for(let j=0;j<ny;j++){
      const v=j/(ny-1),offset=sin(clock*.88+v*6)*3.3;
      const shift=sin(clock*.6+v*4)*5;
      ctx.globalAlpha=(.54+.37*v)*a+.79*b+.71*d;
      let pen=-1;
      for(let q=j*nx;q<(j+1)*nx;q++){
        const k=2*q;
        let x=a*(l[k]+offset)+b*(m[k]+shift)+d*(320+(n[k]-320)*cs-(n[k+1]-201)*sn);
        let y=a*(l[k+1]+shift)+b*(m[k+1]+offset*2.8)+d*(201+(n[k]-320)*sn+(n[k+1]-201)*cs);
        if(disturbance>.01){
          const dx=x-mouseX,dy=y-mouseY,dist=dx*dx+dy*dy;
          if(dist<12000){
            const force=(1-dist/12000)**3*disturbance*.56;
            x+=dx*force;y+=dy*force;
          }
        }
        const weight=weights[q];
        if(colors[q]!==pen){pen=colors[q];ctx.fillStyle=palette[pen];}
        ctx.fillRect(x,y,weight,weight);
      }
    }
  }
  function run(now){
    frame=0;
    if(!visible||document.hidden||paused)return;
    if(now-last>=39){
      const dt=Math.min(60,now-last);
      clock+=dt/1000;last=now;
      disturbance+=((inside?1:0)-disturbance)*.23;
      if(progress<1){
        progress=Math.min(1,progress+dt/920);
        const ease=progress*progress*(3-2*progress);
        mix.forEach((_,i)=>{mix[i]=start[i]+((i===index?1:0)-start[i])*ease;});
      }
      paint();
    }
    frame=requestAnimationFrame(run);
  }
  function schedule(){
    cancelAnimationFrame(frame);
    if(!paused&&visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(run);}
  }
  function select(i){
    index=i;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    root.querySelector('.plate-no').textContent='FIG. 0'+(i+1);
    progress=paused?1:0;
    mix.forEach((v,j)=>{start[j]=v;if(paused)mix[j]=+(j===index);});
    if(paused)paint();
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();select((i+(e.key==='ArrowRight'?1:2))%3);buttons[index].focus();
      }
    };
  });
  function playback(stop){
    paused=stop;
    if(stop){disturbance=0;select(index);}
    const label=stop?t('播放动画','Play motion'):t('暂停动画','Pause motion');
    motion.title=label;motion.setAttribute('aria-label',label);
    motion.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${stop?'M4 2L14 8 4 14Z':'M4 3h2.5v10H4zM9.5 3H12v10H9.5z'}"/></svg>`;
    schedule();
  }
  motion.onclick=()=>playback(!paused);
  c.onpointermove=e=>{
    if(paused||e.pointerType==='touch')return;
    const rect=c.getBoundingClientRect();
    mouseX=(e.clientX-rect.left)*640/rect.width;mouseY=(e.clientY-rect.top)*420/rect.height;inside=true;
  };
  c.onpointerleave=()=>{inside=false;};
  function resize(){
    const w=Math.min(1440,Math.max(640,Math.round(c.clientWidth*Math.min(devicePixelRatio||1,2))));
    c.width=w;c.height=Math.round(w*420/640);ctx.setTransform(w/640,0,0,c.height/420,0,0);paint();
  }
  const ro=new ResizeObserver(resize),io=new IntersectionObserver(([v])=>{visible=v.isIntersecting;schedule();});
  const mo=new MutationObserver(paint);
  const change=()=>playback(reduced.matches);
  ro.observe(c);io.observe(root);
  mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',change);
  resize();playback(paused);
  return ()=>{cancelAnimationFrame(frame);mo.disconnect();io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',schedule);reduced.removeEventListener('change',change);};
}
