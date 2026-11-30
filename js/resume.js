import { formatDate, generateId } from "./utils.js";
import { isValidEmail, isValidPhone } from "./validation.js";


// Get form and preview elements
const resumeform = document.getElementById("resumeform");
const resumepreview = document.getElementById("resumepreview");

// Load saved resume
const savedResume = JSON.parse(localStorage.getItem("resumeData")) || {};

// Fill form with saved information
if (savedResume.fullName) {
    document.getElementById("fullName").value = savedResume.fullName;
    document.getElementById("email").value = savedResume.email;
    document.getElementById("phone").value = savedResume.phone;
    document.getElementById("objective").value = savedResume.objective;
    document.getElementById("skills").value = savedResume.skills;
    document.getElementById("education").value = savedResume.education;
    document.getElementById("projects").value = savedResume.projects;
    document.getElementById("experience").value = savedResume.experience;

    showPreview(savedResume);
}

// Save resume
resumeform.addEventListener("submit", function (event) {
    event.preventDefault();

    const resumeData = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        objective: document.getElementById("objective").value.trim(),
        skills: document.getElementById("skills").value.trim(),
        education: document.getElementById("education").value.trim(),
        projects: document.getElementById("projects").value.trim(),
        experience: document.getElementById("experience").value.trim()
    };

    // Phone validation
    const phonePattern = /^\+?[0-9\s-]{10,15}$/;

    if (!phonePattern.test(resumeData.phone)) {
        alert("Please enter a valid phone number!");
        return;
    }

    // Save data to LocalStorage
    localStorage.setItem("resumeData", JSON.stringify(resumeData));

    showPreview(resumeData);

    alert("Resume saved successfully!");
});

// Display resume preview
function showPreview(data) {
    const safe = value => String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    resumepreview.innerHTML = `
        <h3>${safe(data.fullName)}</h3>
        <p><strong>Email:</strong> ${safe(data.email)}</p>
        <p><strong>Phone:</strong> ${safe(data.phone)}</p>
        <p><strong>Objective:</strong> ${safe(data.objective)}</p>
        <p><strong>Skills:</strong> ${safe(data.skills)}</p>
        <p><strong>Education:</strong> ${safe(data.education)}</p>
        <p><strong>Projects:</strong> ${safe(data.projects)}</p>
        <p><strong>Experience:</strong> ${safe(data.experience)}</p>
    `;
}