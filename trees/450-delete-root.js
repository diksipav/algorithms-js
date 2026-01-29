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
 * @param {number} key
 * @return {TreeNode}
 */
var deleteNode = function (root, key) {
  if (root == null) return null;

  if (root.val > key) root.left = deleteNode(root.left, key);
  else if (root.val < key) root.right = deleteNode(root.right, key);
  else {
    if (!root.left && !root.right) return null;
    if (!root.right) return root.left;

    let smallest = findSmallestNode(root.right);
    root.val = smallest.val;
    root.right = deleteNode(root.right, smallest.val);
  }

  return root;
};

function findSmallestNode(node) {
  while (node.left) {
    node = node.left;
  }

  return node;
}
