/**
 * @param {number[]} nums
 * @param {number[]} multipliers
 * @return {number}
 */
// var maximumScoreTD = function (nums, multipliers) {
//   let map = new Map();

//   let n = nums.length;
//   let m = multipliers.length;

//   function maxScore(i, left) {
//     if (i == m) return 0;
//     let right = n - 1 - (i - left);
//     let mult = multipliers[i];

//     if (!map.has(`${i}-${left}`)) {
//       map.set(
//         `${i}-${left}`,
//         Math.max(
//           mult * nums[left] + maxScore(i + 1, left + 1),
//           mult * nums[right] + maxScore(i + 1, left),
//         ),
//       );
//     }

//     return map.get(`${i}-${left}`);
//   }

//   return maxScore(0, 0);
// };

var maximumScoreTD = function (nums, multipliers) {
  let n = nums.length;
  let m = multipliers.length;

  let arr = Array.from({ length: m }, () => new Array(m).fill(undefined));

  function maxScore(i, left) {
    if (i == m) return 0;
    let right = n - 1 - (i - left);
    let mult = multipliers[i];

    if (!arr[i][left]) {
      arr[i][left] = Math.max(
        mult * nums[left] + maxScore(i + 1, left + 1),
        mult * nums[right] + maxScore(i + 1, left),
      );
    }

    return arr[i][left];
  }

  return maxScore(0, 0);
};

function maximumScoreBU(nums, multipliers) {
  let n = nums.length;
  let m = multipliers.length;

  let map = Array.from({ length: m + 1 }, () => new Array(m + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    let mult = multipliers[i];

    for (let left = i; left >= 0; left--) {
      let right = n - 1 - (i - left);

      if (!map[i][left]) {
        map[i][left] = Math.max(
          mult * nums[left] + map[i + 1][left + 1],
          mult * nums[right] + map[i + 1][left],
        );
      }
    }
  }

  return map[0][0];
}

console.log(maximumScoreBU([1, 2, 3], [3, 2, 1]));
console.log(maximumScoreBU([-5, -3, -3, -2, 7, 1], [-10, -5, 3, 4, 6]));
