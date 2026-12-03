function reverseString(s: string[]): void {
  const n = s.length;
  let i = 0,
    j = n - 1;
  while (i < j) {
    const tmp = s[j];
    s[j] = s[i];
    s[i] = tmp;
    i++;
    j--;
  }
}

/*
Time Complexity: O(n/2) = O(n)
Space Complexity: O(1)
*/

console.log(reverseString(['h', 'e', 'l', 'l', 'o']));
console.log(reverseString(['h', 'e', 'l', 'o']));
