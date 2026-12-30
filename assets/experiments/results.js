// The totals are computed from the evaluation counts before rounding.
// Searching and sorting only change which rows are visible.
(() => {
  const panel = document.getElementById('experiments');
  const get = name => document.getElementById('exp-' + name);
  const table = get('table');
  const head = table.tHead.rows[0];
  const body = table.tBodies[0];
  const search = get('search');
  const counts = new Intl.NumberFormat('en-US');
  const aliases = { S0053: 'overpass 立交桥' };
  const lowerIsBetter = 3; // IDSW
  const label = (name, i) => name + (i === lowerIsBetter ? ' ↓' : ' ↑');
  const score = (value, i) => i === lowerIsBetter ? counts.format(value) : value.toFixed(2);
  const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  // Table II is a separate public-benchmark comparison. Keep its inputs
  // independent of the GMVMOT tracker and GT/DET switches below.
  const paper = document.getElementById('paper-ii');
  const display = document.getElementById('ii-display');
  const dataset = document.getElementById('ii-dataset');
  const paperURL = new URL(location.href);
  if (paperURL.searchParams.get('table') === 'ii') paper.open = true;
  dataset.onchange = () => { display.dataset.dataset = dataset.value; };

  async function loadPaper() {
    if (!paper.open || display.dataset.loaded) return;
    display.dataset.loaded = 'loading';
    try {
      // The repository renders the same HTML table in the Markdown document.
      const res = await fetch('results/table-ii.md?v=1');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const grid = doc.querySelector('table');
      if (!grid || grid.tBodies.length !== 4) throw new Error('Incomplete Table II');
      grid.setAttribute('aria-label', doc.querySelector('h2').textContent);
      const scroller = node('div', null, 'ii-scroll');
      scroller.tabIndex = 0;
      scroller.setAttribute('role', 'region');
      scroller.setAttribute('aria-label', 'Table II tracking results');
      scroller.append(grid);
      display.replaceChildren(scroller, ...doc.querySelectorAll('p'));
      display.dataset.loaded = 'ready';
    } catch (error) {
      delete display.dataset.loaded;
      const retry = node('button', 'Retry');
      retry.type = 'button';
      retry.onclick = loadPaper;
      display.replaceChildren('Could not load Table II. ', retry);
    }
  }
  paper.ontoggle = () => {
    loadPaper();
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    if (paper.open) url.searchParams.set('table', 'ii');
    else url.searchParams.delete('table');
    history.replaceState(history.state, '', url);
  };
  loadPaper();

  const inputs = { gt: 'GT boxes', det: 'DET1 (YOLO26m)' };
  const trackers = {
    '2d': { method: 'Ours (2D)', gt: 'ours-2d.json?v=test1', det: 'ours-2d-det.json?v=test1' },
    '3d': { method: 'Ours (3D)', gt: 'ours-3d.json?v=gt-test1', det: 'ours-3d-det.json?v=det-test1' }
  };
  const catalog = 'test-scenes.json?v=tracks1';
  const cache = new Map();
  const expanded = new Set();
  const tabs = group => Array.from(panel.querySelectorAll(group + ' [role="tab"]'));
  const dimensions = tabs('.tracking-tabs');
  const modes = tabs('.exp-switch');
  const sort = { '2d': { column: 0, order: 1 }, '3d': { column: 0, order: 1 } };
  let activeTracker, activeMode, request = 0;

  function setSelected(items, selected) {
    for (const tab of items) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', active);
      tab.tabIndex = active ? 0 : -1;
    }
  }

  function resultURL(tracker, mode) {
    const url = new URL(location.href);
    url.hash = 'experiments';
    if (tracker === '2d') url.searchParams.set('tracking', tracker);
    else url.searchParams.delete('tracking');
    if (mode === 'det') url.searchParams.set('input', mode);
    else url.searchParams.delete('input');
    return url;
  }

  function selectResults(tracker, mode, updateURL = true) {
    if (tracker === activeTracker && mode === activeMode) return;
    activeTracker = tracker;
    activeMode = mode;
    const dimensionTab = get(tracker + '-tab');
    const inputTab = get(mode + '-tab');
    setSelected(dimensions, dimensionTab);
    setSelected(modes, inputTab);
    get('panel').setAttribute('aria-labelledby', dimensionTab.id + ' ' + inputTab.id);
    load(tracker, mode);
    if (updateURL && location.protocol !== 'file:') {
      history.replaceState(history.state, '', resultURL(tracker, mode));
    }
  }

  for (const items of [dimensions, modes]) {
    items.forEach((tab, i) => {
      tab.onclick = () => selectResults(tab.dataset.tracking || activeTracker, tab.dataset.input || activeMode);
      tab.onkeydown = event => {
        if (event.ctrlKey || event.altKey || event.metaKey) return;
        const next = { ArrowLeft: (i + items.length - 1) % items.length, ArrowRight: (i + 1) % items.length,
          Home: 0, End: items.length - 1 }[event.key];
        if (typeof next !== 'number') return;
        event.preventDefault();
        items[next].focus();
        items[next].click();
      };
    });
  }

  // Keep the montage loaded when following a benchmark link in this tab.
  for (const link of document.querySelectorAll('.tracking-link')) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          location.protocol === 'file:') return;
      event.preventDefault();
      const url = resultURL(link.dataset.tracking, activeMode || 'gt');
      location.hash = 'experiments';
      history.replaceState(history.state, '', url);
      get(link.dataset.tracking + '-tab').focus({ preventScroll: true });
    });
  }

  function build(data, tracker, mode, pending) {
    const display = (row, i) => pending ? '—' : score(row.scores[i], i);
    get('content').toggleAttribute('data-pending', pending);
    get('pending').hidden = !pending;
    get('pending').querySelector('span').textContent =
      tracker.toUpperCase() + ' tracking results with ' + mode.toUpperCase() + ' input are pending.';
    get('csv').hidden = pending;
    table.setAttribute('aria-label', tracker.toUpperCase() + ' tracking · ' + mode.toUpperCase() +
      (pending ? ' · test scenes' : ' · test results'));
    const groups = data.categories.map((cat, index) => {
      const group = { ...cat, index };
      const keywords = [cat.id, cat.name, cat.zh, cat.id === 'M064' ? '特技摩托' : ''].join(' ').toLowerCase();
      group.sequences = cat.sequences.map(seq => ({
        ...seq, keywords: [keywords, seq.id.toLowerCase(), aliases[seq.id] || ''].join(' ')
      }));
      return group;
    });
    get('coverage').textContent = groups.length;
    get('overall').replaceChildren(...data.metrics.map((name, i) => {
      const item = node('div');
      item.append(node('dt', label(name, i)), node('dd', pending ? '—' : score(data.overall[i], i)));
      return item;
    }));

    let { column, order } = sort[tracker];
    let rows = [];
    const compare = (a, b) => {
      let diff = 0;
      if (column === 0) diff = a.id.localeCompare(b.id);
      if (column === 1) diff = a.sequences.length - b.sequences.length;
      if (column >= 2) diff = a.scores[column - 2] - b.scores[column - 2];
      return order * diff || a.id.localeCompare(b.id);
    };

    function sortBy(i) {
      order = column === i ? -order : i >= 2 && i !== lowerIsBetter + 2 ? -1 : 1;
      column = i;
      sort[tracker] = { column, order };
      render();
    }

    function headings() {
      const titles = ['Scene category', 'Seqs.', ...data.metrics.map(label)];
      const options = ['Category ID', 'Sequence count', ...data.metrics];
      if (pending) options.length = 2;
      get('order').replaceChildren(...options.map((name, i) => new Option(name, i)));
      head.replaceChildren(...titles.map((title, i) => {
        const th = node('th');
        th.scope = 'col';
        if (pending && i >= 2) {
          th.append(node('span', title, 'metric-label'));
          return th;
        }
        const btn = node('button');
        const text = i < 2 ? title : data.metrics[i - 2];
        btn.append(text);
        if (i >= 2) btn.append(node('span', title.slice(-1)));
        btn.title = i === 0 ? 'Sort by ID' : 'Sort by ' + (title === 'Seqs.' ? 'sequence count' : text);
        btn.onclick = () => sortBy(i);
        th.append(btn);
        return th;
      }));
    }

    function sample(cat) {
      // The sprite uses the original category order, independent of sorting.
      const img = node('span', null, 'exp-sample');
      const x = cat.index % 8 * 100 / 7, y = Math.floor(cat.index / 8) * 100 / 8;
      img.style.backgroundPosition = x + '% ' + y + '%';
      img.setAttribute('aria-hidden', 'true');
      return img;
    }

    function metricRow(item, title, second, cls) {
      const tr = node('tr', null, cls);
      tr.dataset.id = item.id;
      const th = node('th');
      th.scope = 'row';
      th.append(title);
      tr.append(th, node('td', second), ...data.metrics.map((metric, i) => {
        const cell = node('td', display(item, i));
        cell.dataset.metric = metric;
        return cell;
      }));
      return tr;
    }

    function sequenceRow(seq) {
      const name = node('div', null, 'exp-sequence');
      const text = node('span');
      text.append(node('b', seq.id));
      if (seq.layout) text.append(' · Layout ' + seq.layout);
      text.append(node('small', 'Frames ' + seq.first + '–' + seq.last));
      name.append(text);
      return metricRow(seq, name, '—', 'exp-child');
    }

    function categoryRow(cat) {
      const title = node('span', cat.name);
      title.append(node('small', cat.id));
      const button = node('button', null, 'exp-toggle');
      button.append(sample(cat), title);
      button.setAttribute('aria-expanded', expanded.has(cat.id));
      const tr = metricRow(cat, button, cat.sequences.length, 'exp-parent');
      tr.onclick = () => {
        if (expanded.has(cat.id)) {
          expanded.delete(cat.id);
          while (tr.nextElementSibling?.classList.contains('exp-child')) tr.nextElementSibling.remove();
        } else {
          expanded.add(cat.id);
          tr.after(...cat.matches.map(sequenceRow));
        }
        button.setAttribute('aria-expanded', expanded.has(cat.id));
      };
      return tr;
    }

    function render(autoExpand = false) {
      const query = search.value.trim().toLowerCase();
      const terms = query.split(/\s+/);
      const matches = seq => terms.every(word => seq.keywords.includes(word));
      rows = groups.map(cat => ({ ...cat, matches: cat.sequences.filter(matches) }))
        .filter(cat => cat.matches.length);
      if (autoExpand && query && rows.length === 1) expanded.add(rows[0].id);
      rows.sort(compare);
      get('order').value = column;
      get('reverse').textContent = order === 1 ? 'Ascending ↑' : 'Descending ↓';
      for (const [i, th] of Array.from(head.cells).entries()) {
        if (i === column) th.setAttribute('aria-sort', order === 1 ? 'ascending' : 'descending');
        else th.removeAttribute('aria-sort');
        // Metric arrows denote the preferred direction, independent of sort order.
        const btn = th.firstChild;
        btn.dataset.order = i === column ? (order === 1 ? 'asc' : 'desc') : '';
      }
      const result = document.createDocumentFragment();
      for (const row of rows) {
        result.append(categoryRow(row));
        if (expanded.has(row.id)) result.append(...row.matches.map(sequenceRow));
      }
      body.replaceChildren(result);
      table.parentElement.scrollTop = 0;
      get('csv').disabled = pending || rows.length === 0;
      get('empty').hidden = rows.length > 0;
      const info = rows.length + ' of ' + groups.length + ' categories';
      get('csv').title = 'Download ' + info + ' as CSV';
      get('message').textContent = query
        ? info + (pending ? '' : ' · Category scores include all sequences.')
        : 'Expand a category to see individual sequences.';
    }

    function exportCSV() {
      const field = value => '"' + String(value).replaceAll('"', '""') + '"';
      const meta = [data.method, data.protocol, data.split, data.input, data.seed];
      const titles = ['Method', 'Protocol', 'Split', 'Input', 'Seed', 'Category ID', 'Scene category',
        'Sequences',
        ...data.metrics.map((name, i) => name + (i === lowerIsBetter ? '' : ' (%)'))];
      const records = rows.map(cat => [...meta, cat.id, cat.name, cat.sequences.length, ...cat.scores]);
      const csv = [titles, ...records].map(row => row.map(field).join(',')).join('\r\n');
      const file = new Blob(['\ufeff', csv, '\r\n'], { type: 'text/csv;charset=utf-8' });
      const link = node('a');
      link.href = URL.createObjectURL(file);
      link.download = 'GMVMOT-Ours' + tracker.toUpperCase() + '-IV2-' + mode.toUpperCase() + '-test-categories' +
        (search.value.trim() ? '-filtered' : '') + '.csv';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }

    get('order').onchange = e => sortBy(Number(e.target.value));
    get('reverse').onclick = () => sortBy(column);
    get('csv').onclick = pending ? null : exportCSV;
    search.oninput = () => { expanded.clear(); render(true); };
    get('empty').querySelector('button').onclick = () => {
      search.value = '';
      search.oninput();
      search.focus();
    };
    headings();
    render();
  }

  async function fetchScores(file) {
    const response = await fetch('assets/experiments/' + file);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }

  async function load(tracker, mode) {
    const current = ++request;
    const source = trackers[tracker];
    const pending = !source[mode];
    const file = source[mode] || catalog;
    get('content').hidden = true;
    get('retry').hidden = true;
    get('status').hidden = false;
    get('status').textContent = pending ? 'Loading test scenes…' : 'Loading test results…';
    // The catalog contains only names, layouts and frame ranges. Never borrow another tracker's scores.
    if (!cache.has(file)) cache.set(file, fetchScores(file));
    try {
      const data = await cache.get(file);
      if (current !== request) return;
      if (data.split !== 'test' || (!pending && (data.method !== source.method || data.input !== inputs[mode]))) {
        throw new Error('Unexpected evaluation data');
      }
      build(data, tracker, mode, pending);
      get('content').hidden = false;
      get('status').hidden = true;
    } catch (error) {
      cache.delete(file);
      if (current !== request) return;
      get('status').textContent = pending ? 'The scene list could not be loaded.' : 'The test results could not be loaded.';
      get('retry').hidden = false;
      console.error(error);
    }
  }

  function openResults() {
    if (panel.hidden) return;
    const params = new URL(location.href).searchParams;
    selectResults(params.get('tracking') === '2d' ? '2d' : '3d', params.get('input') === 'det' ? 'det' : 'gt', false);
  }
  const observer = new MutationObserver(openResults);
  observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  get('retry').onclick = () => load(activeTracker, activeMode);
  openResults();
})();

