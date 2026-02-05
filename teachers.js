document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("teacher-form");
  const nameInput = document.getElementById("teacher-name");
  const subjectInput = document.getElementById("teacher-subject");
  const emailInput = document.getElementById("teacher-email");
  const tableBody = document.getElementById("teacher-table-body");

  let teacherCount = tableBody.querySelectorAll("tr").length;

  // Add new teacher
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const subject = subjectInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !subject || !email) {
      alert("Please fill out all fields.");
      return;
    }

    teacherCount++;
    const initials = getInitials(name);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${teacherCount}</td>
      <td>
        <div class="teacher-name">
          <div class="teacher-avatar">${initials}</div>
          <div>
            <div class="teacher-full-name">${name}</div>
            <div class="text-muted small teacher-email">${email}</div>
          </div>
        </div>
      </td>
      <td><span class="badge-subject teacher-subject">${subject}</span></td>
      <td><span class="status-badge status-active">Active</span></td>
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
    showSuccessMessage('Teacher added successfully!');
  });

  // Handle Edit, View, Delete
  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const row = btn.closest("tr");

    if (btn.classList.contains("edit-btn")) {
      handleEdit(row);
    } else if (btn.classList.contains("view-btn")) {
      handleView(row);
    } else if (btn.classList.contains("delete-btn")) {
      handleDelete(row);
    }
  });

  function handleEdit(row) {
    const name = row.querySelector(".teacher-full-name").textContent;
    const subject = row.querySelector(".teacher-subject").textContent;
    const email = row.querySelector(".teacher-email").textContent;

    nameInput.value = name;
    subjectInput.value = subject;
    emailInput.value = email;

    // Remove the row so user can resubmit it
    row.remove();
    updateSerialNumbers();
  }

  function handleView(row) {
    const name = row.querySelector(".teacher-full-name").textContent;
    const subject = row.querySelector(".teacher-subject").textContent;
    const email = row.querySelector(".teacher-email").textContent;
    const status = row.querySelector(".status-badge").textContent;

    alert(`👩‍🏫 Teacher Details:\n\nName: ${name}\nSubject: ${subject}\nEmail: ${email}\nStatus: ${status}`);
  }

  function handleDelete(row) {
    if (confirm("Are you sure you want to delete this teacher?")) {
      row.remove();
      updateSerialNumbers();
    }
  }

  function updateSerialNumbers() {
    const rows = tableBody.querySelectorAll("tr");
    teacherCount = rows.length;
    rows.forEach((tr, index) => {
      tr.querySelector("td").textContent = index + 1;
    });
  }

  function getInitials(name) {
    return name
      .split(" ")
      .map(word => word[0].toUpperCase())
      .join("")
      .slice(0, 2);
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
