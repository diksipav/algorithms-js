class QuickUnion {
  constructor(n) {
    this.roots = new Array(n);
    this.rank = new Array(n);
    for (let i = 0; i < n; i++) {
      this.roots[i] = i;
      this.rank[i] = 1;
    }
  }

  find_root(node) {
    let curr = node;
    while (this.roots[curr] != curr) {
      curr = this.roots[curr];
    }

    return curr;
  }

  union(node1, node2) {
    let root1 = find_root(node1);
    let root2 = find_root(node2);

    if (root1 !== root2) {
      if (rank[root1] > rank[root2]) {
        this.roots[root2] = root1;
      } else if (rank[root1] < rank[root2]) {
        this.roots[root1] = root2;
      } else {
        // whatever
        this.roots[root2] = root1;
        rank[root1]++;
      }
    }
  }
}
