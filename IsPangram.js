const sentence = "In quel campo si trovan funghi in abbondanza";
const sentence2 = "ciao a tutti";

function checkPangram(sentence) {
  const str = "abcdefghilmnopqrstuvz";
  const letters = sentence.toLowerCase().split("");

  for (let i = 0; i < str.length; i++) {
    if (!letters.includes(str[i])) {
      return false;
    }
  }
  return true;
}

console.log(checkPangram(sentence));
console.log(checkPangram(sentence2));
