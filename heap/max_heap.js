class MaxHeap {
  constructor(capacity) {
    this.cap = capacity;
    this.size = 0;
    this.heap = new Array(capacity);
  }

  add(value) {
    // add at the bottom leaf and then fix the tree
  }

  popMax() {}

  peek() {
    return this.heap[0];
  }

  size() {
    return this.size;
  }
}
