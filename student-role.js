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
  
  // Check if subjects exist and display them
  if (student.subjects && student.subjects.length > 0) {
    student.subjects.forEach((subject, index) => {
      const subjectItem = document.createElement("div");
      subjectItem.className = "subject-item";
      subjectItem.innerHTML = `
        <div class="subject-icon">
          <i class="fas fa-book"></i>
        </div>
        <div class="subject-details">
          <div class="subject-name">${subject}</div>
          <div class="subject-teacher">Teacher: Not assigned</div>
        </div>
      `;
      subjectList.appendChild(subjectItem);
    });
  } else {
    subjectList.innerHTML = '<p class="text-muted">No subjects enrolled</p>';
  }
});

function logout() {
  localStorage.removeItem("loggedStudent");
  window.location.href = "index.html"; 
}
