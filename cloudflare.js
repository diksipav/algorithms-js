// You were given a list of partitions and partitions used, determine the min
// amount of partitions required to fit all partitions. Data can be moved in chunks.

// For example:

// paritions = [10, 15, 15, 20]
// partitions_used = [5, 10, 15, 5]
// output = 2
// Explanation: 2 partitions of [15, 20] can accommodate [5, 10, 15, 5]
//
function partitions(partitions, partitions_used) {
  partitions = partitions.sort((a, b) => b - a);

  let sum = partitions_used.reduce((acc, curr) => acc + curr, 0);

  let curr_sum = 0;

  for (let i = 0; i < partitions.length; i++) {
    curr_sum += partitions[i];
    if (curr_sum >= sum) {
      return i + 1;
    }
  }

  return -1;
}

console.log(partitions([10, 15, 15, 20], [5, 10, 15, 5]));
