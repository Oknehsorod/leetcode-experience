function mergeAlternately(word1: string, word2: string): string {
  const n1 = word1.length,
    n2 = word2.length;
  const n = Math.max(n1, n2);

  let result = '';

  for (let i = 0; i < n; i++) {
    result += word1[i] ?? '';
    result += word2[i] ?? '';
  }

  return result;
}

/*
Time Complexity: O(max(n1, n2)) - longest length
Space Complexity: O(n1 + n2)
*/

console.log(mergeAlternately('abc', 'pqr'));
