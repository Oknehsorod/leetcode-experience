import { Stack } from '@datastructures-js/stack';

function simplifyPath(path: string): string {
  const splittedValue = path.split('/');
  const n = splittedValue.length;

  let result = new Stack<string>();
  for (let i = 0; i < n; i++) {
    const value = splittedValue[i];

    debugger;

    if (value === '') continue;
    if (value === '.') continue;
    if (value === '..') {
      result.pop();
      continue;
    }

    result.push(value);
  }

  debugger;

  return '/' + result.toArray().join('/');
}

/*
Time Complexity: O(3n) = O(n)
Space Complexity: O(n)
*/

// console.log(simplifyPath('/home/'));
// console.log(simplifyPath('/home//foo/'));
console.log(simplifyPath('/home/user/Documents/../Pictures'));
console.log(simplifyPath('/../'));
console.log(simplifyPath('/.../a/../b/c/../d/./'));
