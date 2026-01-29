// MEDIUM
//
// Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string.

// Note: You must not use any built-in BigInteger library or convert the inputs to integer directly.

// Example 1:

// Input: num1 = "2", num2 = "3"
// Output: "6"
// Example 2:

// Input: num1 = "123", num2 = "456"
// Output: "56088"

// Constraints:

// 1 <= num1.length, num2.length <= 200
// num1 and num2 consist of digits only.
// Both num1 and num2 do not contain any leading zero, except the number 0 itself.

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
// TOO SLOW
var multiply0 = function (num1, num2) {
  let res = "0";

  for (let i = num1.length - 1; i >= 0; i--) {
    let digit = num1.charCodeAt(i) - "0".charCodeAt(0);
    for (let j = 0; j < digit * 10 ** (num1.length - 1 - i); j++) {
      res = sum(res, num2);
    }
  }

  return res;
};

// time: O(N*M) + O(N**2)
var multiply = function (num1, num2) {
  if (num1 == "0" || num2 == "0") return "0";

  let res = "0";

  for (let i = num1.length - 1; i >= 0; i--) {
    let temp = mulWithDigit(num1[i], num2);
    res = sum(res, temp + "0".repeat(num1.length - 1 - i));
  }

  return res;
};

// time: O(M)
function mulWithDigit(num1, num2) {
  num1 = num1.charCodeAt(0) - "0".charCodeAt(0);
  let res = []; // M or M+1
  let carry = 0;

  for (let i = num2.length - 1; i >= 0; i--) {
    let temp = carry;
    if (i >= 0) temp += num1 * (num2.charCodeAt(i) - "0".charCodeAt(0));
    res.push(temp % 10);
    carry = Math.floor(temp / 10);
  }

  if (carry) res.push(carry);

  return res.reverse().join("");
}

// O(max(N, M))
function sum(num1, num2) {
  let n = num1.length;
  let m = num2.length;

  let sum = [];
  let carry = 0;

  let i = n - 1;
  let j = m - 1;

  while (i >= 0 || j >= 0 || carry) {
    let temp = carry;
    if (i >= 0) temp += num1.charCodeAt(i--) - "0".charCodeAt(0);
    if (j >= 0) temp += num2.charCodeAt(j--) - "0".charCodeAt(0);
    sum.push(temp % 10);
    carry = Math.floor(temp / 10);
  }

  return sum.reverse().join("");
}

// tests
console.log(multiply("2", "3"));
console.log(multiply("123", "456"));
