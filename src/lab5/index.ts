
import { Dictionary } from "./Dictionary";

const dictionary = new Dictionary();

// Добавление одного слова
dictionary.addWord("apple");

// Добавление списка слов
dictionary.addWords([
  "banana",
  "orange",
  "apricot",
  "application",
  "app"
]);

// Проверка существования
console.log(dictionary.hasWord("apple"));       // true
console.log(dictionary.hasWord("app"));         // true
console.log(dictionary.hasWord("appl"));        // false
console.log(dictionary.hasWord("application")); // true
console.log(dictionary.hasWord("orange"));     // true
console.log(dictionary.hasWord("grape"));       // false

// Проверка общих префиксов
const anotherDictionary = new Dictionary();

anotherDictionary.addWords([
  "car",
  "card",
  "care",
  "cat"
]);

console.log(anotherDictionary.hasWord("car"));  // true
console.log(anotherDictionary.hasWord("card")); // true
console.log(anotherDictionary.hasWord("ca"));   // false
console.log(anotherDictionary.hasWord("cat"));  // true
