class Node {
  constructor(value) {
    this.data = value;
    this.next = null;
  }
}

// LIFO
class Stack {
  constructor() {
    this.top = null;
  }

  // O(1)
  push(value) {
    const node = new Node(value);
    node.next = this.top;
    this.top = node;
  }

  // O(1)
  pop() {
    if (!this.top) throw new Error("Stack is empty");

    const data = this.top.data;
    this.top = this.top.next;
    return data;
  }

  // O(1)
  peek() {
    if (!this.top) throw new Error("Stack is empty");
    return this.top.data;
  }

  isEmpty() {
    return !this.top;
  }

  printStack() {
    if (!this.top) return "Stack is empty";
    let curr = this.top;

    while (curr) {
      console.log(curr.data);
      curr = curr.next;
    }
  }
}

const stack = new Stack();

console.log("isEmpty", stack.isEmpty());
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(4);
stack.printStack();
console.log("peek:", stack.peek());
console.log("pop", stack.pop());
console.log("pop", stack.pop());
stack.printStack();
console.log("isEmpty", stack.isEmpty());
console.log("peek:", stack.peek());
