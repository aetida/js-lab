
class RadixNode {
  // Фрагмент строки, который соответствует ребру дерева
  label: string;

  // Является ли текущий узел концом слова
  isWord: boolean;

  // Дочерние узлы, ключ — первый символ label
  children: Map<string, RadixNode>;

  constructor(label: string, isWord = false) {
    this.label = label;
    this.isWord = isWord;
    this.children = new Map();
  }
}

export class Dictionary {
  private root: RadixNode;

  constructor() {
    this.root = new RadixNode("");
  }

  // Добавление одного слова
  addWord(word: string): void {
    let current = this.root;
    let remaining = word;

    // Пустая строка
    if (remaining.length === 0) {
      current.isWord = true;
      return;
    }

    while (remaining.length > 0) {
      const firstChar = remaining[0];
      const child = current.children.get(firstChar);

      // Подходящей ветки нет — создаём новый узел
      if (!child) {
        current.children.set(
          firstChar,
          new RadixNode(remaining, true)
        );
        return;
      }

      // Ищем общий префикс
      let commonLength = 0;

      while (
        commonLength < child.label.length &&
        commonLength < remaining.length &&
        child.label[commonLength] === remaining[commonLength]
      ) {
        commonLength++;
      }

      // Полностью совпало ребро
      if (commonLength === child.label.length) {
        remaining = remaining.slice(commonLength);

        // Слово закончилось в существующем узле
        if (remaining.length === 0) {
          child.isWord = true;
          return;
        }

        current = child;
        continue;
      }

      // Нужно разделить существующее ребро
      const commonPrefix = child.label.slice(0, commonLength);
      const oldSuffix = child.label.slice(commonLength);
      const newSuffix = remaining.slice(commonLength);

      const splitNode = new RadixNode(commonPrefix);

      // Заменяем старое ребро узлом с общим префиксом
      current.children.set(firstChar, splitNode);

      // Переносим старый узел под новый
      child.label = oldSuffix;
      splitNode.children.set(oldSuffix[0], child);

      // Если новое слово закончилось на общем префиксе
      if (newSuffix.length === 0) {
        splitNode.isWord = true;
      } else {
        // Добавляем новую ветку
        splitNode.children.set(
          newSuffix[0],
          new RadixNode(newSuffix, true)
        );
      }

      return;
    }
  }

  // Добавление списка слов
  addWords(words: string[]): void {
    for (const word of words) {
      this.addWord(word);
    }
  }

  // Проверка существования слова
  hasWord(word: string): boolean {
    let current = this.root;
    let remaining = word;

    if (remaining.length === 0) {
      return current.isWord;
    }

    while (remaining.length > 0) {
      const child = current.children.get(remaining[0]);

      if (!child) {
        return false;
      }

      // Ребро должно совпасть полностью
      if (!remaining.startsWith(child.label)) {
        return false;
      }

      remaining = remaining.slice(child.label.length);

      // Нашли конец слова
      if (remaining.length === 0) {
        return child.isWord;
      }

      current = child;
    }

    return false;
  }
}
