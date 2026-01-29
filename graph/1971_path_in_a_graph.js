/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @return {boolean}
 */
var validPath = function (n, edges, source, destination) {
  // Build adjacency list
  const graph = new Map();
  for (let [a, b] of edges) {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a).push(b);
    graph.get(b).push(a);
  }

  const seen = new Array(n);

  function dfs(currNode) {
    if (currNode === destination) return true;
    seen[currNode] = true;

    for (let nextNode of graph.get(currNode) || []) {
      if (!seen[nextNode]) {
        if (dfs(nextNode)) return true;
      }
    }

    return false;
  }

  return dfs(source);
};

// time: O(E+N)
// space: O(N+E)
function validPathIterative(n, edges, source, destination) {
  const graph = new Map();

  for (let [a, b] of edges) {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a).push(b);
    graph.get(b).push(a);
  }

  const seen = new Array(n);
  const stack = [source];
  seen[source] = true;

  while (stack.length) {
    let node = stack.pop();

    if (node == destination) return true;

    for (let neighbour of graph.get(node)) {
      if (!seen[neighbour]) {
        stack.push(neighbour);
        seen[neighbour] = true;
      }
    }
  }

  return false;
}

//TODO: BFS algorithm

// time: O(M*N)
// space: O(N)
function validPathIterativeDSUnion(n, edges, source, destination) {
  // need to find if those 2 nodes have the same root

  let roots = new Array();
  for (let i = 0; i < n; i++) roots[i] = i;

  for (const [a, b] of edges) {
    const rootA = roots[a];
    const rootB = roots[b];

    if (rootA != rootB) {
      for (let i = 0; i < n; i++) {
        if (roots[i] == rootA) {
          roots[i] = rootB;
        }
      }
    }
  }

  return roots[source] == roots[destination];
}

console.log(
  validPath(
    3,
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    0,
    2,
  ),
);

console.log(
  validPath(
    6,
    [
      [0, 1],
      [0, 2],
      [3, 5],
      [5, 4],
      [4, 3],
    ],
    0,
    5,
  ),
);

console.log(
  validPathIterative(
    3,
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    0,
    2,
  ),
);

console.log(
  validPathIterative(
    6,
    [
      [0, 1],
      [0, 2],
      [3, 5],
      [5, 4],
      [4, 3],
    ],
    0,
    5,
  ),
);

console.log(
  validPathIterativeDSUnion(
    3,
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    0,
    2,
  ),
);

console.log(
  validPathIterativeDSUnion(
    6,
    [
      [0, 1],
      [0, 2],
      [3, 5],
      [5, 4],
      [4, 3],
    ],
    0,
    5,
  ),
);

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @return {boolean}
 */
// var validPath = function (n, edges, source, destination) {
//     const neighbours = Array.from({length:n}, () => []);

//     for (const [from, to] of edges) {
//         neighbours[from].push(to);
//         neighbours[to].push(from);
//     }

//     const stack = [source];
//     const visited = new Array(n).fill(false);
//     visited[source] = true;

//     while(stack.length>0) {
//         let node = stack.pop();
//         if (node==destination) return true;

//         for (const nei of neighbours[node]) {
//             if (!visited[nei]) {
//                 visited[nei] = true;
//                 stack.push(nei);
//             }
//         }
//     }

//     return false;
// };

// var validPath = function (n, edges, source, destination) {
//     function dfs(node) {
//         if (node == destination) return true;
//         visited[node] = true;

//         for (const nei of neighbours[node]) {
//             if (!visited[nei] && dfs(nei)) return true;
//         }

//         return false;
//     }

//     const neighbours = Array.from({length:n}, () => []);

//     for (const [from, to] of edges) {
//         neighbours[from].push(to);
//         neighbours[to].push(from);
//     }

//     const visited = new Array(n).fill(false);

//     return dfs(source);
// };

var validPath = function (n, edges, source, destination) {
  const neighbours = Array.from({ length: n }, () => []);

  for (const [from, to] of edges) {
    neighbours[from].push(to);
    neighbours[to].push(from);
  }

  const visited = new Array(n).fill(false);
  const path = [source];
  const res = [];

  function dfs(node) {
    if (node === destination) {
      res.push([...path]);
      return;
    }

    visited[node] = true;

    for (const nei of neighbours[node]) {
      if (!visited[nei]) {
        path.push(nei);
        dfs(nei);
        path.pop();
        // backtrack
      }
    }

    visited[node] = false; // allow reuse in other paths
  }

  dfs(source);
  return res;
};

// var validPath = function (n, edges, source, destination) {
//     const neighbours = Array.from({length:n}, () => []);

//     for (const [from, to] of edges) {
//         neighbours[from].push(to);
//         neighbours[to].push(from);
//     }

//     const visited = new Array(n).fill(false);
//     const queue = [source];

//         visited[source] = true;

//     while (queue.length > 0) {
//         const node = queue.shift();
//         if (node === destination) return true;

//         for (const nei of neighbours[node]) {
//             if (!visited[nei]) {queue.push(nei);visited[nei]=true}
//         }
//     }

//     return false;
// };
