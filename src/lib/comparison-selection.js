export function canonicalComparisonSlugs(slugs, validSlugs, limit = 4) {
  return [...new Set(slugs.filter((slug) => validSlugs.has(slug)))].sort().slice(0, limit);
}

export function comparisonShareUrl(slugs, pathname = '/compare/builder') {
  const params = new URLSearchParams();
  for (const slug of [...new Set(slugs)].sort()) params.append('tools', slug);
  return `${pathname}${params.size ? `?${params}` : ''}`;
}
