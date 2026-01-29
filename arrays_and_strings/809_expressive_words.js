/**
 * @param {string} s
 * @param {string[]} words
 * @return {number}
 */
// time O(W*S)
var expressiveWords = function (s, words) {
  let [sKeys, sCount] = count(s);

  let res = 0;

  search: for (let i = 0; i < words.length; i++) {
    let [wKeys, wCount] = count(words[i]);

    if (sKeys.length != wKeys.length) continue;

    for (let j = 0; j < wKeys.length; j++) {
      if (wKeys[j] != sKeys[j]) continue search;
      else if (wCount[j] > sCount[j]) continue search;
      else if (wCount[j] < sCount[j] && sCount[j] < 3) continue search;
    }

    res++;
  }

  return res;
};

// time: O(S), space: O(S)
function count(s) {
  let keys = [];
  let counts = [];
  let prev = -1;

  for (let i = 0; i < s.length; i++) {
    if (s[i] != s[i + 1]) {
      keys.push(s[i]);
      counts.push(i - prev);
      prev = i;
    }
  }

  return [keys, counts];
}

console.log(expressiveWords("heeellooo", ["hello", "hi", "helo"]));
