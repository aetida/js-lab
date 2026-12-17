
class SuffixNode {
  children: Map<string, SuffixNode> = new Map();

  // Границы фрагмента в исходной строке
  start: number;
  end: number;

  // Позиция начала суффикса, если это лист
  suffixIndex: number | null;

  constructor(
    start: number,
    end: number,
    suffixIndex: number | null = null
  ) {
    this.start = start;
    this.end = end;
    this.suffixIndex = suffixIndex;
  }
}

export class SuffixTree {
  private text: string;
  private root: SuffixNode;

  constructor(input: string) {
    // Терминальный символ
    if (input.includes("$")) {
      throw new Error("Input must not contain '$'");
    }

    this.text = input + "$";
    this.root = new SuffixNode(-1, -1);

    this.build();
  }

  // Построение дерева
  private build(): void {
    for (let i = 0; i < this.text.length; i++) {
      this.insertSuffix(i);
    }
  }

  // Добавление одного суффикса
  private insertSuffix(suffixStart: number): void {
    let current = this.root;
    let position = suffixStart;

    while (position < this.text.length) {
      const firstChar = this.text[position];
      const child = current.children.get(firstChar);

      // Нет подходящего ребра
      if (!child) {
        current.children.set(
          firstChar,
          new SuffixNode(
            position,
            this.text.length - 1,
            suffixStart
          )
        );
        return;
      }

      // Сравниваем символы ребра и суффикса
      let edgePosition = child.start;

      while (
        edgePosition <= child.end &&
        position < this.text.length &&
        this.text[edgePosition] === this.text[position]
      ) {
        edgePosition++;
        position++;
      }

      // Ребро совпало полностью
      if (edgePosition > child.end) {
        current = child;
        continue;
      }

      // Разделяем ребро
      const commonEnd = edgePosition - 1;

      const splitNode = new SuffixNode(
        child.start,
        commonEnd
      );

      current.children.set(firstChar, splitNode);

      // Старый узел переносим под новый
      child.start = edgePosition;

      splitNode.children.set(
        this.text[child.start],
        child
      );

      // Если новый суффикс заканчивается на разделении
      if (position === this.text.length) {
        splitNode.suffixIndex = suffixStart;
      } else {
        // Добавляем новое ребро
        const newChild = new SuffixNode(
          position,
          this.text.length - 1,
          suffixStart
        );

        splitNode.children.set(
          this.text[position],
          newChild
        );
      }

      return;
    }
  }

  // Проверка существования подстроки
  contains(pattern: string): boolean {
    if (pattern.length === 0) return true;

    let current = this.root;
    let position = 0;

    while (position < pattern.length) {
      const child = current.children.get(pattern[position]);

      if (!child) return false;

      let edgePosition = child.start;

      while (edgePosition <= child.end) {
        if (position >= pattern.length) {
          return true;
        }

        if (this.text[edgePosition] !== pattern[position]) {
          return false;
        }

        edgePosition++;
        position++;
      }

      current = child;
    }

    return true;
  }

  // Возвращаем исходную строку
  getText(): string {
    return this.text.slice(0, -1);
  }
}
