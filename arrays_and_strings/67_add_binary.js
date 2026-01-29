/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
// time: O(max(N, M)), space: O(max(N, M))
// var addBinary = function (a, b) {
//   let i = a.length - 1;
//   let j = b.length - 1;
//   let over = 0;
//   let res = new Array(Math.max(a.length, b.length) + 1).fill(0);
//   let k = res.length - 1;

//   while (i >= 0 && j >= 0) {
//     let sum = parseInt(a[i--]) + parseInt(b[j--]) + over;
//     res[k--] = sum % 2;
//     over = Math.floor(sum / 2);
//   }

//   while (i >= 0) {
//     sum = parseInt(a[i--]) + over;
//     res[k--] = sum % 2;
//     over = Math.floor(sum / 2);
//   }

//   while (j >= 0) {
//     sum = parseInt(b[j--]) + over;
//     res[k--] = sum % 2;
//     over = Math.floor(sum / 2);
//   }

//   if (over) res[0] = over;
//   if (res[0] === 0) res.shift();
//   return res.join("");
// };

// var addBinary = function (a, b) {
//   let n = a.length;
//   let m = b.length;
//   if (n < m) return addBinary(b, a);

//   let carry = 0;
//   let res = [];
//   let j = m - 1;

//   for (let i = n - 1; i >= 0; i--) {
//     if (a[i] == "1") carry++;
//     if (j >= 0 && b[j--] == "1") carry++;

//     res.push(carry % 2);
//     carry = Math.floor(carry / 2);
//   }

//   if (carry) res.push(carry);
//   return res.reverse().join("");
// };

var addBinary = function (a, b) {
  let x = BigInt(`0b${a}`);
  let y = BigInt(`0b${b}`);
  let zero = BigInt(0);
  console.log("x", x);
  while (y != zero) {
    let answer = x ^ y;
    console.log("answer", answer);
    let carry = (x & y) << BigInt(1);
    x = answer;
    y = carry;
  }

  return x.toString(2);
};

// tests
// console.log(addBinary("11", "1"));
console.log(addBinary("1010", "1011"));
