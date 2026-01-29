function topological_sort_dfs(n, edges) {
  const visited = new Array(n).fill(false);
  const visiting = new Array(n).fill(false);
  const neighbours = Array.from({ length: n }, () => []);

  for (const [from, to] of edges) {
    neighbours[from].push(to);
  }

  const res = [];

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      if (dfs(i)) return []; // cycle detected
    }
  }

  function dfs(i) {
    if (visiting[i]) return true; // cycle detected
    if (visited[i]) return false;

    visiting[i] = true;

    for (const nei of neighbours[i]) {
      if (dfs(nei)) return true; // propagate cycle
    }

    visiting[i] = false;
    visited[i] = true;
    res.unshift(i);

    return false; // no cycle
  }

  return res;
}

// console.log(
//   topological_sort_dfs(4, [
//     [3, 0],
//     [1, 0],
//     [2, 0],
//   ]),
// );

// console.log(
//   topological_sort_dfs(4, [
//     [0, 1],
//     [1, 2],
//     [2, 3],
//   ]),
// );

// console.log(
//   topological_sort_dfs(3, [
//     [0, 1],
//     [0, 2],
//   ]),
// );

// console.log(
//   topological_sort_dfs(4, [
//     [0, 1],
//     [0, 2],
//     [1, 3],
//     [2, 3],
//   ]),
// );

// console.log(
//   topological_sort_dfs(4, [
//     [0, 1],
//     [2, 3],
//   ]),
// );

// console.log(
//   topological_sort_dfs(6, [
//     [5, 2],
//     [5, 0],
//     [2, 3],
//     [3, 1],
//     [4, 1],
//     [0, 4],
//   ]),
// );

console.log(
  topological_sort_dfs(3, [
    [0, 1],
    [1, 2],
    [2, 0],
  ]),
);
