// time: O(n)
function removeElement0(nums, val) {
  let front = 0;
  let end = nums.length - 1;
  while (nums[end] == val) end--;

  while (front <= end) {
    if (nums[front] == val) {
      nums[front] = nums[end];
      nums[end] = val;
    }
    front++;
    while (nums[end] == val) end--;
  }

//   return end + 1;
// }

var removeElement = function (nums, val) {
  var i = 0;
  for (var j = 0; j < nums.length; j++) {
    if (nums[j] != val) {
      nums[i] = nums[j];
      i++;
    }
  }
  return i;
};

// tests
console.log(removeElement([3, 2, 2, 3], 3));
console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2));
