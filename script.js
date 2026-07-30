let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is Python?",
        answer: "Python is a programming language."
    },
    {
        question: "What is HTML?",
        answer: "HTML is used to create web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    },
    {
        question: "What is AI?",
        answer: "AI means Artificial Intelligence."
    }     
   
   
];

let currentCard = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const answerTitle = document.getElementById("answerTitle");
const button = document.getElementById("showBtn");
const cardCount = document.getElementById("cardCount");

function loadCard() {
    question.innerText = flashcards[currentCard].question;
    answer.innerText = flashcards[currentCard].answer;
    answer.style.display = "none";
    answerTitle.style.display = "none";
    button.innerText = "Show Answer";
    cardCount.innerText = `Card ${currentCard + 1} / ${flashcards.length}`;
}

button.onclick = function () {
    if (answer.style.display === "none") {
        answer.style.display = "block";
        answerTitle.style.display = "block";
        button.innerText = "Hide Answer";
    } else {
        answer.style.display = "none";
        answerTitle.style.display = "none";
        button.innerText = "Show Answer";
    }
};

loadCard();
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.onclick = function () {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    loadCard();
};

prevBtn.onclick = function () {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    loadCard();
};
const addBtn = document.getElementById("addBtn");

addBtn.onclick = function () {
    const deleteBtn = document.getElementById("deleteBtn");


    

    const newQuestion = document.getElementById("newQuestion").value;
    const newAnswer = document.getElementById("newAnswer").value;

    if (newQuestion === "" || newAnswer === "") {
        alert("Please enter both Question and Answer!");
        return;
    }

    flashcards.push({
        question: newQuestion,
        answer: newAnswer
    });
    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    currentCard = flashcards.length - 1;
    loadCard();

    alert("✅ Flashcard added successfully!");

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";
};
const deleteBtn = document.getElementById("deleteBtn");

deleteBtn.onclick = function () {

    if (flashcards.length === 1) {
        alert("You must have at least one flashcard!");
        return;
    }

    flashcards.splice(currentCard, 1);
    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    if (currentCard >= flashcards.length) {
        currentCard = flashcards.length - 1;
    }

    loadCard();
    alert("🗑️ Flashcard deleted successfully!");
};
const editBtn = document.getElementById("editBtn");

editBtn.onclick = function () {

    const updatedQuestion = prompt("Edit Question:", flashcards[currentCard].question);
    const updatedAnswer = prompt("Edit Answer:", flashcards[currentCard].answer);

    if (updatedQuestion && updatedAnswer) {

        flashcards[currentCard].question = updatedQuestion;
        flashcards[currentCard].answer = updatedAnswer;

        localStorage.setItem("flashcards", JSON.stringify(flashcards));

        loadCard();

        alert("✏️ Flashcard updated successfully!");

    }

};
document.getElementById("newAnswer").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        document.getElementById("addBtn").click();

    }

});