
import { SuffixTree } from "./SuffixTree";

export function longestPalindrome(input: string): string {
  if (input.length === 0) return "";

  // Строим суффиксное дерево исходной строки
  const suffixTree = new SuffixTree(input);

  let bestStart = 0;
  let bestLength = 1;

  function expand(left: number, right: number): void {
    while (
      left >= 0 &&
      right < input.length &&
      input[left] === input[right]
    ) {
      const length = right - left + 1;

      if (length > bestLength) {
        bestStart = left;
        bestLength = length;
      }

      left--;
      right++;
    }
  }

  for (let i = 0; i < input.length; i++) {
    // Палиндром нечётной длины
    expand(i, i);

    // Палиндром чётной длины
    expand(i, i + 1);
  }

  const result = input.slice(
    bestStart,
    bestStart + bestLength
  );

  // Проверяем найденную подстроку через суффиксное дерево
  if (!suffixTree.contains(result)) {
    throw new Error("Palindrome not found in suffix tree");
  }

  return result;
}
