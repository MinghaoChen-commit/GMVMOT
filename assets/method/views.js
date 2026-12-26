// Image geometry is indexed by the same integer frame as the R17 trajectory viewer.
function createCameraPanel(onPick) {
  const group = document.getElementById('sync-cameras');
  let idx, scene, panels, project, lastKey;
  const overlayControl=document.getElementById('show-labels');
  const light=['#57b9ff','#ff9257','#25e2c0','#da92ff','#ff78a9','#7ddf73','#ffd161','#93a1ff','#3edafa','#ff7b76','#bbdb5f','#b7a0ff','#ffb365','#68d4f2','#8595fa','#ed90ca','#f7bc78','#6de0c1','#b1a8ff','#81c8fd','#ed9a78','#c3ce7b'];
  function reset(index) {
    idx = index;
    scene = gmvmotPositions[index];
    lastKey = '';
    document.getElementById('trajectory-view').dataset.set = String(idx);
    document.getElementById('overlay-toggle').hidden = false;
    document.getElementById('view-source').textContent = idx ?
      'SynFish uses rendered images.' : '3D-ZeF uses recorded footage.';
    group.replaceChildren();
    group.style.setProperty('--cams',scene.cameras);
    panels=projections[index].map((_,c)=>{
      const el=document.createElement('div'), cv=document.createElement('canvas');
      const label=document.createElement('span'),tag=document.createElement('span');
      el.className='camera-view';label.className='camera-label';tag.className='camera-source';
      label.textContent='C'+(c+1)+(idx?'':(c?' · Front':' · Top'));
      cv.setAttribute('aria-label',label.textContent+' camera view');
      tag.textContent='RGB';
      el.append(cv,label,tag);group.append(el);
      const p={cv,tag,ctx:cv.getContext('2d'),points:[]};
      cv.onclick=e=>{
        const {left,top}=cv.getBoundingClientRect();
        let min=21,hit=0;
        for(const [id,x,y,a,b] of p.points){
          const dist=Math.min(Math.hypot(x-e.clientX+left,y-e.clientY+top),Math.hypot(a-e.clientX+left,b-e.clientY+top));
          if(dist<min){min=dist;hit=id;}
        }
        onPick(hit);
      };
      return p;
    });
    project=projections[index].map(cam=>cam.map((uv,t)=>{
      const pts=new Map(), row=scene.frames[t];
      for(let j=0;j<uv.length;j+=2)pts.set(row[2*j],[uv[j],uv[j+1]]);
      return pts;
    }));
  }
  function paint(video,t,selected,indices){
    const ratio=Math.min(2.5,window.devicePixelRatio||1);
    const available=video && video.readyState>=2 && !video.seeking;
    const failed=video && (video.error || video.dataset.failed);
    const key=[idx,t,selected,ratio,!!available,!!failed,overlayControl.checked,panels[0].cv.clientWidth,panels[0].cv.clientHeight].join('/');
    if(lastKey===key)return;
    lastKey=key;
    panels.forEach((p,c)=>{
      const {cv,ctx}=p, w=cv.clientWidth, h=cv.clientHeight;
      if(!w||!h)return;
      const pw=Math.round(w*ratio),ph=Math.round(h*ratio);
      if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;}
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.fillStyle='#0b1f2f';ctx.fillRect(0,0,w,h);
      p.points=[];
      if(!available){
        ctx.fillStyle='#bcdbe5';ctx.font='12px Segoe UI';ctx.textAlign='center';ctx.fillText(failed?'Video unavailable':'Loading…',w/2,h/2);
        delete cv.dataset.frame;
        return;
      }
      // The video stores all camera views vertically in a single decoded frame.
      const [iw,ih]=idx?[1920,1080]:[2704,1520];
      const sc=Math.min(w/iw,h/ih), dx=(w-sc*iw)/2,dy=(h-sc*ih)/2;
      const vh=video.videoHeight/panels.length;
      ctx.drawImage(video,0,c*vh,video.videoWidth,vh,dx,dy,iw*sc,ih*sc);
      cv.dataset.frame=String(t);
      if(!overlayControl.checked)return;
      ctx.save();
      ctx.beginPath();ctx.rect(dx,dy,iw*sc,ih*sc);ctx.clip();
      const points=project[c][t], compact=w<215||h<112;
      const r=compact?2.25:selected?4.5:3.35;
      ctx.lineCap=ctx.lineJoin='round';
      const tail=Math.round(scene.fps*(idx?.75:1.1));
      for(const [id] of points){
        if(selected&&id!==selected)continue;
        ctx.strokeStyle=light[indices(id)];ctx.lineWidth=selected?2.6:1.65;ctx.globalAlpha=.85;
        ctx.beginPath();
        let gap=true;
        for(let f=Math.max(0,t-tail);f<=t;f++){
          const uv=project[c][f].get(id);
          if(!uv){gap=true;continue;}
          const x=uv[0]*sc+dx, y=uv[1]*sc+dy;
          if(gap)ctx.moveTo(x,y);else ctx.lineTo(x,y);
          gap=false;
        }
        ctx.stroke();
      }
      ctx.globalAlpha=1;
      const dots=Array.from(points,([id,[u,v]])=>[id,u*sc+dx,v*sc+dy]);
      const labels=[];
      const font=compact?9:11.5;
      ctx.font='bold '+font+'px Segoe UI, Arial';ctx.textAlign='center';ctx.textBaseline='middle';
      for(const [id,x,y] of dots){
        const bright=light[indices(id)], focus=!selected||id===selected;
        ctx.globalAlpha=focus?1:.17;
        ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
        ctx.fillStyle=bright;ctx.fill();ctx.strokeStyle='#061423';ctx.lineWidth=1.45;ctx.stroke();
        const pt=[id,x,y,x,y];p.points.push(pt);
        if(!focus || (compact&&!selected))continue;
        const off=font+.8;
        for(const [a,b] of [[1,-.65],[-1,-.65],[1,.75],[-1,.75],[0,-1.12],[0,1.12]]){
          const xx=x+off*a,yy=y+off*b;
          if(xx<10||xx>w-10||yy<9||yy>h-9||(yy<28&&(xx<85||xx>w-85)))continue;
          if(labels.some(([u,v])=>Math.abs(u-xx)<17&&Math.abs(v-yy)<13))continue;
          if(!selected&&dots.some(([other,u,v])=>id!==other&&Math.hypot(u-xx,v-yy)<11))continue;
          ctx.lineWidth=3.45;ctx.strokeStyle='#051929';ctx.strokeText(id,xx,yy);
          ctx.fillStyle=bright;ctx.fillText(id,xx,yy);
          labels.push([xx,yy]);pt[3]=xx;pt[4]=yy;break;
        }
      }
      ctx.restore();
      cv.dataset.frame=String(t);
    });
  }
  return {reset, paint};
}
