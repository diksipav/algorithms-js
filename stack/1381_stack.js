// class CustomStack {
//   constructor(maxSize) {
//     this.stack = new Array(maxSize);
//     this.len = 0;
//   }

//   push(x) {
//     if (this.len < this.stack.length) {
//       this.stack[this.len++] = x;
//     }
//   }

//   pop() {
//     if (!this.len) {
//       return -1;
//     } else {
//       return this.stack[--this.len];
//     }
//   }

//   increment(k, val) {
//     let i = 0;
//     while (i < k && i < this.len) {
//       this.stack[i++] += val;
//     }
//   }
// }

// Uses list.
// class CustomStackList {
//   constructor(maxSize) {
//     this.cap = maxSize;
//     this.len = 0;
//     this.head = null;
//     this.tail = null;
//   }

//   push(x) {
//     if (this.len < this.cap) {
//       let node = new Node(x);
//       if (!this.head) {
//         this.head = node;
//         this.tail = node;
//       } else {
//         node.prev = this.head;
//         this.head.next = node;
//         this.head = node;
//       }
//       this.len++;
//     }
//   }

//   pop() {
//     if (!this.len) {
//       return -1;
//     } else {
//       let elem = this.head.val;

//       // only one elem
//       if (this.head == this.tail) {
//         this.head = null;
//         this.tail = null;
//       } else {
//         this.head = this.head.prev;
//         this.head.next = null;
//       }

//       this.len--;
//       return elem;
//     }
//   }

//   increment(k, val) {
//     let i = 0;
//     let curr = this.tail;
//     while (i < k && i < this.len) {
//       curr.val += val;
//       curr = curr.next;
//       i++;
//     }
//   }
// }

// class Node {
//   constructor(val) {
//     this.val = val;
//     this.next = null;
//     this.prev = null;
//   }
// }

// with increment arr
class CustomStack {
  constructor(maxSize) {
    this.cap = maxSize;
    this.increments = new Array(maxSize).fill(0);
    this.len = 0;
    this.head = null;
    this.tail = null;
  }

  push(x) {
    if (this.len < this.cap) {
      let node = new Node(x);
      if (!this.head) {
        this.head = node;
        this.tail = node;
      } else {
        node.prev = this.head;
        this.head.next = node;
        this.head = node;
      }
      this.len++;
    }
  }

  pop() {
    if (!this.len) {
      return -1;
    } else {
      let elem = this.head.val;
      let incr = this.increments[this.len - 1];
      if (incr) {
        elem += incr;
        this.increments[this.len - 1] = 0;
        if (this.len - 2 >= 0) this.increments[this.len - 2] += incr;
      }

      // only one elem
      if (this.head == this.tail) {
        this.head = null;
        this.tail = null;
      } else {
        this.head = this.head.prev;
        this.head.next = null;
      }

      this.len--;
      return elem;
    }
  }

  increment(k, val) {
    let min = Math.min(k, this.len);
    this.increments[min - 1] += val;
  }
}

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}
