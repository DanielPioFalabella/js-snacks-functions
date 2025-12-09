/* Scrivi una funzione che accetti un'array di stringhe e una lettera e 
restituisca un array contenente solo le parole che iniziano con quella lettera */

const namesScript3 = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];
let lettera = "A";

// Dichiara la funzione qui.
function onlyCheckLetter(namesScript3, lettera) {
    let newArray2 = [];

    for(let i = 0; i < namesScript3.length; i++) {
        const firstLetter = namesScript3[i][0]; // sto dicendo di prendere la prima lettera della parola

        if(lettera === firstLetter) { // se la lettera corrisponde alla prima lettera della parola allora me la aggiunge in newArray2
            newArray2.push(namesScript3[i])
        }
    }
    return newArray2
}

// Invoca la funzione qui e stampa il risultato in console
console.log(onlyCheckLetter(namesScript3, lettera));

//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]