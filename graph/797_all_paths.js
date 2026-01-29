// Given a directed acyclic graph (DAG) of n nodes labeled from 0 to n - 1,
// find all possible paths from node 0 to node n - 1 and return them in any order.

// The graph is given as follows: graph[i] is a list of all nodes you can visit
// from node i (i.e., there is a directed edge from node i to node graph[i][j]).
/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function (graph) {
  const n = graph.length;
  let paths = [];

  if (n === 0) return paths;

  const path = [];

  function dfs(node) {
    path.push(node);

    if (node === graph.length - 1) {
      // Push a *copy* of path, not the reference
      paths.push([...path]);
      path.pop();
      return;
    }

    for (const nextNode of graph[node]) {
      dfs(nextNode);
    }

    path.pop();
  }

  dfs(0);
  return paths;
};

console.log(allPathsSourceTarget([[1, 2], [3], [3], []]));
console.log(allPathsSourceTarget([[4, 3, 1], [3, 2, 4], [3], [4], []]));

/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
// var allPathsSourceTarget = function(graph) {
//     const n = graph.length - 1;
//     const paths = [];
//     const stack = [[0]];

//     while (stack.length > 0) {
//         let path = stack.pop();
//         let node = path[path.length-1];

//         if (node==n) paths.push(path);

//         for (const nei of graph[node]) {
//             stack.push([...path, nei]);
//         }

//     }

//     return paths;
// };

var allPathsSourceTarget = function (graph) {
  const target = graph.length - 1;
  const results = [];
  const path = [0];

  function backtrack(currNode) {
    if (currNode === target) {
      results.push([...path]); // copy current path
      return;
    }

    for (const nextNode of graph[currNode]) {
      path.push(nextNode);
      backtrack(nextNode);
      path.pop(); // backtrack
    }
  }

  backtrack(0); // start from node 0
  return results;
};
