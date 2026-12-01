import { Stack } from '@datastructures-js/stack';

function decodeString(s: string): string {
  if (s.length === 0) return s;

  let currNum = 0;
  const intStack = new Stack<number>();
  const strStack = new Stack<string>();

  for (const x of s) {
    if (x >= '0' && x <= '9') {
      currNum = currNum * 10 + Number.parseInt(x);
    } else if (x === '[') {
      intStack.push(currNum);
      currNum = 0;
      strStack.push(x);
    } else if (x === ']') {
      let temp = '';
      while (!strStack.isEmpty() && strStack.peek() !== '[') {
        temp = strStack.pop() + temp;
      }
      strStack.pop();

      let num = intStack.pop()!;
      strStack.push(temp.repeat(num));
    } else {
      strStack.push(x);
    }
  }

  let result = '';

  while (!strStack.isEmpty()) result = strStack.pop()! + result;

  debugger;

  return result;
}

/*
Time Complexity: O(2n) = O(n) - n - output length
Space Complexity: O(n)
*/

console.log(decodeString('3[a]2[bc]'));
console.log(decodeString('3[a2[c]]'));
console.log(decodeString('2[abc]3[cd]ef'));
