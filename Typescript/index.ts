function capitalize (word: string): string
{
let newWord = word.charAt(0).toUpperCase() + word.slice(1, word.length);
return newWord; 
}

const myGreeting = capitalize("hello, world!"); 

console.log(myGreeting);


 