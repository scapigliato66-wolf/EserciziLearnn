p1 = "racecar";
p2 = "itopinonavevanonipoti";
p3 = "ciao";

function isPolindrom(phrase) {
  const check = phrase.split("");

  for (let i = 0; i < check.length / 2 - 1; i++) {
    if (check[i] !== check[check.length - i - 1]) {
      return false;
    }
    return true;
  }
}
console.log(isPolindrom(p1));
console.log(isPolindrom(p2));
console.log(isPolindrom(p3));
