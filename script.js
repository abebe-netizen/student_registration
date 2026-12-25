// ==============================
// PAGE NAVIGATION
// ==============================

function showPage(pageId, element) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    document.getElementById(pageId).classList.add("active-page");

    document.getElementById("page-title").textContent =
        pageId.charAt(0).toUpperCase() + pageId.slice(1);

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    } else {
        const links = document.querySelectorAll(".sidebar nav a");
        links.forEach(link => {
            if (link.getAttribute("onclick").includes(pageId)) {
                link.classList.add("active");
            }
        });
    }
}


// ==============================
// STUDY MATERIALS
// ==============================

let materials = JSON.parse(localStorage.getItem("materials")) || [];

function uploadMaterial() {

    let subject = document.getElementById("subject").value.trim();
    let file = document.getElementById("pdfFile").files[0];

    if (!subject || !file) {
        alert("Please enter subject and select a PDF file.");
        return;
    }

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5 MB.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(event) {

        materials.push({
            subject: subject,
            name: file.name,
            data: event.target.result
        });

        localStorage.setItem("materials", JSON.stringify(materials));

        displayMaterials();

        document.getElementById("subject").value = "";
        document.getElementById("pdfFile").value = "";

        alert("Material uploaded successfully!");
    };

    reader.readAsDataURL(file);
}


function displayMaterials() {

    let list = document.getElementById("material-list");

    list.innerHTML = "";

    materials.forEach((material, index) => {

        list.innerHTML += `
            <div class="material-item">

                <div>
                    <h3>${escapeHTML(material.subject)}</h3>
                    <p>${escapeHTML(material.name)}</p>
                </div>

                <div>
                    <a href="${material.data}"
                       download="${escapeHTML(material.name)}">
                       <button>Download</button>
                    </a>

                    <button class="delete-btn"
                            onclick="deleteMaterial(${index})">
                        Delete
                    </button>
                </div>

            </div>
        `;

    });

}


function deleteMaterial(index) {

    materials.splice(index, 1);

    localStorage.setItem("materials", JSON.stringify(materials));

    displayMaterials();
}


function searchMaterials() {

    let search = document.getElementById("searchMaterial")
        .value.toLowerCase();

    document.querySelectorAll(".material-item").forEach(item => {

        item.style.display = item.textContent.toLowerCase()
            .includes(search) ? "flex" : "none";

    });

}


// ==============================
// ONLINE QUIZ
// ==============================

const questions = [

    {
        question: "Which language is used to structure a website?",
        answers: ["CSS", "HTML", "JavaScript", "Python"],
        correct: "HTML"
    },

    {
        question: "Which language is used to style a website?",
        answers: ["HTML", "Java", "CSS", "C++"],
        correct: "CSS"
    },

    {
        question: "Which language makes a website interactive?",
        answers: ["JavaScript", "HTML", "SQL", "CSS"],
        correct: "JavaScript"
    },

    {
        question: "What does CGPA stand for?",
        answers: [
            "Course Grade Point Average",
            "Cumulative Grade Point Average",
            "College General Performance Average",
            "Computer Grade Point Average"
        ],
        correct: "Cumulative Grade Point Average"
    },

    {
        question: "Which HTML tag is used to create a link?",
        answers: ["<p>", "<a>", "<h1>", "<div>"],
        correct: "<a>"
    }

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";


function loadQuestion() {

    selectedAnswer = "";

    let q = questions[currentQuestion];

    document.getElementById("question").textContent =
        `Question ${currentQuestion + 1}: ${q.question}`;

    let answers = document.getElementById("answers");

    answers.innerHTML = "";

    q.answers.forEach(answer => {

        let button = document.createElement("button");

        button.textContent = answer;

        button.className = "answer";

        button.onclick = function() {

            selectedAnswer = answer;

            document.querySelectorAll(".answer").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

        };

        answers.appendChild(button);

    });

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question →";

}


function nextQuestion() {

    if (!selectedAnswer) {
        alert("Please select an answer first.");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

}


function showResult() {

    document.getElementById("quiz-content").style.display = "none";

    let result = document.getElementById("quiz-result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>Quiz Completed! 🎉</h2>

        <h1>${score} / ${questions.length}</h1>

        <p>Your Score: ${Math.round(score / questions.length * 100)}%</p>

        <button onclick="restartQuiz()">Try Again</button>
    `;

}


function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-content").style.display = "block";

    document.getElementById("quiz-result").style.display = "none";

    loadQuestion();

}


// ==============================
// GPA CALCULATOR
// ==============================

let courses = [];


function addCourse() {

    let name = document.getElementById("courseName").value.trim();

    let credit = Number(document.getElementById("credit").value);

    let grade = document.getElementById("grade").value;

    if (!name || !Number.isInteger(credit) || credit <= 0 || grade === "") {
        alert("Please enter valid course information.");
        return;
    }

    courses.push({
        name: name,
        credit: credit,
        grade: Number(grade)
    });

    displayCourses();

    document.getElementById("courseName").value = "";
    document.getElementById("credit").value = "";
    document.getElementById("grade").value = "";

}


function displayCourses() {

    let table = document.getElementById("course-table");

    table.innerHTML = "";

    courses.forEach((course, index) => {

        table.innerHTML += `
            <tr>

                <td>${escapeHTML(course.name)}</td>

                <td>${course.credit}</td>

                <td>${course.grade}</td>

                <td>
                    <button class="delete-btn"
                            onclick="deleteCourse(${index})">
                        Delete
                    </button>
                </td>

            </tr>
        `;

    });

}


function deleteCourse(index) {

    courses.splice(index, 1);

    displayCourses();

    document.getElementById("gpa-result").textContent = "GPA: 0.00";

}


function calculateGPA() {

    if (courses.length === 0) {
        alert("Please add courses first.");
        return;
    }

    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {

        totalPoints += course.credit * course.grade;

        totalCredits += course.credit;

    });

    let gpa = totalPoints / totalCredits;

    document.getElementById("gpa-result").textContent =
        "GPA: " + gpa.toFixed(2);

}


// ==============================
// TO-DO LIST
// ==============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function addTask() {

    let taskName = document.getElementById("taskInput").value.trim();

    let date = document.getElementById("taskDate").value;

    if (!taskName || !date) {
        alert("Please enter task and deadline.");
        return;
    }

    tasks.push({
        name: taskName,
        date: date,
        completed: false
    });

    saveTasks();

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";

}


function displayTasks() {

    let list = document.getElementById("task-list");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        list.innerHTML += `
            <div class="task ${task.completed ? "completed" : ""}">

                <div>
                    <span>${escapeHTML(task.name)}</span>
                    <p>Deadline: ${escapeHTML(task.date)}</p>
                </div>

                <div>

                    <button class="complete-btn"
                            onclick="completeTask(${index})">
                        ${task.completed ? "Undo" : "Complete"}
                    </button>

                    <button class="delete-btn"
                            onclick="deleteTask(${index})">
                        Delete
                    </button>

                </div>

            </div>
        `;

    });

    updateDashboard();

}


function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

}


function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

}


function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}


// ==============================
// DASHBOARD UPDATE
// ==============================

function updateDashboard() {

    let completed = tasks.filter(task => task.completed).length;

    let pending = tasks.length - completed;

    let progress = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("completed-count").textContent = completed;

    document.getElementById("pending-count").textContent = pending;

    document.getElementById("progress").textContent = progress + "%";

}


// ==============================
// HTML SAFETY
// ==============================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];

    });

}


// ==============================
// INITIALIZE WEBSITE
// ==============================

displayMaterials();

displayTasks();

loadQuestion();