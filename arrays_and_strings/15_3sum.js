//MEDIUM

// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]
// Explanation:
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].
// Notice that the order of the output and the order of the triplets does not matter.
// Example 2:

// Input: nums = [0,1,1]
// Output: []
// Explanation: The only possible triplet does not sum up to 0.
// Example 3:

// Input: nums = [0,0,0]
// Output: [[0,0,0]]
// Explanation: The only possible triplet sums up to 0.

// Constraints:

// 3 <= nums.length <= 3000
// -105 <= nums[i] <= 105

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum0(nums) {
  let map = new Map();
  let triplets = [];

  for (let i = 0; i < nums.length; i++) {
    map.set(nums[i], i);
  }

  for (let i = 0; i < nums.length - 2; i++) {
    for (let j = i + 1; j < nums.length - 1; j++) {
      let needed = 0 - nums[i] - nums[j];
      if (map.has(needed)) {
        let k = map.get(needed);
        if (k > i && k > j) triplets.push([nums[i], nums[j], nums[k]]);
      }
    }
  }

  return triplets;
}

// time: O(N^2)
function threeSum1(nums) {
  nums = nums.sort((a, b) => a - b);
  let res = [];
  let i = 0;

  // while (i < nums.length && nums[i] <= 0) {
  //   twoSumSorted(nums, i, res);
  //   while (nums[i + 1] == nums[i]) i++;
  //   i++;
  // }

  for (let i = 0; i < nums.length && nums[i] <= 0; i++) {
    if (i == 0 || nums[i] != nums[i - 1]) {
      twoSumSorted(nums, i, res);
    }
  }

  return res;
}

// time: O(k), k = right - left;  space: O(1)
var twoSumSorted = function (nums, i, res) {
  let left = i + 1;
  let right = nums.length - 1;

  while (left < right) {
    let sum = nums[left] + nums[right] + nums[i];
    if (sum == 0) {
      res.push([nums[i], nums[left++], nums[right--]]);
      while (left < right && nums[left] == nums[left - 1]) left++;
    } else if (sum < 0) left++;
    else right--;
  }
};

console.log(threeSum1([-4, -1, -1, 0, 1, 2]));
console.log(threeSum1([-1, 0, 1]));
console.log(
  threeSum1([2, -3, 0, -2, -5, -5, -4, 1, 2, -2, 2, 0, 2, -4, 5, 5, -10]),
);
