// MEDIUM
//
// Longest Substring Without Repeating Characters
// Given a string s, find the length of the longest substring without duplicate characters.

// Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.
// Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.
// Example 3:

// Input: s = "pwwkew"
// Output: 3
// Explanation: The answer is "wke", with the length of 3.
// Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.

// Constraints:

// 0 <= s.length <= 5 * 104
// s consists of English letters, digits, symbols and spaces.

/**
 * @param {string}
 * @return {number}
 */
// time: O(n), space: o(n)
function lengthOfLongestSubstring0(s) {
  // const map = new Map();
  const set = new Set();
  let left = (right = 0);
  let longest = 0;

  while (right < s.length) {
    if (!set.has(s[right])) {
      set.add(s[right]);
    } else {
      longest = Math.max(longest, set.size);
      while (s[left] !== s[right]) {
        set.delete(s[left]);
        left++;
      }
      left++;
    }
    right++;
  }
  return Math.max(longest, set.size);
}

function lengthOfLongestSubstring1(s) {
  const map = new Map();
  let left = (right = 0);
  let longest = 0;

  while (right < s.length) {
    map.set(s[right], (map.get(s[right]) || 0) + 1);

    while (map.get(s[right]) > 1) {
      if (map.get(s[left]) > 1) map.set(s[left], 1);
      left++;
    }

    longest = Math.max(longest, right - left + 1);
    right++;
  }

  return longest;
}

function lengthOfLongestSubstring2(s) {
  const map = new Map();
  let left = (right = 0);
  let longest = 0;

  while (right < s.length) {
    if (map.has(s[right])) {
      longest = Math.max(longest, right - left);
      left = Math.max(map.get(s[right]) + 1, left);
    }

    map.set(s[right], right);
    right++;
  }

  return Math.max(longest, right - left);
}

console.log(lengthOfLongestSubstring2("abcabcbb"));
console.log(lengthOfLongestSubstring2("bbbbb"));
console.log(lengthOfLongestSubstring2("pwwkew"));
console.log(lengthOfLongestSubstring2("abba"));
