var insert = function (intervals, newInterval) {
  let n = intervals.length;
  let i = 0;
  let res = [];

  // Case 1: No overlapping before merging intervals
  while (i < n && intervals[i][1] < newInterval[0]) {
    res.push(intervals[i]);
    i++;
  }

  // Case 2: Overlapping and merging intervals
  while (i < n && newInterval[1] >= intervals[i][0]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  res.push(newInterval);

  // Case 3: No overlapping after merging newInterval
  while (i < n) {
    res.push(intervals[i]);
    i++;
  }

  return res;
};

var insertBS = function (intervals, newInterval) {
  // If the intervals vector is empty, return an array containing the newInterval
  if (intervals.length === 0) {
    return [newInterval];
  }

  let n = intervals.length;
  let target = newInterval[0];
  let left = 0,
    right = n - 1;

  // Binary search to find the position to insert newInterval
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (intervals[mid][0] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  // Insert newInterval at the found position
  intervals.splice(left, 0, newInterval);

  // Merge overlapping intervals
  let res = [];
  for (let interval of intervals) {
    // If res is empty or there is no overlap, add the interval to the result
    if (res.length === 0 || res[res.length - 1][1] < interval[0]) {
      res.push(interval);
      // If there is an overlap, merge the intervals by updating the end of the last interval in res
    } else {
      res[res.length - 1][1] = Math.max(res[res.length - 1][1], interval[1]);
    }
  }

  return res;
};
