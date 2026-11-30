// --Get saved data== //
const resume = JSON.parse(localStorage.getItem("resumeData")) || {};
const jobs = JSON.parse(localStorage.getItem("savedJobData")) || [];
const history = JSON.parse(localStorage.getItem("analysisHistory")) || [];

const jobSelect = document.getElementById("jobSelect");
const analysisForm = document.getElementById("analysisForm");
const resultSection = document.getElementById("resultSection");
const analysisMessage = document.getElementById("analysisMessage");

let currentResult = null;

// --Populate saved jobs in dropdown-- //
jobs.forEach((job, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${job.role} - ${job.company}`;
    jobSelect.appendChild(option);
});

// --Analyze resume== //
analysisForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!resume.skills) {
        alert("Please save your resume skills first!");
        return;
    }

    const selectedJob = jobs[Number(jobSelect.value)];

    if (!selectedJob) {
        alert("Please select a job!");
        return;
    }

    // --Convert skills into arrays=== //
    const candidateSkills = splitSkills(resume.skills);
    const requiredSkills = splitSkills(selectedJob.skills);

    if (requiredSkills.length === 0) {
        alert("This job has no required skills!");
        return;
    }

    // ==Compare skills--//
    const matching = requiredSkills.filter(skill =>
        candidateSkills.includes(skill)
    );

    const missing = requiredSkills.filter(skill =>
        !candidateSkills.includes(skill)
    );

    const additional = candidateSkills.filter(skill =>
        !requiredSkills.includes(skill)
    );

    // --Calculate percentage-- //
    const percentage = Math.round(
        (matching.length / requiredSkills.length) * 10000
    ) / 100;

    currentResult = {
        id: Date.now(),
        company: selectedJob.company,
        role: selectedJob.role,
        date: new Date().toLocaleString(),
        percentage,
        matching,
        missing,
        additional
    };

    displayResult(currentResult);
});

// --Convert comma-separated skills to unique lowercase skills-- //
function splitSkills(text) {
    return [...new Set(
        text.split(",")
            .map(skill => skill.trim().toLowerCase())
            .filter(skill => skill.length > 0)
    )];
}

// --Display result-- //
function displayResult(result) {
    resultSection.hidden = false;

    document.getElementById("matchScore").textContent =
        result.percentage + "%";

    document.getElementById("progressBar").style.width =
        result.percentage + "%";

    displaySkillList("matchingSkills", result.matching, "skill-tag");
    displaySkillList("missingSkills", result.missing, "skill-tag missing-tag");
    displaySkillList("additionalSkills", result.additional, "skill-tag additional-tag");

    analysisMessage.textContent =
        result.missing.length === 0
            ? "Great! You have all the listed required skills."
            : `You are missing ${result.missing.length} required skill(s).`;

    analysisMessage.className = "recent-box";
}

// --Display individual skill tags-- //
function displaySkillList(elementId, skills, className) {
    const element = document.getElementById(elementId);

    if (skills.length === 0) {
        element.textContent = "None";
        return;
    }

    element.innerHTML = skills.map(skill =>
        `<span class="${className}">${escapeHTML(skill)}</span>`
    ).join("");
}

// --Protect text displayed in HTML-- //
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// --Save analysis to history-- //
document.getElementById("saveAnalysis").addEventListener("click", function () {
    if (!currentResult) return;

    const savedHistory =
        JSON.parse(localStorage.getItem("analysisHistory")) || [];

    savedHistory.unshift(currentResult);

    localStorage.setItem(
        "analysisHistory",
        JSON.stringify(savedHistory)
    );

    alert("Analysis saved successfully!");
});