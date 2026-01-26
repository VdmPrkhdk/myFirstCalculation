let firstNumber;
let operator;
const screen = document.querySelector(`.screen`);
//funkcja wprowadzenia liczb
function liczbyBt(num){
    screen.value += num;
  }
//funkcja czyszcz.
function clearBt (){
  screen.value = "";
}
function delBt(){
screen.value = screen.value.slice(0, -1);
}
 function plusBt(){
  firstNumber= Number(screen.value.replace(",","."));
  operator="+";
  screen.value='';
 }
 function minusBt(){
  firstNumber= Number(screen.value.replace(",","."));
  operator= "-";
  screen.value='';
 }
 function mnorzBt(){
  firstNumber= Number(screen.value.replace(",","."));
  operator = "*";
  screen.value ="";
}
 function delenBt(){
  firstNumber= Number(screen.value.replace(",","."));
  operator = "/";
  screen.value ="";
}
function przeczinekBt(){
  if( screen.value ===""){
    screen.value = "0,";
    return;
  }
  if( !screen.value.includes(",")){
    screen.value += ",";
  }

}
 function rownoBt(){
  const colejnyN = Number(screen.value.replace(",", "."));
  let total= 0;
  if( operator === "+"){
  total = (firstNumber + colejnyN);
  screen.value = total.toString().replace(".", ",");
return;}

  if(operator === "-"){
total = (firstNumber-colejnyN);
  screen.value = total.toString().replace(".", ",");
  return;}
  
  if (operator === "*"){
    total =(firstNumber*colejnyN);
    screen.value = total.toString().replace(".", ",");
    return;
  }
    if (operator === "/"){
    total =(firstNumber/colejnyN);
    screen.value = total.toString().replace(".", ",");
    return;
 }
}