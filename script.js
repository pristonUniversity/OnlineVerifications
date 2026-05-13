const records = [
  {
    rollNo: "5887417",
    studentName: "Qaiser Shafique",
    fatherName: "Muhammad Shafique Khan",
    program: "Bachelor of Technology(Honours) in Civil Technology",
    cgpa: "3.5",
    session: "2009-2013",
    status: "Verified"
  },
  {
    rollNo: "5887418",
    studentName: "Ayesha Khan",
    fatherName: "Khalid Khan",
    program: "Bachelor of Technology(Honours) in Civil Technology",
    cgpa: "3.6",
    session: "2009-2013",
    status: "Verified"
  },
  {
    rollNo: "5887419",
    studentName: "Zara Ali",
    fatherName: "Ali Raza",
    program: "Bachelor of Technology(Honours) in Civil Technology",
    cgpa: "3.1",
    session: "2009-2013",
    status: "Verified"
  },
  {
    rollNo: "5887420",
    studentName: "Ahmed Khan",
    fatherName: "Sultan Khan",
    program: "Bachelor of Technology(Honours) in Civil Technology",
    cgpa: "3.8",
    session: "2009-2013",
    status: "Verified"
  },
  {
    rollNo: "5887421",
    studentName: "Zaman Akhtar",
    fatherName: "Akhtaruddin",
    program: "Bachelor of Technology(Honours) in Civil Technology",
    cgpa: "3.7",
    session: "2009-2013",
    status: "Verified"
  }
]; 

const form = document.getElementById("verificationForm");
const rollInput = document.getElementById("rollNo");
const result = document.getElementById("result");
const yearText = document.getElementById("year");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = document.querySelectorAll(".nav-link");

yearText.textContent = new Date().getFullYear();

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 560) {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (
      window.innerWidth <= 560 &&
      mainNav.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 560) {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredRollNo = rollInput.value.trim().toUpperCase();

  if (!enteredRollNo) {
    showError("Please enter a roll number.");
    return;
  }

  const matchedRecord = records.find(
    (record) => record.rollNo.toUpperCase() === enteredRollNo
  );

  if (!matchedRecord) {
    showError("No student record found for this roll number.");
    return;
  }

  showRecord(matchedRecord);
});

function showError(message) {
  result.innerHTML = `
    <div class="status-card">
      <p>${message}</p>
    </div>
  `;
}

function showRecord(record) {
  result.innerHTML = `
    <div class="record-card">
      <h3 class="record-title">Record Found</h3>
      <p class="record-item"><strong>Roll Number:</strong> ${record.rollNo}</p>
      <p class="record-item"><strong>Student Name:</strong> ${record.studentName}</p>
      <p class="record-item"><strong>Father's Name:</strong> ${record.fatherName}</p>
      <p class="record-item"><strong>Program:</strong> ${record.program}</p>
      <p class="record-item"><strong>CGPA:</strong> ${record.cgpa}</p>
      <p class="record-item"><strong>Session:</strong> ${record.session}</p>
      <p class="record-item"><strong>Status:</strong> ${record.status}</p>
    </div>
  `;
}
