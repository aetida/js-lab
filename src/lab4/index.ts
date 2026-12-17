
import { Heap } from "./Heap";
import { heapSort } from "./heapSort";
import { topKMax } from "./topKMax";
import { topKMin } from "./topKMin";
import { PriorityQueue } from "./PriorityQueue";

// 1. Max Heap
const maxHeap = new Heap((a, b) => a > b);

[10, 30, 20, 5].forEach(value => maxHeap.insert(value));

console.log("Max Heap:", maxHeap.extract()); // 30

// 2. Min Heap
const minHeap = new Heap((a, b) => a < b);

[10, 30, 20, 5].forEach(value => minHeap.insert(value));

console.log("Min Heap:", minHeap.extract()); // 5

// 3. Heap Sort
console.log(
  "Heap Sort:",
  heapSort([4, 10, 3, 5, 1])
);

// 4. Top-K Max
console.log(
  "Top-K Max:",
  topKMax([3, 10, 5, 1, 8, 20, 15], 3)
);

// 5. Top-K Min
console.log(
  "Top-K Min:",
  topKMin([3, 10, 5, 1, 8, 20, 15], 3)
);

// 6. Priority Queue
const queue = new PriorityQueue(true);

queue.enqueue(10);
queue.enqueue(30);
queue.enqueue(20);

console.log("Priority Queue:");

while (!queue.isEmpty) {
  console.log(queue.dequeue());
}
