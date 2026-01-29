/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
  let last = nums.length - 1;
  let curr = 0;

  return check(curr);

  function check(curr) {
    if (curr == last) return true;

    for (let i = 1; i <= nums[curr]; i++) {
      if (check(curr + i)) return true;
    }

    return false;
  }
};

// time:O(n*n)
// space: O(n)
var canJumpBottomUp = function (nums) {
  let n = nums.length;
  let map = new Array(n);
  map[n - 1] = true;

  for (let i = n - 2; i >= 0; i--) {
    if (!map[i]) {
      for (let j = 1; j <= nums[i]; j++) {
        if (map[i + j]) {
          map[i] = true;
          break;
        }
      }
    }
  }

  return map[0] == true;
};

// time: O(n), space: O(1)
var canJumpPerformant = function (nums) {
  let n = nums.length;
  let leftmost = n - 1;

  for (let i = n - 2; i >= 0; i--) {
    if (i + nums[i] >= leftmost) leftmost = i;
  }

  return leftmost == 0;
};
// console.log(canJump([2, 3, 1, 1, 4]));
// console.log(canJump([3, 2, 1, 0, 4]));

console.log(canJumpMemoized([2, 3, 1, 1, 4]));
console.log(canJumpMemoized([3, 2, 1, 0, 4]));

console.log(canJumpPerformant([2, 3, 1, 1, 4]));
console.log(canJumpPerformant([3, 2, 1, 0, 4]));
