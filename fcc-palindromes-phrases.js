/*
FreeCodeCamp / Javascript Certification / Loops
Lab: Build a Proofreading Tool
COMPLETED
*/

// Checks if text is a palindrome (e.g. "ABBA" or "rotor")
function isPalindrome(text){
    // reverse string
    const textReverse = text.split("").reverse().join("");

    // compare case-insensitively if palindrome
    if(text.toLowerCase() === textReverse.toLowerCase()) return true;

    // for non-palindromes
    else return false;
}

// Takes an array of words, returns indices of non-palindromes
function findPalindromeBreaks(words){
    const arr = [];
    for(let i = 0; i < words.length; i++){
        if( !isPalindrome(words[i])){
            arr.push(i);
        }
    }
    return arr;
}

// Helper function for comparing two subarrays, item by item.
function areWordSubarraysIdentical(subArr1, subArr2){
    if(subArr1.length !== subArr2.length) return false;
    for(let i = 0; i < subArr1.length; i++){
        if(subArr1[i] === subArr2[i]) continue;
        else return false;
    }
    return true;
}

/*
Takes a words array and a phraseLength number and returns 
an array of all start indices where a sequence of phraseLength consecutive words appears more than once in the array.
*/
function findRepeatedPhrases(words, phraseLength){
    if(phraseLength >= words.length) return [];

    let returnedIndices = [];
    let phrasesAlreadyFullySearched = [];
    let currPhraseExplored = []; 
    let currSliceExplored = [];
    let firstPairPerPhrase = true;
    for(let i = 0; i < words.length - phraseLength + 1; i++){

        // load current leftmost phrase as currPhraseExplored
        currPhraseExplored = words.slice(i, i+phraseLength);
        firstPairPerPhrase = true;

        // search for the phrase in phrases +1, +2.. to the right       
        for(let j = i + 1; j < words.length - phraseLength + 1; j++){
            currSliceExplored = words.slice(j, j+phraseLength);
            if(areWordSubarraysIdentical(currPhraseExplored, currSliceExplored)) {
                if(firstPairPerPhrase){
                    returnedIndices.push(i);
                    returnedIndices.push(j);
                    firstPairPerPhrase = false;
                }
                else{
                    returnedIndices.push(j);
                }
            }
            else{

            }
        }
    } 
    
    return returnedIndices;
}

/* 
//UNIT TESTING
console.log(findRepeatedPhrases(["the", "cat", "sat", "the", "cat"], 2)); // [0, 3]
console.log(findRepeatedPhrases(["apple", "pear", "apple", "pear", "apple"], 3)); // [0, 2]
console.log(findRepeatedPhrases(["nothing", "repeats", "here", "repeats"], 2)); // []
*/

/* 
Returns an array of analyzed objects with the results of calling
findRepeatedPhrases() for phraseLength and findPalindromeBreaks(). 
*/
function analyzeTexts(texts, phraseLength){
    if(texts.length == 0) return [];
    let objArr = [];
    for(let i = 0; i < texts.length; i++){    
        objArr.push({
            "repeatedPhrases": findRepeatedPhrases(texts[i], phraseLength),            
            "palindromeBreaks": findPalindromeBreaks(texts[i]) 

        });
    }
    return objArr;
}