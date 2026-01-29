class QuickUnion {
  constructor(n) {
    this.roots = new Array(n);
    for (let i = 0; i < n; i++) {
      this.roots[i] = i;
    }
  }

  find_root(node) {
    if (this.roots[node] == node) return node;
    return (roots[node] = find_root(this.roots[node]));
  }

  union(node1, node2) {
    let root1 = find_root(node1);
    let root2 = find_root(node2);

    if (root1 !== root2) {
      this.roots[root1] = root2;
    }
  }
}
