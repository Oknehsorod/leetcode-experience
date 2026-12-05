function removeDuplicates(nums: number[]): number {
  if (nums.length === 0) return 0;

  let write = 1;

  for (let read = 1; read < nums.length; read++) {
    debugger;
    if (nums[read] !== nums[read - 1]) {
      nums[write] = nums[read];
      write++;
    }
  }

  return write;
}

/*
Time: O(n)
Space: O(1)
*/

console.log(removeDuplicates([1, 1, 2]));
console.log(removeDuplicates([1, 2, 2]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));
