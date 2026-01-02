// ================================
// DARK / LIGHT MODE TOGGLE
// ================================
const toggleBtn = document.getElementById("modeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});


// ================================
// JOB RECOMMENDATION LOGIC
// ================================
const findJobsBtn = document.querySelector(".pref-fields button");
const resultsSection = document.getElementById("results");

// Input fields
const skillsInput = document.getElementById("skillsInput");
const locationInput = document.getElementById("locationInput");
const experienceInput = document.getElementById("experienceInput");
const salaryInput = document.getElementById("salaryInput");

// Output fields
const jobTitle = document.getElementById("jobTitle");
const jobLocation = document.getElementById("jobLocation");
const scoreValue = document.getElementById("scoreValue");


// ================================
// BUTTON CLICK EVENT
// ================================
findJobsBtn.addEventListener("click", () => {

    // ---------- UPDATE LOCATION ----------
    if (locationInput.value.trim() !== "") {
        jobLocation.textContent = locationInput.value.trim();
    }

    // ---------- SKILLS → JOB TITLE ----------
    const skills = skillsInput.value.trim().toLowerCase();

    if (skills.includes("java")) {
        jobTitle.textContent = "Java Developer";
    } 
    else if (skills.includes("python")) {
        jobTitle.textContent = "Python Developer";
    } 
    else if (skills.includes("html") || skills.includes("css")) {
        jobTitle.textContent = "Web Developer";
    } 
    else if (skills.includes("sql")) {
        jobTitle.textContent = "Database Engineer";
    }
    else {
        jobTitle.textContent = "Software Engineer";
    }

    // ---------- HEURISTIC SCORE ----------
    let score = 0;

    // Skill match (highest weight)
    if (skills !== "") {
        score += 4;
    }

    // Experience match
    if (experienceInput.value >= 1) {
        score += 3;
    }

    // Location match
    if (locationInput.value.trim() !== "") {
        score += 2;
    }

    // Salary provided
    if (salaryInput.value.trim() !== "") {
        score += 1;
    }

    // Display score
    scoreValue.textContent = score;

    // ---------- SHOW RESULTS ----------
    resultsSection.style.display = "block";
});
