function mycode(original) {
  var result = '';
function rotateChar(char, amount) {
    const start = 'a'.charCodeAt(0);
    const charCode = char.charCodeAt(0); 
    // Calculate the new character code. The "+ 26" ensures the result
    // is positive before the modulo operation, handling cyclic rotation.
    const newCharCode = start + (charCode - start - amount + 26) % 26;
    return String.fromCharCode(newCharCode);
  }

  // Iterate through each character of the original string
  for (let i = 0; i < original.length; i++) {
    const char = original[i];
    const position = i + 1; // Positions are 1-indexed

    // Check if the character is a digit
    if (char >= 0 && char <=9) {
      result += char;
      continue; // Move to the next character
    }

    // Check if the character is a lowercase letter
    if (char >= 'a' && char <= 'z') {
      let rotationAmount;

      // Determine the rotation amount based on the position's divisibility
      if (position % 15 === 0) { // Multiple of both 3 and 5 (15)
        rotationAmount = 3;
      } else if (position % 5 === 0) { // Multiple of 5
        rotationAmount = 9;
      } else if (position % 3 === 0) { // Multiple of 3
        rotationAmount = 5;
      } else {
        rotationAmount = 2; // None of the above
      }
      

      // Rotate the character and append it to the result
      result += rotateChar(char, rotationAmount);
    } 
    else {
      // If the character is not a digit or a lowercase letter,
      // it is not specified what to do, so we leave it unchanged.
      result += char;
    }
  }
  return result
}
result = mycode("abcdjk")
console.log(result); // Output: "qvjqw"
