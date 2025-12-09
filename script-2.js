/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali 
di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];
const newArray = [];

// Dichiara la funzione qui.
function firstLetterArray(names) {
    for(let i = 0; i < names.length; i++ ) {
        const firstLetter = names[i][0]; // in questo modo sto dicendo di prendere la prima lettera dell'indice (che sarebbe quella in posizione 0)
        newArray.push(firstLetter); // sto dicendo di aggiungerla al nuovo array
    }
    return newArray
}

// Invoca la funzione qui e stampa il risultato in console
console.log(firstLetterArray(names))

//Risultato atteso: ["A", "L", "M", "A", "G", "A"]