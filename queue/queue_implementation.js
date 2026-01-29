class Node {
  constructor(value) {
    this.data = value;
    this.next = null;
  }
}

// FIFO
class Queue {
  constructor() {
    this.head = null; // remove from the head
    this.tail = null; // add to the tail
  }

  add(value) {
    const node = new Node(value);

    if (this.tail) {
      this.tail.next = node;
    }

    this.tail = node;

    if (!this.head) {
      this.head = this.tail;
    }
  }

  remove() {
    if (!this.head) throw new Error("Queue is empty");

    const data = this.head.data;
    this.head = this.head.next;
    if (!this.head) this.tail = null;

    return data;
  }

  peek() {
    if (!this.head) throw new Error("Queue is empty");

    return this.head.data;
  }

  isEmpty() {
    return !this.head;
  }

  printQueue() {
    if (!this.head) return "queue is empty";
    let curr = this.head;

    while (curr) {
      console.log(curr.data);
      curr = curr.next;
    }
  }
}

if (require.main === module) {
  // tests
  const queue = new Queue();

  console.log("isEmpty", queue.isEmpty());
  queue.add(1);
  queue.add(2);
  queue.add(3);
  queue.add(4);
  queue.add(null);
  queue.printQueue();
  console.log("peek:", queue.peek());
  console.log("remove", queue.remove());
  console.log("remove", queue.remove());
  queue.printQueue();
  console.log("isEmpty", queue.isEmpty());
  console.log("peek:", queue.peek());
}

module.exports = { Queue };
