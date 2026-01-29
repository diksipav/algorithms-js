class Node {
  constructor(value) {
    this.data = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    const tail = new Node(value);

    if (!this.head) return (this.head = tail);

    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = tail;
  }

  delete(value) {
    if (!this.head) return;

    if (this.head.data == value) return (this.head = this.head.next);

    let curr = this.head;

    while (curr.next && curr.next.data !== value) {
      curr = curr.next;
    }

    if (curr.next.data == value) {
      curr.next = curr.next.next;
    }
  }

  printList() {
    let curr = this.head;

    while (curr) {
      console.log("value ", curr.data);
      curr = curr.next;
    }
    console.log("\n");
  }
}

module.exports = { LinkedList };

if (require.main === module) {
  // tests
  function printList(list) {
    let curr = list.head;

    while (curr) {
      console.log("value ", curr.data);
      curr = curr.next;
    }
    console.log("\n");
  }

  const list = new LinkedList();

  list.append(10);
  list.append(20);
  list.append("abc");
  list.append("hello world");

  list.printList();

  list.delete("abc");
  list.printList();

  list.delete(10);
  printList(list);

  list.delete("hello world");
  printList(list);
}
