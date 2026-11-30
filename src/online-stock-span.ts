import { Stack } from '@datastructures-js/stack';
import { runClassMethods } from './utils/runClassMethods.ts';

class StockSpanner {
  private stack = new Stack<[number, number]>();

  constructor() {}

  next(price: number): number {
    let count = 0;
    while (!this.stack.isEmpty() && this.stack.peek()![0] <= price) {
      const poppedValue = this.stack.pop()!;
      count += poppedValue[1];
    }

    this.stack.push([price, count + 1]);

    return this.stack.peek()![1];
  }
}

/*
Time Complexity: next - O(n)
Space Complexity: O(n)
*/

// runClassMethods(
//   StockSpanner,
//   ['StockSpanner', 'next', 'next', 'next', 'next', 'next', 'next', 'next'],
//   [[], [100], [80], [60], [70], [60], [75], [85]],
// );

runClassMethods(
  StockSpanner,
  [
    'StockSpanner',
    'next',
    'next',
    'next',
    'next',
    'next',
    'next',
    'next',
    'next',
    'next',
    'next',
  ],
  [[], [51], [35], [75], [20], [71], [38], [17], [38], [21], [47]],
);
