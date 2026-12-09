function findClosestElements(arr: number[], k: number, x: number): number[] {
  const n = arr.length;
  let l = 0,
    r = n - 1;

  while (r - l + 1 > k) {
    if (Math.abs(arr[l] - x) > Math.abs(arr[r] - x)) {
      l++;
    } else {
      r--;
    }
  }

  debugger;

  return arr.slice(l, r + 1);
}

/*
Time: O(n)
Space: O(n)
*/

console.log(findClosestElements([1, 2, 3, 4, 5], 4, 3));
