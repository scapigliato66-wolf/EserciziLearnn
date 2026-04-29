const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const myEvenNumbers = [];
const myOddNumbers = [];

for (const element of myNumbers) {
  if (element % 2 === 0) {
    myEvenNumbers.push(element);
  } else {
    myOddNumbers.push(element);
  }
}

console.log("My even numbers:", myEvenNumbers);
console.log("My odd numbers:", myOddNumbers);
