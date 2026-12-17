
import { Heap } from "./Heap";

export class PriorityQueue {
  private heap: Heap;

  constructor(maxPriorityFirst = true) {
    this.heap = maxPriorityFirst
      ? new Heap((a, b) => a > b)
      : new Heap((a, b) => a < b);
  }

  enqueue(value: number): void {
    this.heap.insert(value);
  }

  dequeue(): number | undefined {
    return this.heap.extract();
  }

  peek(): number | undefined {
    return this.heap.peek();
  }

  get size(): number {
    return this.heap.size;
  }

  get isEmpty(): boolean {
    return this.heap.isEmpty;
  }
}
