// The particle plate is derived from the live drawing, including holes, clips,
// occlusion and dashed lines. Keep the exact vector measurements and live text.
export function plot(svg,id,n,instant=false){
  if(!svg?.isConnected||svg.classList.contains('plotted'))return;
  const {width,height}=svg.viewBox.baseVal,mini=width===300;
  const W=width*2,H=height*2;
  const surface=document.createElement('canvas');
  surface.width=W;surface.height=H;
  const ctx=surface.getContext('2d',{willReadFrequently:true});
  if(!ctx||!window.Path2D||!Path2D.prototype.roundRect)return;
  ctx.scale(2,2);
  const geometry=el=>{
    const k=name=>Number(el.getAttribute(name)||0);
    if(el.localName==='path')return new Path2D(el.getAttribute('d'));
    const d=new Path2D();
    if(el.localName==='rect')d.roundRect(k('x'),k('y'),k('width'),k('height'),k('rx'));
    else d.ellipse(k('cx'),k('cy'),k('r')||k('rx'),k('r')||k('ry'),0,0,Math.PI*2);
    return d;
  };
  const chart=['forecast','integration','alignment','decisions'].includes(id);
  const channel=s=>!s||s==='none'?0:
    chart&&s==='var(--wf-grid)'?5:
    /--flag|amber|wf-alert|gold\)/.test(s)?4:
    /teal|#8bfe|jade\)/.test(s)?3:
    /accent|blue\)|#92c3ff|^#(?:[348]b|6c)/.test(s)?2:
    /wf-edge|--text|--muted|wf-steel|wf-side|wf-bore|wf-chrome|wf-bar|wf-scope|wf-lo|wf-grid|(?:metal|graphite|face|edge)\)|^#(?:[0-6]|7\d)/.test(s)?1:5;
  const draw=parent=>{
    for(const el of parent.children){
      const tag=el.localName;
      if(tag==='g'){
        ctx.save();
        const transforms=el.transform.baseVal;
        for(let j=0;j<transforms.numberOfItems;j++){
          const m=transforms.getItem(j).matrix;
          ctx.transform(m.a,m.b,m.c,m.d,m.e,m.f);
        }
        const clip=el.getAttribute('clip-path');
        if(clip){
          const target=svg.querySelector(clip.slice(4,-1))?.firstElementChild;
          if(target)ctx.clip(geometry(target));
        }
        draw(el);ctx.restore();
      }else if(['path','circle','ellipse','rect'].includes(tag)){
        const d=geometry(el),fill=el.getAttribute('fill'),stroke=el.getAttribute('stroke'),f=channel(fill),s=channel(stroke);
        const w=Number(el.getAttribute('stroke-width')||1);
        if(f){
          const solid=/wf-(?:side|chrome|bore)|^#[1-6]/.test(fill),soft=/soft|track|wf-alert/.test(fill);
          ctx.fillStyle='rgb('+f*42+','+(soft?48:solid?184:123)+',0)';
          ctx.fill(d,el.getAttribute('fill-rule')||'nonzero');
          if(f<5)el.setAttribute('fill-opacity',mini?'.42':soft?'.45':solid?'.19':'.24');
          else if(fill==='url(#wf-glass)')el.setAttribute('fill-opacity','.37');
        }
        if(s&&w>0){
          ctx.strokeStyle='rgb('+s*42+',0,255)';
          ctx.lineWidth=Math.max(1.3,w);
          const dash=el.getAttribute('stroke-dasharray');
          ctx.setLineDash(dash&&dash!=='none'?dash.split(/[ ,]+/).map(Number):[]);
          ctx.stroke(d);
          if(s!==5&&w<=4)el.setAttribute('stroke-width',Math.max(.56,w*(dash ? .69 : .59)));
          if(w<=4)el.setAttribute('stroke-opacity',s===5?'.57':w<2?'.63':'.84');
        }
      }
    }
  };
  draw(svg);
  const pixels=ctx.getImageData(0,0,W,H).data;
  // Stable sampling keeps unchanged surfaces still as the user moves a slider.
  let seed=621;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const layers=Array.from({length:16},()=>Array(12).fill(''));
  const xMajor=chart||id==='transfer';
  const mark=(x,y,col,strength)=>{
    const sweep=xMajor?x/width:y/height*.62+x/width*.38;
    const stagger=(Math.floor(x*91+y*17)%73)/73;
    const phase=Math.min(15,Math.max(0,Math.floor(sweep*10.88+stagger*5.1)));
    layers[phase][col*3+strength]+='M'+x.toFixed(1)+' '+y.toFixed(1)+'h.01';
  };
  for(let j=1;j<height/2.13-1;j++)for(let i=1;i<width/2.46-1;i++){
    const x=(i+(j%2)*.5+random()*.15)*2.46,y=(j+random()*.15)*2.13;
    const offset=(Math.floor(y*2)*W+Math.floor(x*2))*4;
    const c=Math.round(pixels[offset]/42)-1,light=pixels[offset+1],edge=pixels[offset+2],alpha=pixels[offset+3];
    const key=random(),size=random();
    if(c<0||c>3||alpha<108)continue;
    if(edge<85&&light){
      // Follow projected machining lines, time columns, and rotating surfaces.
      let band=.5+.5*Math.cos((x*.27-y)*.59);
      if(id==='retrieval'&&x<216)band=.5+.5*Math.cos(x*.18);
      if(id==='assembly'&&n<2)band=.5+.5*Math.cos(y*.17);
      if(chart)band=.5+.5*Math.cos(x*.49);
      if(key<(light/152)*(.32+band))mark(x,y,c,size>.85?1:0);
    }
  }
  // Subpixel centroids of the visible contours give even, sharp points on curves.
  for(let y=0;y<H-4;y+=5)for(let x=0;x<W-4;x+=5){
    let u=0,v=0,m=0,tone=0;
    for(let b=0;b<5;b++)for(let a=0;a<5;a++){
      const ix=((y+b)*W+x+a)*4;
      if(pixels[ix+2]<165||pixels[ix+3]<118)continue;
      const c=Math.round(pixels[ix]/42)-1;
      if(c<0||c>3)continue;
      u+=a;v+=b;m++;tone=c;
    }
    if(m>1)mark((x+u/m+.5)/2,(y+v/m+.5)/2,tone,m>=5&&random()>.42?2:1);
  }
  const svgNS='http://www.w3.org/2000/svg';
  const sheet=document.createElementNS(svgNS,'g');
  sheet.setAttribute('class','point-sheet');
  sheet.setAttribute('fill','none');
  const inks=['var(--ink-dot)','var(--accent)','var(--wf-teal)','var(--flag)'];
  layers.forEach((paths,i)=>{
    const row=document.createElementNS(svgNS,'g');
    const shift=xMajor?[-36+i,(i%2===0?-1:1)*18]:[39*Math.sin(i*2.1),35*Math.cos(i*2.1)];
    row.style.cssText='--lag:'+i*30+'ms;--dx:'+shift[0].toFixed(1)+'px;--dy:'+shift[1]+'px';
    paths.forEach((d,j)=>{
      if(!d)return;
      const p=document.createElementNS(svgNS,'path');
      p.setAttribute('d',d);p.setAttribute('stroke',inks[Math.floor(j/3)]);
      p.setAttribute('stroke-width',(mini?[.84,1.01,1.3]:[1.12,1.38,1.87])[j%3]);
      p.setAttribute('opacity',[.58,.83,.99][j%3]);
      row.appendChild(p);
    });
    sheet.appendChild(row);
  });
  svg.insertBefore(sheet,svg.firstChild);
  svg.classList.add('plotted');
  if(!instant)svg.classList.add('assembling');
}
