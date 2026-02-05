// student-portal.js

document.addEventListener("DOMContentLoaded", () => {
  const student = JSON.parse(localStorage.getItem("loggedStudent"));

  if (!student) {
    alert("No student is logged in.");
    window.location.href = "index.html"; 
    return;
  }

  document.getElementById("student-name").textContent = student.name;
  document.getElementById("student-class").textContent = student.class;
  document.getElementById("student-roll").textContent = student.roll;

  const subjectList = document.getElementById("subject-list");
  student.subjects.forEach(subject => {
    const li = document.createElement("li");
    li.textContent = subject;
    li.classList.add("list-group-item");
    subjectList.appendChild(li);
  });
});

function logout() {
  localStorage.removeItem("loggedStudent");
  window.location.href = "index.html"; 
}
