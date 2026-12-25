// Original isometric miniatures. Illustrative geometry, not site drawings or process data.
export function miniature(index){
  const r=x=>+x.toFixed(2), full=Math.PI*2;
  const P=(x,y,z=0)=>[r(360+(x-y)),r(247+(x+y)*.405-z)];
  let s='',add=x=>s+=x;
  const group=(transform='',extra='')=>add('<g transform="'+transform+'" '+extra+'>'),end=()=>add('</g>');
  const loop=(n,fn)=>{for(let i=0;i<n;i++)fn(i)};
  const aqua='#55f4d8',ink='#0b2434',sun='#ffa758',cream='#ffefc9',ice='#d4f9fb',ocean='#4baab8';
  const dark=['#3b687b','#274557','#112c40'],sea=['#7de7db','#36a4a6','#167382'],steel=['#e4f6ee','#97bdc8','#557e94'],glow=['#ffda88','#f68b38','#ae4c2a'],mist=['#82b3c2','#4a8197','#204557'];
  const line=(points,c=ice,w=1,a=1,extra='')=>add('<polyline points="'+points.join(' ')+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" opacity="'+a+'" '+extra+'/>');
  const ray=(points,c,w,a,e)=>line(points.map(p=>P(...p)),c,w,a,e);
  const path=(d,c,w=1,fill='none',a=1,extra='')=>add('<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'" '+extra+'/>');
  const face=(p,c,stroke='#b8ebf054',w=.75,a=1)=>add('<polygon points="'+p.map(q=>P(...q)).join(' ')+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'" opacity="'+a+'"/>');
  const ellipse=(x,y,rx,ry,f,c='none',w=1,a=1)=>add('<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'"/>');
  const circle=(x,y,r,c,stroke,w,a)=>ellipse(x,y,r,r,c,stroke,w,a);
  const rect=(x,y,w,h,f,b='none',rx=0,sw=1)=>add('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+b+'" stroke-width="'+sw+'"/>');
  const box=(x,y,z,w,d,h,col=steel,edge='#ceffff50')=>{
    const x1=x+w,y1=y+d,t=z+h,A=[x,y1,t],B=[x1,y1,t],C=[x1,y,t];
    face([[x,y1,z],[x1,y1,z],B,A],col[1],edge);
    face([[x1,y1,z],[x1,y,z],C,B],col[2],edge);
    face([[x,y,t],C,B,A],col[0],edge);
  };
  const drum=(x,y,z,R,h,mat='metal',top=steel[0])=>{
    const [cx,b]=P(x,y,z),a=b-h,H=r(R*.405);
    path('M'+(cx-R)+' '+a+'v'+h+'a'+R+' '+H+' 0 0 0 '+2*R+' 0v-'+h+'Z','#d7fbff55',.8,'url(#min-'+mat+')');
    ellipse(cx,a,R,H,top,'#e2ffffaa',.95);
  };
  const led=(x,y,c=aqua,r=3)=>{
    circle(x,y,r*4,c,'none',0,.095);
    circle(x,y,r*2,c,'none',0,.2);
    circle(x,y,r,c,ice,.6);
  };
  const flow=(pp,c=aqua,width=2)=>{
    line(pp,ink,width+4,.75);line(pp,c,width,.65);line(pp,'#fff8dd',width+.4,1,'stroke-dasharray="12 70" class="tracer"');
  };
  const wire=(points,c,w)=>flow(points.map(p=>P(...p)),c,w);
  const tube=(pts,w=8,c='#7daabc')=>{
    ray(pts,ink,w+3,.8);ray(pts,c,w);ray(pts.map(([x,y,z])=>[x,y,z+w*.24]),ice,w*.26,.85);
  };
  const gradient=(id,colors,v=false)=>'<linearGradient id="min-'+id+'" x2="'+(v?.21:1)+'" y2="'+(v?1:0)+'">'+colors.map((c,i)=>'<stop offset="'+r(i/(colors.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 442" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><defs>'+
    gradient('metal',['#406578','#adcdd1','#ecf9ef','#8cb7c4','#315a73','#254356'])+
    gradient('burn',['#ae4f28','#ffa24d','#ffd68d','#e97228','#a33925'])+
    gradient('black',['#163545','#335d6d','#123444','#091e31'])+
    gradient('pane',['#255364','#102d40','#0c2030'],true)+
    gradient('tile',['#345767','#264757','#193143'],true)+
    gradient('glass',['#2cacc0','#167991','#09293e'],true)+
    gradient('water',['#0c4259','#1490a3','#3edccc'],true)+
    gradient('amber',['#ffda8a','#ff983d','#d85022'],true)+
    gradient('light',['#fafbed','#b1d8d8','#73a4b7'],true)+
    '<radialGradient id="min-fade"><stop stop-color="white"/><stop offset=".54" stop-color="white" stop-opacity=".86"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="min-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="442"><rect width="720" height="442" fill="url(#min-fade)"/></mask><radialGradient id="min-shadow"><stop stop-color="#020d16" stop-opacity=".62"/><stop offset="1" stop-color="#020d16" stop-opacity="0"/></radialGradient></defs>');
  // Engraved plinth and engineering grid
  group('','opacity=".35" mask="url(#min-grid)"');
  loop(29,i=>{const v=i*32-448;ray([[-500,v,0],[500,v,0]],'#5395a3',.7);ray([[v,-500,0],[v,500,0]],'#5395a3',.7)});
  end();
  for(const x of [-1,1])for(const y of [-1,1]){
    const [a,b]=P(206*x,123*y,0);
    path('M'+(a-4)+' '+b+'h8m-4 -4v8','#97c6cd',1,'none',.65);
  }
  group('translate(0 9)','class="drawing-model"');
  ellipse(360,293,328,131,'url(#min-shadow)');
  box(-178,-124,-21,356,248,12,dark,'#51899c');
  box(-180,-126,-9,360,252,9,['url(#min-tile)','#3e687a','#233f50'],'#73aaba');
  loop(9,i=>ray([[-180+i*45,-126,0],[-180+i*45,126,0]],'#94bdc4',.85,.24));
  loop(7,i=>ray([[-180,-126+42*i,0],[180,-126+42*i,0]],'#94bdc4',.85,.24));
  ray([[-173,-119,1],[173,-119,1],[173,119,1],[-173,119,1],[-173,-119,1]],'#7da2ad',1,.7);
  loop(9,i=>ray([[-162+i*9,126,-4],[-159+i*9,126,-4]],sun,2));
  loop(7,i=>ray([[180,-108+i*9,-5],[180,-105+i*9,-5]],aqua,2));
  // A screen oriented along one of the two vertical planes
  const panel=(x,y,w,h,side=-1,theme='url(#min-pane)')=>{
    group('matrix(1 '+(.405*side)+' 0 1 '+x+' '+y+')');
    rect(-4,4,w+5,h+3,ink,'#6692a2',6);
    rect(0,0,w,h,theme,'#abefea',5,1.6);
    line([[0,15],[w,15]],'#87ced5',.9,.52);
    loop(3,i=>circle(10+i*7,8,1.7,[sun,aqua,'#b2d6df'][i]));
  };
  const rack=(x,y,n=6,accent=aqua)=>{
    const H=14*n+12;
    box(x-3,y-3,0,52,55,6,dark);
    box(x,y,6,46,49,H,mist);
    box(x+2,y+48,10,42,2,H-8,dark);
    loop(n,i=>{let z=15+i*14;box(x+4,y+50,z,38,2,10,dark);ray([[x+8,y+52,z+5],[x+26,y+52,z+5]],'#6b99a5',2);ray([[x+34,y+52,z+5],[x+38,y+52,z+5]],i%3===1?sun:accent,2.5)});
    loop(5,i=>ray([[x+9,y+10+5*i,H+6],[x+34,y+10+5*i,H+6]],ink,1.6,.8));
    ray([[x+46,y+8,14],[x+46,y+8,H]],accent,1.7);
  };
  const motor=(x,y,rad)=>{
    for(const [k,c] of [[1,ink],[.87,'url(#min-metal)'],[.75,'#385768'],[.59,ink],[.4,'url(#min-light)'],[.21,'#2a4f5a']])circle(x,y,k*rad,c);
    loop(6,i=>circle(r(x+.68*rad*Math.cos(i*full/6)),r(y+.68*rad*Math.sin(i*full/6)),1.25,ice));
  };
  const arm=(x,y,k=1)=>{
    group('translate('+x+' '+y+') scale('+k+')');
    path('M-20 -29Q-81 -155 -53 -184Q-39 -211 12 -194L96 -160Q123 -151 131 -113',ink,10);
    path('M-20 -29Q-81 -155 -53 -184Q-39 -211 12 -194L96 -160Q123 -151 131 -113','#75a9b2',2);
    path('M-29 0L-30 -29Q0 -46 32 -29L31 0Q0 19 -29 0Z',ink,2,'url(#min-burn)');
    ellipse(0,-28,31,11,'#eb843c',cream);
    const link=(a,b,c,d,w)=>{
      for(const [off,W,C] of [[-4,w+9,ink],[-5,w+4,'#a14424'],[0,w,'url(#min-amber)'],[4,w*.54,'#ffb55b'],[6,3,cream]])line([[a+off,b],[c+off,d]],C,r(W));
    };
    link(0,-42,-41,-161,38);link(-41,-161,83,-140,32);
    line([[-13,-72],[-33,-135]],'#c95627',7);
    line([[-10,-72],[-30,-135]],'#f9af63',2);
    group('','class="actuator"');link(83,-140,117,-91,22);motor(117,-91,17);
    rect(106,-80,22,19,'url(#min-metal)',ink,2);
    path('M106 -65l-9 9v15l5 5m26 -29 9 9v15l-5 5',ink,9);
    path('M106 -65l-9 9v15l5 5m26 -29 9 9v15l-5 5',ice,4);
    led(117,-66,sun,2.8);end();
    motor(0,-42,27);motor(-41,-161,26);motor(83,-140,22);
    line([[-11,-156],[48,-146]],'#a54b2e',7);line([[-13,-160],[47,-150]],cream,2);
    end();
  };

  if(index===0){
    // Engineering workbench: attached evidence, tool calls and an approved change.
    rack(-156,-106,3);
    ellipse(208,242,79,31,'url(#min-shadow)');ellipse(351,289,177,47,'url(#min-shadow)');
    wire([[-106,-33,2],[0,-33,2],[0,-96,2],[109,-96,2],[109,-40,2]],aqua,3);
    // Bridge supports and rail in the distance
    for(const x of [-160,-89]){
      box(x,14,0,10,10,123,mist);
      box(x-4,10,0,18,18,9,steel);
    }
    box(-160,13,122,154,13,10,steel);
    loop(7,i=>ray([[-160+i*20,26,122],[-150+i*20,26,102],[-140+i*20,26,122]],'#afcfcc',2.8));
    ray([[-160,26,102],[-20,26,102]],steel[0],2);
    for(const x of [33,117])box(x,-94,1,11,15,67,mist);
    panel(392,126,205,143,-1);
    // Document outline / two streamed operations / comparison view
    rect(11,27,51,66,'#7098a3','#b7dfde',2);rect(17,32,51,66,'#d6f2ec',ice,2);
    loop(5,i=>rect(24,42+8*i,[32,26,36,19,29][i],3,'#397582'));
    rect(23,80,36,9,'#eda459');
    line([[79,26],[79,132]],'#72c6cb',1,.4);
    loop(3,i=>{
      let y=35+30*i;
      if(i<2)line([[96,y],[96,y+26]],ocean,1.5);
      circle(96,y,6,ink,i===2?sun:aqua,1.6);
      if(i<2)path('M93 '+y+'l2 2 4 -5',aqua,1.6);else led(96,y,sun,2.5);
      rect(111,y-4,[72,51,62][i],4,ice,'none',2);
      rect(111,y+5,74,2,'#42637a');rect(111,y+5,[70,63,35][i],2,i===2?sun:aqua);
    });
    rect(91,116,99,14,'#285661',ocean,2);path('M101 123h40m9 0h25',aqua,3);
    rect(17,110,51,18,'#244453','#65999e',2);
    flow([[22,120],[31,117],[38,124],[54,114],[64,120]],sun,1.8);end();
    // Assembly line and the parts under review
    for(const x of [-55,37,143])for(const y of [22,68])box(x,y,1,11,10,26,mist);
    box(-63,15,24,227,68,11,dark);
    loop(20,i=>{let x=-56+i*11;ray([[x,20,37],[x,79,37]],'#061c2a',8);ray([[x,20,38],[x,79,38]],'#8eb4bc',5.8);ray([[x,20,40],[x,79,40]],ice,1.5)});
    box(-66,78,31,234,6,12,steel);
    wire([[-61,85,36],[166,85,36]],sun,2);
    for(const [x,pal] of [[-31,glow],[51,steel],[121,sea]]){
      box(x-6,24,41,38,43,6,dark);drum(x+13,46,47,18,17,pal===glow?'burn':'metal',pal[0]);drum(x+13,46,64,10,4,'black',ink);
    }
    drum(-103,54,0,57,14,'black',steel[1]);drum(-103,54,14,44,11,'metal');drum(-103,54,25,37,10,'black',ink);
    arm(...P(-103,54,35),.83);
    wire([[-80,89,2],[-80,108,2],[95,108,2],[95,83,2]],aqua);
    led(...P(95,108,2),aqua);
  }else if(index===1){
    // From engineering drawings to one source-linked part.
    const sheet=(x,y,w)=>{
      panel(x,y,w,149,1,'url(#min-light)');
      for(let j=0;j<4;j++)line([[16,25+8*j],[w*.41+13*(j%2),25+8*j]],'#346175',3.8);
      for(let j=0;j<6;j++)line([[16,78+9*j],[w-15-13*(j%3),78+9*j]],'#578493',3.1);
      rect(w-72,25,55,36,'none','#4a7382',1);
      path('M'+(w-63)+' 49l16 -13 6 7 12 -8','#086279',2);
      rect(12,72,w-36,20,'#ffa75068','#c96c1c',1,1.2);end();
    };
    box(-161,-56,0,153,108,8,mist);
    sheet(209,39,154);sheet(176,58,154);sheet(142,79,154);
    group('translate(0 0)','class="scanner"');line([[132,130],[310,202]],aqua,9,.18);line([[132,130],[310,202]],aqua,2.5);end();
    for(const [z,R,mat,col] of [[4,89,'black',mist[0]],[19,74,'metal',steel[0]],[53,52,'black',sea[1]],[87,46,'metal',steel[0]],[121,67,'burn',glow[0]],[165,54,'metal',steel[0]]]){
      drum(89,-44,z,R,14,mat,col);drum(89,-44,z+14,R*.54,3,'black',ink);
      loop(8,i=>{let a=i*full/8;ellipse(r(493+R*.79*Math.cos(a)),r(248-z+R*.32*Math.sin(a)),4,1.9,ink,'#eef7e9')});
    }
    ray([[89,-44,16],[89,-44,210]],aqua,1.5,.73,'stroke-dasharray="4 5"');
    flow([[263,193],[325,219],[401,188],[401,145],[434,131]],sun,3);
    led(263,193,sun,5);led(434,131,sun,5);
    box(-60,67,0,172,33,7,dark);loop(7,i=>box(-52+i*23,73,7,17,20,5,i===4?glow:mist));
  }else if(index===2){
    // Circular reservoirs and a rolling forecast ribbon.
    for(const x of [-156,-128,-100]){drum(x,-72,0,20,64,'metal');drum(x,-72,60,21,6,'burn',steel[0]);drum(x,-72,66,7,5,'black',ocean)}
    for(const x of [-88,51])box(x,-94,0,7,10,61,mist);
    panel(333,140,210,84,-1);
    loop(4,i=>line([[9,24+i*16],[202,24+i*16]],'#86d4e8',.8,.2));
    const wave=i=>[10+4*i,r(51+13*Math.sin(i/3)+9*Math.sin(i/1.8)+5*Math.cos(i/1.4))];
    const pts=Array.from({length:48},(_,i)=>wave(i));const prev=pts.slice(0,31),next=pts.slice(30);
    path('M'+next.map(([x,y],j)=>x+' '+(y-j*.9)).join('L')+'L'+next.map(([x,y],j)=>x+' '+(y+j*.9)).reverse().join('L')+'Z','none',0,sun,.23);
    line([[130,19],[130,79]],cream,1,.7,'stroke-dasharray="3 3"');line(prev,aqua,2.5);line(next,sun,2.6,1,'stroke-dasharray="6 4"');led(...wave(30),sun);end();
    
    tube([[-127,-73,40],[-127,-22,40],[-68,-22,40],[-68,-22,16]]);
    tube([[-144,67,13],[-144,110,13],[113,110,13],[113,50,13]],10);
    for(const [x,y,R] of [[60,-33,69],[-74,49,95],[103,57,83]]){
      const [u,v]=P(x,y,45);
      ellipse(u+2,v+46,R*1.35,R*.57,'url(#min-shadow)');drum(x,y,0,R+4,9,'black',ink);
      drum(x,y,7,R,35,'metal',steel[0]);drum(x,y,38,R+1,7,'black',ice);
      ellipse(u,v,R-6,(R-6)*.405,'url(#min-water)',ink,2);
      loop(16,i=>{let j=i*full/16;line([[r(u+(R-3)*Math.cos(j)),r(v+(R-3)*.405*Math.sin(j))],[r(u+(R+1)*Math.cos(j)),r(v+(R+1)*.405*Math.sin(j))]],ink,.95,.8)});
      for(const m of [.34,.6,.83])ellipse(u,v,r(R*m),r(R*.405*m),'none',ice,1,.53);
      group('translate('+u+' '+v+') scale(1 .405)');
      group('','class="sweep"');
      line([[-R,0],[R,0]],ink,13);line([[-R,0],[R,0]],sun,7);
      for(const pos of [-R+4,R-4])rect(pos-3,-9,7,18,cream);end();end();
      drum(x,y,45,12,12,'metal',cream);led(u,v-14,sun);
    }
  }else if(index===3){
    // Three linked control loops, measured and alternative paths.
    for(const [x,y,H] of [[-136,-68,91],[-72,-60,107],[-10,-57,94]]){
      drum(x,y,0,36,12,'black');drum(x,y,12,32,H,'metal');
      for(const z of [18,H-14]){
        const [X,Y]=P(x,y,z);
        path('M'+(X-32)+' '+Y+'a32 13 0 0 0 64 0',ink,5);
        path('M'+(X-32)+' '+(Y-3)+'a32 13 0 0 0 64 0',ice,1.5);
      }
      drum(x,y,H+12,16,9,'metal');drum(x,y,H+21,10,7,'burn',cream);
      ray([[x,y+32,32],[x,y+32,H-20]],ink,6);ray([[x,y+32,33],[x,y+32,H-30]],aqua,3);
      tube([[x,y+28,24],[x,11,24],[x,11,12]],7);
    }
    for(let i=0;i<3;i++){
      let y=-83+70*i;
      box(68,y,0,69,48,6,dark);
      box(74,y+7,6,54,36,28,i===1?glow:steel);
      loop(7,k=>ray([[80+6*k,y+10,35],[80+6*k,y+38,35]],ink,2));
      motor(...P(102,y+43,21),16);
    }
    tube([[-136,11,14],[28,11,14],[28,-60,14],[75,-60,14]],11);
    tube([[28,11,14],[28,80,14],[74,80,14]],11);tube([[28,11,14],[74,11,14]],11);
    wire([[-136,11,20],[28,11,20],[28,-60,20],[75,-60,20]],aqua,2.6);
    wire([[28,11,20],[28,80,20],[74,80,20]],aqua,2.6);
    wire([[28,11,20],[74,11,20]],sun,2.6);
    drum(28,11,14,15,15,'burn');led(...P(28,11,32),sun,4);
    panel(124,186,132,94,1);
    loop(3,i=>{const v=32+i*22;line([[16,v],[117,v]],ocean,3);line([[16,v],[51+23*i,v]],i===1?sun:aqua,4);circle(51+23*i,v,6,ice,ink,2)});end();

  }else if(index===4){
    // Keyframe sampling and semantic alignment.
    const frame=(x,y,m)=>{
      panel(x,y,149,113,1);
      rect(10,24,129,78,'url(#min-glass)',ocean,2);
      path('M10 90Q58 32 119 72L139 79V101H10Z','#acede4',1,'#67c6c6',.7);
      path('M10 98Q25 55 71 49Q104 43 139 53V24H10Z',aqua,1,'#276876',.74);
      const x0=50+m*10;
      line([[12,25],[x0-8,59]],ink,12);line([[12,25],[x0-8,59]],ice,6);
      line([[136,27],[x0+15,69]],ink,13);line([[136,27],[x0+15,69]],steel[0],7);
      line([[x0+16,67],[x0+10,74],[x0+2,74]],ice,3);
      if(m===2){rect(43,45,55,44,'none',sun,2,2.6);led(72,69,cream,3)}
      end();
    };
    frame(224,47,0);frame(175,86,1);frame(126,125,2);
    for(let i=0;i<3;i++){
      const x=442,y=116+i*60;
      group('matrix(1 -.405 0 1 '+x+' '+y+')');
      rect(0,0,144,48,i===1?'#236360':'url(#min-pane)',i===1?sun:ocean,5,2);
      rect(10,12,24,24,i===1?sun:'#78b2c2','none',3);
      loop(3,j=>rect(44,13+j*9,[85,74,50][j],3,j?steel[1]:ice,'none',2));end();
      let c=i===1?sun:ocean;
      path('M275 239C330 263 373 '+(y-2)+' 442 '+(y+24),c,i===1?3:1.6);
    }
    path('M275 239C330 263 373 174 442 200',cream,3,'none',1,'stroke-dasharray="9 73" class="tracer"');led(442,200,sun,5);
    loop(21,i=>{let x=1+i*7;box(x,49,0,4,33,7+Math.round(26*Math.sin(i*.6)**2),i===10?glow:sea)});
  }else if(index===5){
    // Exploded compute module with progressively narrower layers.
    for(const x of [-121,119])for(const y of [-87,86]){drum(x,y,3,6,18,'metal');ray([[x,y,22],[x,y,143]],ice,1,.5,'stroke-dasharray="3 5"')}
    box(-136,-97,0,272,194,6,sea);
    loop(15,i=>{let x=-112+i*16;ray([[x,96,7],[x,74,7],[x*.65,54,7],[x*.65,28,7]],cream,1.6);ellipse(...P(x,88,7),3,1.6,sun)});
    for(const k of [-1,1])loop(6,i=>box(k*108-10,-68+i*25,7,20,16,7,dark));
    for(const [k,z] of [16,57,99,147].entries()){
      const x=90-k*13,y=67-k*9;
      if(k===3)group('','class="chip-lift"');
      box(-x,-y,z,x*2,y*2,9,k===3?glow:dark);
      loop(12,i=>box(-x+4+i*(2*x-12)/12,y,z+1,5,7,3,glow));
      loop(8,i=>box(x,-y+4+i*(2*y-8)/8,z+1,7,5,3,glow));
      const N=6-k;
      loop(N,i=>loop(N,j=>box(-x+5+(2*x-10)*i/N,-y+5+(2*y-10)*j/N,z+10,(2*x-10)/N-3,(2*y-10)/N-3,4,k===3?steel:(i+j+k)%3?mist:sea)));
      if(k===3)end();
      if(k<3)for(const a of [-1,1])for(const b of [-1,1])wire([[a*(x-19),b*(y-16),z+16],[a*(x-19),b*(y-16),z+42]],k===2?sun:aqua,1.75);
    }
    for(const x of [-157,139])loop(4,i=>box(x,-37+i*22,4,17,13,9,mist));
  }else if(index===6){
    // Edge nodes, a local processing tier and an operator's display.
    for(let i=0;i<4;i++){
      const x=-155+i*61;
      rack(x,-83,7+i%2,i===2?sun:aqua);
      wire([[x+24,-26,2],[x+24,-4+i*11,2],[111,-4+i*11,2],[111,65,2]],i===2?sun:aqua,2.3);
    }
    rack(92,-100,9);
    for(const x of [-92,-5])box(x,67,0,10,38,35,mist);
    box(-125,50,36,157,68,8,steel);box(-89,67,45,73,15,4,dark);
    panel(168,155,128,84,1);
    loop(4,i=>{circle(13,28+14*i,2.7,i===1?sun:aqua);line([[23,28+14*i],[42+i*8,28+14*i]],ice,3);line([[77,28+14*i],[116,28+14*i]],ocean,4);line([[77,28+14*i],[86+i*9,28+14*i]],i===1?sun:aqua,4)});end();
    box(-40,91,45,52,19,3,dark);loop(4,i=>ray([[-36,94+3*i,48],[8,94+3*i,48]],steel[1],1));
    box(69,54,0,70,45,24,dark);box(67,52,24,74,49,5,steel);
    loop(6,i=>led(...P(79+i*10,99,13),i===2?sun:aqua,2));
  }else{
    // Layered plant viewer. Structural ribs become a wireframe at the section cut.
    for(const y of [-100,-85])tube([[-150,y,11],[137,y,11],[137,92,11]],6);
    for(const x of [-112,-40,33]){
      drum(x,-51,0,35,13,'black');drum(x,-51,13,32,52,'metal');drum(x,-51,65,34,7,'burn',steel[0]);drum(x,-51,72,14,9,'black');
      tube([[x,-51,80],[x,-51,96],[x,26,96],[x,26,10]],6);
    }
    for(const y of [-87,78]){
      for(let i=0;i<5;i++){
        let x=-145+71*i;
        if(i<3){box(x,y,0,7,6,129,mist);box(x-4,y-4,0,15,14,6,steel)}
        else ray([[x,y,0],[x,y,129]],aqua,1.65);
        if(i!==4)ray([[x,y,127],[x+71,y,127]],i<2?steel[0]:aqua,i<2?6:1.6);
        ray([[x,y,120],[x,y,130],[x,0,161],[x,y===78?-87:78,130]],i<3?ice:aqua,i<3?3.5:1.6,.91);
        if(i<3)ray([[x,-87,129],[x,78,129]],ice,2.5);
      }
    }
    for(const y of [-87,0,78])ray([[-145,y,y?130:161],[139,y,y?130:161]],aqua,1.75);
    for(const y of [-87,78])face([[-145,y,130],[-74,y,130],[-74,0,161],[-145,0,161]],'#83bdca',ice,1,.68);
    for(const x of [75,132])for(const y of [-58,0,58]){const [a,b]=P(x,y,10);ellipse(a,b,25,10,'none',aqua);ellipse(a,b-41,25,10,'none',aqua);for(const side of [-25,25])line([[a+side,b],[a+side,b-41]],aqua,1)}
    group('','class="section-plane"');
    face([[10,-108,0],[10,106,0],[10,106,166],[10,-108,166]],'#ffaa55',sun,1,.2);
    ray([[10,-108,0],[10,-108,166],[10,106,166],[10,106,0]],sun,2.4);
    led(...P(10,106,166),sun,4);end();
    wire([[-148,104,3],[145,104,3],[145,-95,3]],aqua,2.5);
  }
  end();add('</svg>');return s;
}
