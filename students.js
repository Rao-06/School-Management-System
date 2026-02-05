document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("student-form");
  const nameInput = document.getElementById("student-name");
  const classInput = document.getElementById("student-class");
  const emailInput = document.getElementById("student-email");
  const tableBody = document.getElementById("student-table-body");

  let studentCount = tableBody.querySelectorAll("tr").length;

  // Add student
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const className = classInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !className) {
      alert("Please fill in both Name and Class fields.");
      return;
    }

    studentCount++;
    const initials = getInitials(name);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${studentCount}</td>
      <td>
        <div class="student-name">
          <div class="student-avatar">${initials}</div>
          <div>
            <div class="student-full-name">${name}</div>
            <div class="text-muted small student-email">${email || "No email"}</div>
          </div>
        </div>
      </td>
      <td><span class="badge-class student-class">${className}</span></td>
      <td><span class="badge bg-success student-status">Active</span></td>
      <td>
        <button class="action-btn edit-btn" title="Edit">
          <i class="fas fa-edit"></i>
        </button>
        <button class="action-btn view-btn" title="View">
          <i class="fas fa-eye"></i>
        </button>
        <button class="action-btn text-danger delete-btn" title="Delete">
          <i class="fas fa-trash-alt"></i>
        </button>
      </td>
    `;

    tableBody.appendChild(row);
    form.reset();
    
    // Show success message
    showSuccessMessage('Student added successfully!');
  });

  // Event delegation for Edit, View, Delete
  tableBody.addEventListener("click", function (e) {
    const target = e.target.closest("button");

    if (!target) return;

    const row = target.closest("tr");

    if (target.classList.contains("edit-btn")) {
      handleEdit(row);
    } else if (target.classList.contains("view-btn")) {
      handleView(row);
    } else if (target.classList.contains("delete-btn")) {
      handleDelete(row);
    }
  });

  function handleEdit(row) {
    const name = row.querySelector(".student-full-name").textContent;
    const className = row.querySelector(".student-class").textContent;
    const email = row.querySelector(".student-email").textContent;

    nameInput.value = name;
    classInput.value = className;
    emailInput.value = email === "No email" ? "" : email;

    // Optional: remove row being edited
    row.remove();
  }

  function handleView(row) {
    const name = row.querySelector(".student-full-name").textContent;
    const className = row.querySelector(".student-class").textContent;
    const email = row.querySelector(".student-email").textContent;
    const status = row.querySelector(".student-status").textContent;

    alert(`📋 Student Info:\n\n👤 Name: ${name}\n🏷️ Class: ${className}\n📧 Email: ${email}\n📌 Status: ${status}`);
  }

  function handleDelete(row) {
    if (confirm("Are you sure you want to delete this student?")) {
      row.remove();
      // Recalculate student numbers
      const rows = tableBody.querySelectorAll("tr");
      studentCount = rows.length;
      rows.forEach((row, index) => {
        row.querySelector("td").textContent = index + 1;
      });
    }
  }

  function getInitials(name) {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  }
  
  function showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alert.style.zIndex = '9999';
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alert);
    setTimeout(() => alert.remove(), 3000);
  }
});
