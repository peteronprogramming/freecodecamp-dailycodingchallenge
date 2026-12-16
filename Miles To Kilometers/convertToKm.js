function convertToKm(miles) {
  // function toFixed(digits) return a rounded number with a specified number of digits in the form of String
  // Adding a '+' sign at the beginning will automatically return the rounded result as a number and remove unnecessary trailing zeros from the rounded result.
  let kilometers = +(miles * 1.60934).toFixed(2);
  miles = kilometers;
  return miles;
}
