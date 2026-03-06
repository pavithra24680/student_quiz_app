const quizData = [
{
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyperlinks Text Mark Language",
"Home Tool Markup Language"
],
answer: 0
},
{
question: "Which language is used for styling web pages?",
options: ["HTML","JQuery","CSS","XML"],
answer: 2
},
{
question: "Which language is used for web apps?",
options: ["PHP","Python","JavaScript","All"],
answer: 3
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){
let q = quizData[currentQuestion];

document.getElementById("question").innerText = q.question;

for(let i=0;i<4;i++){
document.getElementById("opt"+i).innerText = q.options[i];
}

document.querySelectorAll("input[name='option']").forEach(el=>el.checked=false);
}

function nextQuestion(){

let selected = document.querySelector("input[name='option']:checked");

if(!selected){
alert("Please select an answer");
return;
}

if(parseInt(selected.value) === quizData[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion < quizData.length){
loadQuestion();
}else{
showResult();
}
}

function showResult(){
document.getElementById("quiz-box").style.display="none";
document.getElementById("result-box").style.display="block";
document.getElementById("score").innerText = score + " / " + quizData.length;
}

function restartQuiz(){
location.reload();
}

loadQuestion();
