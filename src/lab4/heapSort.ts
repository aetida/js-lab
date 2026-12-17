
export function heapSort(arr: number[]): number[] {
  const n = arr.length;

  function swap(i: number, j: number): void {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  function siftDown(size: number, index: number): void {
    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      let largest = index;

      if (left < size && arr[left] > arr[largest]) {
        largest = left;
      }

      if (right < size && arr[right] > arr[largest]) {
        largest = right;
      }

      if (largest === index) break;

      swap(index, largest);
      index = largest;
    }
  }

  // Строим Max Heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(n, i);
  }

  // Перемещаем максимумы в конец
  for (let i = n - 1; i > 0; i--) {
    swap(0, i);
    siftDown(i, 0);
  }

  return arr;
}
