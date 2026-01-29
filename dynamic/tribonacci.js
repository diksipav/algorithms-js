/**
 * @param {number} n
 * @return {number}
 */
var tribonacciBU = function (n) {
  if (n == 0) return 0;
  if (n == 1 || n == 2) return 1;

  let prevPrPr = 0;
  let prevPr = 1;
  let prev = 1;

  for (let i = 3; i < n; i++) {
    let temp = prev;
    prev += prevPr + prevPrPr;
    prevPrPr = prevPr;
    prevPr = temp;
  }

  return prev + prevPr + prevPrPr;
};

var tribonacciTD = function (n) {
  let map = new Map();
  map.set(0, 0);
  map.set(1, 1);
  map.set(2, 1);

  return tribonacci(n, map);
};

function tribonacci(n, map) {
  if (!map.has(n))
    map.set(
      n,
      tribonacci(n - 1, map) + tribonacci(n - 2, map) + tribonacci(n - 3, map),
    );

  return map.get(n);
}

console.log(tribonacciBU(4));
console.log(tribonacciBU(37));
console.log(tribonacciBU(0));
console.log(tribonacciBU(1));
console.log(tribonacciBU(2));
console.log("---");
console.log(tribonacciTD(4));
console.log(tribonacciTD(37));
console.log(tribonacciTD(0));
console.log(tribonacciTD(1));
console.log(tribonacciTD(2));
