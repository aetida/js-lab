
export type Comparator = (a: number, b: number) => boolean;

export class Heap {
  private data: number[] = [];
  private comparator: Comparator;

  constructor(comparator: Comparator) {
    this.comparator = comparator;
  }

  get size(): number {
    return this.data.length;
  }

  get isEmpty(): boolean {
    return this.data.length === 0;
  }

  peek(): number | undefined {
    return this.data[0];
  }

  insert(value: number): void {
    this.data.push(value);
    this.siftUp(this.data.length - 1);
  }

  extract(): number | undefined {
    if (this.isEmpty) return undefined;

    const root = this.data[0];
    const last = this.data.pop()!;

    if (!this.isEmpty) {
      this.data[0] = last;
      this.siftDown(0);
    }

    return root;
  }

  private siftUp(index: number): void {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (!this.comparator(this.data[index], this.data[parent])) {
        break;
      }

      this.swap(index, parent);
      index = parent;
    }
  }

  private siftDown(index: number): void {
    const length = this.data.length;

    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      let best = index;

      if (
        left < length &&
        this.comparator(this.data[left], this.data[best])
      ) {
        best = left;
      }

      if (
        right < length &&
        this.comparator(this.data[right], this.data[best])
      ) {
        best = right;
      }

      if (best === index) break;

      this.swap(index, best);
      index = best;
    }
  }

  private swap(i: number, j: number): void {
    [this.data[i], this.data[j]] =
      [this.data[j], this.data[i]];
  }
}
