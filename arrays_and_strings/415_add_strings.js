/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
// time: O(max(N, M)), space: O(max(N, M))
var addStrings = function (num1, num2) {
  let n = num1.length;
  let m = num2.length;
  if (n < m) return addStrings(num2, num1);

  let carry = 0;
  let sum = [];
  let j = m - 1;

  for (let i = n - 1; i >= 0; i--) {
    let temp = num1.charCodeAt(i) - "0".charCodeAt(0) + carry;
    if (j >= 0) temp += num2.charCodeAt(j--) - "0".charCodeAt(0);
    sum.push(temp % 10);
    carry = Math.floor(temp / 10);
  }

  if (carry) sum.push(carry);

  return sum.reverse().join("");
};

// tests
console.log(addStrings("11", "123"));
console.log(addStrings("456", "77"));
console.log(addStrings("0", "0"));
