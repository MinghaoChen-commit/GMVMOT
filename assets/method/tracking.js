// One viewer per result. Only fetch GMVMOT tracks and RGB when a reader
// approaches this part of Method, including via its direct URL.
let gmvmotRequest;
async function prepareViewer(viewer) {
  const id = viewer.dataset.ours;
  const message = viewer.querySelector('.track-problem');
  viewer.setAttribute('aria-busy', 'true');
  viewer.inert = true;
  message.replaceChildren();
  let scene, coordinates;
  if (id) {
    try {
      if (!gmvmotRequest) {
        gmvmotRequest = fetch('assets/method/gmvmot-val.json?v=gm3d1').then(response => {
          if (!response.ok) throw new Error('GMVMOT data unavailable');
          return response.json();
        });
      }
      scene = (await gmvmotRequest)[id];
      coordinates = scene.uv;
    } catch {
      gmvmotRequest = null;
      viewer.inert = false;
      viewer.removeAttribute('aria-busy');
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Retry';
      retry.onclick = () => prepareViewer(viewer);
      message.append('Tracking data unavailable.',retry);
      return;
    }
  } else {
    const index = Number(viewer.dataset.sceneIndex);
    scene = gmvmotPositions[index];
    coordinates = projections[index];
  }
  viewer.inert = false;
  viewer.removeAttribute('aria-busy');
  startTrajectoryViewer(viewer, scene, coordinates);
}
const nearbyTrackers = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    nearbyTrackers.unobserve(entry.target);
    prepareViewer(entry.target);
  }
}, {rootMargin:'650px 0px'});
document.querySelectorAll('.trajectory-view').forEach(viewer => {
  viewer.append(document.getElementById('trajectory-player').content.cloneNode(true));
  viewer.inert = true;
  viewer.setAttribute('aria-busy','true');
  nearbyTrackers.observe(viewer);
});

function startTrajectoryViewer(viewer, scene, coordinates) {
  const method = document.getElementById('method');
  const ours = Boolean(viewer.dataset.ours);
  const traffic = scene.sequence === 'S0053';
  const $ = name => viewer.querySelector('.' + name);
  const canvas = $('track-space');
  const ctx = canvas.getContext('2d');
  const seek = $('track-seek'), picker = $('track-id'), play = $('track-play');
  const views = [...viewer.querySelectorAll('[data-view]')];
  const colors = [
    '#1474cc', '#df6022', '#009784', '#9c4ac7', '#cc366b', '#228930', '#c28b09', '#4453c5',
    '#069dc3', '#d94339', '#6e8c19', '#7955dc', '#ae550e', '#038fba', '#3443a2', '#b34c90',
    '#c27522', '#0d8372', '#6f65b9', '#277eae', '#a9573d', '#657820'
  ];
  for (let i=colors.length; i<60; i++) colors.push('hsl('+Math.round(i*137.508%360)+' 69% 39%)');
  const halfPi = Math.PI / 2;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const tracks = new Map(), stop = scene.frames.length;
  let bounds, frame = 0, selected = 0, yaw, pitch, width, height;
  let targets = [], drag = null, running = false, video, poster, pending;
  const color = id => tracks.get(id).color;
  const visible = id => !selected || selected === id;
  // ZeF's positive z axis points down from the water surface. Keep native values on the ticks.
  const up = () => scene.sequence==='08' ? -1 : 1;
  const floorZ = () => bounds[2][up()<0?1:0];
  const speed = $('track-speed');
  const cameras = createCameraPanel($('sync-cameras'), scene, coordinates, choose);

  // The cameras in one clip share a timestamp. Each viewer owns its own clock.
  function attachVideo() {
    if (method.hidden || (video && !video.error)) return;
    const name = scene.stream || (scene.sequence === '08' ? 'zef-08' : 'synfish-test4');
    const cover = new Image();
    cover.onload = () => {
      if (poster === cover && frame === 0 && video.readyState < 2) draw();
    };
    cover.src = 'assets/posters/' + name + '-frame0.webp?v=clips1';
    const clip = document.createElement('video');
    clip.muted = true;
    clip.playsInline = true;
    clip.loop = true;
    clip.preload = 'auto';
    clip.onloadedmetadata = () => {
      if (clip !== video) return;
      if (frame > 0) clip.currentTime = (frame + .25) / scene.fps;
      clip.playbackRate = Number(speed.value);
    };
    clip.onseeked = clip.onloadeddata = () => {
      if (clip !== video || clip.seeking || clip.readyState < 2) return;
      frame = clamp(Math.floor(clip.currentTime * scene.fps), 0, stop-1);
      draw();
    };
    clip.onerror = () => {
      if (clip !== video) return;
      playback(false);
      $('track-problem').textContent = 'Camera video unavailable. Press play to retry.';
      draw();
    };
    video = clip;
    poster = cover;
    $('track-problem').textContent = '';
    clip.src = 'assets/method/' + name + '-views.mp4?v=clips1';
    draw();
  }
  function seekFrame(t) {
    playback(false);
    frame = clamp(t, 0, stop-1);
    if (video && video.readyState >= 1 && (frame || video.currentTime > 0)) {
      video.currentTime = frame ? (frame + .25) / scene.fps : 0;
    }
    draw();
  }
  function choose(id) {
    selected=selected===id?0:id;
    picker.value=String(selected);
    draw();
  }
  function initTracks() {
    $('scene-info').textContent = (ours ? '' : 'Sequence ') + scene.sequence + ' · Frames ' +
      scene.startFrame + '–' + (scene.startFrame + stop - 1);
    bounds = Array.from({length: 3}, () => [Infinity, -Infinity]);
    // Sparse arrays preserve dropped predictions. Never interpolate a missing frame.
    scene.frames.forEach((row, t) => {
      for (let i = 0; i < row.length; i += 4) {
        const id = row[i], point = row.slice(i+1, i+4);
        if (!tracks.has(id)) tracks.set(id, {color: colors[tracks.size % colors.length], palette: tracks.size % colors.length, points: []});
        tracks.get(id).points[t] = point;
        point.forEach((v,j) => {
          bounds[j][0] = Math.min(bounds[j][0], v);
          bounds[j][1] = Math.max(bounds[j][1], v);
        });
      }
    });
    if (ours) {
      // Preserve the XYZ scale even in small scenes with sub-metre motion.
      const pad = Math.max(...bounds.map(([a,b]) => b-a)) * .035;
      bounds = bounds.map(([lo,hi]) => [lo-pad,hi+pad]);
    } else {
      bounds = bounds.map(([lo,hi]) => [Math.floor(lo),Math.ceil(hi)]);
    }
    picker.replaceChildren(new Option('All IDs', '0'));
    for (const id of [...tracks.keys()].sort((a,b) => a-b)) picker.add(new Option('ID ' + id, id));
    seek.max = stop-1;
    attachVideo();
    orient('3d');
    resize();
  }

  function orient(preset) {
    yaw = preset === '3d' ? (scene.yaw ?? (scene.sequence === '08' ? .62 : .93)) : 0;
    pitch = preset === 'top' ? halfPi : preset === 'side' ? 0 : (scene.pitch ?? .41);
    for (const btn of views) btn.setAttribute('aria-pressed', String(btn.dataset.view === preset));
    draw();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    draw();
  }

  function camera() {
    const [dx,dy,dz] = bounds.map(([a,b]) => b-a);
    const [cx,cy,cz] = bounds.map(([a,b]) => (a+b)/2);
    const c = Math.cos(yaw), s = Math.sin(yaw), u = Math.cos(pitch), v = Math.sin(pitch);
    const sx = dx*Math.abs(c) + dy*Math.abs(s);
    const sy = (dx*Math.abs(s) + dy*Math.abs(c))*v + dz*u;
    const top = $('trajectory-inspector').offsetHeight;
    const pad = width < 240 ? 18 : width < 530 || height < 300 ? (ours ? 23 : 28) : 43;
    const scale = Math.max(.001, Math.min((width-2*pad)/sx, (height-top-pad-12)/sy));
    return ([x,y,z]) => {
      const a = x-cx, b = y-cy, h = (z-cz)*up(), d = (b*c - a*s)*up();
      return [width/2 + scale*(a*c+b*s), (height+top-pad+12)/2 - scale*(d*v+h*u), h*v-d*u];
    };
  }
  function path(points, stroke, lineWidth, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i=1; i<points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (fill) { ctx.closePath(); ctx.fillStyle=fill; ctx.fill(); }
    ctx.lineWidth=lineWidth;
    ctx.strokeStyle=stroke;
    ctx.stroke();
  }
  function dot(x,y,r,fill) {
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle=fill; ctx.fill();
  }
  function grid(project) {
    const [[x0,x1],[y0,y1],[z0,z1]] = bounds;
    const xf = Math.sin(yaw)*up() >= 0 ? x1 : x0, xb = xf===x1 ? x0 : x1;
    const yf = Math.cos(yaw)*up() >= 0 ? y0 : y1, yb = yf===y0 ? y1 : y0;
    let step = width < 560 ? 10 : 5;
    if (ours) {
      const extent = Math.max(...bounds.map(([a,b]) => b-a));
      const unit = 10 ** Math.floor(Math.log10(extent/5));
      step = unit * [1,2,2.5,5,10].find(v => v*unit >= extent/6);
    }
    function plane(i,j,k,fixed,fill) {
      const a = bounds[i], b = bounds[j];
      function position(x,y) {
        const p = [];
        p[i]=x; p[j]=y; p[k]=fixed;
        return project(p);
      }
      path([position(a[0],b[0]),position(a[1],b[0]),position(a[1],b[1]),position(a[0],b[1])], '#c3d4e3', 1.15, fill);
      for (let x = Math.floor(a[0]/step+1)*step; x<a[1]; x+=step)
        path([position(x,b[0]),position(x,b[1])], '#d6e2ec', .95);
      for (let y = Math.floor(b[0]/step+1)*step; y<b[1]; y+=step)
        path([position(a[0],y),position(a[1],y)], '#d6e2ec', .95);
    }
    if (Math.abs(Math.sin(yaw)*Math.cos(pitch))>.006) plane(1,2,0,xb,'#f1f6fb');
    if (Math.abs(Math.cos(yaw)*Math.cos(pitch))>.006) plane(0,2,1,yb,'#f7fafd');
    if (pitch>.006) plane(0,1,2,floorZ(),'#e9f2fb');
    const small = width<560 || height<300;
    function axis(i,base,label) {
      const xy = v => { const p = base.slice(); p[i]=v; return project(p); };
      const [lo,hi]=bounds[i], a=xy(lo), b=xy(hi);
      const dx=b[0]-a[0], dy=b[1]-a[1], len=Math.hypot(dx,dy);
      if (len<36) return;
      let nx=-dy/len, ny=dx/len;
      const centre=project(bounds.map(([l,h])=>(l+h)/2));
      if (nx*(a[0]-centre[0])+ny*(a[1]-centre[1])<0) { nx=-nx; ny=-ny; }
      path([a,b], '#94acc1', 1.3);
      if (!small && len>115) {
        ctx.font='12px Segoe UI, Arial, sans-serif'; ctx.fillStyle='#5d738b';
        for (let v=Math.ceil(lo/step)*step; v<hi; v+=step) {
          if (Math.min(v-lo,hi-v)*len/(hi-lo)<18) continue;
          const [x,y]=xy(v);
          ctx.fillText(+v.toFixed(2),x+nx*15,y+ny*15);
        }
      }
      const [x,y]=xy((lo+hi)/2);
      ctx.font='bold '+(small?12:15)+'px Segoe UI, Arial, sans-serif';
      ctx.fillStyle='#385776';
      ctx.fillText(label,x+nx*(small?14:32),y+ny*(small?14:32));
    }
    if (pitch>.065 || Math.abs(Math.cos(yaw))>=.7) axis(0,[0,yf,floorZ()],'X');
    if (pitch>.065 || Math.abs(Math.cos(yaw))<.7) axis(1,[xf,0,floorZ()],'Y');
    if (Math.cos(pitch)>.1) axis(2,[Math.cos(yaw)>=0?x0:x1,Math.sin(yaw)>=0?y0:y1,0],'Z');
  }

  function draw() {
    if (!width || !height || !scene) return;
    cameras.paint(video,frame,selected,id=>tracks.get(id).palette,poster);
    canvas.dataset.frame=String(frame);
    ctx.clearRect(0,0,width,height);
    ctx.lineJoin=ctx.lineCap='round';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    const project=camera();
    grid(project);
    const radius = ours ? clamp(Math.min(width/60,height/45),3.7,9) * (traffic ? .69 : 1)
                        : clamp(Math.min(width/104,height/58),5,9);
    const period = Math.round((scene.tail || 3)*scene.fps);
    const heads=[];
    for (const [id,track] of tracks) {
      const p=track.points[frame];
      if (p) heads.push({id, point:project(p), foot:project([p[0],p[1],floorZ()])});
    }
    heads.sort((a,b) => Number(a.id===selected)-Number(b.id===selected) || a.point[2]-b.point[2]);
    if (pitch>.04 && pitch<halfPi-.04) {
      ctx.setLineDash([3,4]);
      for (const {id,point,foot} of heads) {
        if (!visible(id)) continue;
        ctx.globalAlpha=.42;
        path([point,foot],color(id),1.15);
        dot(foot[0],foot[1],radius*.46,color(id));
      }
      ctx.setLineDash([]);
    }
    // Fade older segments without changing their coordinates or joining gaps.
    for (const [id,track] of tracks) {
      if (!visible(id)) continue;
      let points=[];
      const band=Math.ceil(period/18);
      for (let t=Math.max(0,frame-period);t<=frame;t++) {
        const p=track.points[t];
        if (p) points.push(project(p));
        if (t===frame || (frame-t)%band===0 || !p) {
          if (points.length>1) {
            const f=1-(frame-t)/period;
            ctx.globalAlpha=.08+.9*f;
            path(points,track.color,(selected?1.4:1)*(.9+radius*.32*f));
          }
          points=p?[points[points.length-1]]:[];
        }
      }
    }
    targets=[];
    for (const {id,point:[x,y]} of heads) {
      const focus=visible(id);
      const r=focus?radius*(selected?1.22:1):radius*.75;
      ctx.globalAlpha=focus?1:.19;
      const fill=ctx.createRadialGradient(x-r*.31,y-r*.4,0,x,y,r);
      fill.addColorStop(0,'#ffffff'); fill.addColorStop(.4,color(id)); fill.addColorStop(1,color(id));
      dot(x,y,r+1.8,'white');
      dot(x,y,r,fill);
      targets.push({id,x,y});
    }
    ctx.globalAlpha=1;
    const labelSize = width < 225 ? 9.5 : width < 560 ? (traffic ? 10 : 11) : 14;
    const inspectorHeight = $('trajectory-inspector').offsetHeight;
    const placed=[];
    ctx.font='bold '+labelSize+'px Segoe UI, Arial, sans-serif';
    for (const target of targets) {
      const {id,x,y}=target;
      if (!visible(id)) continue;
      const offset=radius+labelSize*(id>99 ? 1.2 : .88)+(selected?3:0);
      const possible=[[1,-.55],[-1,-.55],[1,.65],[-1,.65],[0,-1],[0,1]];
      for (const [dx,dy] of possible) {
        const a=x+offset*dx,b=y+offset*dy;
        if (a<14 || a>width-14 || b<11+inspectorHeight || b>height-10) continue;
        if (!selected && targets.some(q=>q!==target && Math.hypot(a-q.x,b-q.y)<radius+10)) continue;
        if (placed.some(q=>Math.abs(a-q[0])<labelSize*(ours ? 2 : 1.6) && Math.abs(b-q[1])<labelSize+2)) continue;
        ctx.strokeStyle='white'; ctx.lineWidth=3.8;
        ctx.strokeText(id,a,b); ctx.fillStyle=color(id); ctx.fillText(id,a,b);
        placed.push([a,b]); target.label=[a,b]; break;
      }
    }
    const xyz=selected && tracks.get(selected).points[frame];
    $('track-position').textContent=!selected ? heads.length+' active tracks' :
      xyz ? xyz.map((v,i) => 'XYZ'[i]+' '+v.toFixed(2)).join('  ·  ') : 'No prediction in this frame';
    $('track-frame').textContent='Frame '+(scene.startFrame + frame);
    $('track-time').textContent=(frame/scene.fps).toFixed(1)+' / '+(stop/scene.fps).toFixed(1)+' s';
    seek.value=frame;
    seek.setAttribute('aria-valuetext','Source frame '+(scene.startFrame + frame)+', clip frame '+frame+' of '+seek.max);
  }

  function schedule(clip) {
    function present(seconds) {
      if (clip !== video || !running) return;
      if (clip.readyState >= 2 && !clip.seeking) {
        const t = clamp(Math.floor(seconds * scene.fps + 0.0001), 0, stop-1);
        if (t !== frame) {
          frame = t;
          draw();
        }
      }
      schedule(clip);
    }
    pending = clip.requestVideoFrameCallback ?
      clip.requestVideoFrameCallback((_, meta) => present(meta.mediaTime)) :
      requestAnimationFrame(() => present(clip.currentTime));
  }
  function startClip(clip) {
    clip.playbackRate = Number(speed.value);
    clip.play().catch(() => {
      if (clip === video && clip.paused) playback(false);
    });
    schedule(clip);
  }
  function playback(on) {
    if (on === running) return;
    if (on) {
      attachVideo();
      if (!video) return;
      running = true;
      startClip(video);
    } else {
      running = false;
      video.pause();
      if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(pending);
      else cancelAnimationFrame(pending);
    }
    play.setAttribute('aria-label',(on?'Pause':'Play')+' trajectories');
    play.querySelector('use').setAttribute('href',on?'#pause':'#play');
  }
  play.onclick = () => playback(!running);
  speed.onchange = () => { if (video) video.playbackRate = Number(speed.value); };
  $('track-prev').onclick = () => seekFrame(frame-1);
  $('track-next').onclick = () => seekFrame(frame+1);
  seek.oninput = () => seekFrame(Number(seek.value));
  views.forEach(btn=>btn.onclick=()=>orient(btn.dataset.view));
  picker.onchange=()=>{
    selected=Number(picker.value);
    // Jump to the nearest observation if this ID is absent at the cursor.
    if (selected && !tracks.get(selected).points[frame]) {
      playback(false);
      const here=frame;
      let distance=Infinity;
      tracks.get(selected).points.forEach((point,t)=>{
        if (Math.abs(t-here)<distance) { frame=t; distance=Math.abs(t-here); }
      });
      return seekFrame(frame);
    }
    draw();
  };
  function rotate(a,b) {
    yaw=a; pitch=clamp(b,0,halfPi);
    for(const btn of views) btn.setAttribute('aria-pressed',String(btn.dataset.view==='3d'));
    draw();
  }
  canvas.onpointerdown=e=>{
    if (!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};
  };
  canvas.onpointermove=e=>{
    if(!drag || drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if (Math.hypot(dx,dy)>4) drag.moved=true;
    if (drag.moved) rotate(drag.yaw+dx*4/width,drag.pitch+dy*2.4/height);
  };
  canvas.onpointerup=e=>{
    if (!drag || drag.id!==e.pointerId) return;
    if (!drag.moved) {
      const rect=canvas.getBoundingClientRect();
      const x=e.clientX-rect.left,y=e.clientY-rect.top;
      let nearest=19, found=0;
      for(const p of targets) {
        const dist=Math.min(Math.hypot(x-p.x,y-p.y),p.label?Math.hypot(x-p.label[0],y-p.label[1]):Infinity);
        if(dist<nearest) { nearest=dist; found=p.id; }
      }
      choose(found);
    }
    drag=null;
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  canvas.onkeydown=e=>{
    const delta={ArrowLeft:[-.12,0], ArrowRight:[.12,0], ArrowUp:[0,.1], ArrowDown:[0,-.1]}[e.key];
    if (delta) rotate(yaw+delta[0],pitch+delta[1]);
    else if (e.key==='Home') orient('3d');
    else if (e.key===' ') playback(!running);
    else return;
    e.preventDefault();
  };
  const full=$('track-full');
  if (document.fullscreenEnabled && viewer.requestFullscreen) {
    full.hidden=false;
    full.onclick=async()=>{
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await viewer.requestFullscreen();
      } catch { full.hidden=true; }
    };
    document.addEventListener('fullscreenchange',()=>{
      const expanded=document.fullscreenElement===viewer;
      full.setAttribute('aria-label',expanded?'Exit full screen':'Full screen');
      full.querySelector('use').setAttribute('href',expanded?'#exit-full':'#full');
    });
  }
  initTracks();
  // Playback starts as the viewer scrolls into view.

  new ResizeObserver(resize).observe(canvas);
  let viewerVisible = false, resumeOnReturn = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeOnReturn = running;
      playback(false);
    } else if (viewerVisible && resumeOnReturn) {
      playback(true);
    }
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      viewerVisible = false;
      playback(false);
    } else if (!viewerVisible && entry.intersectionRatio >= .2) {
      viewerVisible = true;
      attachVideo();
      seekFrame(0);
      resumeOnReturn = true;
      if (!document.hidden) playback(true);
    }
  }, {threshold:[0,.2]}).observe(viewer);
}
