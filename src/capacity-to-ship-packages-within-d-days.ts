function shipWithinDays(weights: number[], days: number): number {
  let l = Math.max(...weights),
    r = weights.reduce((acc, cur) => acc + cur, 0);

  let result = r;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);

    let d = 1;
    let sum = 0;

    for (const w of weights) {
      if (sum + w > mid) {
        d++;
        sum = w;
      } else {
        sum += w;
      }
    }

    if (d <= days) {
      result = Math.min(result, mid);
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }

  return result;
}

console.log(shipWithinDays([3, 2, 2, 4, 1, 4], 3));
