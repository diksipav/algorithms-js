/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */

// time: O(n+m)
var minWindow = function (s, t) {
  let m = s.length;
  let n = t.length;
  if (n > m || !s.length || !t.length) return "";

  let need = new Map();

  for (let i = 0; i < n; i++) {
    let count = need.get(t.charAt(i)) || 0;
    need.set(t.charAt(i), count + 1);
  }

  let requiredDistinct = need.size;

  let have = new Map();
  let haveDistinct = 0;

  let left = 0;
  let right = 0;

  let ans = [-1, 0, 0];

  while (right < m) {
    let count = have.get(s.charAt(right)) || 0;
    have.set(s.charAt(right), count + 1);

    if (have.get(s.charAt(right)) == need.get(s.charAt(right))) {
      haveDistinct++;
    }

    while (left <= right && haveDistinct == requiredDistinct) {
      if (!need.has(s[left])) left++;
      else {
        if (ans[0] == -1 || right - left + 1 < ans[0]) {
          ans = [right - left + 1, left, right];
        }
        if (have.get(s.charAt(left)) == need.get(s.charAt(left))) {
          haveDistinct--;
        }

        have.set(s.charAt(left), have.get(s.charAt(left)) - 1);
        left++;
      }
    }
    right++;
  }

  return ans[0] == -1 ? "" : s.substring(ans[1], ans[2] + 1);
};

var minWindowOptimized = function (s, t) {
  let m = s.length;
  let n = t.length;
  if (n > m || !s.length || !t.length) return "";

  let need = new Map();

  for (let i = 0; i < n; i++) {
    let count = need.get(t.charAt(i)) || 0;
    need.set(t.charAt(i), count + 1);
  }

  let filteredS = [];

  for (let i = 0; i < m; i++) {
    if (need.has(s[i])) filteredS.push([s[i], i]);
  }

  let requiredDistinct = need.size;

  let have = new Map();
  let haveDistinct = 0;

  let left = 0;
  let right = 0;

  let ans = [-1, 0, 0];

  while (right < filteredS.length) {
    let curr = filteredS[right][0];
    let count = have.get(curr) || 0;
    have.set(curr, count + 1);

    if (have.get(curr) == need.get(curr)) {
      haveDistinct++;
    }

    while (left <= right && haveDistinct == requiredDistinct) {
      let curr = filteredS[left][0];
      if (!need.has(curr)) left++;
      else {
        if (
          ans[0] == -1 ||
          filteredS[right][1] - filteredS[left][1] + 1 < ans[0]
        ) {
          ans = [
            filteredS[right][1] - filteredS[left][1] + 1,
            filteredS[left][1],
            filteredS[right][1],
          ];
        }
        if (have.get(curr) == need.get(curr)) {
          haveDistinct--;
        }

        have.set(curr, have.get(curr) - 1);
        left++;
      }
    }
    right++;
  }

  return ans[0] == -1 ? "" : s.substring(ans[1], ans[2] + 1);
};
console.log(minWindow("XXADOBECODEBANC", "ABC"));
console.log(minWindow("ab", "b"));
console.log(minWindow("ab", "a"));
console.log(minWindow("a", "aa"));
console.log(minWindow("a", "a"));
console.log(minWindow("abc", "cba"));
console.log(minWindow("a", "b"));
console.log("---");
console.log(minWindowOptimized("XXADOBECODEBANC", "ABC"));
console.log(minWindowOptimized("ab", "b"));
console.log(minWindowOptimized("ab", "a"));
console.log(minWindowOptimized("a", "aa"));
console.log(minWindowOptimized("a", "a"));
console.log(minWindowOptimized("abc", "cba"));
console.log(minWindowOptimized("a", "b"));
