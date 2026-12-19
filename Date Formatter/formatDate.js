function formatDate(dateString) {
  const months = new Map();

  // set months Map values
  months.set("January", "01");
  months.set("February", "02");
  months.set("March", "03");
  months.set("April", "04");
  months.set("May", "05");
  months.set("June", "06");
  months.set("July", "07");
  months.set("August", "08");
  months.set("September", "09");
  months.set("October", "10");
  months.set("November", "11");
  months.set("December", "12");

  const dateArray = dateString.split(" ");

  let month = dateArray[0];
  let date = dateArray[1];
  let year = dateArray[2];
  
  date = date.substring(0, date.length - 1);

  if (date.length == 1){
    date = "0" + date;
  }

  dateString = year + "-" + months.get(month) + "-" + date;

  return dateString;
}
