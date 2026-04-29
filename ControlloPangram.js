const sentence = ["In quel campo si trovan funghi"];
const sentence2 = ["ciao a tutti"];

const str = "abcdefghilmnopqrstuvz ".split("");
let check = 0;
console.log(str.length);
function checkPangram(string) {
  for (let k = 0; k < string.length; k++) {
    for (let i = 0; i < str.length; i++) {
      if (string[k] === str[i]) {
        check++;
      }
    }
  }
  console.log(string[0].length);
  console.log(check);
  if (check === string[0].length) {
    return true;
  } else {
    return false;
  }
}

console.log(checkPangram(sentence));
console.log(checkPangram(sentence2));
