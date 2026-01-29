class QuickUnion {
  constructor(n) {
    this.roots = new Array(n);
    for (let i = 0; i < n; i++) {
      this.roots[i] = i;
    }
  }

  find_root(node) {
    while (this.roots[node] != node) {
      node = this.roots[node];
    }

    return node;
  }

  union(node1, node2) {
    let root1 = find_root(node1);
    let root2 = find_root(node2);

    if (root1 !== root2) {
      this.roots[root1] = root2;
    }
  }
}

let set = new QuickUnion(6);
console.log(set);
