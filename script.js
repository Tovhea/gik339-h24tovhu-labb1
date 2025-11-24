
var A = 3;
let B = 1;
const C = 8;
console.log(A)
console.log(B)
console.log(C)

{
    var A = 6;
    let B = 12;
    const C = 85;
    console.log(A)
    console.log(B)
    console.log(C)
}

console.log(A)
console.log(B)
console.log(C)

/* Reflektion uppgift 2: Let och const är variabler som bara ändras i sitt scope, alltså bara lokalt när de är i ett block medan var också ändras globalt. 
I första försöket skrivs därför alla variabler ut i konsollen. I det andra skrivs också alla ut i konsollen eftersom console.log har tillgång till alla eftersom de är inom scopet. 
Men i det tredje försöket ligger console log utanför scopet och då blir det tydligt att var variablen (A) går att komma åt utanför scopet eftersom den skriver ut 6, medan let och konst bara går att komma åt inom sitt scope eftersom den fortfarande skriver ut bara de variabler som är definierade på global nivå.*/