$(document).ready(function () {
    let currentQuestion;
    let timeLeft = 10;
    let interval;
    let score = 0;
    let highscore = 0;
    let rangeLimit = 10;

    let startGame = function() {
        if(!interval) {
            $("#numberLimit").prop("disabled", true);

            if(timeLeft === 0) {
                updateTimeLeft(10);
                updateScore(-score);
            }
            interval = setInterval(function () {
                rangeLimit = $("#numberLimit").val();
                updateTimeLeft(-1);
                if(timeLeft === 0) {
                    clearInterval(interval);
                    interval = undefined;
                    $("#numberLimit").prop("disabled", false);
                }
            }, 1000)
        }
    }

    let updateTimeLeft = function (amount) {
        timeLeft += amount;
        $("#time-left").text(timeLeft);
    }

    let updateScore = function (amount) {
        score += amount;
        $("#score").text(score);
    }

    let updateHighScore = function (previousScore) {
        if(previousScore > highscore) highscore = previousScore;
        $("#highscore").text(highscore);
    }

    let randomNumberGenerator = function (size) {
        return Math.ceil(Math.random() * size)
    }

    let questionGenerator = function (limit) {
        let question = {};
        let num1 = randomNumberGenerator(limit);
        let num2 = randomNumberGenerator(limit);
        let operatorNumber = randomNumberGenerator(4);
        
        switch(operatorNumber) {
            case 1: 
            question.answer = num1 + num2;
            question.equation = `${num1} + ${num2}`;
            break;

            case 2:
            question.answer = num1 * num2;
            question.equation = `${num1} * ${num2}`;
            break;

            case 3:
            while(num1 % num2 !== 0) {
                num1 = randomNumberGenerator(limit);
                num2 = randomNumberGenerator(limit);
            }
            question.answer = num1 / num2;
            question.equation = `${num1} / ${num2}`;

            case 4:
            while(num1 - num2 <= 0) {
                num1 = randomNumberGenerator(limit);
                num2 = randomNumberGenerator(limit);
            }
            question.answer = num1 - num2;
            question.equation = `${num1} - ${num2}`;

        }
        
        return question;
    }

    let renderNewQuestion = function () {
        currentQuestion = questionGenerator(rangeLimit);
        $("#equation").text(currentQuestion.equation);
    }

    let checkAnswer = function (userInput, answer) {
       if(userInput === answer) {
        renderNewQuestion();
        $("#user-input").val("");
        updateTimeLeft(1);
        updateScore(1);
        updateHighScore(score);
       }
    }

    currentQuestion = questionGenerator(rangeLimit);
    $("#equation").text(currentQuestion.equation);

    $("#user-input").on("keyup", function() {
        startGame();
        checkAnswer(Number($(this).val()), currentQuestion.answer);
    })
})