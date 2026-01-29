/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumScore = function (nums, multipliers) {
  const n = nums.length;
  const m = multipliers.length;
  const map = new Map();

  //left index, op is number of done multiplications
  function dp(op, left) {
    const right = n - 1 - (op - left);
    console.log("op", op, "left", left, "right", right);

    if (op == m) return 0;

    if (!map.has(`${op}-${left}`)) {
      const max = Math.max(
        dp(op + 1, left) + multipliers[op] * nums[right],
        dp(op + 1, left + 1) + multipliers[op] * nums[left],
      );
      map.set(`${op}-${left}`, max);
    }
    console.log("map", map);
    return map.get(`${op}-${left}`);
  }

  return dp(0, 0);
};

console.log(maximumScore([1, 2, 3], [3, 2, 1]));
