// time: O(n*log(n))
// space:
function merge_sort(arr) {
  const n = arr.length;

  if (n === 0 || n === 1) return arr;

  const mid = Math.floor(n / 2);
  let left = merge_sort(arr.slice(0, mid));
  let right = merge_sort(arr.slice(mid));

  return combine(left, right);
}

//time: O (N+M)
function combine(arr1, arr2) {
  let n = arr1.length;
  let m = arr2.length;

  let res = new Array(n + m);

  let i = 0;
  let j = 0;

  while (i < n || j < m) {
    if (i == n) res[i + j] = arr2[j++];
    else if (j == m) res[i + j] = arr1[i++];
    else res[i + j] = arr1[i] < arr2[j] ? arr1[i++] : arr2[j++];
  }

  return res;
}

// function mergeSortBU(arr) {
//   let n = arr.length;
//   let map = new Map();

//   for (let i = 0; i < n; i++) map.set(i, [arr[i]]);

//   let i = 2;

//   while (i <= n / 2) {}
// }
//
//

// space: O(N)
var sortArray = function (nums) {
  let tempArr = Array(nums.length).fill(0);

  // Function to merge two sub-arrays in sorted order.
  let merge = (left, mid, right) => {
    // Calculate the start and sizes of two halves.
    let start1 = left;
    let start2 = mid + 1;
    let n1 = mid - left + 1;
    let n2 = right - mid;

    // Copy elements of both halves into a temporary array.
    for (let i = 0; i < n1; i++) {
      tempArr[start1 + i] = nums[start1 + i];
    }
    for (let i = 0; i < n2; i++) {
      tempArr[start2 + i] = nums[start2 + i];
    }

    // Merge the sub-arrays 'in tempArray' back into the original array 'arr' in sorted order.
    let i = 0;
    let j = 0;
    let k = left;

    while (i < n1 || j < n2) {
      if (i == n1) nums[k++] = tempArr[start2 + j++];
      else if (j == n2) nums[k++] = tempArr[start1 + i++];
      else
        nums[k++] =
          tempArr[start1 + i] < tempArr[start2 + j]
            ? tempArr[start1 + i++]
            : tempArr[start2 + j++];
    }
  };

  // Recursive function to sort an array using merge sort
  let mergeSort = (left, right) => {
    if (left >= right) {
      return;
    }
    let mid = Math.floor((left + right) / 2);
    // Sort first and second halves recursively.
    mergeSort(left, mid);
    mergeSort(mid + 1, right);
    // Merge the sorted halves.
    merge(left, mid, right);
  };

  mergeSort(0, nums.length - 1);
  return nums;
};

// console.log(merge_sort([5, 2, 3, 1]));
// console.log(merge_sort([5, 1, 1, 2, 0, 0]));

// console.log(sortArray([5, 2, 3, 1]));
console.log(sortArray([5, 1, 1, 2, 0, 0]));
