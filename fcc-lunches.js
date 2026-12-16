/*
FreeCodeCamp / Javascript Certification / Objects
Lab: Build a Lunch Picker Program
COMPLETED
*/

const lunches = [];

// Adds lunch to the end (as the rightmost element)
function addLunchToEnd(arr, str){
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}

// Adds lunch to the beginning (as the leftmost element)
function addLunchToStart(arr, str){
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}

// Removes last (rightmost) lunch
function removeLastLunch(arr){
  if(arr.length === 0){
    console.log("No lunches to remove.");
    return arr;
  }
  else{
    console.log(`${arr[arr.length-1]} removed from the end of the lunch menu.`);
    arr.pop();
    return arr;
  }
}

// Removes first (leftmost) lunch
function removeFirstLunch(arr){
 if(arr.length === 0){
    console.log("No lunches to remove.");
    return arr;
  }
  else{
    console.log(`${arr[0]} removed from the start of the lunch menu.`);
    arr.shift();
    return arr;
  }    
}

// Logs a randomly selected lunch
function getRandomLunch(arr){
    if(arr.length === 0){
        console.log("No lunches available.");
        return arr;
    }
    else{
        let randIdx = Math.floor(Math.random() * arr.length);
        console.log(`Randomly selected lunch: ${arr[randIdx]}`);
        return arr;        
    }   
}

// Shows the entire lunch menu
function showLunchMenu(arr){
    if(arr.length === 0){
        console.log("The menu is empty.");
        return arr;
    }
    else{
        let str = "Menu items: ";
        for(let i = 0; i < arr.length; i++){
            if(i === arr.length - 1) str += arr[i];
            else str += arr[i]+", ";
        }
        console.log(str);
        return arr;        
    }   
}