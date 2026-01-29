/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
// var searchMatrix = function (matrix, target) {
//   if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
//     return false;
//   }

//   // Binary search helper
//   function binarySearch(matrix, target, start, vertical) {
//     let lo = start;
//     let hi = vertical
//       ? matrix[0].length - 1 // searching across a row
//       : matrix.length - 1; // searching down a column

//     while (lo <= hi) {
//       let mid = Math.floor((lo + hi) / 2);

//       if (vertical) {
//         // Search across a row: fixed row = start
//         if (matrix[start][mid] < target) {
//           lo = mid + 1;
//         } else if (matrix[start][mid] > target) {
//           hi = mid - 1;
//         } else {
//           return true;
//         }
//       } else {
//         // Search down a column: fixed column = start
//         if (matrix[mid][start] < target) {
//           lo = mid + 1;
//         } else if (matrix[mid][start] > target) {
//           hi = mid - 1;
//         } else {
//           return true;
//         }
//       }
//     }

//     return false;
//   }

//   let rows = matrix.length;
//   let cols = matrix[0].length;
//   let shorterDim = Math.min(rows, cols);

//   // Search along the diagonals
//   for (let i = 0; i < shorterDim; i++) {
//     let verticalFound = binarySearch(matrix, target, i, true);
//     let horizontalFound = binarySearch(matrix, target, i, false);

//     if (verticalFound || horizontalFound) {
//       return true;
//     }
//   }

//   return false;
// };
//

// O(N*log(M)), N = num of rows, M = num of columns
var searchMatrix = function (matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  function binarySearch(arr, target, lo, hi) {
    while (lo <= hi) {
      let mid = Math.floor((lo + hi) / 2);

      if (target > arr[mid]) {
        lo = mid + 1;
      } else if (target < arr[mid]) {
        hi = mid - 1;
      } else {
        return true;
      }
    }
  }

  for (let i = 0; i < rows; i++) {
    if (binarySearch(matrix[i], target, 0, cols - 1)) return true;
  }

  return false;
};

var searchMatrixDQ = function (matrix, target) {
  if (!matrix || !matrix.length) return false;

  let rows = matrix.length - 1;
  let cols = matrix[0].length - 1;

  function check(up, left, down, right) {
    if (up > down || left > right) return false;
    if (target < matrix[up][left] || target > matrix[down][right]) return false;
    if (target == matrix[up][left] || target == matrix[down][right])
      return true;

    let midR = Math.floor((up + down) / 2);
    let midC = Math.floor((left + right) / 2);

    return (
      check(up, left, midR, midC) ||
      check(up, midC + 1, midR, right) ||
      check(midR + 1, left, down, midC) ||
      check(midR + 1, midC + 1, down, right)
    );
  }

  return check(0, 0, rows, cols);
};

var searchMatrixDQ3 = function (matrix, target) {
  if (!matrix || !matrix.length) return false;

  function check(up, left, down, right) {
    if (up > down || left > right) return false;
    if (target < matrix[up][left] || target > matrix[down][right]) return false;

    let mid = Math.floor((left + right) / 2);

    // find row
    let row = up;
    while (row <= down && matrix[row][mid] <= target) {
      if (matrix[row][mid] == target) return true;
      row++;
    }

    return (
      check(row, left, down, mid - 1) || check(up, mid + 1, row - 1, right)
    );
  }

  return check(0, 0, matrix.length - 1, matrix[0].length - 1);
};

var searchMatrixDQ2 = function (matrix, target) {
  if (!matrix || matrix.length === 0) return false;

  // Recursive helper
  function searchRec(left, up, right, down) {
    console.log(left, up, right, down);
    // No width / no height
    if (left > right || up > down) return false;

    // Target outside bounds of this submatrix
    if (target < matrix[up][left] || target > matrix[down][right]) {
      return false;
    }

    let mid = left + Math.floor((right - left) / 2);

    // Find row such that matrix[row-1][mid] < target <= matrix[row][mid]
    let row = up;
    while (row <= down && matrix[row][mid] <= target) {
      if (matrix[row][mid] === target) return true;
      row++;
    }

    // Search bottom-left submatrix OR top-right submatrix
    return (
      searchRec(left, row, mid - 1, down) ||
      searchRec(mid + 1, up, right, row - 1)
    );
  }

  return searchRec(0, 0, matrix[0].length - 1, matrix.length - 1);
};

// console.log(
//   searchMatrix(
//     [
//       [1, 4, 7, 11, 15],
//       [2, 5, 8, 12, 19],
//       [3, 6, 9, 16, 22],
//       [10, 13, 14, 17, 24],
//       [18, 21, 23, 26, 30],
//     ],
//     5,
//   ),
// );

// console.log(
//   searchMatrix(
//     [
//       [1, 4, 7, 11, 15],
//       [2, 5, 8, 12, 19],
//       [3, 6, 9, 16, 22],
//       [10, 13, 14, 17, 24],
//       [18, 21, 23, 26, 30],
//     ],
//     20,
//   ),
// );

// console.log(searchMatrix([[-1, 3]], 3));
// console.log("----");
// console.log(
//   searchMatrixDQ(
//     [
//       [1, 4, 7, 11, 15],
//       [2, 5, 8, 12, 19],
//       [3, 6, 9, 16, 22],
//       [10, 13, 14, 17, 24],
//       [18, 21, 23, 26, 30],
//     ],
//     5,
//   ),
// );

// console.log(
//   searchMatrixDQ3(
//     [
//       [1, 4, 7, 11, 15],
//       [2, 5, 8, 12, 19],
//       [3, 6, 9, 16, 22],
//       [10, 13, 14, 17, 24],
//       [18, 21, 23, 26, 30],
//     ],
//     5,
//   ),
// );

console.log(
  searchMatrixDQ3(
    [
      [1, 4, 7, 11, 15],
      [2, 5, 8, 12, 19],
      [3, 6, 9, 16, 22],
      [10, 13, 14, 17, 24],
      [18, 21, 23, 26, 30],
    ],
    1,
  ),
);
console.log(
  searchMatrixDQ2(
    [
      [1, 4, 7, 11, 15],
      [2, 5, 8, 12, 19],
      [3, 6, 9, 16, 22],
      [10, 13, 14, 17, 24],
      [18, 21, 23, 26, 30],
    ],
    1,
  ),
);
