document.addEventListener("DOMContentLoaded", () => {
    // Set today's date as default
    const dateInput = document.getElementById("date-select");
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  
    const studentList = document.getElementById("student-list");
    const studentCount = document.getElementById("student-count");
    const searchInput = document.getElementById("student-search");
    const attendanceForm = document.getElementById("attendance-form");
  
    const presentCount = document.getElementById("present-count");
    const absentCount = document.getElementById("absent-count");
    const lateCount = document.getElementById("late-count");
  
    // Function to update summary counts
    function updateSummary() {
      let present = 0, absent = 0, late = 0;
  
      const rows = studentList.querySelectorAll("tr");
      rows.forEach(row => {
        const radios = row.querySelectorAll('input[type="radio"]');
        radios.forEach(radio => {
          if (radio.checked) {
            if (radio.value === "present") present++;
            else if (radio.value === "absent") absent++;
            else if (radio.value === "late") late++;
          }
        });
      });
  
      presentCount.textContent = present;
      absentCount.textContent = absent;
      lateCount.textContent = late;
  
      // Update student count based on visible rows
      const visibleRows = [...rows].filter(row => row.style.display !== "none");
      studentCount.textContent = visibleRows.length;
    }
  
    // Initial summary update
    updateSummary();
  
    // Event listener for radio buttons to update summary live
    attendanceForm.addEventListener("change", (e) => {
      if (e.target.type === "radio") {
        updateSummary();
      }
    });
  
    // Search filter
    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value.toLowerCase();
      const rows = studentList.querySelectorAll("tr");
      let visibleCount = 0;
  
      rows.forEach(row => {
        const name = row.querySelector(".student-info div:nth-child(2)").textContent.toLowerCase();
        if (name.includes(searchTerm)) {
          row.style.display = "";
          visibleCount++;
        } else {
          row.style.display = "none";
        }
      });
  
      studentCount.textContent = visibleCount;
    });
  
    // Save attendance
    attendanceForm.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const attendanceData = [];
  
      const rows = studentList.querySelectorAll("tr");
      rows.forEach(row => {
        const name = row.querySelector(".student-info div:nth-child(2)").textContent;
        const roll = row.children[1].textContent.trim();
        const radios = row.querySelectorAll('input[type="radio"]');
        let status = "Not Marked";
  
        radios.forEach(radio => {
          if (radio.checked) {
            status = radio.value.charAt(0).toUpperCase() + radio.value.slice(1);
          }
        });
  
        attendanceData.push({ name, roll, status });
      });
  
      console.log("Attendance Saved:", attendanceData);
      alert(" Attendance saved successfully!");
    });
  });
  