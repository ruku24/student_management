// Select form and table elements
const form = document.getElementById("addStudentForm");
const tableBody = document.querySelector("#studentTable tbody");

let students = [];
let editIndex = null;

// Handle form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const department = document.getElementById("studentDepartment").value.trim();
  const age = document.getElementById("studentAge").value.trim();
  const address = document.getElementById("studentAddress").value.trim();

  // Validate
  if (!name || !email || !department || !age || !address) {
    alert("Please fill in all fields.");
    return;
  }

  const newStudent = { name, email, department, age, address };

  if (editIndex === null) {
    // Add new student
    students.push(newStudent);
  } else {
    // Update existing student
    students[editIndex] = newStudent;
    editIndex = null;
    form.querySelector("button[type='submit']").textContent = "Add Student";
  }

  // Reset form and update table
  form.reset();
  renderTable();
});

// Render student table
function renderTable() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.department}</td>
      <td>${student.age}</td>
      <td>${student.address}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editStudent(${index})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Edit student
function editStudent(index) {
  const student = students[index];

  document.getElementById("studentName").value = student.name;
  document.getElementById("studentEmail").value = student.email;
  document.getElementById("studentDepartment").value = student.department;
  document.getElementById("studentAge").value = student.age;
  document.getElementById("studentAddress").value = student.address;

  editIndex = index;
  form.querySelector("button[type='submit']").textContent = "Update Student";
}

// Delete student
function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    renderTable();
  }
}
