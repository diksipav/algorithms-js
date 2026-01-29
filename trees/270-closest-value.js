var closestValue = function (root, target) {
  let closest = root.val;

  while (root !== null) {
    let val = root.val;

    closest =
      Math.abs(val - target) < Math.abs(closest - target) ||
      (Math.abs(val - target) == Math.abs(closest - target) && val < closest)
        ? val
        : closest;

    root = val < target ? root.right : root.left;
  }

  return closest;
};
