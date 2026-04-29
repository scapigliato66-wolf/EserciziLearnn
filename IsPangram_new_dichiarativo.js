const sentence = "In quel campo si trovan funghi in abbondanza";
const sentence2 = "ciao a tutti";
const str = "abcdefghilmnopqrstuvz".split("");

function checkPangram(sentence) {
  const letters = sentence.toLowerCase().split("");
  if (str.some((lettera) => !sentence.includes(lettera))) {
    return false;
  } else {
    return true;
  }
  // return str.some((lettera) => !sentence.includes(lettera));
}
console.log(checkPangram(sentence));
console.log(checkPangram(sentence2));
