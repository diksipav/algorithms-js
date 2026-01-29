function hauseRobberBU(nums) {
  let n = nums.length;

  let arr = new Array(n); // map can also be used
  arr[0] = nums[0];
  arr[1] = Math.max(nums[0], nums[1]);

  for (let i = 2; i < n; i++) {
    if (!arr[i]) arr[i] = Math.max(arr[i - 1], arr[i - 2] + nums[i]);
  }

  return arr[n - 1];
}

function hauseRobberTD(nums) {
  let map = new Map();
  map.set(0, nums[0]);
  map.set(1, Math.max(nums[0], nums[1]));

  return hauseRobber(nums, map, nums.length - 1);
}

function hauseRobber(nums, map, i) {
  if (!map.has(i)) {
    map.set(
      i,
      Math.max(
        hauseRobber(nums, map, i - 1),
        hauseRobber(nums, map, i - 2) + nums[i],
      ),
    );
  }

  return map.get(i);
}

console.log(hauseRobberBU([1, 2, 3, 1]));
console.log(hauseRobberBU([2, 7, 9, 3, 1]));
console.log(hauseRobberTD([1, 2, 3, 1]));
console.log(hauseRobberTD([2, 7, 9, 3, 1]));
