function speedCheck(speedMph, speedLimitKph) {
  let speedKph = +(speedMph * 1.60934).toFixed(2);
  let isSpeeding = "";

  if (speedKph <= speedLimitKph){
    isSpeeding = "Not Speeding";
  }
  else if (speedKph <= (speedLimitKph + 5)){
    isSpeeding = "Warning";
  }
  else {
    isSpeeding = "Ticket";
  }

  speedMph = isSpeeding;

  return speedMph;
}
