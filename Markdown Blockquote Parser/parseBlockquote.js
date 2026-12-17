function parseBlockquote(markdown) {
  let regex = /^\s*\>\s+[a-zA-Z\s\d\.\,\!]+$/;

  // Check whether the markdown string has the expected format
  if (regex.test(markdown)){
    // Remove the leading space and greater sign
    markdown = markdown.replace(/^\s*\>/,"");

    // Remove leading and trailing whitespace
    markdown = markdown.trim();

    // Convert to HTML blockquote text
    markdown = "<blockquote>" + markdown + "</blockquote>";
  }
  else{
    markdown = "Invalid format";
  }
  return markdown;
}
