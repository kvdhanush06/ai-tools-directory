/** Match an exact token or a single edit on a longer query token. */
export function matchesSearchTerm(queryToken: string, candidateToken: string): boolean {
  if (queryToken === candidateToken) return true;
  if (queryToken.length < 5 || Math.abs(queryToken.length - candidateToken.length) > 1) return false;

  let queryIndex = 0;
  let candidateIndex = 0;
  let edits = 0;
  while (queryIndex < queryToken.length && candidateIndex < candidateToken.length) {
    if (queryToken[queryIndex] === candidateToken[candidateIndex]) {
      queryIndex++;
      candidateIndex++;
      continue;
    }

    edits++;
    if (edits > 1) return false;
    if (queryToken.length === candidateToken.length
      && queryToken[queryIndex] === candidateToken[candidateIndex + 1]
      && queryToken[queryIndex + 1] === candidateToken[candidateIndex]) {
      queryIndex += 2;
      candidateIndex += 2;
    } else if (queryToken.length > candidateToken.length) {
      queryIndex++;
    } else if (queryToken.length < candidateToken.length) {
      candidateIndex++;
    } else {
      queryIndex++;
      candidateIndex++;
    }
  }

  return edits + Number(queryIndex < queryToken.length || candidateIndex < candidateToken.length) <= 1;
}
