class QuickFind {
  constructor(n) {
    this.roots = new Array(n);
    for (let i = 0; i < n; i++) {
      this.roots[i] = i;
    }
  }

  find_root(node) {
    return this.roots[node];
  }

  union(node1, node2) {
    let root1 = this.roots[node1];
    let root2 = this.roots[node2];

    // chooses root2 as the root node
    if (root1 !== root2) {
      for (let i = 0; i < this.roots.length; i++) {
        if (this.roots[i] === root1) this.roots[i] = root2;
      }
    }
  }

  connected(node1, node2) {
    return find_root(node1) === find_root(node2);
  }
}

let set = new QuickFind(6);

console.log(set.find_root(5));
set.union(1, 3);
set.union(4, 5);
set.union(0, 1);
console.log(set);
