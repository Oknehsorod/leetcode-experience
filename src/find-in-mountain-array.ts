class MountainArray {
  private nums: number[] = [];

  constructor(nums: number[]) {
    this.nums = nums;
  }

  get(index: number): number {
    return this.nums[index];
  }

  length(): number {
    return this.nums.length;
  }
}

function findInMountainArray(target: number, mountainArr: MountainArray) {
  let l = 1,
    r = mountainArr.length() - 2;

  let peakIdx = -1;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const num = mountainArr.get(mid);

    const isLeft = num > mountainArr.get(mid - 1);
    const isRight = num > mountainArr.get(mid + 1);
    const isPeak = isLeft && isRight;
    debugger;

    if (isPeak) {
      peakIdx = mid;
      break;
    } else if (isLeft) {
      l = mid + 1;
    } else {
      r = mid - 1;
    }
  }

  l = 0;
  r = peakIdx;

  debugger;

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const num = mountainArr.get(mid);

    if (num === target) {
      return mid;
    } else if (num > target) {
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }

  l = peakIdx;
  r = mountainArr.length() - 1;

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    const num = mountainArr.get(mid);

    if (num === target) {
      return mid;
    } else if (num > target) {
      l = mid + 1;
    } else {
      r = mid - 1;
    }
  }

  debugger;
  return -1;
}

/*
Time: O(log n)
Space: O(1)
*/

console.log(findInMountainArray(3, new MountainArray([1, 2, 3, 4, 5, 3, 1])));
console.log(findInMountainArray(3, new MountainArray([0, 1, 2, 4, 2, 1])));
console.log(findInMountainArray(3, new MountainArray([3, 5, 3, 2, 0])));
