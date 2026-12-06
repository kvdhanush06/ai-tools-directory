import { canonicalComparisonSlugs, comparisonShareUrl } from '../lib/comparison-selection.js';

const comparisonDataElement = document.getElementById('comparison-data');
const form = document.getElementById('comparison-builder');
const toolSelect = document.getElementById('tools');
const resultElement = document.getElementById('comparison-result');
const clearButton = document.getElementById('clear-comparison');

if (comparisonDataElement && form && toolSelect && resultElement && clearButton) {
  const { toolOptions, facts } = JSON.parse(comparisonDataElement.textContent);
  const toolNames = Object.fromEntries(toolOptions.map(({ slug, name }) => [slug, name]));
  const validToolSlugs = new Set(Object.keys(toolNames));

  const createElement = (tagName, text, className) => {
    const element = document.createElement(tagName);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  function renderComparison() {
    const params = new URLSearchParams(window.location.search);
    const selectedToolSlugs = canonicalComparisonSlugs(
      params.getAll('tools').flatMap((value) => value.split(',')), validToolSlugs
    );
    for (const option of toolSelect.options) option.selected = selectedToolSlugs.includes(option.value);

    if (selectedToolSlugs.length < 2) {
      resultElement.replaceChildren(createElement('p', 'Select at least two tools to start a comparison.'));
      return;
    }

    const table = createElement('table', undefined, 'table compare-table');
    table.append(createElement('caption', 'Evidence-aware tool comparison'));
    const tableHead = createElement('thead');
    const headerRow = createElement('tr');
    headerRow.append(createElement('th', 'Attribute'));
    for (const toolSlug of selectedToolSlugs) {
      const heading = createElement('th');
      heading.scope = 'col';
      const toolLink = createElement('a', toolNames[toolSlug]);
      toolLink.href = `/tool/${toolSlug}`;
      heading.append(toolLink);
      headerRow.append(heading);
    }
    tableHead.append(headerRow);
    table.append(tableHead);

    const tableBody = createElement('tbody');
    for (const fact of facts) {
      const row = createElement('tr');
      const rowHeading = createElement('th', fact.label);
      rowHeading.scope = 'row';
      row.append(rowHeading);
      for (const toolSlug of selectedToolSlugs) {
        const cellData = fact.cells[toolSlug];
        const cell = createElement('td');
        cell.append(createElement('span', cellData.value));
        cell.append(createElement('small', cellData.status, 'kicker'));
        for (const source of cellData.sources) {
          const sourceLink = createElement('a', source.title);
          sourceLink.href = source.url;
          sourceLink.rel = 'nofollow noopener';
          sourceLink.target = '_blank';
          cell.append(sourceLink, document.createTextNode(' '));
          const checkedAt = createElement('time', source.checkedAt);
          checkedAt.dateTime = source.checkedAt;
          cell.append(checkedAt, document.createElement('br'));
        }
        row.append(cell);
      }
      tableBody.append(row);
    }
    table.append(tableBody);

    const wrapper = createElement('div', undefined, 'table-wrap');
    wrapper.append(table);
    const share = createElement('p');
    const link = createElement('a', 'Share this comparison');
    link.href = comparisonShareUrl(selectedToolSlugs, window.location.pathname);
    share.append(link);
    resultElement.replaceChildren(wrapper, share);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selectedToolSlugs = canonicalComparisonSlugs(
      [...toolSelect.selectedOptions].map(({ value }) => value), validToolSlugs, Infinity
    );
    if (selectedToolSlugs.length > 4) {
      resultElement.replaceChildren(createElement('p', 'Choose no more than four tools.', 'error'));
      resultElement.firstElementChild.setAttribute('role', 'alert');
      return;
    }
    if (selectedToolSlugs.length < 2) {
      resultElement.replaceChildren(createElement('p', 'Choose at least two tools.', 'error'));
      resultElement.firstElementChild.setAttribute('role', 'alert');
      return;
    }
    const params = new URLSearchParams();
    for (const toolSlug of selectedToolSlugs) params.append('tools', toolSlug);
    window.history.pushState({}, '', `${window.location.pathname}?${params}`);
    renderComparison();
  });

  clearButton.addEventListener('click', () => {
    for (const option of toolSelect.options) option.selected = false;
    window.history.pushState({}, '', window.location.pathname);
    renderComparison();
  });
  window.addEventListener('popstate', renderComparison);
  renderComparison();
}
