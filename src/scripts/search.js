/**
 * Tool search with faceted filtering.
 *
 * The dataset and facet metadata are injected by the page as JSON in
 * <script type="application/json"> blocks. Keeping this logic in a module
 * rather than inline in the page means it is bundled, cached separately,
 * and syntax-checked by the editor.
 */

const indexEl = document.getElementById('search-index');
const facetsEl = document.getElementById('search-facets');
const resultsEl = document.getElementById('results');
const countEl = document.getElementById('result-count');
const queryEl = document.getElementById('q');
const formEl = document.getElementById('search-form');

if (indexEl && facetsEl && resultsEl && countEl && queryEl && formEl) {
  const index = JSON.parse(indexEl.textContent);
  const facets = JSON.parse(facetsEl.textContent);
  const catNames = Object.fromEntries(facets.categories.map((c) => [c.value, c.label]));

  const groups = ['category', 'pricing', 'platform', 'useCase'];
  const state = {
    q: '',
    category: new Set(),
    pricing: new Set(),
    platform: new Set(),
    useCase: new Set(),
    free: false,
    api: false,
    oss: false,
    sort: 'relevance'
  };

  const esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );

  const corpus = (t) =>
    [
      t.n,
      ...t.p,
      t.d,
      catNames[t.c] || '',
      t.c,
      t.sc.replace(/-/g, ' '),
      t.co,
      t.pr,
      t.uc.join(' '),
      t.tu.join(' '),
      t.os.join(' ')
    ]
      .join(' ')
      .toLowerCase();

  function score(t) {
    const terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const name = t.n.toLowerCase();
    const previous = t.p.join(' ').toLowerCase();
    const sub = t.sc.replace(/-/g, ' ');
    const body = corpus(t);
    let total = 0;
    for (const term of terms) {
      if (name.startsWith(term)) total += 12;
      else if (name.includes(term)) total += 8;
      if (previous.includes(term)) total += 10;
      if (sub.includes(term)) total += 4;
      if (body.includes(term)) total += 2;
    }
    return total;
  }

  function matches(t) {
    if (state.category.size && !state.category.has(t.c)) return false;
    if (state.pricing.size && !state.pricing.has(t.pr)) return false;
    if (state.platform.size && !state.platform.some((p) => t.os.includes(p))) return false;
    if (state.useCase.size && !state.useCase.some((u) => t.uc.includes(u))) return false;
    if (state.free && !t.f) return false;
    if (state.api && !t.a) return false;
    if (state.oss && !t.o) return false;
    return true;
  }

  function writeUrl() {
    const url = new URL(window.location.href);
    const p = url.searchParams;
    p.delete('q');
    for (const g of groups) p.delete(g);
    p.delete('free');
    p.delete('api');
    p.delete('openSource');
    p.delete('sort');
    if (state.q) p.set('q', state.q);
    for (const g of groups) if (state[g].size) p.set(g, [...state[g]].join(','));
    if (state.free) p.set('free', '1');
    if (state.api) p.set('api', '1');
    if (state.oss) p.set('openSource', '1');
    if (state.sort !== 'relevance') p.set('sort', state.sort);
    window.history.replaceState({}, '', url);
  }

  function readUrl() {
    const p = new URLSearchParams(window.location.search);
    state.q = p.get('q') || '';
    for (const g of groups) state[g] = new Set((p.get(g) || '').split(',').filter(Boolean));
    state.free = p.get('free') === '1';
    state.api = p.get('api') === '1';
    state.oss = p.get('openSource') === '1';
    const requested = p.get('sort');
    state.sort = facets.sorts.some((s) => s.value === requested) ? requested : 'relevance';

    queryEl.value = state.q;
    for (const input of document.querySelectorAll('input[data-group]')) {
      input.checked = state[input.dataset.group].has(input.value);
    }
    document.getElementById('f-free').checked = state.free;
    document.getElementById('f-api').checked = state.api;
    document.getElementById('f-oss').checked = state.oss;
    document.getElementById('sort').value = state.sort;
  }

  function render() {
    let rows = index.filter(matches);

    if (state.q.trim()) {
      rows = rows
        .map((t) => ({ t, s: score(t) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || a.t.r - b.t.r)
        .map((x) => x.t);
    } else {
      rows.sort((a, b) => a.r - b.r);
    }
    if (state.sort === 'name-asc') rows.sort((a, b) => a.n.localeCompare(b.n));
    if (state.sort === 'recently-added') rows.sort((a, b) => b.l.localeCompare(a.l));
    if (state.sort === 'price-asc') rows.sort((a, b) => Number(b.f) - Number(a.f) || a.r - b.r);

    const active =
      groups.reduce((n, g) => n + state[g].size, 0) +
      (state.free ? 1 : 0) +
      (state.api ? 1 : 0) +
      (state.oss ? 1 : 0);
    const suffix = active
      ? ` · ${active} filter${active === 1 ? '' : 's'}`
      : '';
    countEl.textContent = `${rows.length} of ${index.length} tools${suffix}`;

    if (!rows.length) {
      resultsEl.innerHTML =
        '<p class="kicker">No tools match these filters. Remove one, or <a href="/ai-tools">browse the full directory</a>.</p>';
      return;
    }

    resultsEl.innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Category</th>
              <th scope="col">Pricing</th>
              <th scope="col">Free</th>
              <th scope="col">API</th>
              <th scope="col">Verified</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (t) => `<tr>
                  <th scope="row"><a href="/tool/${esc(t.s)}">${esc(t.n)}</a>${
                    t.st !== 'active'
                      ? ` <span class="status-tag">${esc(t.st)}</span>`
                      : ''
                  }</th>
                  <td><a href="/category/${esc(t.c)}">${esc(catNames[t.c] || t.c)}</a></td>
                  <td>${esc(t.pr)}</td>
                  <td>${t.f ? 'Yes' : 'No'}</td>
                  <td>${t.a ? 'Yes' : 'No'}</td>
                  <td><time datetime="${esc(t.v)}">${esc(t.v)}</time></td>
                  <td>${esc(t.d)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
  }

  function buildFacets() {
    const renderGroup = (hostId, items, group) => {
      const host = document.getElementById(hostId);
      host.innerHTML = items
        .map(
          (i) =>
            `<li><label><input type="checkbox" data-group="${group}" value="${esc(
              i.value
            )}"> ${esc(i.label)} <span class="muted">(${i.count})</span></label></li>`
        )
        .join('');
    };

    renderGroup('f-category', facets.categories, 'category');
    renderGroup('f-pricing', facets.pricing, 'pricing');
    renderGroup('f-platform', facets.platforms, 'platform');
    renderGroup(
      'f-usecase',
      Object.entries(facets.useCases)
        .filter(([, v]) => v.count > 0)
        .sort((a, b) => b[1].count - a[1].count)
        .map(([value, v]) => ({ value, label: v.label, count: v.count })),
      'useCase'
    );

    const sortEl = document.getElementById('sort');
    sortEl.innerHTML = facets.sorts
      .map((s) => `<option value="${esc(s.value)}">${esc(s.label)}</option>`)
      .join('');

    for (const input of document.querySelectorAll('input[data-group]')) {
      input.addEventListener('change', () => {
        const group = input.dataset.group;
        if (input.checked) state[group].add(input.value);
        else state[group].delete(input.value);
        writeUrl();
        render();
      });
    }

    const toggle = (id, key) => {
      const node = document.getElementById(id);
      node.addEventListener('change', (e) => {
        state[key] = e.target.checked;
        writeUrl();
        render();
      });
    };
    toggle('f-free', 'free');
    toggle('f-api', 'api');
    toggle('f-oss', 'oss');

    sortEl.addEventListener('change', (e) => {
      state.sort = e.target.value;
      writeUrl();
      render();
    });

    document.getElementById('reset').addEventListener('click', () => {
      state.q = '';
      for (const g of groups) state[g].clear();
      state.free = false;
      state.api = false;
      state.oss = false;
      state.sort = 'relevance';
      queryEl.value = '';
      for (const input of document.querySelectorAll('input[data-group]')) input.checked = false;
      document.getElementById('f-free').checked = false;
      document.getElementById('f-api').checked = false;
      document.getElementById('f-oss').checked = false;
      sortEl.value = 'relevance';
      writeUrl();
      render();
    });
  }

  buildFacets();
  readUrl();

  queryEl.addEventListener('input', (e) => {
    state.q = e.target.value;
    writeUrl();
    render();
  });
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    writeUrl();
    render();
  });

  render();
}
