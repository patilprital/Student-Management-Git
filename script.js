
let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (students.some(student => student.roll === roll)) {
    alert("Roll Number already exists!");
    return;
}

    students.push({ name: name, roll: roll });

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";

    displayStudents();
}

function displayStudents() {
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {
        let li = document.createElement("li");

        li.innerHTML = student.name + " - " + student.roll +
            ' <button onclick="deleteStudent(' + index + ')">Delete</button>';

        list.appendChild(li);
    });
}

function deleteStudent(index) {
    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        students.splice(index, 1);
        displayStudents();
    }
}
function searchStudent() {
    let search = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.roll.toLowerCase().includes(search)
        ) {
            let li = document.createElement("li");

            li.innerHTML = student.name + " - " + student.roll +
                ' <button onclick="deleteStudent(' + index + ')">Delete</button>';

            list.appendChild(li);
        }
    });
if (list.innerHTML === "") {
    let li = document.createElement("li");
    li.innerText = "No students found!";
    list.appendChild(li);
}
}
