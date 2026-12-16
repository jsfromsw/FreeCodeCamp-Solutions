/*
FreeCodeCamp / Javascript Certification / Objects
Lab: Build a Quiz Game
COMPLETED
*/

// Sample five questions
const q1 = {
  category: "Math",
  question: "What's 1+1?",
  choices: ["11", "2", "1"],
  answer: "2"
};
const q2 = {
  category: "Literature",
  question: "Who wrote Hamlet?",
  choices: ["W. Shakespeare", "J. Chaucer", "G. Boccacio"],
  answer: "W. Shakespeare"
};
const q3 = {
  category: "Biology",
  question: "What is the coconut?",
  choices: ["Nut", "Vegetable", "Fruit"],
  answer: "Fruit"
};
const q4 = {
  category: "Math",
  question: "What's 2+2?",
  choices: ["2", "22", "4"],
  answer: "2"
};
const q5 = {
  category: "Biology",
  question: "What is the tomato?",
  choices: ["Fruit", "Nut", "Vegetable"],
  answer: "Fruit"
};
const questions = [q1, q2, q3, q4, q5];

// Get a random question from the list
function getRandomQuestion(questionArr){
  return questionArr[Math.floor(Math.random()*questionArr.length)];
}

// Generate a random response to a question
function getRandomComputerChoice(options){
  return options[Math.floor(Math.random()*options.length)];
}

// Generate results
function getResults(question, computerAnswer){
    if(question.answer === computerAnswer) return "The computer's choice is correct!";
    else return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}