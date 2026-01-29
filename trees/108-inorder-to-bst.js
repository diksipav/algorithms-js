class TreeNode {
  constructor(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
function sortedArrayToBST(nums) {
  return helper(nums, 0, nums.length - 1);
}

function helper(arr, left, right) {
  if (left > right) return null;

  let mid = Math.floor((left + right) / 2);

  return new TreeNode(
    arr[mid],
    helper(arr, left, mid - 1),
    helper(arr, mid + 1, right),
  );
}
console.log(sortedArrayToBST([-10, -3, 0, 5, 9]));
