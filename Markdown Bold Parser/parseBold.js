function parseBold(markdown) {
  if ((markdown.charAt(0) === '*') || (markdown.charAt(0) === '_')){
    let text = markdown.substring(2, markdown.length - 2);

    if ((text.charAt(0) !== ' ') && (text.charAt(text.length - 1) !== ' ')){
      markdown = "<b>" + text + "</b>";
    }
  }
  else{
    let text = markdown;
    let index = 0;
    let result = "";
    let toggle = 0;
    while (index < text.length){
      if ((text.charAt(index) === '*') || (text.charAt(index) === '_')){
        if (toggle == 0){
          result = result + "<b>";
          toggle = 1;
        }
		else{
          result = result + "</b>";
          toggle = 0;
        }
        index = index + 2;
      }
      else{
        result = result + text.charAt(index);
        index = index + 1;
      }
    }
    markdown = result;
  }
  
  return markdown;
}
