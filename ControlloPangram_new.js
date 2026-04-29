const sentence = "In quel campo si trovan funghi in abbondanza";
const sentence2 = "ciao a tutti";
const str = "abcdefghilmnopqrstuvz".split("");

function checkPangram(string) {
  string = string.toLowerCase();

  for (let i = 0; i < str.length; i++) {
    if (!string.includes(str[i])) {
      return false;
    }
  }
  return true;
}

console.log(checkPangram(sentence));
console.log(checkPangram(sentence2));
