function mostFrequent(arr) {
  const uniqueElements = [...new Set(arr)];
  const elementsCount = new Array(uniqueElements.length).fill(0);
  let mostAppearIndex = 0;

  // Count occurrences
  for (let i = 0; i < uniqueElements.length; i++){

    for (let j = 0; j < arr.length; j++){
      if (uniqueElements[i] == arr[j]){
        elementsCount[i]++;
      }
    }
	
	// Determine and save the index of most frequent element
    if (elementsCount[i] > elementsCount[mostAppearIndex]){
      mostAppearIndex = i;
    }
  }

  return uniqueElements[mostAppearIndex];
}
