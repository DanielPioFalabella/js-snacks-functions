/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';

// Dichiara la funzione qui.
function vowelsString(word) {
    let vowels = "aeiou"
    let count = 0;

    for(let i = 0; i < word.length; i++) {
        const letterWord = word[i];

        if(vowels.includes(letterWord)) {
            count++;
        }
    }

    return count
}

// Invoca la funzione qui e stampa il risultato in console
console.log(vowelsString(word));

//Risultato atteso se si passa 'javascript': 3 (a, a, i)