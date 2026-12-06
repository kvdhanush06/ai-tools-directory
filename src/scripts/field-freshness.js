/** Refresh displayed labels and structured data from their stored review dates. */
export function refreshFieldFreshness(root, today = new Date().toISOString().slice(0, 10)) {
  let labelsChanged = false;
  for (const fieldMarker of root.querySelectorAll('[data-review-due]')) {
    if (fieldMarker.dataset.reviewDue < today && !fieldMarker.textContent) {
      fieldMarker.textContent = ' · Stale';
      labelsChanged = true;
    }
  }
  return labelsChanged;
}

export function refreshToolFreshness(root, today = new Date().toISOString().slice(0, 10)) {
  const labelsChanged = refreshFieldFreshness(root, today);
  const structuredDataElement = root.getElementById('tool-structured-data');
  if (!structuredDataElement?.textContent) return;

  const applicationReviewDates = JSON.parse(structuredDataElement.dataset.applicationReviewDates ?? '{}');
  const offerReviewDates = JSON.parse(structuredDataElement.dataset.offerReviewDates ?? '[]');
  const expiredFieldPaths = Object.keys(applicationReviewDates).filter((fieldPath) => applicationReviewDates[fieldPath] < today);
  const structuredData = JSON.parse(structuredDataElement.textContent);
  const application = structuredData['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
  const hasExpiredOfferReview = offerReviewDates.some((reviewDate) => reviewDate < today);
  const hasExpiredOffer = hasExpiredOfferReview || application?.offers?.some(({ priceValidUntil }) => priceValidUntil && priceValidUntil < today);
  if (!labelsChanged && expiredFieldPaths.length === 0 && !hasExpiredOffer) return;

  for (const fieldPath of expiredFieldPaths) {
    if (fieldPath === 'author.address') {
      if (application?.author) delete application.author.address;
    } else if (fieldPath.startsWith('operatingSystem.')) {
      if (application?.operatingSystem) {
        const operatingSystem = fieldPath.slice('operatingSystem.'.length);
        const remaining = application.operatingSystem.split(', ').filter((item) => item !== operatingSystem);
        if (remaining.length) application.operatingSystem = remaining.join(', ');
        else delete application.operatingSystem;
      }
    } else if (fieldPath.startsWith('alternateName.')) {
      if (application?.alternateName) {
        const alternateName = fieldPath.slice('alternateName.'.length);
        const remaining = application.alternateName.filter((item) => item !== alternateName);
        if (remaining.length) application.alternateName = remaining;
        else delete application.alternateName;
      }
    } else if (application) {
      delete application[fieldPath];
    }
    delete applicationReviewDates[fieldPath];
  }
  if (hasExpiredOfferReview && application?.offers) application.offers = [];
  if (application?.offers) {
    application.offers = application.offers.filter(({ priceValidUntil }) => !priceValidUntil || priceValidUntil >= today);
    if (!application.offers.some(({ price }) => price === '0.00') && application.isAccessibleForFree === true) {
      delete application.isAccessibleForFree;
    }
    if (!application.offers.length) delete application.offers;
  }

  const faq = structuredData['@graph'].find((node) => node['@type'] === 'FAQPage');
  if (labelsChanged && faq) {
    root.querySelectorAll('[data-faq-answer]').forEach((answer, index) => {
      faq.mainEntity[index].acceptedAnswer.text = answer.textContent?.replace(/\s+/g, ' ').trim();
    });
  }
  structuredDataElement.dataset.applicationReviewDates = JSON.stringify(applicationReviewDates);
  structuredDataElement.dataset.offerReviewDates = JSON.stringify(offerReviewDates.filter((reviewDate) => reviewDate >= today));
  structuredDataElement.textContent = JSON.stringify(structuredData);
}
