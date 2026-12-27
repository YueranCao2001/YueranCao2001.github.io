// Bodies in drawing units. Rings, thread leads, bores and mating surfaces
// share the dimensions used in the corresponding orthographic annotations.
const turn=Math.PI*2,{cos,sin,sqrt}=Math;
const series=(count,fn)=>{for(let k=0;k<count;k++)fn(k/count,k)};
export function solids(id,n,spacing,put){
  const ring=(x,y,rx,ry,c=0,o=.92,s=1.88,z=0)=>{
    series(Math.ceil(Math.max(rx,ry)*3.1),u=>put(x+rx*cos(turn*u),y+ry*sin(turn*u),z+sin(turn*u)*Math.min(25,rx*.55),c,o,s));
  };
  const rod=(x,y,X,Y,z=0,Z=z,c=0,o=.91,w=1.74)=>{
    const count=Math.ceil(Math.hypot(X-x,Y-y)/1.86);
    for(let i=0;i<=count;i++){const u=i/(count||1);put(x+(X-x)*u,y+(Y-y)*u,z+(Z-z)*u,c,o,w)}
  };
  const box=(x,y,w,h,d,accent=0)=>{
    for(const v of [0,h])rod(x,y+v,x+w,y+v,0,0,accent);
    for(const u of [0,w]){
      rod(x+u,y,x+u,y+h,0,0,accent);
      rod(x+u,y,x+u+d,y-d*.5,0,-d,accent);
    }
    rod(x+w,y+h,x+w+d,y+h-d*.5,0,-d);
    rod(x+d,y-d*.5,x+d+w,y-d*.5,-d,-d);
    rod(x+d+w,y-d*.5,x+d+w,y+h-d*.5,-d,-d);
    for(let u=3;u<d;u+=3.3){
      for(let j=2;j<h;j+=3.3)put(x+w+u,y+j-u*.5,-u,0,.56,1.34);
      for(let j=4;j<w;j+=4.6)put(x+j+u,y-u*.5,-u,accent,.38,1.14);
    }
  };
  if(id==='retrieval'){
    // A machined base and a swept thread on a cylindrical core.
    box(36,186,124,34,51);
    for(let r=18;r<=28;r+=2.5)ring(124,173+(28-r)*.52,r,r*.44,1,r===28?1:.57,1.65);
    for(const x of [49,147])ring(x,202,3.4,3.4,0,.73,1.45);
    const hex=(y,r,h)=>{
      const corner=j=>[124+cos(j*turn/6)*r,y+sin(j*turn/6)*r*.39,sin(j*turn/6)*r];
      for(let i=0;i<6;i++){
        const [x,v,z]=corner(i),[X,V,Z]=corner(i+1);
        rod(x,v,X,V,z,Z);
        if(h){
          rod(x,v+h,X,V+h,z,Z,0,i<3 ? .99:.29);
          rod(x,v,x,v+h,z,z,0,i<4 ? .95:.32);
          if(i<3)for(let u=3;u<h;u+=3)rod(x,v+u,X,V+u,z,Z,i===1?1:0,.39,1.24);
        }
      }
    };
    hex(30,43,23);hex(30,39,0);hex(30,21,6);hex(30,18,0);
    for(let y=57;y<149;y+=3.6)ring(124,y,19.2,6.7,0,.27,1.36);
    for(let i=0;i<11;i++)series(80,u=>{
      const t=u*turn,X=cos(t),Z=sin(t),y=65+(i+u)*7.2;
      put(124+X*24,y+7.6*Z,24*Z,n>=2?1:0,Z>0 ? .96:.28,1.92);
      put(124+X*22,y+2.8+7.6*Z,22*Z,0,Z>0 ? .56:.22,1.46);
    });
    ring(124,146,20,7,1);ring(124,151,16,5.8,0);
    for(const s of [-1,1])rod(124+20*s,143,124+16*s,151);
  }
  if(id==='assembly'&&n<2){
    const cylinder=(a,b,r,c)=>{
      for(const x of [a,b])ring(x,149,r*.37,r,c,x===a ? .99:.74,1.96);
      series(Math.floor(r*.93),u=>{
        const t=u*turn,dy=sin(t)*r,dx=cos(t)*r*.37;
        const near=cos(t)<0;
        for(let x=a+3;x<b;x+=3.65)put(x+dx,149+dy,-dx*2.3,c,near ? .35+.14*sin(t*4):.12,1.27);
      });
      for(const v of [-r,r])rod(a,149+v,b,149+v,0,0,c,1,2.12);
    };
    const left=n?180:277,shaft=n?65:58,hole=n?46.8:43.2;
    cylinder(left+30,374,68,0);cylinder(366,390,75,0);
    cylinder(left,left+30,88,0);cylinder(left,384,hole,1);
    for(const r of [54,60,79,85])ring(left,149,r*.37,r,0,.77,1.62);
    series(8,u=>{const t=u*turn+.38;ring(left+25*cos(t),149+69*sin(t),2.6,6.25,0,.97,1.9)});
    for(let x=370;x<391;x+=5)ring(x,149,27,74,0,.38,1.3);
    cylinder(shaft,n?181:176,43.2,1);
    for(const x of [shaft+9,shaft+13,shaft+20])ring(x,149,16,43.2,1,.85,1.7);
    for(let r=4;r<39;r+=5)ring(shaft,149,.37*r,r,0,.69,1.53);
  }
  if(id==='graphics'&&n<2){
    // One world-space layout. Removing the shell preserves all machine positions.
    const beam=(x,y,X,Y,o=.8)=>rod(x,y,X,Y,0,0,0,o,1.58);
    for(let j=0;j<=10;j++)beam(23+j*35,243,103+j*35,203,.22);
    for(let j=0;j<=5;j++)beam(23+j*16,243-j*8,373+j*16,243-j*8,.27);
    for(const [x,w] of [[55,86],[170,78],[305,55]])box(x,212,w,10,42);
    box(58,162,80,50,42);
    for(const r of [4,14,18,20])ring(83,186,r,r,0,.91,1.6);
    series(11,u=>rod(83+5*cos(u*turn),186+5*sin(u*turn),83+14*cos(u*turn+.3),186+14*sin(u*turn+.3),0,0,1));
    for(let i=0;i<8;i++)rod(110,168+i*5.5,132,168+i*5.5);
    for(const x of [189,229]){
      box(x-10,198,20,14,11);
      for(let j=0;j<=90;j+=3){
        const band=j===0||j===90||j%30===0;
        ring(x,107+j,17,6,1,band ? 1:.25,band?2.02:1.19,-5);
      }
      for(const side of [-17,17])rod(x+side,107,x+side,197,0,0,1);
      ring(x,147,6,6,1);rod(x,147,x+3,144);rod(x,106,x,87);rod(x+3,106,x+3,87);
    }
    rod(189,87,232,87);rod(189,90,232,90);
    box(308,142,49,70,42);box(314,153,37,19,1,1);
    for(let j=0;j<6;j++)rod(318,179+j*5,347,179+j*5);
    if(n===0){
      for(let i=0;i<4;i++){
        const x=23+i*116;
        box(x,76,6,166,5);beam(x+80,36,x+80,202,.39);
        if(i<3){
          beam(x,116,x+38,81);beam(x+78,81,x+116,116);
          for(let j=0;j<5;j++){const a=x+23*j;beam(a,76,a+11.5,87);beam(a+11.5,87,a+23,76)}
        }
      }
      for(let i=0;i<=24;i++)beam(23+i*14.6,76,103+i*14.6,36,.65);
      for(let j=0;j<=4;j++)beam(23+j*20,76-j*10,373+j*20,76-j*10);
      beam(23,87,374,87);beam(373,243,453,203);
    }else{
      for(const [x,w,c] of [[141,29,3],[248,57,1]]){
        for(let j=0;j<40;j+=4)rod(x+j,222-j*.5,x+w+j,222-j*.5,-j,-j,c,.54,1.48);
        for(const edge of [x,x+w])rod(edge,222,edge+42,201,0,-42,c,1,2.3);
      }
    }
  }
}

// The diagram primitives define paths and numeric extents, never a sprite.
// Sample each segment by arc length in model space, then project its points.
const tone=s=>!s||s==='none'?-1:
  /--d-hot|--flag|amber|wf-alert|gold\)/.test(s)?3:
  /--d-sea|wf-sea|teal|#8bfe|jade\)/.test(s)?2:
  /accent|blue\)|#92c3ff|^#(?:[348]b|6c)/.test(s)?1:
  /--d-(hair|pale|wash|white|paper)|--line|--wf-grid|--wf-track|--surface|--bg|glass\)|^#(?:f|e|d)/.test(s)?4:0;

export function build(svg,id,n,spacing){
  const {width,height}=svg.viewBox.baseVal,mini=width===300;
  const machining=['assembly','graphics','immersive'].includes(id);
  const timing=['alignment','forecast','integration','decisions','transfer','local-inference'].includes(id);
  const cols=[];
  function put(x,y,z,c,a,size){
    if(!(x>0&&y>0&&x<width&&y<height&&a>.026&&c>=0))return;
    cols.push([x,y,z,c,a,size]);
  }
  const perspective=id==='vision'&&n<2;
  const base=mini?1.43:1.83;
  const ctx=document.createElement('canvas').getContext('2d');
  // Keep vector occlusion in model space. Only test particles against opaque
  // components above them, using a spatial index for the detailed assemblies.
  const board=width===520, stride=Math.ceil(width/32),bins=[];
  const opaque=board&&['assembly','generation','retrieval','graphics','systems','workspace','deployment','transfer','immersive','vision'].includes(id);
  function mask(m,x,y,w,h,inside,from){
    if(!(w>0&&h>0))return;
    const X=m.a*(x+w/2)+m.c*(y+h/2)+m.e,Y=m.b*(x+w/2)+m.d*(y+h/2)+m.f;
    const dx=(Math.abs(m.a*w)+Math.abs(m.c*h))/2,dy=(Math.abs(m.b*w)+Math.abs(m.d*h))/2;
    const test={from,inside,inv:m.inverse()};
    for(let y=Math.max(0,(Y-dy)>>5);y<=Math.min((height-1)>>5,(Y+dy)>>5);y++){
      for(let x=Math.max(0,(X-dx)>>5);x<=Math.min(stride-1,(X+dx)>>5);x++){
        (bins[y*stride+x]??=[]).push(test);
      }
    }
  }
  function visible(p,i){
    const x=p[0],y=p[1],layers=bins[(y>>5)*stride+(x>>5)];
    if(layers)for(const {from,inside,inv:m} of layers){
      if(i<from&&inside(m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f))return false;
    }
    return true;
  }
  function sample(el,m,opacity){
    const get=k=>Number(el.getAttribute(k)||0);
    const tag=el.localName,rect=tag==='rect',oval=tag==='ellipse'||tag==='circle';
    const fill=el.getAttribute('fill')||'none',stroke=el.getAttribute('stroke');
    const pigment=v=>board&&v?(/(?:#(?:6cf0c8|87e5c8|9be9ef)|sea\)|mint\))/.test(v)?2:/(?:#(?:ffae52|fc9245|ffb268|f9c16d|72350b)|amber\))/.test(v)?3:/cobalt\)|enamel\)|axle\)/.test(v)?1:/--d-sub/.test(v)?0:tone(v)):tone(v);
    const fc=pigment(fill),sc=pigment(stroke),w=Number(el.getAttribute('stroke-width')||1);
    const x=rect?get('x'):get('cx'),y=rect?get('y'):get('cy');
    const rx=get('r')||get('rx'),ry=get('r')||get('ry'),dx=get('width'),dy=get('height');
    const faint=fc===4||/--accent-soft|--wf-alert|--surface/.test(fill);
    const profile=rect&&(dy<25||dx<20)&&fc!==4&&fc>=0;
    const dark=/(side|blue|jade|graphite|bore|gold|wf-bar|chrome)\)|--wf-bar/.test(fill);
    const plane=fc<0?0:fc===4?-5:dark?8:3;
    const dash=el.getAttribute('stroke-dasharray');
    const pattern=dash&&dash!=='none'?dash.split(/[ ,]+/).map(Number):null;
    const cycle=pattern?.reduce((a,b)=>a+b,0);
    const clip=el.closest('[clip-path]')?.getAttribute('clip-path')==='url(#wf-lens)';
    const signal=board&&el.hasAttribute('data-signal');
    const path=tag==='path'&&fc>=0&&!faint&&ctx&&window.Path2D?new Path2D(el.getAttribute('d')):null;
    const hatch=board&&fill.includes('wf-field');
    if(opaque&&fc>=0&&!faint&&!hatch&&!clip&&opacity>=.93&&!/glass\)|fog\)/.test(fill)){
      if(rect&&dx*dy>72){
        const r=Math.min(rx,dx/2,dy/2);
        mask(m,x,y,dx,dy,(u,v)=>{
          const a=Math.abs(u-x-dx/2)-dx/2,b=Math.abs(v-y-dy/2)-dy/2;
          return a<-.45&&b<-.45&&(!r||Math.max(a+r,0)**2+Math.max(b+r,0)**2<r*r);
        },cols.length);
      }else if(oval&&rx*ry>12){
        mask(m,x-rx,y-ry,rx*2,ry*2,(u,v)=>((u-x)/rx)**2+((v-y)/ry)**2<.985,cols.length);
      }else if(path){
        const b=el.getBBox();
        if(b.width*b.height>72)mask(m,b.x,b.y,b.width,b.height,(u,v)=>ctx.isPointInPath(path,u,v),cols.length);
      }
    }
    const emit=(u,v,c,a,size,z=0,along=-1)=>{
      if(clip&&u*u+v*v>85*85)return;
      const qx=m.a*u+m.c*v+m.e,qy=m.b*u+m.d*v+m.f;
      const before=cols.length;
      put(qx,qy,plane+z,c,a*opacity,size);
      if(signal&&along>=0&&cols.length>before)cols[before].push(along);
    };
    if(fc>=0){
      if(oval){
        const r=Math.max(rx,ry);
        const step=r<10?1.9:board?4.1:3.7;
        if(r<3.9)emit(x,y,fc,.98,mini?2.2:2.9);
        if(!faint){
          for(let R=r;R>0;R-=step){
            const edge=R===r,count=Math.ceil(turn*R/(edge?base:base*1.25));
            series(count,(u,j)=>{
              const t=turn*u+R*.17;
              const f=R/r;
              emit(x+rx*cos(t)*f,y+ry*sin(t)*f,fc,edge ? .8:r<10 ? .74:.24+.12*cos(t),edge?1.67:1.39,9*sqrt(1-f*f));
            });
          }
        }
      }else if(rect&&(!faint||profile||fc===1||fc===3)){
        const step=mini?1.97:2.58,ns=Math.ceil(dx/step),nt=Math.ceil(dy/step);
        for(let i=0;i<=ns;i++)for(let j=0;j<=nt;j++){
          const edge=i===0||i===ns||j===0||j===nt;
          const density=profile||dark ? (board&&dark&&!profile ? .41:.65):faint ? .17:board ? .21:.31;
          emit(x+dx*i/ns,y+dy*j/nt,fc,density*(edge?1.32:.81+.18*cos(j*.57)),mini?1.49:1.82,sin(i*.23)*2.5);
        }
      }else if(path){
        const b=el.getBBox(),step=mini?2.6:3.34;
        for(let v=b.y+step*.5;v<b.y+b.height;v+=step){
          for(let u=b.x+step*.5;u<b.x+b.width;u+=step){
            if(ctx.isPointInPath(path,u,v))emit(u,v,fc,hatch ? .13:(dark ? .41:.22)+.14*cos((u-v)*.2),mini?1.09:1.42);
          }
        }
      }
    }
    const edgeTone=sc<0?fc:sc;
    if(edgeTone<0||(w<=0&&fc<0))return;
    const pale=edgeTone===4,grid=pale&&(timing||id==='graphics')&&(!rect&&fc<0);
    const straight=rect&&rx<6,perimeter=straight&&2*(dx+dy);
    const length=oval?Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry))):straight?perimeter:el.getTotalLength();
    if(!Number.isFinite(length)||length<.03)return;
    const strong=edgeTone>0&&edgeTone<4;
    const section=(id==='assembly'||id==='graphics')&&n>=2;
    const pitch=base*(signal ? .76:board&&strong ? .87:1)*(grid?1.83:w>=2.35 ? .79:pale?1.17:section ? .89:1);
    const steps=Math.max(1,Math.ceil(length/pitch));
    const size=(mini ? .83:signal?1.11:1)*(grid?1.25:pale?1.52:Math.min(2.58,1.38+w*.32));
    const alpha=grid ? .32:pale ? .61:strong ? .99:w<1.15 ? .66:section ? .97:.91;
    const flat=tag==='path'&&/^M-?[\d.]+[ ,]-?[\d.]+[LHV]-?[\d.]+([ ,]-?[\d.]+)?$/.test(el.getAttribute('d'));
    const A=flat&&el.getPointAtLength(0),B=flat&&el.getPointAtLength(length);
    for(let i=0;i<=steps;i++){
      const dist=length*i/steps;
      if(cycle){
        let left=dist%cycle,j=0;
        while(j<pattern.length&&left>pattern[j])left-=pattern[j++];
        if(j%2)continue;
      }
      let v;
      if(straight){
        if(dist<=dx)v={x:x+dist,y};
        else if(dist<=dx+dy)v={x:x+dx,y:y+dist-dx};
        else if(dist<=perimeter-dy)v={x:x+2*dx+dy-dist,y:y+dy};
        else v={x,y:y+perimeter-dist};
      }else if(oval){const theta=i/steps*turn;v={x:x+rx*cos(theta),y:y+ry*sin(theta)}}
      else if(flat)v={x:A.x+(B.x-A.x)*i/steps,y:A.y+(B.y-A.y)*i/steps};
      else v=el.getPointAtLength(dist);
      const z=oval?sin(i/steps*turn)*Math.min(18,rx*.26):0;
      emit(v.x,v.y,edgeTone,alpha,size,z,i/steps);
      if(!rect&&!oval&&w>3.9&&i<steps){
        const next=el.getPointAtLength(Math.min(length,dist+1));
        const len=Math.hypot(next.x-v.x,next.y-v.y)||1;
        for(let r=-w*.5;r<=w*.51;r+=2.15){
          if(Math.abs(r)<1)continue;
          emit(v.x-r*(next.y-v.y)/len,v.y+r*(next.x-v.x)/len,edgeTone,alpha*.7,1.51,r);
        }
      }
    }
  }
  function walk(parent,m,weight=1){
    for(const el of parent.children){
      if(el.hasAttribute('data-solid'))continue;
      const opacity=board?weight*Number(el.getAttribute('opacity')??1):1;
      if(board&&el.localName==='text'){
        const b=el.getBBox();
        mask(m,b.x-1,b.y+1,b.width+2,b.height-2,(u,v)=>u>b.x-1&&u<b.x+b.width+1&&v>b.y+1&&v<b.y+b.height-1,Infinity);
      }else if(el.localName==='g'){
        const transforms=el.transform.baseVal;
        let next=m;
        for(let j=0;j<transforms.numberOfItems;j++)next=next.multiply(transforms.getItem(j).matrix);
        walk(el,next,opacity);
      }else if(el instanceof SVGGeometryElement)sample(el,m,opacity);
    }
  }
  walk(svg,new DOMMatrix());
  if(width===480)solids(id,n,spacing,put);
  // Shared edges should be a single stroke irrespective of how many faces meet.
  if(board){
    const cells=new Map();
    let j=0;
    for(let i=0;i<cols.length;i++){
      const p=cols[i];
      if(!visible(p,i))continue;
      const key=(Math.round(p[0]*1.45)*1024+Math.round(p[1]*1.45));
      const previous=cells.get(key);
      if(previous===undefined){cells.set(key,j);cols[j++]=p;continue}
      const q=cols[previous];
      if(p[6]!=null||q[6]==null&&p[4]*p[5]>=q[4]*q[5])cols[previous]=p;
    }
    cols.length=j;
  }
  return {cols,width,height,mini,id,n,kind:timing?1:machining?2:id==='retrieval'||perspective?3:0};
}
