// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(a,b,c){
  return a*b*c
}

console.log(multiply(2,3,4))


// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. ***Do not use a console.log() inside of the function***
function convertToSeconds(minutes){
  return minutes*60
}
console.log(convertToSeconds(2));


// TODO: Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not useaconsole.log() inside of the function***
function fahrenheitToCelsius(fahrenheit){
  return (fahrenheit -32) *5 / 9;
}
console.log(fahrenheitToCelsius(68))
// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function fullname(a,b){
  return`${b} of ${a}`
}
console.log(fullname("Kings","King"))
// TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. count Vowels(‘Javascript’) //output =3 ***Do not use a console.log() inside of the function***

function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of str) {
    if(vowels.includes(char)){
      count++;
    }
  }
  return count;
}

console.log(countVowels("Weaken"))
// TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
function isPrime(num){
  if(num <= 1){
    return false
  }
for (let b = 2; b <= Math.sqrt(num); b++) {
  if(num % b === 0) {
    return false;
  }
}
return true;
}

console.log(isPrime(5));
console.log(isPrime(6));
console.log(isPrime(7));
console.log(isPrime(8));
