/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
// time: O(N), space: O(N)
function sortedArrayToBST(nums) {
  return helper(nums, 0, nums.length - 1);
}

function helper(nums, low, high) {
  if (low > high) return null;

  const mid = Math.floor((low + high) / 2);
  return new TreeNode(
    nums[mid],
    helper(nums, low, mid - 1),
    helper(nums, mid + 1, high),
  );
}
