
  document.addEventListener("DOMContentLoaded", function () {
    // Animated stats logic
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      let target = parseInt(stat.textContent.replace(/,/g, ''));
      let current = 0;
      const increment = target / 20;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          stat.textContent = target.toLocaleString();
        } else {
          stat.textContent = Math.floor(current).toLocaleString();
        }
      }, 50);
    });

    // Quick actions alert
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
      button.addEventListener('click', function () {
        const action = this.querySelector('span').textContent;
        alert(`${action} action would be performed here`);
      });
    });

    // 🆕 Role-based dashboard content
    const url = new URL(window.location.href);
    const role = url.searchParams.get("role");

    const userRoleText = document.getElementById("user-role");
    const contentBox = document.getElementById("dashboard-content");

    if (role) {
      userRoleText.textContent = "Logged in as: " + role.charAt(0).toUpperCase() + role.slice(1);
    }

    if (role === "admin") {
      contentBox.innerHTML = "<h2>Welcome, Admin!</h2><p>You can manage students, teachers, and classes here.</p>";
    } else if (role === "teacher") {
      contentBox.innerHTML = "<h2>Welcome, Teacher!</h2><p>You can view your classes, take attendance, and enter marks.</p>";
    } else if (role === "student") {
      contentBox.innerHTML = "<h2>Welcome, Student!</h2><p>You can view your timetable, attendance, and results.</p>";
    } else {
      contentBox.innerHTML = "<p style='color:red;'>No role found. Please log in again.</p>";
    }
  });
