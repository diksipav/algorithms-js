// arr is sorted
function binary_search(arr, val) {
  return b_search(arr, val, 0, arr.length - 1);
  l;
}

// recursion
function b_search(arr, val, low, high) {
  if (low > high) return -1;

  let mid = Math.floor((low + high) / 2);

  if (arr[mid] === val) return mid;
  else if (val < arr[mid]) return b_search(arr, val, 0, mid - 1);
  else return b_search(arr, val, mid + 1, high);
}

console.log(binary_search([1, 2, 3, 4, 5, 6], 2));
console.log(binary_search([1, 2, 3, 4, 5, 6], 3));
console.log(binary_search([1, 2, 3, 4, 5, 6], 4));
console.log(binary_search([1, 2, 3, 4, 5, 6], 5));
console.log(binary_search([1, 2, 3, 4, 5, 6], 6));
console.log(binary_search([1, 2, 3, 4, 5, 6], 10));
console.log(binary_search([1, 2, 3, 6, 7, 8], 5));
