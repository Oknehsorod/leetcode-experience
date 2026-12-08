function containsNearbyDuplicate(nums: number[], k: number): boolean {
  if (k < 1) return false;
  const n = nums.length;
  let l = 0,
    r = 0;

  const set = new Set<number>();

  while (r < n) {
    debugger;
    const rightNum = nums[r];

    if (set.has(rightNum)) return true;
    set.add(rightNum);

    if (r - l >= k) {
      set.delete(nums[l]);
      l++;
    }
    r++;
  }

  return false;
}

/*
Time: O(n)
Space: O(n)
*/

// console.log(containsNearbyDuplicate([1, 2, 3, 1], 3));
// console.log(containsNearbyDuplicate([1, 0, 1, 1], 1));
// console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2));
console.log(containsNearbyDuplicate([0, 1, 2, 3, 2, 5], 3));
