// time: O(N*logN)
// space: O(1)
function heapSort(arr) {
  let heapSize = arr.length - 1;

  for (let i = Math.floor(heapSize / 2); i >= 0; i--) {
    maxHeapify(arr, i, heapSize);
  }

  while (heapSize) {
    [arr[0], arr[heapSize]] = [arr[heapSize], arr[0]];
    heapSize--;
    maxHeapify(arr, 0, heapSize);
  }

  function maxHeapify(arr, index, heapSize) {
    // left child: 2*i+1,
    // right child: 2*i+2
    let left = 2 * index + 1;
    let right = 2 * index + 2;
    let largest = index;

    if (left <= heapSize && arr[left] > arr[largest]) largest = left;
    if (right <= heapSize && arr[right] > arr[largest]) largest = right;

    if (largest !== index) {
      [arr[index], arr[largest]] = [arr[largest], arr[index]];
      maxHeapify(arr, largest, heapSize);
    }
  }

  return arr;
}

console.log(heapSort([4, 1, 8, 3, 6, 5, 2, 7]));
console.log(heapSort([7, 3, 2, 5, 6, 10, 9, 8, 1]));
