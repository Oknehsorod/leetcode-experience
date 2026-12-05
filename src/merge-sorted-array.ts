function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let l = m - 1,
    r = n - 1,
    write = m + n - 1;

  while (r >= 0) {
    const leftNum = nums1[l],
      rightNum = nums2[r];

    if (l >= 0 && leftNum > rightNum) {
      nums1[write] = nums1[l];
      l--;
    } else {
      nums1[write] = nums2[r];
      r--;
    }
    write--;
  }

  debugger;
}

/*
Time Complexity: O(m+n)
Space Complexity: O(1)
*/

console.log(merge([2, 0], 1, [1], 1));
// console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));
// console.log(merge([1], 1, [], 0));
// console.log(merge([0], 0, [1], 1));
