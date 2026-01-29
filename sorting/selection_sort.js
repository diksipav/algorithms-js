// mem: O(n^2), space: O(1)
function selection_sort(arr) {
  const n = arr.length;

  for (i = 0; i < n - 1; i++) {
    // find the smallest element and swap with arr[i]
    let smallest = arr[i];
    let smallest_index = i;

    for (let j = i + 1; j < n; j++) {
      if (arr[j] < smallest) {
        smallest = arr[j];
        smallest_index = j;
      }
    }
    // swap
    const temp = arr[i];
    arr[i] = smallest;
    arr[smallest_index] = temp;
  }
}

const a = [4, 2, 3, 1];
selection_sort(a);
console.log(a);
