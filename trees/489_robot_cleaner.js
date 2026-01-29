/**
 * // This is the robot's control interface.
 * // You should not implement it, or speculate about its implementation
 * function Robot() {
 *     // Returns true if the cell in front is open and robot moves into the cell.
 *     // Returns false if the cell in front is blocked and robot stays in the current cell.
 *     @return {boolean}
 *     this.move = function() {
 *         ...
 *     };
 *
 *     // Robot will stay in the same cell after calling turnLeft/turnRight.
 *     // Each turn will be 90 degrees.
 *     @return {void}
 *     this.turnLeft = function() {
 *         ...
 *     };
 *
 *     // Robot will stay in the same cell after calling turnLeft/turnRight.
 *     // Each turn will be 90 degrees.
 *     @return {void}
 *     this.turnRight = function() {
 *         ...
 *     };
 *
 *     // Clean the current cell.
 *     @return {void}
 *     this.clean = function() {
 *         ...
 *     };
 * };
 */

/**
 * @param {Robot} robot
 * @return {void}
 */
var cleanRoom = function (robot) {
  // Directions: up, right, down, left
  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];

  // Use a Set of "row,col" strings
  const visited = new Set();

  function goBack() {
    robot.moveRight();
    robot.moveRight();
    robot.move();
    robot.moveRight();
    robot.moveRight();
  }

  function backtrack(row, col, directionIndex) {
    visited.add(`${row}-${col}`);
    robot.clean();

    for (let i = 0; i < 4; i++) {
      const newDirection = (directionIndex + i) % 4;
      const newRow = row + directions[newDirection][0];
      const newCol = col + directions[newDirection][1];

      if (!visited.has(`${newRow}-${newCol}`) && robot.move()) {
        backtrack(newRow, newCol, newDirection);
        goBack();
      }

      robot.moveRight();
    }
  }

  // Start backtracking from (0,0) facing "up" (direction 0)
  backtrack(0, 0, 0);
};
