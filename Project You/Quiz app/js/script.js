let questions = [
 
  {
    ques: "What does HTML stand for?",
    opt1: "Hyper Text Markup protocol",
    opt2: "Hyper Text Markup Language",
    opt3: "Hyper Text Make protocol",
    opt4: "Hyper Text Mark protocols",
    ans: "Hyper Text Markup Language",
  },
  {
    ques: "What does CSS stand for?",
    opt1: "Cascading Style Sheets",
    opt2: "Creative Style Syntax",
    opt3: "Computer Style System",
    opt4: "Colorful Style Sheets",
    ans: "Cascading Style Sheets",
  },
  {
    ques: "Who is the father of JavaScript?",
    opt1: "Tim Berners-Lee",
    opt2: "Brendan Eich",
    opt3: "James Gosling",
    opt4: "Mark Zuckerberg",
    ans: "Brendan Eich",
  },
  
  {
    ques: "Which CSS property changes the text color?",
    opt1: "font-color",
    opt2: "text-color",
    opt3: "color",
    opt4: "background-color",
    ans: "color",
  },
  
  {
    ques: "Which CSS property controls the size of text?",
    opt1: "font-style",
    opt2: "text-size",
    opt3: "font-size",
    opt4: "size",
    ans: "font-size",
  },

  {
    ques: "Which CSS property sets the background color?",
    opt1: "bg-color",
    opt2: "background-color",
    opt3: "color-background",
    opt4: "background",
    ans: "background-color",
  },
 
  {
    ques: "Which CSS property makes text bold?",
    opt1: "font-weight",
    opt2: "font-bold",
    opt3: "bold",
    opt4: "text-style",
    ans: "font-weight",
  },
  
  {
    ques: "Which CSS property centers text?",
    opt1: "text-align",
    opt2: "align-text",
    opt3: "text-center",
    opt4: "center-text",
    ans: "text-align",
  },
  
  {
    ques: "Which CSS property adds space inside an element?",
    opt1: "margin",
    opt2: "spacing",
    opt3: "padding",
    opt4: "border",
    ans: "padding",
  },
  {
    ques: "Which HTML tag defines a heading?",
    opt1: "h1",
    opt2: "heading",
    opt3: "title",
    opt4: "head",
    ans: "h1",
  }
];


let i = 0;
let score = 0;
let s = 15;
let t = document.querySelector("#io");

function loadQuestion() {
  document.querySelector("#Q").innerHTML = `${i + 1}. ${questions[i].ques}`;
  document.querySelector("#labelA").innerHTML = questions[i].opt1;
  document.querySelector("#A").value = questions[i].opt1;
  document.querySelector("#labelB").innerHTML = questions[i].opt2;
  document.querySelector("#B").value = questions[i].opt2;
  document.querySelector("#labelC").innerHTML = questions[i].opt3;
  document.querySelector("#C").value = questions[i].opt3;
  document.querySelector("#labelD").innerHTML = questions[i].opt4;
  document.querySelector("#D").value = questions[i].opt4;
}

function nextQuestion() {
  let useans = document.querySelector("input[type='radio']:checked");
  if (useans && useans.value == questions[i].ans) {
    score++;
  }
  if (useans) useans.checked = false;

  i++;
  s = 15;

  if (i === questions.length - 1) {
    document.querySelector("#cla").innerHTML = "Submit";
  }

  if (i === questions.length) {
    clearInterval(mytime);
    document.querySelector(".ko").innerHTML = `
      <h1 class="text-success text-center mt-5">🎉 Your Score: ${score}/${questions.length}</h1>
    `;
    document.querySelector("#io").style.display = "none";
    document.querySelector("#ea").style.display = "none";
    document.querySelector("#cla").style.display = "none";
    document.querySelector("#restart").style.display = "inline";
    
    return;
  }

  loadQuestion();
}

function backQuestion() {
  if (i > 0) {
    i--;
    s = 15;
    loadQuestion();
  }
}

loadQuestion();

let mytime = setInterval(() => {
  if (s == 0) {
    nextQuestion();
  }
if(s<=5){
  t.style.color="red";
}else {
    t.style.color = "#000"; // default color
  }

  t.innerHTML = s;
  s--;
}, 1000);
function backQuestion() {
  if (i > 0) {
    i--;
    s = 15;
    loadQuestion();

   
  }
}
// function reStart() {
//   i = 0;
//   score = 0;
//   s = 15;

//   // Restart timer
//   clearInterval(mytime);
//   mytime = setInterval(() => {
//     if (s === 0) {
//       nextQuestion();
//     }

//     if (s === 5) {
//       t.style.color = "red";
//     } else {
//       t.style.color = "#000";
//     }

//     t.innerHTML = s;
//     s--;
//   }, 1000);


//   // Reset Next button label
//   document.querySelector("#cla").innerHTML = "Next";

//   // Restore quiz container
//   document.querySelector(".ko").innerHTML = `
//     <h4 id="Q"></h4>
//     <ul class="ifg mt-3">
//       <li><input type="radio" name="value" id="A"><label for="A" id="labelA">Option A</label></li>
//       <li><input type="radio" name="value" id="B"><label for="B" id="labelB">Option B</label></li>
//       <li><input type="radio" name="value" id="C"><label for="C" id="labelC">Option C</label></li>
//       <li><input type="radio" name="value" id="D"><label for="D" id="labelD">Option D</label></li>
//     </ul>
//   `;
//     document.querySelector("#io").style.display = "block";
//     document.querySelector("#ea").style.display = "inline";
//     document.querySelector("#cla").style.display = "inline";
//     document.querySelector("#restart").style.display = "none";
//   loadQuestion();
// }
