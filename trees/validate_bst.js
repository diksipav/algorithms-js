/**
 * Given the root of a binary tree, determine if it is a valid BST.
 *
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
var isValidBST2 = function (root) {
  function check(node, min, max) {
    if (node == null) return true;

    if (node.val > min && node.val < max) {
      return (
        check(node.left, min, node.val) && check(node.right, node.val, max)
      );
    } else return false;
  }

  return check(root, -(2 ** 31) - 1, 2 ** 31);
};

var isValidBST = function (root) {
  function check(node, min, max) {
    if (node == null) return true;

    if ((min != null && node.val <= min) || (max != null && node.val >= max))
      return false;

    return check(node.left, min, node.val) && check(node.right, node.val, max);
  }

  return check(root, null, null);
};

var isValidBSTInorderTr = function (root) {
  function check(node, min, max) {
    if (!node) return true;

    if (node.left && !check(node.left, min, node.val)) return false;
    if ((max != null && node.val >= max) || (min != null && node.val <= min))
      return false;
    if (node.right && !check(node.right, node.val, max)) return false;
    return true;
  }

  return check(root, null, null);
};

var isValidBSTInorderTr2 = function (root) {
  let prev = -(2 ** 31) - 1;

  function check(node) {
    if (!node) return true;

    if (!check(node.left)) return false;
    if (node.val <= prev) return false;
    prev = node.val;
    return check(node.right);
  }

  return check(root);
};

console.log(isValidBST([2, 1, 3]));
console.log(isValidBST([5, 1, 4, null, null, 3, 6]));

console.log(isValidBST2([2, 1, 3]));
console.log(isValidBST2([5, 1, 4, null, null, 3, 6]));

console.log(isValidBSTInorderTr([2, 1, 3]));
console.log(isValidBSTInorderTr([5, 1, 4, null, null, 3, 6]));
