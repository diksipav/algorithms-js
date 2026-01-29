// Implementing "Min Heap" in JavaScript
class MinHeap {
  constructor(heapSize) {
    this.heapSize = heapSize;
    this.realSize = 0;
    this.minHeap = new Array(heapSize + 1);
    this.minHeap[0] = 0; // unused placeholder (to keep 1-indexed structure)
  }

  // Add an element
  add(element) {
    this.realSize++;

    // Too many elements
    if (this.realSize > this.heapSize) {
      console.log("Added too many elements!");
      this.realSize--;
      return;
    }

    // Insert element at end
    this.minHeap[this.realSize] = element;
    let index = this.realSize;
    let parent = Math.floor(index / 2);

    // Bubble up
    while (index > 1 && this.minHeap[index] < this.minHeap[parent]) {
      const temp = this.minHeap[index];
      this.minHeap[index] = this.minHeap[parent];
      this.minHeap[parent] = temp;

      index = parent;
      parent = Math.floor(index / 2);
    }
  }

  // Peek root
  peek() {
    return this.minHeap[1];
  }

  // Pop root
  pop() {
    if (this.realSize < 1) {
      console.log("Don't have any element!");
      return Number.MAX_SAFE_INTEGER;
    }

    const removedElement = this.minHeap[1];
    this.minHeap[1] = this.minHeap[this.realSize];
    this.realSize--;

    let index = 1;

    // Bubble down
    while (index <= Math.floor(this.realSize / 2)) {
      let left = index * 2;
      let right = left + 1;

      // If index is larger than either child, swap with smaller child
      if (
        this.minHeap[index] > this.minHeap[left] ||
        this.minHeap[index] > this.minHeap[right]
      ) {
        if (this.minHeap[left] < this.minHeap[right]) {
          const temp = this.minHeap[left];
          this.minHeap[left] = this.minHeap[index];
          this.minHeap[index] = temp;
          index = left;
        } else {
          const temp = this.minHeap[right];
          this.minHeap[right] = this.minHeap[index];
          this.minHeap[index] = temp;
          index = right;
        }
      } else {
        break;
      }
    }

    return removedElement;
  }

  size() {
    return this.realSize;
  }

  toString() {
    if (this.realSize === 0) return "No element!";

    let sb = "[";
    for (let i = 1; i <= this.realSize; i++) {
      sb += this.minHeap[i] + ",";
    }
    sb = sb.slice(0, -1) + "]";
    return sb;
  }
}

// Test case (same as Java)
let minHeap = new MinHeap(3);
minHeap.add(3);
minHeap.add(1);
minHeap.add(2);
// [1,3,2]
console.log(minHeap.toString());
// 1
console.log(minHeap.peek());
// 1
console.log(minHeap.pop());
// [2,3]
console.log(minHeap.toString());
minHeap.add(4);
// Add too many elements
minHeap.add(5);
// [2,3,4]
console.log(minHeap.toString());
