
// Set today's date as default
document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("report-date");
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
});

const attendanceData = [
    { name: "Ali", roll: 101, status: "Present", date: "2023-11-15", class: "11th A" },
    { name: "Ahmad", roll: 102, status: "Present", date: "2023-11-15", class: "10th A" },
    { name: "Ehsan", roll: 103, status: "Late", date: "2023-11-15", class: "9th A" },
    { name: "Zaeem", roll: 104, status: "Absent", date: "2023-11-15", class: "10th A" },
   
  ];
  
  function generateReport() {
    const selectedClass = document.getElementById("report-class").value;
    const selectedDate = document.getElementById("report-date").value;
    const tableBody = document.getElementById("report-table-body");
    const reportSection = document.getElementById("report-section");
  
    // Clear previous results
    tableBody.innerHTML = "";
  
    let presentCount = 0;
    let absentCount = 0;
    let lateCount = 0;
    let totalCount = 0;
  
    // Filter data
    const filteredData = attendanceData.filter((record) => {
      const classMatch = !selectedClass || record.class === selectedClass;
      const dateMatch = !selectedDate || record.date === selectedDate;
      return classMatch && dateMatch;
    });
  
    filteredData.forEach((record) => {
      const tr = document.createElement("tr");
  
      const statusClass = {
        "Present": "status-present",
        "Absent": "status-absent",
        "Late": "status-late"
      }[record.status] || "";
  
      tr.innerHTML = `
        <td>${record.name}</td>
        <td>${record.roll}</td>
        <td class="${statusClass}">${record.status}</td>
        <td>${record.date}</td>
        <td>${record.class}</td>
      `;
  
      tableBody.appendChild(tr);
  
     
      if (record.status === "Present") presentCount++;
      else if (record.status === "Absent") absentCount++;
      else if (record.status === "Late") lateCount++;
  
      totalCount++;
    });
  
   
    document.getElementById("present-count").textContent = presentCount;
    document.getElementById("absent-count").textContent = absentCount;
    document.getElementById("late-count").textContent = lateCount;
    document.getElementById("total-count").textContent = totalCount;
  
    // Show report section
    reportSection.style.display = "block";
  }
  