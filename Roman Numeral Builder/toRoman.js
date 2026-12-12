function toRoman(num) {
  let result = "";
  let divCtr = 0;
  let idx = 0;
  
  // thousands
  divCtr =  Math.floor(num / 1000);
  while (idx < divCtr){
	result = result + "M";
	idx = idx + 1;
  }
  
  num = num % 1000;
  divCtr = Math.floor(num / 100);
  
  // below 400
  if (divCtr < 4){
	idx = 0;
	while (idx < divCtr){
	  result = result + "C";
	  idx = idx + 1;
	}
  }
  else if (divCtr == 4){
	// 400s
	result = result + "CD";
  }
  else if (divCtr == 5){
	// 500s
	result = result + "D";
  }
  else if (divCtr == 9){
	// 900s
	result = result + "CM";
  }
  else{
	// 600s - 800s
	result = result + "D";
	idx = 5;
	while (idx < divCtr){
	  result = result + "C";
	  idx = idx + 1;
	}
  }
  
  num = num % 100;
  divCtr = Math.floor(num / 10);

  // below 40
  if (divCtr < 4){
	idx = 0;
	while (idx < divCtr){
	  result = result + "X";
	  idx = idx + 1;
	}
  }
  else if (divCtr == 4){
	// 40s
	result = result + "XL";	
  }
  else if (divCtr == 5){
    //50s
	result = result + "L";
  }
  else if (divCtr == 9){
    // 90s
	result = result + "XC";
  }
  else{
	// 60s - 80s
	result = result + "L";
	idx = 5;
	while (idx < divCtr){
      result = result + "X";
	  idx = idx + 1;
	}	
  }
  
  num = num % 10;
	
  // 1 - 3
  if (num < 4){
	idx = 0;
	while (idx < num){
	  result = result + "I";
	  idx = idx + 1;
	}
  }
  else if (num == 4){
	result = result + "IV";
  }
  else if (num == 5){
	result = result + "V";
  }
  else if (num == 9){
	result = result + "IX";
  }
  else{
	// 6 - 8
	result = result + "V";
	idx = 5;
	while (idx < num){
      result = result + "I";
	  idx = idx + 1;
	}
  }
  
  num = result;
  return num;
}
