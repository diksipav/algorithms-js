// Given a string s, return true if it is a palindrome, false otherwise.
// banab
function isPalindrome(s) {
  let start = 0;
  let end = s.length - 1;

  while (start < end) {
    if (s[start] !== s[end]) return false;
    start++;
    end--;
  }

  return true;
}

console.log(isPalindrome("a"));
console.log(isPalindrome("abc"));
console.log(isPalindrome("abba"));
console.log(isPalindrome("abcba"));
console.log(isPalindrome("abcca"));
console.log(isPalindrome("-c c-"));
