function difference(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  const result = [];

  // elements in arr1 but not in arr2
  for (const element of set1){
    if (!set2.has(element)){
      result.push(element);
    }
  }

  // elements in arr2 but not in arr1
  for (const element of set2){
    if (!set1.has(element)){
      result.push(element);
    }
  }

  return result;
}
