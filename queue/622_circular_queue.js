class MyCircularQueue {
  constructor(k) {
    this.len = 0;
    this.cap = k;
    this.queue = new Array(k);
    this.head = 0;
  }

  Front() {
    if (this.isEmpty()) return -1;
    return this.queue[this.head];
  }

  Rear() {
    if (this.isEmpty()) return -1;
    return this.queue[(this.head + this.len - 1) % this.cap];
  }

  enQueue(value) {
    if (this.isFull()) return false;

    this.len++;
    this.queue[(this.head + this.len - 1) % this.cap] = value;
    return true;
  }

  deQueue() {
    if (this.isEmpty()) return false;

    this.head = (this.head + 1) % this.cap;
    this.len--;
    return true;
  }

  isEmpty() {
    return !this.len;
  }

  isFull() {
    return this.len == this.cap;
  }
}

// class MyCircularQueue {
//   constructor(k) {
//     this.size = k;
//     this.len = 0;
//     this.head = new Node(-1);
//     this.tail = this.head;
//     this.head.next = this.head;

//     let prev = this.head;

//     for (let i = 1; i < k; i++) {
//       let node = new Node(-1);
//       prev.next = node;
//       prev = node;

//       if (i == k - 1) {
//         node.next = this.head;
//       }
//     }
//   }

//   Front() {
//     if (!this.len) return -1;
//     return this.head.val;
//   }

//   Rear() {
//     if (!this.len) return -1;
//     return this.tail.val;
//   }

//   enQueue(value) {
//     if (this.isFull()) return false;

//     if (this.isEmpty()) {
//       this.head.val = value;
//       console.log(this.head);
//     } else {
//       this.tail = this.tail.next;
//       this.tail.val = value;
//     }

//     this.len++;
//     return true;
//   }

//   deQueue() {
//     if (this.isEmpty()) return false;

//     this.head = this.head.next;
//     this.len--;
//     if (!this.len) this.tail = this.head;
//     return true;
//   }

//   isEmpty() {
//     return !this.len;
//   }

//   isFull() {
//     return this.len == this.size;
//   }
// }

// class Node {
//   constructor(val) {
//     this.val = val;
//     this.next = null;
//   }
// }
