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

  function build(data) {
    const groups = data.categories.map((cat, index) => {
      const group = { ...cat, index };
      const keywords = [cat.id, cat.name, cat.zh, cat.id === 'M064' ? '特技摩托' : ''].join(' ').toLowerCase();
      group.sequences = cat.sequences.map(seq => ({
        ...seq, group, keywords: [keywords, seq.id.toLowerCase(), aliases[seq.id] || ''].join(' ')
      }));
      return group;
    });
    const sequences = groups.flatMap(cat => cat.sequences);
    get('coverage').textContent = 'All ' + sequences.length + ' sequences';
    get('cats').querySelector('span').textContent = groups.length;
    get('seqs').querySelector('span').textContent = sequences.length;
    get('overall').replaceChildren(...data.metrics.map((name, i) => {
      const item = node('div');
      item.append(node('dt', label(name, i)), node('dd', score(data.overall[i], i)));
      return item;
    }));

    let flat = false, column = 0, order = 1, rows = [];
    const expanded = new Set();
    const compare = (a, b) => {
      let diff = 0;
      if (column === 0) diff = a.id.localeCompare(b.id);
      if (column === 1) diff = flat ? a.layout.localeCompare(b.layout) : a.sequences.length - b.sequences.length;
      if (column >= 2) diff = a.scores[column - 2] - b.scores[column - 2];
      return order * diff || a.id.localeCompare(b.id);
    };

    function sortBy(i) {
      order = column === i ? -order : i >= 2 && i !== lowerIsBetter + 2 ? -1 : 1;
      column = i;
      render();
    }

    function headings() {
      const titles = [flat ? 'Sequence' : 'Scene category', flat ? 'Layout' : 'Seqs.', ...data.metrics.map(label)];
      table.classList.toggle('exp-flat', flat);
      const options = [flat ? 'Sequence ID' : 'Category ID', flat ? 'Layout' : 'Sequence count', ...data.metrics];
      get('order').replaceChildren(...options.map((name, i) => new Option(name, i)));
      head.replaceChildren(...titles.map((title, i) => {
        const th = node('th');
        th.scope = 'col';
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
      tr.append(th, node('td', second), ...item.scores.map((value, i) => {
        const cell = node('td', score(value, i));
        cell.dataset.metric = data.metrics[i];
        return cell;
      }));
      return tr;
    }

    function sequenceRow(seq) {
      const name = node('div', null, 'exp-sequence');
      const text = node('span');
      text.append(node('b', seq.id));
      if (flat) text.append(' · ' + seq.group.name);
      else if (seq.layout) text.append(' · Layout ' + seq.layout);
      const range = 'Frames ' + seq.first + '–' + seq.last;
      text.append(node('small', (flat ? seq.group.id + ' · ' : '') + range));
      if (flat) name.append(sample(seq.group));
      name.append(text);
      return metricRow(seq, name, flat ? seq.layout || '—' : '—', flat ? 'exp-single' : 'exp-child');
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
      if (flat) {
        rows = sequences.filter(matches);
      } else {
        rows = groups.map(cat => ({ ...cat, matches: cat.sequences.filter(matches) }))
          .filter(cat => cat.matches.length);
        if (autoExpand && query && rows.length === 1) expanded.add(rows[0].id);
      }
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
        result.append(flat ? sequenceRow(row) : categoryRow(row));
        if (!flat && expanded.has(row.id)) result.append(...row.matches.map(sequenceRow));
      }
      body.replaceChildren(result);
      table.parentElement.scrollTop = 0;
      get('csv').disabled = rows.length === 0;
      get('empty').hidden = rows.length > 0;
      const unit = flat ? 'sequences' : 'categories';
      const total = flat ? sequences.length : groups.length;
      const info = rows.length + ' of ' + total + ' ' + unit;
      get('csv').title = 'Download ' + info + ' as CSV';
      get('message').textContent = query
        ? info + (flat ? '' : ' · Category scores include all sequences.')
        : flat ? 'Frame ranges refer to the validation split.' : 'Expand a category to see individual sequences.';
    }

    function switchView(showSequences) {
      if (flat === showSequences) return;
      flat = showSequences;
      get('cats').setAttribute('aria-pressed', !flat);
      get('seqs').setAttribute('aria-pressed', flat);
      if (column === 1) { column = 0; order = 1; }
      table.parentElement.scrollLeft = 0;
      headings();
      render(true);
    }

    function exportCSV() {
      const field = value => '"' + String(value).replaceAll('"', '""') + '"';
      const meta = [data.method, data.protocol, data.split, data.input, data.seed];
      const titles = ['Method', 'Protocol', 'Split', 'Input', 'Seed', 'Category ID', 'Scene category',
        ...(flat ? ['Sequence ID', 'Layout', 'First frame', 'Last frame'] : ['Sequences']),
        ...data.metrics.map((name, i) => name + (i === lowerIsBetter ? '' : ' (%)'))];
      const records = rows.map(row => {
        const cat = flat ? row.group : row;
        return [...meta, cat.id, cat.name,
          ...(flat ? [row.id, row.layout, row.first, row.last] : [cat.sequences.length]), ...row.scores];
      });
      const csv = [titles, ...records].map(row => row.map(field).join(',')).join('\r\n');
      const file = new Blob(['\ufeff', csv, '\r\n'], { type: 'text/csv;charset=utf-8' });
      const link = node('a');
      link.href = URL.createObjectURL(file);
      link.download = 'GMVMOT-Ours3D-IV2-val-' + (flat ? 'sequences' : 'categories') +
        (search.value.trim() ? '-filtered' : '') + '.csv';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }

    get('order').onchange = e => sortBy(Number(e.target.value));
    get('reverse').onclick = () => sortBy(column);
    get('cats').onclick = () => switchView(false);
    get('seqs').onclick = () => switchView(true);
    get('csv').onclick = exportCSV;
    search.oninput = () => { expanded.clear(); render(true); };
    get('empty').querySelector('button').onclick = () => {
      search.value = '';
      search.oninput();
      search.focus();
    };
    headings();
    render();
  }

  async function load() {
    if (panel.hidden) return;
    observer.disconnect();
    get('retry').hidden = true;
    get('status').textContent = 'Loading validation results…';
    try {
      const response = await fetch('assets/experiments/ours-3d.json?v=ours1');
      if (!response.ok) throw new Error('HTTP ' + response.status);
      build(await response.json());
      get('content').hidden = false;
      get('status').hidden = true;
    } catch (error) {
      get('status').textContent = 'The validation results could not be loaded.';
      get('retry').hidden = false;
      console.error(error);
    }
  }
  const observer = new MutationObserver(load);
  observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  get('retry').onclick = load;
  load();
})();
