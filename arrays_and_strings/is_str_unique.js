//Is Unique: Implement an algorithm to determine if a string has all unique characters. What if you
//cannot use additional data structures?
// Hints: #44, # 777, # 7 32

function is_str_unique(str) {
  let map = {};

  for (let char of str) {
    if (map[char]) return false;
    else map[char] = 1;
  }

  return true;
}

// Time complexity is O(N), where N is the string length
// Space complexity: O(N) for the map

console.log(`string abc ${is_str_unique("abc") ? "is" : "is not"} unique`);
console.log(`string aba ${is_str_unique("aba") ? "is" : "is not"} unique`);
console.log(
  `string abcdda ${is_str_unique("abcdda") ? "is" : "is not"} unique`,
);
console.log(`string "" ${is_str_unique("") ? "is" : "is not"} unique`);
console.log(`string " a " ${is_str_unique(" a ") ? "is" : "is not"} unique`);

// Without additional DS
// Sort the string and check if any 2 consecutive elements are the same
function is_str_unique_no_extra_ds(str) {}
