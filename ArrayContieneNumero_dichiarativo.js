const myArray = [true, false, "ciao", "ciao ciao", 100];
const myArray2 = [true, false, "ciao", "ciao ciao"];

function containsNumbers(array) {
  return array.some((element) => typeof element === "number");
}

console.log(containsNumbers(myArray));
console.log(containsNumbers(myArray2));
