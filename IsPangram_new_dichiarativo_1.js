const sentence = "In quel campo si trovan funghi in abbondanza";
const sentence2 = "ciao a tutti";

function checkPangram(sentence) {
  const letters = sentence.toLowerCase().split("");
  const alphabet = "abcdefghilmnopqrstuvz";

  return alphabet.split("").every((letter) => letters.includes(letter));
}
console.log(checkPangram(sentence));
console.log(checkPangram(sentence2));
