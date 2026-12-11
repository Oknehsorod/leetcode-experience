function search(nums: number[], target: number): boolean {
  const n = nums.length;
  let l = 0,
    r = n - 1;

  while (l <= r) {
    const m = l + Math.floor((r - l) / 2);

    if (nums[m] === target) return true;

    if (nums[l] < nums[m]) {
      if (target >= nums[l] && target < nums[m]) {
        r = m - 1;
      } else {
        l = m + 1;
      }
    } else if (nums[l] > nums[m]) {
      if (target > nums[m] && target <= nums[r]) {
        l = m + 1;
      } else {
        r = m - 1;
      }
    } else {
      l++;
    }
  }

  return false;
}

/*
Time: O(log n)
Space: O(1)
*/

console.log(search([2, 5, 6, 0, 0, 1, 2], 0));
