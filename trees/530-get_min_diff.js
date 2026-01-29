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
 * @return {number}
 */
// function getMinimumDifference(root) {
//   let min = 10 ** 5;
//   min = getDiff(root, min);
//   return min;
// }

// function getDiff(node, min) {
//   if (node) {
//     if (node.left && Math.abs(node.val - node.left.val) < min) {
//       min = Math.abs(node.val - node.left.val);
//       min = getDiff(node.left, min);
//     }

//     if (node.right && Math.abs(node.val - node.right.val) < min) {
//       min = Math.abs(node.val - node.right.val);
//       min = getDiff(node.right, min);
//     }
//   }

//   return min;
// }

function getMinimumDifference(root) {
  let min = { val: 10 ** 5 };
  getDiff(root, min);
  return min.val;
}

// time: O(N), space: O(logN)
function getDiff(node, min) {
  if (node) {
    if (node.left) {
      min.val = Math.min(Math.abs(node.val - node.left.val), min.val);

      let curr = node.left;
      while (curr.right) {
        curr = curr.right;
      }
      min.val = Math.min(min.val, Math.abs(node.val - curr.val));

      getDiff(node.left, min);
    }

    if (node.right) {
      min.val = Math.min(Math.abs(node.val - node.right.val), min.val);

      let curr = node.right;
      while (curr.left) {
        curr = curr.left;
      }
      min.val = Math.min(min.val, Math.abs(node.val - curr.val));

      getDiff(node.right, min);
    }
  }
}
