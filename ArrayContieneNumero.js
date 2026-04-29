const myArray = [true, false, "ciao", "ciao ciao", 100];
const myArray2 = [true, false, "ciao", "ciao ciao"];

function containsNumbers(array) {
  for (let i = 0; i < array.length; i++) {
    if (typeof array[i] === "number") {
      return true;
    }
  }

  return false;
}

console.log(containsNumbers(myArray));
console.log(containsNumbers(myArray2));
