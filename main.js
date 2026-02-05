document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  // Hardcoded student data
  const students = [
    {
      name: "Ali Khan",
      password: "1234",
      class: "10th",
      roll: "17",
      subjects: ["Math", "English", "Science"]
    },
    {
      name: "Sara Ahmed",
      password: "5678",
      class: "9th",
      roll: "23",
      subjects: ["Biology", "English", "History"]
    },
    {
      name: "Umer Farooq",
      password: "0000",
      class: "8th",
      roll: "11",
      subjects: ["Math", "Urdu", "Geography"]
    }
  ];

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form from submitting normally

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!username || !password || !role) {
      alert("Please fill in all fields.");
      return;
    }

    // Admin Login
    if (username === "admin" && password === "admin123" && role === "admin") {
      window.location.href = "dashboard.html?role=admin";
    }

    // Teacher Login
    else if (username === "teacher" && password === "teacher123" && role === "teacher") {
      window.location.href = "dashboard.html?role=teacher";
    }

    // Student Login from hardcoded list
    else if (role === "student") {
      const student = students.find(
        s => s.name.toLowerCase() === username.toLowerCase() && s.password === password
      );

      if (!student) {
        alert("Student not found or wrong password.");
        return;
      }

      localStorage.setItem("loggedStudent", JSON.stringify(student));
      window.location.href = "student_dashboard.html";
    }

    // Invalid Login
    else {
      alert("Invalid login credentials.");
    }
  });
});
