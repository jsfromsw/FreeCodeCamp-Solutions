/*
FreeCodeCamp / Javascript Certification / Loops
Lab: Build a Missing Letter Detector
COMPLETED
*/

/* 
Finds a missing letter in an ordered string.
Expects a string like "cdeghijkl" and returns a letter like "f",
the first letter where the string doesn't follow the alphabet.
*/
function fearNotLetter(text){
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const startIdx = alphabet.indexOf(text[0]);
    for (let i = 1; i < text.length; i++){
        if(alphabet[startIdx+i] !== text[i]){
            return alphabet[startIdx+i];
        }
    }
    return undefined;
}