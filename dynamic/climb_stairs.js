/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  if (n == 1 || n == 2) return n;

  // or an arr, or a map
  // let arr = new Array(n);
  // arr[0]=1; arr[1]=2; - Arr(n-1) actually if we don;t save the last item
  // arr[0]=0; arr[1]=1; arr[2]=2 - Arr(n)
  let prevMore = 1;
  let prev = 2;

  for (let i = 3; i < n; i++) {
    let temp = prev;
    prev += prevMore;
    prevMore = temp;
  }

  return prev + prevMore;
};

var climbStairsR = function (n) {
  if (n == 1 || n == 2) return n;

  let map = new Map();
  map.set(1, 1);
  map.set(2, 2);

  return climbR(n, map);
};

function climbR(n, map) {
  if (!map.has(n)) map.set(n, climbR(n - 1, map) + climbR(n - 2, map));
  return map.get(n);
}

console.log(climbStairs(5));
console.log(climbStairsR(5));
console.log(climbStairs(30));
console.log(climbStairsR(30));
