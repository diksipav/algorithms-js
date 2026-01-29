// Given a sorted array of unique integers and a target
// integer, return true if there exists a pair of numbers
// that sum to target, false otherwise.

function find_if_sum_exists(arr, target) {
  let i = 0;
  let j = arr.length - 1;

  while (i < j) {
    if (arr[i] + arr[j] === target) return true;
    if (arr[i] + arr[j] > target) j--;
    else i++;
  }
  return false;
}

console.log(find_if_sum_exists([1, 3, 5, 8, 11, 12], 9));
console.log(find_if_sum_exists([1, 3, 5, 8, 11, 12], 10));
console.log(find_if_sum_exists([1, 3, 5, 8, 11, 12], 2));
console.log(find_if_sum_exists([1, 3, 5, 8, 11, 12], 23));
