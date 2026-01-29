/**
 * @param {number[]} cost
 * @return {number}
 */
// BottomUp
// var minCostClimbingStairs = function (cost) {
//   let n = cost.length;

//   let map = new Map();
//   map.set(0, 0);
//   map.set(1, 0);

//   for (let i = 2; i <= n; i++) {
//     if (!map.has(i))
//       map.set(
//         i,
//         Math.min(map.get(i - 1) + cost[i - 1], map.get(i - 2) + cost[i - 2]),
//       );
//   }

//   return map.get(n);
// };
//
var minCostClimbingStairsBU = function (cost) {
  let n = cost.length;

  let prevPrev = 0;
  let prev = 0;

  for (let i = 2; i <= n; i++) {
    let temp = prevPrev;
    prevPrev = prev;
    prev = Math.min(prev + cost[i - 1], temp + cost[i - 2]);
  }

  return prev;
};

var minCostClimbingStairsTD = function (cost) {
  let map = new Map();
  map.set(0, 0);
  map.set(1, 0);

  return minCost(cost, map, cost.length);
};

function minCost(cost, map, i) {
  if (!map.has(i)) {
    map.set(
      i,
      Math.min(
        minCost(cost, map, i - 1) + cost[i - 1],
        minCost(cost, map, i - 2) + cost[i - 2],
      ),
    );
  }

  return map.get(i);
}

console.log(minCostClimbingStairsBU([10, 15, 20]));
console.log(minCostClimbingStairsBU([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]));
console.log(minCostClimbingStairsTD([10, 15, 20]));
console.log(minCostClimbingStairsTD([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]));
