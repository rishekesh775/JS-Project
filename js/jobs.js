// Get form
const jobform = document.getElementById("jobform");
const savedJobsList = document.getElementById("savedJobsList");

// Load saved jobs from LocalStorage
let jobs = JSON.parse(localStorage.getItem("savedJobData")) || [];

// Display saved jobs
displayJobs();

// Save job
jobform.addEventListener("submit", function (event) {
    event.preventDefault();

    const job = {
        id: Date.now(),
        company: document.getElementById("company").value.trim(),
        role: document.getElementById("role").value.trim(),
        location: document.getElementById("location").value.trim(),
        type: document.getElementById("jobType").value,
        skills: document.getElementById("requiredSkills").value.trim(),
        description: document.getElementById("description").value.trim()
    };

    jobs.push(job);

    localStorage.setItem("savedJobData", JSON.stringify(jobs));

    displayJobs();

    jobform.reset();

    alert("Job saved successfully!");
});

// Display jobs
function displayJobs() {
    if (jobs.length === 0) {
        savedJobsList.innerHTML = "No saved jobs yet.";
        return;
    }

    savedJobsList.innerHTML = jobs.map(job => `
        <div class="saved-job">
            <h3>${escapeHTML(job.role)}</h3>
            <p><strong>Company:</strong> ${escapeHTML(job.company)}</p>
            <p><strong>Location:</strong> ${escapeHTML(job.location)}</p>
            <p><strong>Type:</strong> ${escapeHTML(job.type)}</p>
            <p><strong>Skills:</strong> ${escapeHTML(job.skills)}</p>
            <p><strong>Description:</strong> ${escapeHTML(job.description)}</p>

            <div class="job-actions">
                <button class="delete-btn" data-id="${job.id}">
                    Delete
                </button>
            </div>
        </div>
    `).join("");
}

// Protect displayed text
function escapeHTML(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Delete job using event delegation
savedJobsList.addEventListener("click", function (event) {
    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) return;

    const jobId = Number(deleteButton.dataset.id);

    if (!confirm("Do you want to delete this job?")) return;

    jobs = jobs.filter(job => job.id !== jobId);

    localStorage.setItem("savedJobData", JSON.stringify(jobs));

    displayJobs();
});