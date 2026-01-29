class UnionFind {
  constructor(n) {
    this.root = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(1);
    this.count = n;
  }

  // path compression
  find(x) {
    // while (root[x] !==x) {
    //   x = root[x];
    // }
    // return x;
    if (this.root[x] === x) return x;
    this.root[x] = this.find(this.root[x]);
    return this.root[x];
  }

  // union by rank
  union(x1, x2) {
    const root1 = this.find(x1);
    const root2 = this.find(x2);

    if (root1 !== root2) {
      // root[root1] = root2;
      if (this.rank[root1] > this.rank[root2]) {
        this.root[root2] = root1;
      } else if (this.rank[root2] > this.rank[root1]) {
        this.root[root1] = root2;
      } else {
        this.root[root1] = root2;
        this.rank[root2]++;
      }
      this.count--;
    }
  }

  connected(x1, x2) {
    return this.find(x1) === this.find(x2);
  }
}
