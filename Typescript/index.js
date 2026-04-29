"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function capitalize(word) {
    let newWord = word.charAt(0).toUpperCase() + word.slice(1, word.length);
    return newWord;
}
const myGreeting = capitalize("hello, world!");
console.log(myGreeting);
//# sourceMappingURL=index.js.map