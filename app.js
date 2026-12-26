// All URLs are relative to this page, including when opened from disk.
(() => {
  const $ = id => document.getElementById(id);
  const wall = $('wall'), seek = $('seek'), playback = $('playback');
  const layers = Array.from(document.querySelectorAll('[data-layer]'));
  const homeVideos = Array.from(document.querySelectorAll('#home video'));
  const trackingVideos = Array.from(document.querySelectorAll('.tracking-result video'));
  // A local build embeds the same media in script blocks instead of loading files.
  const movies = new Map();
  function videoURL(key) {
    const source = $('clip-' + key);
    if (!source) return 'assets/video/' + key + '.mp4';
    if (movies.has(key)) return movies.get(key);
    const encoded = source.textContent.trim();
    const parts = [];
    for (let i = 0; i < encoded.length; i += 131072) {
      const chunk = atob(encoded.slice(i, i + 131072));
      const bytes = new Uint8Array(chunk.length);
      for (let j = 0; j < bytes.length; j++) bytes[j] = chunk.charCodeAt(j);
      parts.push(bytes);
    }
    const url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
    movies.set(key, url);
    source.textContent = '';
    return url;
  }
  const posters = {
    'scenes-id': wall.poster,
    'scenes-rgb': $('poster-rgb')?.src || 'assets/posters/scenes-rgb.jpg'
  };
  const play = video => video.play().catch(() => { /* Keep the play button available. */ });
  function playbackButton(btn, video) {
    const action = video.paused ? 'Play' : 'Pause';
    btn.setAttribute('aria-label', action + ' video');
    btn.querySelector('use').setAttribute('href', '#' + action.toLowerCase());
    const label = btn.querySelector('span');
    if (label) label.textContent = action;
  }
  function fullScreenControl(btn, container, video, problem) {
    btn.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (document.fullscreenEnabled) await container.requestFullscreen();
        else if (video?.webkitEnterFullscreen) video.webkitEnterFullscreen();
        else if (video) window.open(video.src, '_blank', 'noopener');
      } catch {
        problem.textContent = 'Full screen is unavailable in this window.';
      }
    };
    document.addEventListener('fullscreenchange', () => {
      const full = document.fullscreenElement === container;
      btn.setAttribute('aria-label', full ? 'Exit full screen' : 'Full screen');
      btn.querySelector('use').setAttribute('href', full ? '#exit-full' : '#full');
    });
  }

  // Keep release notices usable with mouse, touch and keyboard.
  const pending = () => document.querySelector('.resources details[open]');
  document.addEventListener('click', event => {
    const item = pending();
    if (item && (!item.contains(event.target) || event.target.closest('a'))) item.open = false;
  });
  document.addEventListener('focusin', event => {
    const item = pending();
    if (item && !item.contains(event.target)) item.open = false;
  });
  document.addEventListener('keydown', event => {
    const item = pending();
    if (event.key === 'Escape' && item) {
      item.open = false;
      item.querySelector('summary').focus();
    }
  });

  wall.controls = false;
  document.querySelector('.controls').hidden = false;
  const setButton = () => playbackButton(playback, wall);
  setButton();
  const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const clampTime = t => Math.max(0, Math.min(Number(seek.max) - Number(seek.step), t));
  // Both annotation layers share one timeline. Keep a pending seek across reloads.
  let pendingTime = null;
  function showTime() {
    const t = pendingTime ?? wall.currentTime;
    seek.value = t;
    seek.style.setProperty('--pct', (100 * t / Number(seek.max)) + '%');
    $('time').textContent = clock(t);
    seek.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(Number(seek.max)));
  }
  wall.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(wall.duration)) {
      seek.max = wall.duration;
      $('duration').textContent = clock(wall.duration);
    }
    if (pendingTime !== null) wall.currentTime = clampTime(pendingTime);
    pendingTime = null;
    showTime();
  });
  wall.addEventListener('play', setButton);
  wall.addEventListener('pause', setButton);
  wall.addEventListener('timeupdate', showTime);
  wall.addEventListener('error', () => {
    $('problem').textContent = 'Unable to load the montage. Check the video path and H.264 support.';
  });
  function togglePlayback() { wall.paused ? play(wall) : wall.pause(); }
  playback.onclick = wall.onclick = togglePlayback;
  seek.oninput = () => {
    const t = clampTime(Number(seek.value));
    if (wall.readyState === 0) {
      pendingTime = t;
    } else wall.currentTime = t;
    showTime();
  };
  fullScreenControl($('fullscreen'), $('player'), wall, $('problem'));
  layers.forEach(choice => choice.onclick = () => {
    if (choice.getAttribute('aria-pressed') === 'true') return;
    const resume = !wall.paused;
    pendingTime ??= wall.currentTime;
    layers.forEach(btn => btn.setAttribute('aria-pressed', String(btn === choice)));
    const key = 'scenes-' + choice.dataset.layer;
    $('problem').textContent = '';
    wall.preload = 'auto';
    wall.autoplay = resume;
    wall.poster = posters[key];
    wall.src = videoURL(key);
    wall.load();
    if (resume) play(wall);
  });

  // Use frame-relative coordinates so resizing never shifts a layer's contents.
  function installComparison() {
    const frame = $('comparison-frame');
    const handles = Array.from(frame.querySelectorAll('[data-cut]'));
    const initial = handles.map(handle => Number(handle.getAttribute('aria-valuenow')));
    const positions = initial.slice();
    let gap = 0;
    let drag = null;

    // At normal widths reserve a 44px hit area. Leave half a handle at either edge.
    const low = i => (i + 0.55) * gap;
    const high = i => 100 - (handles.length - i - 0.45) * gap;
    const clamp = (i, value) => Math.max(low(i), Math.min(value, high(i)));
    const rounded = n => Number(n.toFixed(3));

    function render() {
      handles.forEach((handle, i) => {
        const x = rounded(positions[i]);
        frame.style.setProperty('--' + handle.dataset.cut, x + '%');
        handle.setAttribute('aria-valuemin', rounded(low(i)));
        handle.setAttribute('aria-valuemax', rounded(high(i)));
        handle.setAttribute('aria-valuenow', x);
        handle.setAttribute('aria-valuetext', Math.round(x) + '% from the left');
      });
    }
    function fit() {
      const width = frame.getBoundingClientRect().width;
      if (!width) return;
      gap = Math.min(13, 4400 / width);
      positions.forEach((x, i) => {
        positions[i] = clamp(i, i === 0 ? x : Math.max(x, positions[i - 1] + gap));
      });
      render();
    }
    function move(index, x) {
      positions[index] = clamp(index, x);
      // Leave the other dividers in place unless their handles touch.
      for (let i = index - 1; i >= 0; --i) {
        positions[i] = Math.min(positions[i], positions[i + 1] - gap);
      }
      for (let i = index + 1; i < positions.length; ++i) {
        positions[i] = Math.max(positions[i], positions[i - 1] + gap);
      }
      render();
    }
    function updatePointer(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const rect = frame.getBoundingClientRect();
      if (rect.width) move(drag.index, 100 * (e.clientX - rect.left - drag.offset) / rect.width);
    }
    function release(e) {
      if (!drag || drag.id !== e.pointerId) return;
      handles[drag.index].classList.remove('moving');
      drag = null;
    }
    handles.forEach((handle, index) => {
      handle.addEventListener('pointerdown', e => {
        if (drag || e.button !== 0 || e.isPrimary === false) return;
        const rect = frame.getBoundingClientRect();
        const offset = e.clientX - rect.left - positions[index] * rect.width / 100;
        handle.setPointerCapture(e.pointerId);
        handle.classList.add('moving');
        drag = { id: e.pointerId, index, offset };
      });
      handle.addEventListener('pointermove', updatePointer);
      handle.addEventListener('pointerup', e => { updatePointer(e); release(e); });
      handle.addEventListener('pointercancel', release);
      handle.addEventListener('lostpointercapture', release);
      handle.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const amount = e.shiftKey ? 5 : 1;
        const x = positions[index];
        const keys = { ArrowLeft: x - amount, ArrowRight: x + amount,
          ArrowDown: x - amount, ArrowUp: x + amount, Home: low(index), End: high(index) };
        if (!Object.prototype.hasOwnProperty.call(keys, e.key)) return;
        e.preventDefault();
        move(index, keys[e.key]);
      });
    });
    $('reset-cuts').onclick = () => {
      initial.forEach((x, i) => { positions[i] = x; });
      fit();
    };
    if (document.fullscreenEnabled && $('comparison-view').requestFullscreen) {
      $('compare-full').hidden = false;
      fullScreenControl($('compare-full'), $('comparison-view'), null, $('compare-problem'));
    }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(frame);
    else window.addEventListener('resize', fit);
  }
  installComparison();

  // An orthographic view of two illustrative 3D paths. Only the camera rotates.
  const angle = $('angle');
  function projectTracks() {
    const radians = Number(angle.value) * Math.PI / 180;
    const depth = Math.cos(radians), height = Math.sin(radians);
    const y = (d, z) => 112 + depth * d - height * z;
    $('floor-grid').setAttribute('transform', `translate(0 ${y(0, -65)}) scale(1 ${depth})`);
    function drawTrack(group, points) {
      const [guide, path] = group.querySelectorAll('path');
      const positions = points.map(([x, d, z]) => [x, y(d, z)]);
      const [start, c1, c2, current, c3, c4, end] = positions;
      path.setAttribute('d', `M${start} C${c1} ${c2} ${current} C${c3} ${c4} ${end}`);
      guide.setAttribute('d', `M${current} V${y(points[3][1], -65)}`);
      group.querySelector('circle').setAttribute('transform', `translate(${current})`);
      group.querySelector('text').setAttribute('y', start[1]);
    }
    drawTrack($('track-a'), [
      [38, -58, 34], [120, -78, 25], [175, -24, 54], [237, -2, 52],
      [299, 20, 50], [352, 66, 20], [445, 56, 33]
    ]);
    drawTrack($('track-b'), [
      [38, 64, -26], [110, 75, -52], [177, 27, -32], [243, 2, -36],
      [309, -23, -40], [380, -73, -21], [445, -63, -25]
    ]);
    angle.setAttribute('aria-valuetext', angle.value + ' degrees from the top view');
  }
  angle.oninput = projectTracks;
  document.querySelectorAll('[data-angle]').forEach(button => {
    button.onclick = () => {
      angle.value = button.dataset.angle;
      projectTracks();
    };
  });
  projectTracks();

  // Reuse the same image in the dialog, including in the single-file offline build.
  const viewer = $('framework-viewer');
  const viewport = viewer.querySelector('.framework-scroll');
  const zoom = $('framework-zoom');
  function setActualSize(enabled) {
    viewport.classList.toggle('actual-size', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    viewport.scrollTop = viewport.scrollLeft = 0;
  }
  $('framework-open').onclick = () => {
    if (!viewport.firstElementChild) {
      const image = $('framework-image').cloneNode();
      image.removeAttribute('id');
      image.loading = 'eager';
      viewport.append(image);
    }
    viewer.showModal();
    setActualSize(false);
  };
  zoom.onclick = () => setActualSize(zoom.getAttribute('aria-pressed') !== 'true');
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };

  homeVideos.forEach(video => {
    video.muted = true;
    video.autoplay = false;
    if (video !== wall) video.addEventListener('error', () => {
      $('film-problem').textContent = 'A video could not be played. Check the H.264 support in this browser.';
    });
  });

  trackingVideos.forEach(video => {
    video.addEventListener('play', () => {
      for (const other of trackingVideos) if (other !== video) other.pause();
    });
    video.addEventListener('error', () => {
      $('tracking-problem').textContent = 'Unable to play this tracking video. Check the connection and H.264 support.';
    });
  });

  // Other fragments (e.g. #citation and #stars) still belong to Home.
  const tabList = document.querySelector('.page-tabs');
  const masthead = document.querySelector('.masthead');
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const pageIds = new Set(tabs.map(tab => tab.getAttribute('aria-controls')));
  let activePage;
  let resumeVideos = homeVideos;
  function loadEmbeddedVideo(video) {
    if (video.dataset.clip && !video.hasAttribute('src')) video.src = videoURL(video.dataset.clip);
  }
  function showPage() {
    const fragment = location.hash.slice(1);
    const results = fragment === 'qualitative-results';
    const page = results ? 'method' : pageIds.has(fragment) ? fragment : 'home';
    if (page === activePage) return;
    if (viewer.open) viewer.close();
    masthead.hidden = page === 'experiments';
    for (const tab of tabs) {
      const id = tab.getAttribute('aria-controls');
      const selected = id === page;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      $(id).hidden = !selected;
    }
    if (page === 'method') trackingVideos.forEach(loadEmbeddedVideo);
    else trackingVideos.forEach(video => video.pause());
    if (page !== 'home') {
      if (activePage === 'home') resumeVideos = homeVideos.filter(video => !video.paused);
      homeVideos.forEach(video => {
        video.autoplay = false;
        video.pause();
      });
    } else {
      resumeVideos.forEach(video => {
        loadEmbeddedVideo(video);
        play(video);
      });
    }
    if (activePage || results) {
      const target = $(fragment);
      if (results || (target && $('home').contains(target) && target !== $('home'))) {
        target.scrollIntoView({ behavior: 'instant' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }
    activePage = page;
  }
  tabs.forEach((tab, index) => {
    tab.onclick = () => {
      const page = tab.getAttribute('aria-controls');
      if (activePage !== page) location.hash = page;
    };
    tab.onkeydown = event => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      const other = tabs[(next + tabs.length) % tabs.length];
      other.focus();
      other.click();
    };
  });
  window.addEventListener('hashchange', showPage);
  tabList.hidden = false;
  showPage();

  const copy = $('copy'), bib = $('bibtex');
  copy.hidden = false;
  let copyTimer;
  copy.onclick = async () => {
    const label = copy.querySelector('span');
    let ok = false;
    try {
      await navigator.clipboard.writeText(bib.textContent.trim() + '\n');
      ok = true;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bib);
      selection.removeAllRanges();
      selection.addRange(range);
      try { ok = document.execCommand('copy'); } catch { /* Leave the text selected. */ }
      if (ok) selection.removeAllRanges();
    }
    label.textContent = ok ? 'Copied' : 'Copy selection';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { label.textContent = 'Copy BibTeX'; }, 2200);
  };

  // Keep the chart and the Code button pointed at the same repository.
  const repo = $('code-link').pathname.slice(1).replace(/\/$/, '');
  if (/^[a-z0-9-]+\/[a-z0-9_][a-z0-9._-]*$/i.test(repo)) {
    $('history').hidden = false;
    $('chart-link').href = 'https://www.star-history.com/#' + repo + '&Date';
    $('chart').onerror = () => { $('history').hidden = true; };
    $('chart').src = 'https://api.star-history.com/svg?repos=' + repo + '&type=Date';
  }
})();
