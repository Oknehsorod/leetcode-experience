function searchInsert(nums: number[], target: number): number {
  if (nums.length === 0) return 0;
  if (nums.at(-1)! < target) return nums.length;
  if (nums[0] > target) return 0;

  const n = nums.length;
  let l = 0,
    r = n - 1;

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const midNum = nums[mid];
    debugger;

    if (midNum === target) {
      return mid;
    } else if (midNum > target) {
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }

  debugger;

  return l;
}

/*
Time: O(log n)
Space: O(1)
*/

console.log(searchInsert([1, 3, 5, 6], 5));
// console.log(searchInsert([1, 3], 1));
