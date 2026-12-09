function minSubArrayLen(target: number, nums: number[]): number {
  const n = nums.length;
  let l = 0,
    r = 0,
    sum = nums[l];

  let result = Infinity;
  while (r < n) {
    // debugger;
    if (sum >= target) {
      result = Math.min(result, r - l + 1);
      sum -= nums[l];
      l++;
    } else {
      r++;
      sum += nums[r];
    }
  }

  return result === Infinity ? 0 : result;
}

/*
Time: O(n)
Space: O(1)
*/

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));
console.log(minSubArrayLen(11, [1, 2, 3, 4, 5]));
console.log(minSubArrayLen(6, [10, 2, 3]));
