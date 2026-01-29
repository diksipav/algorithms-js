// mem: O(n^2), space: O(1)
function bubble_sort(arr) {
  const n = arr.length;
  for (i = 0; i < n - 1; i++) {
    for (j = i + 1; j < n; j++) {
      if (arr[i] < arr[j]) {
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
}

const a = [4, 2, 3, 1];
bubble_sort(a);
console.log(a);
