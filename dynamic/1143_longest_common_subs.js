/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var longestCommonSubsequence = function (text1, text2) {
  let n = text1.length;
  let m = text2.length;

  let map = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(-1));

  function dp(i, j) {
    if (i == n || j == m) return 0;
    let firstOc = text2.indexOf(text1[i], j);

    if (map[i][j] == -1) {
      map[i][j] =
        firstOc > -1
          ? Math.max(1 + dp(i + 1, firstOc + 1), dp(i + 1, j))
          : dp(i + 1, j);
    }

    return map[i][j];
  }

  let ok = dp(0, 0);

  return ok;
};

var longestCommonSubsequence2 = function (text1, text2) {
  let n = text1.length;
  let m = text2.length;

  let map = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(-1));

  function dp(i, j) {
    if (i == n || j == m) return 0;

    if (map[i][j] == -1) {
      map[i][j] =
        text1[i] == text2[j]
          ? 1 + dp(i + 1, j + 1)
          : Math.max(dp(i + 1, j), dp(i, j + 1));
    }

    return map[i][j];
  }

  return dp(0, 0);
};

var longestCommonSubsequenceBU = function (text1, text2) {
  let n = text1.length;
  let m = text2.length;

  let map = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (text1[i] == text2[j]) map[i][j] = 1 + map[i + 1][j + 1];
      else map[i][j] = Math.max(map[i + 1][j], map[i][j + 1]);
    }
  }

  return map[0][0];
};

var longestCommonSubsequenceBUSpaceOpt = function (text1, text2) {
  let n = text1.length;
  let m = text2.length;

  if (n > m) return longestCommonSubsequenceBU(text2, text1);

  let prev = new Array(n + 1).fill(0);
  let curr = new Array(n + 1).fill(0);

  for (let col = m - 1; col >= 0; col--) {
    for (let row = n - 1; row >= 0; row--) {
      if (text1[row] == text2[col]) curr[row] = 1 + prev[row + 1];
      else curr[row] = Math.max(curr[row + 1], prev[row]);
    }

    let temp = prev;
    prev = curr;
    curr = temp;
  }

  return prev[0];
};
// console.log(longestCommonSubsequence("acedx", "ace"));
// console.log(longestCommonSubsequence("abcde", "ace"));
// console.log(longestCommonSubsequence("abc", "abc"));
// console.log(longestCommonSubsequence("abc", "def"));
// console.log(longestCommonSubsequence("bl", "uby"));
// console.log(longestCommonSubsequence("uby", "bl"));
// console.log(longestCommonSubsequence("actgattag", "gtgtgatcg"));
// console.log(longestCommonSubsequence("abcdee", "abcdee"));
// console.log(longestCommonSubsequence("abcdef", "xyijkl"));
// console.log(longestCommonSubsequence2("abcdee", "abcdee"));
// console.log("--");
// console.log(longestCommonSubsequenceBU("abcdee", "abcdee"));
// console.log(longestCommonSubsequenceBU("abcdef", "xyijkl"));
console.log(longestCommonSubsequenceBU("ezupkr", "ubmrapg"));
console.log("--");
// console.log(longestCommonSubsequenceBUSpaceOpt("abcdee", "abcdee"));
// console.log(longestCommonSubsequenceBUSpaceOpt("abcdef", "xyijkl"));
console.log(longestCommonSubsequenceBUSpaceOpt("ezupkr", "ubmrapg"));

// console.log(
//   longestCommonSubsequence2(
//     "ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
//     "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
//   ),
// );
