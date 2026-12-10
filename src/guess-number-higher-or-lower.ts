const guess = (num: number) => {
  return -1;
}

function guessNumber(n: number): number {
  let l = 0,
    r = n;

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const result = guess(mid);

    if (result === 0) {
      return mid
    } else if (result === -1) {
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }

  return 0;
}

/*
Time: O(log n)
Space: O(1)
*/

console.log(guessNumber(10));
