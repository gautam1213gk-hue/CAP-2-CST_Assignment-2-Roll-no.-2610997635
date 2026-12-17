
alert("Welcome to Student Academic Performance Dashboard!");

let permission = confirm("Do you want to calculate your academic performance?");

if (permission) {
    let nameFromPrompt = prompt("Please enter your name:");

    if (nameFromPrompt !== null && nameFromPrompt.trim() !== "") {
        document.getElementById("studentName").value = nameFromPrompt;
    }
}

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let studentName = document.getElementById("studentName").value;
    let studentId = document.getElementById("studentId").value;
    let course = document.getElementById("course").value;
    let gender = document.querySelector('input[name="gender"]:checked');

    let marks1 = Number(document.getElementById("marks1").value);
    let marks2 = Number(document.getElementById("marks2").value);
    let marks3 = Number(document.getElementById("marks3").value);

    let subject1 = document.getElementById("subject1").checked;
    let subject2 = document.getElementById("subject2").checked;
    let subject3 = document.getElementById("subject3").checked;

    let resultBox = document.getElementById("result");
    let resultDetails = document.getElementById("resultDetails");

    if (marks1 < 0 || marks1 > 100 ||
        marks2 < 0 || marks2 > 100 ||
        marks3 < 0 || marks3 > 100) {

        resultBox.style.display = "block";
        resultDetails.innerHTML = '<p class="error">Error: Marks must be between 0 and 100.</p>';
        return;
    }

    if (!subject1 || !subject2 || !subject3) {

        resultBox.style.display = "block";
        resultDetails.innerHTML = '<p class="error">Please select all three subjects.</p>';
        return;
    }

    let totalMarks = marks1 + marks2 + marks3;

    let averageMarks = totalMarks / 3;

    let grade;

    if (averageMarks >= 90) {
        grade = "A+";
    }
    else if (averageMarks >= 80) {
        grade = "A";
    }
    else if (averageMarks >= 70) {
        grade = "B";
    }
    else if (averageMarks >= 60) {
        grade = "C";
    }
    else if (averageMarks >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    let passedAllSubjects =
        marks1 >= 40 && marks2 >= 40 && marks3 >= 40;

    let semesterResult = passedAllSubjects
        ? "Eligible for Next Semester"
        : "Not Eligible for Next Semester";

    let finalResult = passedAllSubjects ? "Pass" : "Fail";

    resultDetails.innerHTML =

        "<p><strong>Student Name:</strong> " + studentName + "</p>" +

        "<p><strong>Student ID:</strong> " + studentId + "</p>" +

        "<p><strong>Course:</strong> " + course + "</p>" +

        "<p><strong>Gender:</strong> " + gender.value + "</p>" +

        "<p><strong>Python Marks:</strong> " + marks1 + "/100</p>" +

        "<p><strong>Mathematics Marks:</strong> " + marks2 + "/100</p>" +

        "<p><strong>BCPS Marks:</strong> " + marks3 + "/100</p>" +

        "<p><strong>Total Marks:</strong> " + totalMarks + "/300</p>" +

        "<p><strong>Average Marks:</strong> " + averageMarks.toFixed(2) + "</p>" +

        "<p><strong>Grade:</strong> " + grade + "</p>" +

        "<p><strong>Result:</strong> " + finalResult + "</p>" +

        "<p><strong>Semester Eligibility:</strong> " + semesterResult + "</p>";

    resultBox.style.display = "block";

});

document.getElementById("studentForm").addEventListener("reset", function() {

    document.getElementById("result").style.display = "none";

});
