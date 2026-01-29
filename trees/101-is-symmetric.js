const { Queue } = require("./queue/queue_implementation.js");

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
function isSymmetric(root) {
  let queue = new Queue();

  enqueue(root.left, queue);
  return dequeue(root.right, queue);
}

function enqueue(elem, queue) {
  if (elem === null) {
    queue.enqueue(null);
    return;
  }
  queue.enqueue(elem.val);
  enqueue(elem.left, queue);
  enqueue(elem.right, queue);
}

function dequeue(elem, queue) {
  if (elem === null) {
    return null === queue.dequeue();
  } else {
    return (
      elem.val === queue.dequeue() &&
      dequeue(elem.right, queue) &&
      dequeue(elem.left, queue)
    );
  }
}

function isSymmetric1(root) {
  let q = [root.left, root.right];
  while (q.length > 0) {
    let t1 = q.shift();
    let t2 = q.shift();
    if (t1 === null && t2 === null) {
      continue;
    }
    if (t1 === null || t2 === null) {
      return false;
    }
    if (t1.val !== t2.val) {
      return false;
    }
    q.push(t1.left, t2.right, t1.right, t2.left);
  }
  return true;
}

function isSymmetric2(root) {
  return isMirror(root.left, root.right);
}
var isMirror = function (t1, t2) {
  if (!t1 && !t2) return true;
  if (!t1 || !t2) return false;
  return (
    t1.val === t2.val &&
    isMirror(t1.right, t2.left) &&
    isMirror(t1.left, t2.right)
  );
};
