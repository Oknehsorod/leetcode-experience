function splitArray(nums: number[], k: number): number {
  const canSplit = (largest: number) => {
    let subarray = 1,
      curSum = 0;

    for (const num of nums) {
      curSum += num;
      if (curSum > largest) {
        subarray++;
        if (subarray > k) return false;
        curSum = num;
      }
    }
    return true;
  };

  let l = Math.max(...nums),
    r = nums.reduce((acc, cur) => acc + cur, 0),
    res = r;

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    if (canSplit(mid)) {
      res = mid;
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }
  return res;
}

/*
Time: O(n log s) = n - nums.length, s = sum(nums)
Space: O(1)
*/

console.log(splitArray([7, 2, 5, 10, 8], 2));
