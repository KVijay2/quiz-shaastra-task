//start page

//get questions from data.json

//print questions from data.json

//print options

//receive response

//process response

//evaluate and update score

//print final results


//global variables that we need
let questions = [];
let curr_index = 0;
let user_ans = [];
let timer_id = null;

//loading the json file (questions, answers and the options)
const qn = fetch('./data.json')
    .then((r) => r.json())

//clicking start button to start event
let start_btn = document.getElementById('start_btn');
let start = document.getElementById('start');
let quiz = document.getElementById('quiz');
let question_el = document.getElementById('question');
let option_btns = document.querySelectorAll('.opt-button');
let submit_btn = document.getElementById('submit');
let score_el = document.getElementById('score');

//displaying the question and options
function display_question(qn_index) {
    curr_index = qn_index
    const current_q = questions[qn_index];

    question_el.textContent = `${qn_index + 1}. ${current_q.question}`;

    option_btns.forEach((btn, i) => {
        btn.textContent = current_q.options[i];
    });
}

function submit_quiz() {
    clearInterval(timer_id);

    let score = 0;
    questions.forEach((q, i) => {
        if (user_ans[i] === q.answer) {
            score++;
        }
    });

    score_el.textContent = `Score: ${score} / ${questions.length}`;
    display_results();
}

    //event is started by hiding the start page buttons and texts
    //after hiding the start page we remove hidden class (display: none) from the quiz page
start_btn.addEventListener('click',async function () {
    questions = await qn;
    start.classList.add("hidden");
    quiz.classList.remove("hidden");
    display_question(curr_index);
    start_timer();
})



//timer
let timer = document.getElementById("timer");
let time_left = 120;

function start_timer(){
    const countDown = setInterval(() => {
    time_left--;

    //calculating minutes and seconds
    let mins = (time_left - time_left%60)/60;
    let secs = time_left % 60;
    

    //padding the minutes and seconds by 0 if they are less than 10 in any case
    if (mins < 10 && secs < 10) {
        timer.innerHTML = `0${mins}:0${secs}`;
    }
    else if (mins < 10 && secs > 10) {
        timer.innerHTML = `0${mins}:${secs}`;
    }
    else if (mins > 10 && secs > 10) {
        timer.innerHTML = `${mins}:${secs}`;
    }
    else {
        timer.innerHTML = `${mins}:0${secs}`;
    }

    //When the timer runs out
    if (time_left <= 0) {
        submit_quiz();
    };
}, 1000)
}

submit_btn.addEventListener('click', submit_quiz);



function display_results(){
    let results_page = document.getElementById('results');
    let quiz_page = document.getElementById("quiz");

    //hiding the quiz page and then showing the results page
    results_page.classList.remove("hidden");
    quiz_page.classList.add("hidden");   
}



//Navigation of Questions
let prev_btn = document.getElementById('prev')
let next_btn = document.getElementById('next')

//you can add more functionalities to do such as recording every answer and updating the index in the global variable
//when the user presses the next or prev button
prev_btn.addEventListener('click', function () {
    if (curr_index-1 >= 0){
        display_question(curr_index-1);
    }
    else {
        alert('you have reached the start!')
    }
});

next_btn.addEventListener('click', function () {
    if (curr_index+1 < questions.length){
        display_question(curr_index+1);
    }
    else {
        alert('you have reached the end!')
    }
})

//you can add a function to display results
//when timer runs out OR the submit button is clicked you are redirected to the display results function