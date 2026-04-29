p1 = "racecar";
p2 = "itopinonavevanonipoti";
p3 = "ciao";

function isPolindrom(phrase) {
  const check = phrase.split("");
  const reverse = [];

  for (let i = check.length - 1; i >= 0; i--) {
    reverse.push(check[i]);
  }
  return check.join("") === reverse.join("");
}
console.log(isPolindrom(p1));
console.log(isPolindrom(p2));
console.log(isPolindrom(p3));
