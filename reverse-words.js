/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
  // Step 1: trim and split by spaces
  let words = s.trim().split(/\s+/); 
  // Step 2: reverse the array
  words.reverse();
  // Step 3: join with single space
  return words.join(" ");
};

// Example
console.log(reverseWords("  the sky   is blue  ")); // "blue is sky the"
