
import { SuffixTree } from "./SuffixTree";
import { longestPalindrome } from "./longestPalindrome";

// Задание 1. Суффиксное дерево
const tree = new SuffixTree("banana");

console.log("Suffix Tree:");

console.log(tree.contains("ana"));   // true
console.log(tree.contains("nan"));   // true
console.log(tree.contains("apple")); // false

// Задание 2. Поиск палиндрома

console.log("\nLongest Palindrome:");

console.log(longestPalindrome("babad"));   // bab или aba
console.log(longestPalindrome("cbbd"));    // bb
console.log(longestPalindrome("racecar")); // racecar
console.log(longestPalindrome("abba"));    // abba
console.log(longestPalindrome("abcdef"));  // a
console.log(longestPalindrome(""));        // ""
console.log(longestPalindrome("aaaa"));    // aaaa
