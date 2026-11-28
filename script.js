let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {
    studentList.innerHTML = "";

    data.forEach((student) => {
        const index = students.indexOf(student);

        studentList.innerHTML += `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.marks}</td>
                <td>
                    <button class="edit"
                    onclick="editStudent(${index})">Edit</button>

                    <button class="delete"
                    onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        roll: document.getElementById("roll").value.trim(),
        name: document.getElementById("name").value.trim(),
        course: document.getElementById("course").value.trim(),
        marks: document.getElementById("marks").value
    };

    if (editIndex === -1) {
        if (students.some(s => s.roll === student.roll)) {
            alert("Roll number already exists!");
            return;
        }

        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
        document.getElementById("submitBtn").textContent = "Add Student";
    }

    saveData();
    displayStudents();
    form.reset();
});

function editStudent(index) {
    const student = students[index];

    document.getElementById("roll").value = student.roll;
    document.getElementById("name").value = student.name;
    document.getElementById("course").value = student.course;
    document.getElementById("marks").value = student.marks;

    editIndex = index;
    document.getElementById("submitBtn").textContent = "Update Student";
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveData();
        displayStudents();
    }
}

search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value) ||
        student.course.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

displayStudents();
