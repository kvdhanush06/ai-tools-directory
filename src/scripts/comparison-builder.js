import { canonicalComparisonSlugs, comparisonShareUrl } from '../lib/comparison-selection.js';

const dataNode = document.getElementById('comparison-data');
const form = document.getElementById('comparison-builder');
const select = document.getElementById('tools');
const output = document.getElementById('comparison-result');
const clear = document.getElementById('clear-comparison');

if (dataNode && form && select && output && clear) {
  const { toolOptions, facts } = JSON.parse(dataNode.textContent);
  const names = Object.fromEntries(toolOptions.map(({ slug, name }) => [slug, name]));
  const validSlugs = new Set(Object.keys(names));

  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function render() {
    const params = new URLSearchParams(window.location.search);
    const selected = canonicalComparisonSlugs(params.getAll('tools').flatMap((value) => value.split(',')), validSlugs);
    for (const option of select.options) option.selected = selected.includes(option.value);

    if (selected.length < 2) {
      output.replaceChildren(element('p', 'Select at least two tools to start a comparison.'));
      return;
    }

    const table = element('table', undefined, 'table compare-table');
    table.append(element('caption', 'Evidence-aware tool comparison'));
    const head = element('thead');
    const header = element('tr');
    header.append(element('th', 'Attribute'));
    for (const slug of selected) {
      const th = element('th');
      th.scope = 'col';
      const link = element('a', names[slug]);
      link.href = `/tool/${slug}`;
      th.append(link);
      header.append(th);
    }
    head.append(header);
    table.append(head);

    const body = element('tbody');
    for (const fact of facts) {
      const row = element('tr');
      const label = element('th', fact.label);
      label.scope = 'row';
      row.append(label);
      for (const slug of selected) {
        const data = fact.cells[slug];
        const td = element('td');
        td.append(element('span', data.value));
        td.append(element('small', data.status, 'kicker'));
        for (const source of data.sources) {
          const link = element('a', source.title);
          link.href = source.url;
          link.rel = 'nofollow noopener';
          link.target = '_blank';
          td.append(link, document.createTextNode(' '));
          const time = element('time', source.checkedAt);
          time.dateTime = source.checkedAt;
          td.append(time, document.createElement('br'));
        }
        row.append(td);
      }
      body.append(row);
    }
    table.append(body);

    const wrapper = element('div', undefined, 'table-wrap');
    wrapper.append(table);
    const share = element('p');
    const link = element('a', 'Share this comparison');
    link.href = comparisonShareUrl(selected, window.location.pathname);
    share.append(link);
    output.replaceChildren(wrapper, share);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = canonicalComparisonSlugs([...select.selectedOptions].map(({ value }) => value), validSlugs, Infinity);
    if (selected.length > 4) {
      output.replaceChildren(element('p', 'Choose no more than four tools.', 'error'));
      output.firstElementChild.setAttribute('role', 'alert');
      return;
    }
    if (selected.length < 2) {
      output.replaceChildren(element('p', 'Choose at least two tools.', 'error'));
      output.firstElementChild.setAttribute('role', 'alert');
      return;
    }
    const params = new URLSearchParams();
    for (const slug of selected) params.append('tools', slug);
    window.history.pushState({}, '', `${window.location.pathname}?${params}`);
    render();
  });

  clear.addEventListener('click', () => {
    for (const option of select.options) option.selected = false;
    window.history.pushState({}, '', window.location.pathname);
    render();
  });
  window.addEventListener('popstate', render);
  render();
}
