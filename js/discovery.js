import { getRemotiveJobs } from "./api.js";


const jobSearch = document.getElementById("jobSearch");
const searchBtn = document.getElementById("searchBtn");
const jobResults = document.getElementById("jobResults");
const jobMessage = document.getElementById("jobMessage");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

async function searchJobs() {
    const searchText = jobSearch.value.trim();

    if (!searchText) {
        jobMessage.textContent = "Please enter a job title!";
        jobResults.innerHTML = "";
        return;
    }

    jobMessage.textContent = "Searching jobs...";
    jobResults.innerHTML = "";

    try {
        const jobs = await getRemotiveJobs(searchText);

        if (jobs.length === 0) {
            jobMessage.textContent = "No jobs found. Try another keyword.";
            return;
        }

        jobMessage.textContent = `${jobs.length} jobs found!`;

        jobResults.innerHTML = jobs.slice(0, 20).map(job => `
            <div class="discovery-card">

                <h3>${escapeHTML(job.title)}</h3>

                <p><strong>Company:</strong>
                    ${escapeHTML(job.company_name)}
                </p>

                <p><strong>Location:</strong>
                    ${escapeHTML(job.candidate_required_location)}
                </p>

                <p><strong>Category:</strong>
                    ${escapeHTML(job.category)}
                </p>

                <p><strong>Salary:</strong>
                    ${escapeHTML(job.salary || "Not specified")}
                </p>

                <a href="${escapeHTML(job.url)}"
                   target="_blank" rel="noopener noreferrer">
                    <button type="button">Apply for Job</button>
                </a>

            </div>
        `).join("");

    } catch (error) {
        jobMessage.textContent =
            "Unable to load jobs. Please try again later.";
        console.error(error);
    }
}

searchBtn.addEventListener("click", searchJobs);

jobSearch.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchJobs();
    }
});