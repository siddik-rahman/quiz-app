// questions
const questions = [
    {
        question: "Which is the largest animal in the world ?",
        answers : [
            {text:"Shark", correct:false},
            {text:"Blue whale", correct:true},
            {text:"Elephant", correct:false},
            {text:"Giraffe", correct:false},
        ],
    },

    {
        question: "Which is the polluted city in the world ?",
        answers : [
            {text:"Mumbai", correct:true},
            {text:"Dhaka", correct:false},
            {text:"Tokyo", correct:false},
            {text:"Korachi", correct:false},
        ],
    },
    {
        question: "Which is largest country in the world ?",
        answers : [
            {text:"Bangladesh", correct:false},
            {text:"America", correct:false},
            {text:"Russia", correct:true},
            {text:"Canada", correct:false},
        ],
    },

    {
        question: "Which is the smallest bird in the world ?",
        answers : [
            {text:"Moyna", correct:false},
            {text:"Haming bird", correct:true},
            {text:"Massranga", correct:false},
            {text:"Doel", correct:false},
        ],
    },

    {
        question: "Which is the largest planet in the solar system ?",
        answers : [
            {text:"Venus", correct:false},
            {text:"Mars", correct:false},
            {text:"Jupiter", correct:true},
            {text:"Saturn", correct:false},
        ],
    },

    {
        question: "Which is the smallest planet in the solar system ?",
        answers : [
            {text:"Mercury", correct:true},
            {text:"Venus", correct:false},
            {text:"Mars", correct:false},
            {text:"Jupiter", correct:false},
        ],
    },

    {
        question: "Which is the largest ocean in the world ?",
        answers : [
            {text:"Pacific", correct:false},
            {text:"Atlantic", correct:true},
            {text:"Indian", correct:false},
            {text:"Arctic", correct:false},
        ],
    },

    {
        question: "Which is the smallest ocean in the world ?",
        answers : [
            {text:"Pacific", correct:false},
            {text:"Atlantic", correct:false},
            {text:"Indian", correct:false},
            {text:"Arctic", correct:true},
        ],
    },

    {
        question: "Which is the city of mosque in the world ?",
        answers: [
            {text:"Dhaka", correct:false},
            {text:"Tokyo", correct:false},
            {text:"Mumbai", correct:false},
            {text:"Istambul", correct:true},
        ],
    },

    {
        question: "Which is the city of technology in the world ?",
        answers: [
            {text:"Dhaka", correct:false},
            {text:"Tokyo", correct:true},
            {text:"Mumbai", correct:false},
            {text:"Istambul", correct:false},
        ],
    },


        ];


        // DOM
      const questionEl = document.querySelector(".question");
      const answersEl = document.querySelector(".answer-buttons");
      const nextEl = document.querySelector(".next-btn");
      const progressFill = document.querySelector(".progress-fill");
      
   // variables
        let currentQuestionIndex=0;
        let score=0;
        
// functions
        function startQuiz() {
            currentQuestionIndex=0;
            score=0;
            nextEl.innerHTML="Next";
            showQuestion();
        }
        // show question
        function showQuestion() {
             resetState();
    
            
            let currentQuestion = questions[currentQuestionIndex];
            let questionNo = currentQuestionIndex + 1;
            questionEl.innerHTML = questionNo + "." + currentQuestion.question;
            currentQuestion.answers.forEach(answer => {
                const button = document.createElement("button");
                button.innerHTML = answer.text;
                button.classList.add("btn");
                answersEl.appendChild(button);
                if (answer.correct) {
                    button.dataset.correct = answer.correct;
                }
                 button.addEventListener("click", selectAnswer);
               
            });  
    }  
    // reset state
     function resetState() {
         nextEl.style.display = "none";
         while (answersEl.firstChild) {
             answersEl.removeChild(answersEl.firstChild);
         }
     } 

     // select answer

     function selectAnswer(e) {
         const selectedBtn = e.target;
         const isCorrect = selectedBtn.dataset.correct === "true";
         if (isCorrect) {
             selectedBtn.classList.add("correct");
             score++;
        
         } else {
              selectedBtn.classList.add("incorrect");
      }
      // disable all the buttons
         Array.from(answersEl.children).forEach(button => {
           
             if (button.dataset.correct === "true") {
                 button.classList.add("correct");
             }
             button.disabled = true;
            
         });
               nextEl.style.display = "block";
        }

        // next button
        nextEl.addEventListener("click", ()=> {
            if(currentQuestionIndex < questions.length) {
                handleNextButton();
            } else {
                startQuiz();
            }
        })
      // handle next button
        function handleNextButton() {
            currentQuestionIndex++;
            const progressEl = document.getElementById("progress-bar");
   // update progress
function updateProgress() {
    let progress = ((currentQuestionIndex ) / questions.length) * 100;
    if (progress > 100) progress = 100;
    progressEl.style.width = progress + "%";
    progressEl.innerText = Math.round(progress) + "% ";
}

updateProgress();

 if (currentQuestionIndex < questions.length) {
     showQuestion();
    } else {
     showScore();
        }
     }
     // show score
        function showScore() {
            resetState();
            questionEl.innerHTML = `You scored ${score} out of ${questions.length}!`;
            nextEl.innerHTML = "Play Again";
            nextEl.style.display = "block";
           
        }
       
    startQuiz();
      