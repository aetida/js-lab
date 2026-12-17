export function isBalanced(str: string): boolean {
  const stack: string[] = [];

  const openingBrackets = new Set(['(', '[', '{', '<']);

  const matchingBrackets: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
    '>': '<',
  };

  for (const char of str) {
    if (openingBrackets.has(char)) {
      stack.push(char);
      continue;
    }

    if (char in matchingBrackets) {
      if (stack.pop() !== matchingBrackets[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

// Примеры
console.log('({})', isBalanced('({})'));
console.log('({)}', isBalanced('({)}'));
console.log('([])', isBalanced('([])'));
console.log('([)]', isBalanced('([)]'));
console.log('(((', isBalanced('((('));
console.log('<{[(})]>', isBalanced('<{[(})]>'));
console.log('', isBalanced(''));
