import { Stack } from '@datastructures-js/stack';
import { runClassMethods } from './utils/runClassMethods.ts';

class FreqStack {
  private stacks: number[][] = [];
  private freqMap = new Map<number, number>();

  push(val: number): void {
    const newFreq = (this.freqMap.get(val) ?? 0) + 1;
    this.freqMap.set(val, newFreq);

    this.stacks[newFreq - 1] = this.stacks[newFreq - 1] ?? [];
    this.stacks[newFreq - 1].push(val);
  }

  pop(): number {
    const lastIdx = this.stacks.length - 1;
    const poppedValue = this.stacks[lastIdx].pop()!;

    if (this.stacks[lastIdx]?.length === 0) this.stacks.pop();
    this.freqMap.set(poppedValue, this.freqMap.get(poppedValue)! - 1);

    return poppedValue;
  }
}

/*
Time Complexity: push - O(1), pop - O(1)
Space Complexity: O(n)
*/

// runClassMethods(
//   FreqStack,
//   [
//     'FreqStack',
//     'push',
//     'push',
//     'push',
//     'push',
//     'push',
//     'push',
//     'pop',
//     'pop',
//     'pop',
//     'pop',
//   ],
//   [[], [5], [7], [5], [7], [4], [5], [], [], [], []],
// );

runClassMethods(
  FreqStack,
  [
    'FreqStack',
    'push',
    'push',
    'push',
    'push',
    'pop',
    'pop',
    'push',
    'push',
    'push',
    'pop',
    'pop',
    'pop',
  ],
  [[], [1], [1], [1], [2], [], [], [2], [2], [1], [], [], []],
);
