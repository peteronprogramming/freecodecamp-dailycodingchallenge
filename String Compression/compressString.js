function compressString(sentence) {
  const words = sentence.split(" ");
  const uniqueWords = [...new Set(words)];
  const wordsCount = new Array(uniqueWords.length).fill(0);

  // Count occurrences
  for (let i = 0; i < uniqueWords.length; i++){
    for (let j = 0; j < words.length; j++){
      if (uniqueWords[i] === words[j]){
        wordsCount[i]++;
      }
    }
  }

  // Produce compressed string
  sentence = "";
  for (let i = 0; i < uniqueWords.length; i++) {
    sentence += uniqueWords[i];

    if (wordsCount[i] > 1) {
      sentence += `(${wordsCount[i]})`;
    }

    sentence += " ";
  }

  sentence = sentence.trim();
  return sentence;
}
