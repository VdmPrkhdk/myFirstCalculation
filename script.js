let firstNumber;
let operator;
const screen = document.querySelector(`.screen`);
//funkcja wprowadzenia liczb
function liczbyBt(num){
  if(num === '0'){
    screen.value = num;
  }
  else{
    screen.value += num;
  }
}
//funkcja czyszcz.
function clearBt (){
  screen.value = "";
}
 function plusBt(){
  firstNumber= Number(screen.value);
  operator="+";
  screen.value='';
 }
 function minusBt(){
  firstNumber = Number(screen.value);
  operator= "-";
  screen.value='';
 }
 function rownoBt(){
  const colejnyN = Number(screen.value);
  let total= 0;
  if( operator === "+"){
  total = (firstNumber + colejnyN);
  screen.value = total;
return;}

  if(operator === "-"){
total = (firstNumber-colejnyN)
  screen.value= total;
  return;}
  
    
 }