// All coordinates below use the same dimensionless scale in the two views.
// The drawing is also the standalone download. No DOM state or external resources.
export function sheetSVG({design, span, limit, load, mass, deflection, ok, t, dark}) {
  const {h, b, t: flange, web} = design;
  const plate = .095;
  const overall = span + 2 * plate;
  const palette = dark
    ? ['#0d2030', '#e6f3ff', '#b3cade', '#87bdff', '#384f65', '#ffb173', '#7ce4cf', '#152e44', '#263043']
    : ['#f9fbfe', '#172a45', '#425b77', '#234f95', '#c8d5e5', '#a63812', '#0c695f', '#edf3fb', '#fff1e7'];
  const [paper, ink, muted, blue, rule, warn, pass, soft, warm] = palette;
  const over = h > limit + 1e-9;
  const number = n => String(+n.toFixed(3));
  const size = n => n.toFixed(3).replace(/0$/, '');
  const pair = (x,y) => number(x) + ' ' + number(y);
  // Match the solver readout near the upper bound so that a failed
  // constraint cannot round back to an apparently passing 100.0%.
  const percent = v => (v > 100 ? Math.max(100.1,v) : v).toFixed(1) + '%';
  const label = (x, y, value, color=ink, font=17, weight=560, anchor='middle') =>
    '<text x="'+number(x)+'" y="'+number(y)+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+font+'" font-weight="'+weight+'">'+value+'</text>';
  const line = (d, color=ink, width=1.4, dash='') =>
    '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const rect = (x, y, w, height, color, stroke='none', width=1.4) =>
    '<rect x="'+number(x)+'" y="'+number(y)+'" width="'+number(w)+'" height="'+number(height)+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const edge = (x,y,u,v) => 'M'+pair(x,y)+'L'+pair(u,v);
  const arrow = (x,y,a,b,c=blue) => {
    const corner = sign => pair(x+a*7+sign*b*2.4, y+b*7-sign*a*2.4);
    return '<path d="M'+pair(x,y)+'L'+corner(-1)+'L'+corner(1)+'Z" fill="'+c+'"/>';
  };
  function dim(x1,x2,y,base) {
    const dir = base>y ? 1 : -1;
    return line(edge(x1,y-4*dir,x1,base-3*dir)+edge(x2,y-4*dir,x2,base-3*dir),blue,.85)+
      line(edge(x1,y,x2,y),blue,1.1)+arrow(x1,y,1,0)+arrow(x2,y,-1,0);
  }
  // Intersect each hatch stroke with its face so narrow webs and end plates
  // remain legible even in a small embedded preview.
  function hatch(x,y,w,height,gap=5) {
    let d='';
    for(let i=gap/2; i<w+height; i+=gap) {
      const a=Math.max(0,i-height), b=Math.min(i,w);
      d+=edge(x+a,y+i-a,x+b,y+i-b);
    }
    return line(d,blue,.78);
  }
  const k=74, mid=179, bottom=138, cut=mid+53;
  const p=plate*k, x=mid-overall*k/2, end=mid+overall*k/2;
  const top=bottom-h*k, cap=bottom-limit*k, f=flange*k;
  const elevMid=(top+bottom)/2;
  const axis='10 4 2 4';
  const plateLeader = x+p/2;
  const cutMark = (y) => line(edge(cut-13,y,cut,y),blue,1.4)+arrow(cut,y,-1,0)+label(cut-19,y+5,'A',blue,14,650,'end');
  const elevation = dim(x+p,end-p,26,top)+label(mid,19,t('净跨 ','Span ')+size(span),blue,18,620)+
    rect(x,top,end-x,h*k,paper,ink)+
    rect(x+p,top,end-x-2*p,f,soft,ink)+rect(x+p,bottom-f,end-x-2*p,f,soft,ink)+
    [x,end-p].map(start=>rect(start,top,p,h*k,soft,ink)+hatch(start,top,p,h*k)).join('')+
    line(edge(plateLeader,elevMid+11,plateLeader+14,elevMid-3)+edge(plateLeader+14,elevMid-3,plateLeader+28,elevMid-3),blue,1.3)+
    '<circle cx="'+number(plateLeader)+'" cy="'+number(elevMid+11)+'" r="2.2" fill="'+blue+'"/>'+
    label(plateLeader+32,elevMid+2,t('端板 × 2','End plates × 2'),ink,15,570,'start')+
    line(edge(cut,top-11,cut,bottom+11),blue,1.25,axis)+cutMark(top-9)+cutMark(bottom+9)+
    dim(x,end,158,bottom)+label(mid,178,t('总长 ','Overall ')+size(overall),blue,17,600);
  const center=409, left=center-b*k/2, right=center+b*k/2, w=web*k;
  const limitLine = line(edge(left-15,cap,right+13,cap),over?warn:muted,1.3,'5 3');
  const sectionOutline = [
    [left,top],[right,top],[right,top+f],[center+w/2,top+f],
    [center+w/2,bottom-f],[right,bottom-f],[right,bottom],[left,bottom],
    [left,bottom-f],[center-w/2,bottom-f],[center-w/2,top+f],[left,top+f]
  ].map(([a,b])=>pair(a,b)).join('L');
  const vColor=over?warn:blue;
  const section = dim(left,right,26,top)+label(center,19,size(b),blue,18,620)+
    line(edge(center,top-9,center,bottom+10),muted,.85,axis)+
    '<path fill="'+soft+'" d="M'+sectionOutline+'Z"/>'+
    hatch(left,top,b*k,f)+hatch(left,bottom-f,b*k,f)+hatch(center-w/2,top+f,w,h*k-2*f)+
    line('M'+sectionOutline+'Z',ink,1.55)+limitLine+
    line(edge(right+3,top,470,top)+edge(right+3,bottom,470,bottom),vColor,.85)+
    line(edge(465,top,465,bottom),vColor,1.1)+arrow(465,top,0,1,vColor)+arrow(465,bottom,0,-1,vColor)+
    label(499,elevMid+6,size(h),vColor,18,640)+label(center,173,'A–A',ink,17,640);
  const ranges = [0,111,224,398,540];
  const row = (y,cells) => cells.map(([name,value,color],i)=>{
    const cx=(ranges[i]+ranges[i+1])/2;
    return label(cx,y+16,name,muted,14,520)+label(cx,y+38,value,color||ink,18,640);
  }).join('');
  const grid = rect(0,185,540,92,soft)+
    rect(398,231,142,46,ok?soft:warm)+
    line('M0 185H540M0 231H540M0 277H540M111 185V277M224 185V277M398 185V277',rule,1)+
    row(185,[
      [t('翼缘厚度','Flange thk.'),flange.toFixed(3)],
      [t('腹板厚度','Web thk.'),web.toFixed(3)],
      [t('端板宽 × 厚','End plate · W × T'),size(b+.1)+' × '+plate.toFixed(3)],
      [t('限高','Height limit'),size(limit),over?warn:ink]
    ])+
    row(231,[
      [t('载荷指数','Load index'),Math.round(load)],
      [t('自重 / 限值','Weight / limit'),percent(mass),mass>100?warn:ink],
      [t('挠度 / 限值','Deflection / limit'),percent(deflection),deflection>100?warn:ink],
      [t('方案校核','Design check'),ok?t('满足约束','Within limits'):t('超限预览','Over limit'),ok?pass:warn]
    ]);
  const note = t('相对量示意图 · 不用于制造','Relative units · For illustration only · Not for fabrication');
  const title=t('工字截面主视图与 A–A 剖面','I-section elevation and section A–A');
  const description = [
    t('净跨 ','Span ')+size(span), t('总长 ','Overall length ')+size(overall),
    t('截面高 × 宽 ','Depth × width ')+size(h)+' × '+size(b),
    t('限高 ','Height limit ')+size(limit), t('载荷指数 ','Load index ')+Math.round(load),
    t('自重占限值 ','Weight relative to limit ')+percent(mass),
    t('挠度占限值 ','Deflection relative to limit ')+percent(deflection),
    ok?t('满足约束','Within limits'):t('超限预览','Over limit'),note
  ].join(' · ');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 306" width="1080" height="612" style="display:block;width:100%;height:auto;max-width:100%;font-family:Inter,Arial,system-ui,sans-serif;font-variant-numeric:tabular-nums" role="img" aria-label="'+title+'">'+
    '<title>'+title+'</title><desc>'+description+'</desc>'+
    rect(0,0,540,306,paper)+elevation+section+grid+label(270,297,note,muted,14,540)+'</svg>';
}
