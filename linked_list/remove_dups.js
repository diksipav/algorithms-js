// Remove Dups: Write code to remove duplicates from an unsorted linked list.
// FOLLOW UP
// How would you solve this problem if a temporary buffer is not allowed?
// Hints: #9, #40
// single_linked_list.js
const { LinkedList } = require("./single_linked_list.js");

// uses object for the buffer
// function remove_dups(list) {
//   if (!list.head || !list.head.next) return;

//   let curr = list.head;
//   let elems = { [curr.data]: 1 };

//   while (curr.next) {
//     if (elems[curr.next.data]) {
//       //remove
//       curr.next = curr.next.next;
//     } else {
//       elems[curr.next.data] = 1;
//       curr = curr.next;
//     }
//   }
// }

// uses Set for the buffer
function remove_dups(list) {
  if (!list.head || !list.head.next) return;

  let curr = list.head;
  let seen = new Set([curr.data]);

  while (curr.next) {
    if (seen.has(curr.next.data)) {
      //remove
      curr.next = curr.next.next;
    } else {
      seen.add(curr.next.data);
      curr = curr.next;
    }
  }
}

// tests
const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.append(10);
list.append(10);
list.append(20);
list.append(30);
list.append(40);
remove_dups(list);
list.printList();

const list2 = new LinkedList();
list2.append(10);
remove_dups(list2);
list2.printList();

const list3 = new LinkedList();
list3.append(10);
list3.append(10);
remove_dups(list3);
list3.printList();

const list4 = new LinkedList();
list4.append(10);
list4.append(20);
list4.append(30);
remove_dups(list4);
list4.printList();
