const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const mySopraNumbers = [];
const mySottoNumbers = [];

for (const element of myNumbers) {
  if (element > 5) {
    mySopraNumbers.push(element * 2);
  } else {
    mySottoNumbers.push(element * 2);
  }
}

console.log("My sopra numbers:", mySopraNumbers);
console.log("My sotto numbers:", mySottoNumbers);
