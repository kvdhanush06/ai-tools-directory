import { matchesSearchTerm } from '../lib/search-match.ts';

export function isKnownFact(tool, factName) {
  const fieldName = factName === 'free' ? 'freePlan' : factName;
  return Boolean(tool?.verified?.[fieldName]) && tool[fieldName] !== null && tool[fieldName] !== undefined;
}

export function factLabel(tool, factName) {
  if (!isKnownFact(tool, factName)) return 'Not verified';
  const fieldName = factName === 'free' ? 'freePlan' : factName;
  const value = tool[fieldName];
  return factName === 'pricing' ? value : value ? 'Yes' : 'No';
}

export function sortFreePlansFirst(tools) {
  return [...tools].sort((first, second) =>
    Number(isKnownFact(second, 'freePlan')) - Number(isKnownFact(first, 'freePlan'))
    || Number(Boolean(second.freePlan)) - Number(Boolean(first.freePlan))
    || first.editorRank - second.editorRank
  );
}

const searchIndexElement = typeof document === 'undefined' ? null : document.getElementById('search-index');
const searchFacetsElement = typeof document === 'undefined' ? null : document.getElementById('search-facets');
const resultsElement = typeof document === 'undefined' ? null : document.getElementById('results');
const resultCountElement = typeof document === 'undefined' ? null : document.getElementById('result-count');
const queryInput = typeof document === 'undefined' ? null : document.getElementById('q');
const searchForm = typeof document === 'undefined' ? null : document.getElementById('search-form');

if (searchIndexElement && searchFacetsElement && resultsElement && resultCountElement && queryInput && searchForm) {
  const tools = JSON.parse(searchIndexElement.textContent);
  const facets = JSON.parse(searchFacetsElement.textContent);
  const categoryNames = Object.fromEntries(facets.categories.map(({ value, label }) => [value, label]));
  const facetGroups = ['category', 'subcategory', 'pricing', 'platform', 'useCase', 'audience'];
  const state = {
    query: '',
    category: new Set(),
    subcategory: new Set(),
    pricing: new Set(),
    platform: new Set(),
    useCase: new Set(),
    audience: new Set(),
    free: false,
    api: false,
    openSource: false,
    sort: 'relevance'
  };

  const normalizeSearchText = (value) => String(value ?? '').normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');

  const escapeHtml = (value) => String(value ?? '').replace(
    /[&<>"']/g,
    (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]
  );

  function searchCorpus(tool) {
    return [
      tool.name,
      ...tool.previousNames,
      tool.description,
      tool.displayDescription,
      tool.features.join(' '),
      tool.integrations.join(' '),
      tool.pricingNote,
      categoryNames[tool.category] || '',
      tool.category,
      tool.subcategory.replace(/-/g, ' '),
      tool.subcategoryName,
      tool.verified.pricing ? tool.pricing : '',
      tool.useCases.join(' '),
      tool.useCaseNames.join(' '),
      tool.targetUsers.join(' '),
      tool.audienceNames.join(' '),
      tool.platforms.join(' ')
    ].map(normalizeSearchText).join(' ');
  }

  const searchCorpusBySlug = new Map(tools.map((tool) => [tool.slug, searchCorpus(tool)]));
  const searchTokens = new Map([...searchCorpusBySlug].map(([slug, corpus]) => [
    slug,
    [...new Set(corpus.split(' ').filter(Boolean))]
  ]));

  function scoreTool(tool) {
    const query = normalizeSearchText(state.query);
    const terms = query.split(' ').filter(Boolean);
    const normalizedName = normalizeSearchText(tool.name);
    const normalizedPreviousNames = normalizeSearchText(tool.previousNames.join(' '));
    const corpus = searchCorpusBySlug.get(tool.slug) || '';
    const toolTokens = searchTokens.get(tool.slug) || [];
    if (!terms.every((term) => corpus.includes(term)
      || toolTokens.some((token) => matchesSearchTerm(term, token)))) return 0;

    let score = normalizedName === query ? 1000
      : normalizedName.startsWith(query) ? 500
        : normalizedName.includes(query) ? 250
          : 0;

    for (const term of terms) {
      if (normalizedName.split(' ').includes(term)) score += 100;
      else if (normalizedName.includes(term)) score += 60;
      if (normalizedPreviousNames.split(' ').includes(term)) score += 45;
      if (tool.features.some((feature) => normalizeSearchText(feature).split(' ').includes(term))) score += 30;
      score += 5;
    }
    return score;
  }

  function matchesFacets(tool) {
    if (state.category.size && !state.category.has(tool.category)) return false;
    if (state.subcategory.size && !state.subcategory.has(tool.subcategory)) return false;
    if (state.pricing.size && (!isKnownFact(tool, 'pricing') || !state.pricing.has(tool.pricing))) return false;
    if (state.platform.size && !state.platform.some((platform) => tool.platforms.includes(platform))) return false;
    if (state.useCase.size && !state.useCase.some((useCase) => tool.useCases.includes(useCase))) return false;
    if (state.audience.size && !state.audience.some((audience) => tool.targetUsers.includes(audience))) return false;
    if (state.free && (!isKnownFact(tool, 'freePlan') || !tool.freePlan)) return false;
    if (state.api && (!isKnownFact(tool, 'api') || !tool.api)) return false;
    if (state.openSource && (!isKnownFact(tool, 'openSource') || !tool.openSource)) return false;
    return true;
  }

  function writeStateToUrl() {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    for (const key of [...facetGroups, 'q', 'free', 'api', 'openSource', 'sort']) params.delete(key);
    if (state.query) params.set('q', state.query);
    for (const group of facetGroups) {
      for (const value of state[group]) params.append(group, value);
    }
    if (state.free) params.set('free', '1');
    if (state.api) params.set('api', '1');
    if (state.openSource) params.set('openSource', '1');
    if (state.sort !== 'relevance') params.set('sort', state.sort);
    window.history.replaceState({}, '', url);
  }

  function restoreStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    state.query = params.get('q') || '';
    for (const group of facetGroups) {
      state[group] = new Set(params.getAll(group).flatMap((value) => value.split(',')).map((value) => value.trim()).filter(Boolean));
    }
    state.free = params.get('free') === '1';
    state.api = params.get('api') === '1';
    state.openSource = params.get('openSource') === '1';
    const requestedSort = params.get('sort');
    state.sort = facets.sorts.some(({ value }) => value === requestedSort) ? requestedSort : 'relevance';

    queryInput.value = state.query;
    for (const input of document.querySelectorAll('input[data-group]')) {
      input.checked = state[input.dataset.group].has(input.value);
    }
    document.getElementById('f-free').checked = state.free;
    document.getElementById('f-api').checked = state.api;
    document.getElementById('f-oss').checked = state.openSource;
    document.getElementById('sort').value = state.sort;
  }

  function renderResults() {
    let matchingTools = tools.filter(matchesFacets);

    if (state.query.trim()) {
      matchingTools = matchingTools
        .map((tool) => ({ tool, score: scoreTool(tool) }))
        .filter(({ score }) => score > 0)
        .sort((first, second) => second.score - first.score
          || first.tool.name.localeCompare(second.tool.name)
          || first.tool.slug.localeCompare(second.tool.slug))
        .map(({ tool }) => tool);
    } else {
      matchingTools.sort((first, second) => first.editorRank - second.editorRank);
    }

    if (state.sort === 'name-asc') matchingTools.sort((first, second) => first.name.localeCompare(second.name));
    if (state.sort === 'name-desc') matchingTools.sort((first, second) => second.name.localeCompare(first.name));
    if (state.sort === 'price-asc') matchingTools = sortFreePlansFirst(matchingTools);
    if (state.sort === 'editorial' || (!state.query.trim() && state.sort === 'relevance')) {
      matchingTools.sort((first, second) => first.editorRank - second.editorRank || first.name.localeCompare(second.name));
    }

    const activeFilterCount = facetGroups.reduce((count, group) => count + state[group].size, 0)
      + Number(state.free) + Number(state.api) + Number(state.openSource);
    const filterSummary = activeFilterCount
      ? ` · ${activeFilterCount} filter${activeFilterCount === 1 ? '' : 's'}`
      : '';
    resultCountElement.textContent = `${matchingTools.length} of ${tools.length} tools${filterSummary}`;

    if (!matchingTools.length) {
      renderNoResults();
      return;
    }
    renderToolTable(matchingTools);
  }

  function renderNoResults() {
    const queryMessage = state.query.trim()
      ? `“${escapeHtml(state.query)}”`
      : 'these filters';
    const categoryLinks = facets.categories.slice(0, 8)
      .map(({ value, label }) => `<li><a href="/category/${escapeHtml(value)}">${escapeHtml(label)}</a></li>`)
      .join('');

    resultsElement.innerHTML = `<div class="kicker"><p>No tools match ${queryMessage}.</p><p>Try a broader query, clear filters, or browse a category:</p><ul>${categoryLinks}</ul><button type="button" id="zero-reset">Clear all filters</button><p><a href="/ai-tools">Browse the full directory</a></p></div>`;
    document.getElementById('zero-reset')?.addEventListener('click', () => document.getElementById('reset').click());
  }

  function renderToolTable(matchingTools) {
    resultsElement.innerHTML = `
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
          <tbody>${matchingTools.map(renderToolRow).join('')}</tbody>
        </table>
      </div>`;
  }

  function renderToolRow(tool) {
    const statusLabel = tool.status !== 'active' ? ` <span class="status-tag">${escapeHtml(tool.status)}</span>` : '';
    const evidence = [
      ['Pricing', tool.evidence.pricing],
      ['Free plan', tool.evidence.freePlan],
      ['API', tool.evidence.api],
      ['Description', tool.evidence.description]
    ].map(([label, sources]) => sources.length
      ? `<span>${escapeHtml(label)}: ${sources.slice(0, 2).map(renderSourceLink).join(', ')}</span>`
      : '')
      .filter(Boolean)
      .join('<br>') || 'No field evidence provided';

    return `<tr>
      <th scope="row"><a href="/tool/${escapeHtml(tool.slug)}">${escapeHtml(tool.name)}</a>${statusLabel}</th>
      <td><a href="/category/${escapeHtml(tool.category)}">${escapeHtml(categoryNames[tool.category] || tool.category)}</a></td>
      <td>${escapeHtml(factLabel(tool, 'pricing'))}</td>
      <td>${escapeHtml(factLabel(tool, 'freePlan'))}</td>
      <td>${escapeHtml(factLabel(tool, 'api'))}</td>
      <td>${evidence}</td>
      <td>${escapeHtml(tool.displayDescription || tool.description || 'No field evidence provided')}</td>
    </tr>`;
  }

  function renderSourceLink(source) {
    return `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a> <time datetime="${escapeHtml(source.checkedAt)}">${escapeHtml(source.checkedAt)}</time>`;
  }

  function renderFacetControls() {
    function renderFacetGroup(elementId, items, groupName) {
      const groupElement = document.getElementById(elementId);
      groupElement.innerHTML = items.map(({ value, label, count }) =>
        `<li><label><input type="checkbox" data-group="${groupName}" value="${escapeHtml(value)}" ${count === 0 ? 'disabled' : ''}> ${escapeHtml(label)} <span class="muted">(${count})</span></label></li>`
      ).join('');
    }

    renderFacetGroup('f-category', facets.categories, 'category');
    renderFacetGroup('f-subcategory', facets.subcategories, 'subcategory');
    renderFacetGroup('f-pricing', facets.pricing, 'pricing');
    renderFacetGroup('f-platform', facets.platforms, 'platform');
    const useCases = Object.entries(facets.useCases)
      .filter(([, useCase]) => useCase.count > 0)
      .sort((first, second) => second[1].count - first[1].count)
      .map(([value, useCase]) => ({ value, label: useCase.label, count: useCase.count }));
    renderFacetGroup('f-usecase', useCases, 'useCase');
    renderFacetGroup('f-audience', facets.audiences, 'audience');

    const sortSelect = document.getElementById('sort');
    sortSelect.innerHTML = facets.sorts
      .map(({ value, label }) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`)
      .join('');

    for (const input of document.querySelectorAll('input[data-group]')) {
      input.addEventListener('change', () => {
        const groupName = input.dataset.group;
        if (input.checked) state[groupName].add(input.value);
        else state[groupName].delete(input.value);
        writeStateToUrl();
        renderResults();
      });
    }

    function bindToggle(elementId, stateKey) {
      document.getElementById(elementId).addEventListener('change', (event) => {
        state[stateKey] = event.target.checked;
        writeStateToUrl();
        renderResults();
      });
    }

    bindToggle('f-free', 'free');
    bindToggle('f-api', 'api');
    bindToggle('f-oss', 'openSource');

    sortSelect.addEventListener('change', (event) => {
      state.sort = event.target.value;
      writeStateToUrl();
      renderResults();
    });

    document.getElementById('reset').addEventListener('click', () => {
      state.query = '';
      for (const group of facetGroups) state[group].clear();
      state.free = false;
      state.api = false;
      state.openSource = false;
      state.sort = 'relevance';
      queryInput.value = '';
      for (const input of document.querySelectorAll('input[data-group]')) input.checked = false;
      document.getElementById('f-free').checked = false;
      document.getElementById('f-api').checked = false;
      document.getElementById('f-oss').checked = false;
      sortSelect.value = 'relevance';
      writeStateToUrl();
      renderResults();
    });
  }

  renderFacetControls();
  restoreStateFromUrl();

  queryInput.addEventListener('input', (event) => {
    state.query = event.target.value;
    writeStateToUrl();
    renderResults();
  });
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    writeStateToUrl();
    renderResults();
  });
  window.addEventListener('popstate', () => {
    restoreStateFromUrl();
    renderResults();
  });

  renderResults();
}
