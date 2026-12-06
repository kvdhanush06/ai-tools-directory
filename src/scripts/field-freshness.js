/** Refresh labels only. The page never fetches sources or changes evidence. */
export function refreshFieldFreshness(root, today = new Date().toISOString().slice(0, 10)) {
  let changed = false;
  for (const marker of root.querySelectorAll('[data-review-due]')) {
    if (marker.dataset.reviewDue < today && !marker.textContent) {
      marker.textContent = ' · Stale';
      changed = true;
    }
  }
  return changed;
}

export function refreshToolFreshness(root, today = new Date().toISOString().slice(0, 10)) {
  const labelsChanged = refreshFieldFreshness(root, today);
  const schema = root.getElementById('tool-structured-data');
  if (!schema?.textContent) return;

  const reviewDates = JSON.parse(schema.dataset.applicationReviewDates ?? '{}');
  const offerReviewDates = JSON.parse(schema.dataset.offerReviewDates ?? '[]');
  const expiredFields = Object.keys(reviewDates).filter((key) => reviewDates[key] < today);
  const graph = JSON.parse(schema.textContent);
  const application = graph['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
  const expiredOffer = offerReviewDates.some((date) => date < today);
  const hasExpiredOffer = expiredOffer || application?.offers?.some(({ priceValidUntil }) => priceValidUntil && priceValidUntil < today);
  if (!labelsChanged && expiredFields.length === 0 && !hasExpiredOffer) return;

  for (const key of expiredFields) {
    if (key === 'author.address') {
      if (application?.author) delete application.author.address;
    } else if (key.startsWith('operatingSystem.')) {
      if (application?.operatingSystem) {
        const label = key.slice('operatingSystem.'.length);
        const remaining = application.operatingSystem.split(', ').filter((item) => item !== label);
        if (remaining.length) application.operatingSystem = remaining.join(', ');
        else delete application.operatingSystem;
      }
    } else if (key.startsWith('alternateName.')) {
      if (application?.alternateName) {
        const label = key.slice('alternateName.'.length);
        const remaining = application.alternateName.filter((item) => item !== label);
        if (remaining.length) application.alternateName = remaining;
        else delete application.alternateName;
      }
    } else if (application) {
      delete application[key];
    }
    delete reviewDates[key];
  }
  if (expiredOffer && application?.offers) application.offers = [];
  if (application?.offers) {
    application.offers = application.offers.filter(({ priceValidUntil }) => !priceValidUntil || priceValidUntil >= today);
    if (!application.offers.some(({ price }) => price === '0.00') && application.isAccessibleForFree === true) {
      delete application.isAccessibleForFree;
    }
    if (!application.offers.length) delete application.offers;
  }

  const faq = graph['@graph'].find((node) => node['@type'] === 'FAQPage');
  if (labelsChanged && faq) {
    root.querySelectorAll('[data-faq-answer]').forEach((answer, index) => {
      faq.mainEntity[index].acceptedAnswer.text = answer.textContent?.replace(/\s+/g, ' ').trim();
    });
  }
  schema.dataset.applicationReviewDates = JSON.stringify(reviewDates);
  schema.dataset.offerReviewDates = JSON.stringify(offerReviewDates.filter((date) => date >= today));
  schema.textContent = JSON.stringify(graph);
}
