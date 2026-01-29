// Given two sorted integer arrays arr1 and arr2,
// return a new array that combines both of them and is also sorted.
// [1,3,4,8,10] + [1,2,9,11]
// time: O(N+M) or O(n) where n = N + M
function combine_2_sorted_arr(arr1, arr2) {
  const sum = [];
  let i = (j = 0);

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      sum.push(arr1[i]);
      i++;
    } else {
      sum.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    sum.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    sum.push(arr2[j]);
    j++;
  }

  return sum;
}

console.log(combine_2_sorted_arr([1, 3, 4, 8, 10], [1, 2, 9, 11]));
