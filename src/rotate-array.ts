function reverse(nums: number[], l: number, r: number) {
  while (l < r) {
    const tmp = nums[l];
    nums[l] = nums[r];
    nums[r] = tmp;
    l++;
    r--;
  }
}

function rotate(nums: number[], k: number): void {
  const n = nums.length;

  if (n <= 1) return;

  const steps = k % n;

  reverse(nums, 0, n - 1);
  reverse(nums, 0, steps - 1);
  reverse(nums, steps, n - 1);

  debugger;
}

/*
Time Complexity: O(3n) = O(n)
Space Complexity: O(1)
*/

console.log(rotate([1, 2, 3, 4, 5, 6, 7], 3));
