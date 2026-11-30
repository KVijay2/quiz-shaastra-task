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
let countDown = null;
let time_left = 120;

//loading the json file (questions, answers and the options)
const qn = fetch('./data.json')
    .then((r) => r.json())

//clicking start button to start event
const start_btn = document.getElementById('start_btn');
const start = document.getElementById('start');
const quiz = document.getElementById('quiz');
const question_el = document.getElementById('question');
const option_btns = document.querySelectorAll('.opt-button');
const submit_btn = document.getElementById('submit');
const score_el = document.getElementById('score');
const restart_btn = document.getElementById('restart');
const results = document.getElementById('results');

//timer
let timer = document.getElementById("timer");

//Navigation of Questions
let prev_btn = document.getElementById('prev')
let next_btn = document.getElementById('next')


//displaying the question and options
function display_question(qn_index) {
    curr_index = qn_index
    const current_q = questions[qn_index];

    question_el.textContent = `${qn_index + 1}. ${current_q.question}`;

    option_btns.forEach((btn, i) => {
        btn.textContent = current_q.options[i];
        btn.classList.toggle('selected', user_ans[qn_index] === i);
    });
}

function start_timer(){
    //clearing the previous timer if any
    clearInterval(countDown);

    countDown = setInterval(() => {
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

function submit_quiz() {
    clearInterval(countDown);
    
    let score = 0;
    questions.forEach((q, i) => {
        if (user_ans[i] === q.answer) {
            score++;
        }
    });
    
    score_el.textContent = `Score: ${score} / ${questions.length}`;
    display_results();
}

function display_results(){
    let results_page = document.getElementById('results');
    let quiz_page = document.getElementById("quiz");
    
    //hiding the quiz page and then showing the results page
    results_page.classList.remove("hidden");
    quiz_page.classList.add("hidden");   
}

function retry_quiz() {
    // Reset quiz state
    curr_index = 0;
    user_ans = [];
    time_left = 120;

    // Reset timer text immediately so it doesn't flash 00:00 for 1 second
    timer.textContent = '02:00';

    // Switch from results screen back to quiz screen
    results.classList.add('hidden');
    quiz.classList.remove('hidden');

    // Render question 1 (also clears old .selected highlights) and restart timer
    display_question(curr_index);
    start_timer();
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

option_btns.forEach((btn) => {
    btn.addEventListener('click', () => {
        // Save the chosen option index as a number (matches data.json)
        user_ans[curr_index] = Number(btn.dataset.index);
        
        // Highlight only the selected button
        option_btns.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
    });
});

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

submit_btn.addEventListener('click', submit_quiz);

restart_btn.addEventListener('click', retry_quiz);