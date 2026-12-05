const palindromes = function (string) {
  const cleanString = string.toLowerCase().replace(/[^a-z0-9]/g, "");
  const backwardString = cleanString.split("").reverse().join("");
  console.log(cleanString);
  console.log(backwardString);
  if (cleanString === backwardString) {
    return true;
  } else {
    return false;
  }
};
// Do not edit below this line
module.exports = palindromes;
