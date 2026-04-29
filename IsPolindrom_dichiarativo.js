p1 = "racecar";
p2 = "itopinonavevanonipoti";
p3 = "ciao";

function isPolindrom(phrase) {
  const check = phrase.split("");
  const reverse = [];
  // console.log(phrase.split("").reverse().join(""));
  return phrase === phrase.split("").reverse().join("");
}
console.log(isPolindrom(p1));
console.log(isPolindrom(p2));
console.log(isPolindrom(p3));
