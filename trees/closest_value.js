// time: O(), value: O()
var closestValue = function (root, target) {
  let closest = { val: root.val };
  helper(root, target, closest);
  return closest.val;
};

function helper(node, target, closest) {
  if (target == node) return node.val;

  const closestDiff = Math.abs(closest.val - target);
  if (Math.abs(node.val - target) == closestDiff) {
    closest.val = Math.min(node.val, closest.val);
  } else if (Math.abs(node.val - target) < closestDiff) {
    closest.val = node.val;
  }

  if (target < node.val && node.left) {
    helper(node.left, target, closest);
  } else if (target > node.val && node.right) {
    helper(node.right, target, closest);
  }
}
