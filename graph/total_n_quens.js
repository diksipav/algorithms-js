/**
 * @param {number} n
 * @return {number}
 */
var totalNQueens = function (n) {
  function backtrack(row, diagonals, anti_diagonals, cols) {
    console.log("enter backtrack row:", row);
    if (row == n) {
      return 1;
    }
    let solutions = 0;
    for (let col = 0; col < n; col++) {
      console.log("col", col);
      let curr_diagonal = row - col;
      let curr_anti_diagonal = row + col;
      // If the queen is not placeable
      if (
        cols.has(col) ||
        diagonals.has(curr_diagonal) ||
        anti_diagonals.has(curr_anti_diagonal)
      ) {
        console.log("continue");
        continue;
      }
      cols.add(col);
      diagonals.add(curr_diagonal);
      anti_diagonals.add(curr_anti_diagonal);
      solutions += backtrack(row + 1, diagonals, anti_diagonals, cols);
      console.log("cols delete", col, "row", row);
      cols.delete(col);
      diagonals.delete(curr_diagonal);
      anti_diagonals.delete(curr_anti_diagonal);
    }
    console.log("return solutions row", row, solutions);
    return solutions;
  }
  return backtrack(0, new Set(), new Set(), new Set());
};

// console.log(totalNQueens(3));
// console.log(totalNQueens(1));
console.log(totalNQueens(4));
