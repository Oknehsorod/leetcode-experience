import { Stack } from '@datastructures-js/stack';

function asteroidCollision(asteroids: number[]): number[] {
  if (asteroids.length === 0) return [];

  const n = asteroids.length;

  const stack = new Stack<number>();
  stack.push(asteroids[0]);

  for (let i = 1; i < n; i++) {
    const asteroid = asteroids[i];

    const isMovingLeft = asteroid < 0;

    if (isMovingLeft) {
      let isDestroyed = false;
      while (
        stack.peek()! > 0 &&
        stack.peek()! + asteroid <= 0 &&
        !isDestroyed
      ) {
        if (stack.peek()! + asteroid === 0) {
          isDestroyed = true;
        }
        stack.pop();
      }
      if (isDestroyed) continue;
      if (stack.peek()! < 0 || stack.isEmpty()) stack.push(asteroid);
    } else {
      stack.push(asteroid);
    }
  }

  debugger;

  return stack.toArray();
}

/*
Time Complexity: O(n)
Space Complexity: O(n)
*/

console.log(asteroidCollision([5, 10, -5]));
console.log(asteroidCollision([8, -8]));
console.log(asteroidCollision([10, 2, -5]));
console.log(asteroidCollision([3, 5, -6, 2, -1, 4]));
console.log(asteroidCollision([-2, 1, 1, -1]));
