// Load students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save students
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Add Student
function addStudent() {

    const id = document.getElementById("studentId").value;
    const name = document.getElementById("studentName").value;
    const studentClass = document.getElementById("studentClass").value;
    const age = document.getElementById("studentAge").value;
    const marks = document.getElementById("studentmarks").value;

    if (
        id === "" ||
        name === "" ||
        studentClass === "" ||
        age === "" ||
        marks === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    const student = {
        id,
        name,
        studentClass,
        age,
        marks
    };

    students.push(student);

    saveStudents();
    displayStudents();

    document.getElementById("studentForm").reset();

    alert("Student Added Successfully!");
}

// Display Students
function displayStudents() {

    const tableBody = document.getElementById("studentTable");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    students.forEach((student, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.studentClass}</td>
            <td>${student.age}</td>
            <td>${student.marks}</td>
            <td>
                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    // Dashboard Count
    const totalStudents = document.getElementById("totalStudents");
    if (totalStudents) {
        totalStudents.innerText = students.length;
    }
}

// Delete Student
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        saveStudents();
        displayStudents();
    }
}

// Search Student
function searchStudent() {

    const search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if (text.includes(search)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// Load Data on Page Open
window.onload = function () {
    displayStudents();
};