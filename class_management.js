document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("class-form");
    const classNameInput = document.getElementById("class-name");
    const classTeacherInput = document.getElementById("class-teacher");
    const classList = document.getElementById("class-list");
  
    // Handle form submission to add new class
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const className = classNameInput.value.trim();
      const teacherName = classTeacherInput.value.trim() || "N/A";
  
      if (!className) {
        alert("Class name is required!");
        return;
      }
  
      const classItem = document.createElement("div");
      classItem.classList.add("class-item", "animate__animated", "animate__fadeIn");
      classItem.innerHTML = `
        <div class="class-info">
          <div class="class-icon">
            <i class="fas fa-chalkboard"></i>
          </div>
          <div>
            <div class="class-name">${className}</div>
            <div class="text-muted small">Class Teacher: ${teacherName}</div>
          </div>
        </div>
        <div class="class-actions">
          <button class="action-btn edit-btn" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-btn view-btn" title="View Students">
            <i class="fas fa-users"></i>
          </button>
          <button class="action-btn delete delete-btn" title="Delete">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      `;
  
      classList.appendChild(classItem);
      form.reset();
      
      // Show success message
      showSuccessMessage('Class added successfully!');
    });
  
    // Event delegation for edit/view/delete buttons
    classList.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
  
      const classItem = btn.closest(".class-item");
  
      if (btn.classList.contains("edit-btn")) {
        handleEdit(classItem);
      } else if (btn.classList.contains("view-btn")) {
        handleViewStudents(classItem);
      } else if (btn.classList.contains("delete-btn")) {
        handleDelete(classItem);
      }
    });
  
    function handleEdit(item) {
      const nameEl = item.querySelector(".class-name");
      const teacherEl = item.querySelector(".text-muted");
  
      const currentName = nameEl.textContent;
      const currentTeacher = teacherEl.textContent.replace("Class Teacher: ", "");
  
      classNameInput.value = currentName;
      classTeacherInput.value = currentTeacher === "N/A" ? "" : currentTeacher;
  
      item.remove();
    }
  
    function handleViewStudents(item) {
      const className = item.querySelector(".class-name").textContent;
      alert(`📘 Viewing students for: ${className}\n(This is a placeholder action.)`);
    }
  
    function handleDelete(item) {
      if (confirm("Are you sure you want to delete this class?")) {
        item.remove();
        showSuccessMessage('Class deleted successfully!');
      }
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
  