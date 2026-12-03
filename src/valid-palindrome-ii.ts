const helper = (s: string, l: number, r: number) => {
  while (l < r) {
    if (s[l] !== s[r]) return false;
    l++;
    r--;
  }

  return true;
};

function validPalindrome(s: string): boolean {
  let left = 0,
    right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right])
      return helper(s, left + 1, right) || helper(s, left, right - 1);
    left++;
    right--;
  }

  debugger;

  return true;
}

/*
Time Complexity: O(2n) = O(n)
Space Complexity: O(1)
*/

console.log(validPalindrome('abc'));
