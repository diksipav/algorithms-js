function build_index(arr, tree, index, l, r) {
  if (l == r) {
    tree[index] = arr[l];
    return;
  }

  let mid = Math.floor((l + r) / 2);
  build_index(arr, tree, 2 * index + 1, l, mid);
  build_index(arr, tree, 2 * index + 2, mid + 1, r);

  tree[index] = merge(tree[2 * index + 1], tree[2 * index + 2]);

  return tree;
}

function merge(a, b) {
  return a + b;
}

// console.log(build_segment_tree([1, 2, 3, 4]));

function querySegTree(tree, index, lo, hi, i, j) {
  if (lo >= i && hi <= j) return tree[index];

  let mid = Math.floor((lo + hi) / 2);

  if (j <= mid) {
    return querySegTree(tree, 2 * index + 1, lo, mid, i, j);
  }

  if (i > mid) {
    return querySegTree(tree, 2 * index + 2, mid + 1, hi, i, j);
  }

  return (
    querySegTree(tree, 2 * index + 1, lo, mid, i, mid) +
    querySegTree(tree, 2 * index + 2, mid + 1, hi, mid + 1, j)
  );
}

// console.log(querySegTree(0, 0, 9, 1, 2));

function build_segment_tree(arr) {
  let n = arr.length;
  const tree = new Array(4 * n).fill(0);

  return build_index(arr, tree, 0, 0, n - 1);
}

let tree = build_segment_tree([18, 17, 13, 19, 15, 11, 20, 12, 33, 25]);
console.log("tree", tree);
console.log(querySegTree(tree, 0, 0, 9, 1, 6));
