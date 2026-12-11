let students = JSON.parse(localStorage.getItem("students")) || [];

let editingIndex = -1;

const form = document.getElementById("studentForm");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(searchValue = "") {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";
    document.getElementById("studentCount").textContent =
    "Total Students: " + students.length;

    students.forEach(function(student, index) {

        if (!student.register.toLowerCase().includes(searchValue.toLowerCase())) {
            return;
        }

        const newRow = table.insertRow();

        newRow.insertCell(0).textContent = student.name;
        newRow.insertCell(1).textContent = student.register;
        newRow.insertCell(2).textContent = student.email;
        newRow.insertCell(3).textContent = student.department;
        newRow.insertCell(4).textContent = student.gender;
        newRow.insertCell(5).textContent = student.course;

        // Delete button
        const deleteCell = newRow.insertCell(6);
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            students.splice(index, 1);
            saveStudents();
            displayStudents();
        });

        deleteCell.appendChild(deleteButton);

        // Edit button
        const editCell = newRow.insertCell(7);
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            document.getElementById("studentName").value = student.name;
            document.getElementById("registerNumber").value = student.register;
            document.getElementById("email").value = student.email;
            document.getElementById("department").value = student.department;
            document.getElementById("course").value = student.course;

            document.querySelector(
                'input[name="gender"][value="' + student.gender + '"]'
            ).checked = true;

            editingIndex = index;

            alert("Edit the details and click Register to save changes!");
        });

        editCell.appendChild(editButton);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("studentName").value,
        register: document.getElementById("registerNumber").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        course: document.getElementById("course").value
    };

    if (editingIndex === -1) {
        students.push(student);
    } else {
        students[editingIndex] = student;
        editingIndex = -1;
    }

    saveStudents();
    displayStudents();

    document.getElementById("message").textContent =
        "Student Details Saved Successfully!";

    form.reset();
});


function searchStudent() {
    const searchValue = document.getElementById("searchInput").value;
    displayStudents(searchValue);
}
function clearSearch() {
    document.getElementById("searchInput").value = "";
    displayStudents();
}

displayStudents();