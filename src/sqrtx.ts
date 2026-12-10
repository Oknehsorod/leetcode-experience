function mySqrt(x: number): number {
  if (x < 2) return x;

  let l = 1,
    r = Math.floor(x / 2),
    ans = 1;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const doubleMid = mid * mid;

    if (doubleMid === x) {
      return mid;
    } else if (doubleMid < x) {
      ans = Math.max(ans, mid);
      l = mid + 1;
    } else {
      r = mid - 1;
    }
  }

  debugger;

  return ans;
}

console.log(mySqrt(4));
console.log(mySqrt(8));
