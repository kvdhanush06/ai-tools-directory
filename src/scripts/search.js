/**
 * Tool search with faceted filtering.
 *
 * The dataset and facet metadata are injected by the page as JSON in
 * <script type="application/json"> blocks. Keeping this logic in a module
 * rather than inline in the page means it is bundled, cached separately,
 * and syntax-checked by the editor.
 */

export function isKnownFact(tool, key) {
  const field = key === 'free' ? 'f' : key === 'api' ? 'a' : key === 'openSource' ? 'o' : 'pr';
  return Boolean(tool?.known?.[key]) && tool[field] !== null && tool[field] !== undefined;
}

export function factLabel(tool, key) {
  if (!isKnownFact(tool, key)) return 'Not verified';
  const value = tool[key === 'free' ? 'f' : key === 'api' ? 'a' : key === 'openSource' ? 'o' : 'pr'];
  if (key === 'pricing') return value;
  return value ? 'Yes' : 'No';
}

export function sortFreePlansFirst(tools) {
  return [...tools].sort((a, b) => Number(isKnownFact(b, 'free')) - Number(isKnownFact(a, 'free'))
    || Number(Boolean(b.f)) - Number(Boolean(a.f))
    || a.r - b.r);
}

const indexEl = typeof document === 'undefined' ? null : document.getElementById('search-index');
const facetsEl = typeof document === 'undefined' ? null : document.getElementById('search-facets');
const resultsEl = typeof document === 'undefined' ? null : document.getElementById('results');
const countEl = typeof document === 'undefined' ? null : document.getElementById('result-count');
const queryEl = typeof document === 'undefined' ? null : document.getElementById('q');
const formEl = typeof document === 'undefined' ? null : document.getElementById('search-form');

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

  const normalize = (value) => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');

  const esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );

  const corpus = (t) =>
    [
      t.n,
      ...t.p,
      t.d, t.ds, t.fn.join(' '), t.it.join(' '), t.pn,
      catNames[t.c] || '',
      t.c,
      t.sc.replace(/-/g, ' '),
      t.known.pricing ? t.pr : '',
      t.uc.join(' '),
      t.tu.join(' '),
      t.os.join(' ')
    ]
      .map(normalize).join(' ');

  function score(t) {
    const query = normalize(state.q);
    const terms = query.split(' ').filter(Boolean);
    const name = normalize(t.n);
    const previous = normalize(t.p.join(' '));
    const body = corpus(t);
    if (!terms.every((term) => body.includes(term))) return 0;
    let total = name === query ? 1000 : name.startsWith(query) ? 500 : name.includes(query) ? 250 : 0;
    for (const term of terms) {
      if (name.split(' ').includes(term)) total += 100;
      else if (name.includes(term)) total += 60;
      if (previous.split(' ').includes(term)) total += 45;
      if (t.fn.some((f) => normalize(f).split(' ').includes(term))) total += 30;
      total += 5;
    }
    return total;
  }

  function matches(t) {
    if (state.category.size && !state.category.has(t.c)) return false;
    if (state.pricing.size && (!isKnownFact(t, 'pricing') || !state.pricing.has(t.pr))) return false;
    if (state.platform.size && !state.platform.some((p) => t.os.includes(p))) return false;
    if (state.useCase.size && !state.useCase.some((u) => t.uc.includes(u))) return false;
    if (state.free && (!isKnownFact(t, 'free') || !t.f)) return false;
    if (state.api && (!isKnownFact(t, 'api') || !t.a)) return false;
    if (state.oss && (!isKnownFact(t, 'openSource') || !t.o)) return false;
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
    for (const g of groups) for (const value of state[g]) p.append(g, value);
    if (state.free) p.set('free', '1');
    if (state.api) p.set('api', '1');
    if (state.oss) p.set('openSource', '1');
    if (state.sort !== 'relevance') p.set('sort', state.sort);
    window.history.replaceState({}, '', url);
  }

  function readUrl() {
    const p = new URLSearchParams(window.location.search);
    state.q = p.get('q') || '';
    for (const g of groups) state[g] = new Set(p.getAll(g).flatMap((v) => v.split(',')).map((x) => x.trim()).filter(Boolean));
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
        .sort((a, b) => b.s - a.s || a.t.n.localeCompare(b.t.n) || a.t.s.localeCompare(b.t.s))
        .map((x) => x.t);
    } else {
      rows.sort((a, b) => a.r - b.r);
    }
    if (state.sort === 'name-asc') rows.sort((a, b) => a.n.localeCompare(b.n));
    if (state.sort === 'name-desc') rows.sort((a, b) => b.n.localeCompare(a.n));
    if (state.sort === 'price-asc') rows = sortFreePlansFirst(rows);
    if (state.sort === 'editorial' || (!state.q.trim() && state.sort === 'relevance')) rows.sort((a, b) => a.r - b.r || a.n.localeCompare(b.n));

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
      resultsEl.innerHTML = `<div class="kicker"><p>No tools match ${state.q.trim() ? `“${esc(state.q)}”` : 'these filters'}.</p><p>Try a broader query, clear filters, or browse a category:</p><ul>${facets.categories.slice(0, 8).map((c) => `<li><a href="/category/${esc(c.value)}">${esc(c.label)}</a></li>`).join('')}</ul><button type="button" id="zero-reset">Clear all filters</button><p><a href="/ai-tools">Browse the full directory</a></p></div>`;
      document.getElementById('zero-reset')?.addEventListener('click', () => document.getElementById('reset').click());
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
              <th scope="col">Evidence</th>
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
                  <td>${esc(factLabel(t, 'pricing'))}</td>
                  <td>${esc(factLabel(t, 'free'))}</td>
                  <td>${esc(factLabel(t, 'api'))}</td>
                  <td>${[['Pricing', t.evidence.pricing], ['Free plan', t.evidence.free], ['API', t.evidence.api], ['Description', t.evidence.description]].map(([label, sources]) => sources.length ? `<span>${esc(label)}: ${sources.slice(0, 2).map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a> <time datetime="${esc(source.checkedAt)}">${esc(source.checkedAt)}</time>`).join(', ')}</span>` : '').filter(Boolean).join('<br>') || 'No field evidence provided'}</td>
                  <td>${esc(t.ds || t.d || 'No field evidence provided')}</td>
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
            )}" ${i.count === 0 ? 'disabled' : ''}> ${esc(i.label)} <span class="muted">(${i.count})</span></label></li>`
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
  window.addEventListener('popstate', () => { readUrl(); render(); });

  render();
}
