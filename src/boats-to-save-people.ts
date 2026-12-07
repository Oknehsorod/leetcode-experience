function numRescueBoats(people: number[], limit: number): number {
  people.sort((a, b) => a - b);

  let l = 0,
    r = people.length - 1;

  let boats = 0;
  while (l <= r) {
    boats++;

    if (people[l] + people[r] <= limit) {
      l++;
      r--;
    } else {
      r--;
    }
  }

  debugger;
  return boats;
}

/*
Time Complexity: O(n log n)
Space Complexity: O(1)
*/

console.log(numRescueBoats([1, 2], 3));
