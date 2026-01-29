// Given an array nums with n objects colored red, white, or blue,
// sort them in-place so that objects of the same color are adjacent,
// with the colors in the order red, white, and blue. We will use the
// integers 0, 1, and 2 to represent the color red, white, and blue, respectively.
// You must solve this problem without using the library's sort function.

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function (nums) {
  let p0 = 0;
  let p2 = nums.length - 1;

  while (nums[p0] == 0) p0++;
  while (nums[p2] == 2) p2--;

  let curr = p0;

  while (curr <= p2) {
    if (nums[curr] == 2) swap(nums, curr, p2--);
    else if (nums[curr] == 0) swap(nums, curr++, p0++);
    else curr++;
  }

  function swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
};

const nums = [2, 0, 2, 1, 1, 0];
sortColors(nums);
console.log(nums);

const nums2 = [2, 0, 1];
sortColors(nums2);
console.log(nums2);
