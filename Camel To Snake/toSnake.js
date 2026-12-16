function toSnake(camel) {
  let snake = "";
  let idx = 0;
  let char = '';

  while (idx < camel.length){
    char = camel.charAt(idx);

    if (char === char.toUpperCase()){
      snake = snake + '_' + char.toLowerCase();
    }
    else{
      snake += char;
    }

    idx++;
  }

  camel = snake;

  return camel;
}
