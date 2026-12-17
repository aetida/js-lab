
import { Heap } from "./Heap";

export function topKMax(arr: number[], k: number): number[] {
  if (k <= 0) return [];

  const limit = Math.min(k, arr.length);

  const heap = new Heap((a, b) => a < b);

  for (const value of arr) {
    if (heap.size < limit) {
      heap.insert(value);
    } else if (value > heap.peek()!) {
      heap.extract();
      heap.insert(value);
    }
  }

  const result: number[] = [];

  while (!heap.isEmpty) {
    result.push(heap.extract()!);
  }

  return result.reverse();
}
