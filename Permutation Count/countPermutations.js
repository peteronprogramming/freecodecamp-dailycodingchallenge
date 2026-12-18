// calculate factorial using BigInt
function factorial(n){
  let result = 1n;

  for (let i = 2; i <= n; i++){
    result *= BigInt(i);
  }

  return result;
}

/*
  Count the number of unique permutations

  @param {string} input - Input characters
  @return {BigInt} Number of unique permutations
*/
function countPermutations(str) {
  // Extract characters from input string
  const characters = [... str];

  const n = characters.length;

  // Count character frequencies
  const frequencies = new Map();

  for (const char of characters){
    frequencies.set(char, (frequencies.get(char) || 0) + 1);
  }

  // Calculate n!
  const numerator = factorial(n);

  // Calculate the product of individual frequencies!
  let denominator = 1n;

  for (const count of frequencies.values()){
    denominator *= factorial(count);
  }

  str = numerator / denominator;

  return str;
}
