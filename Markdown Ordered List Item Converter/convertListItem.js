function convertListItem(markdown) {
  let regex = /^\s*\d\.\s+[a-zA-Z\s\d]+$/;

  // Check whether the string has the expected format
  if (regex.test(markdown)){
    // Remove leading and trailing whitespace
    markdown = markdown.trim();

    // Remove the numbering (e.g., "1. ")
    markdown = markdown.replace(/^\d+\.\s+/, "");

    // Convert to HTML list item
    markdown = "<li>" + markdown + "</li>";
  }
  else{
    markdown = "Invalid format";
  }

  return markdown;
}
