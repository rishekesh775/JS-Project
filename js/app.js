// --Digital Clock-- //
function updateClock() {
    const clock = document.getElementById("clock");

    clock.textContent = new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);

// --Start Analysis Button-- //

const startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.addEventListener("click", function () {
        window.location.href = "analysis.html";
    });
}

// DASHBOARD STATISTICS. //

const totalAnalysesElement = document.getElementById("totalAnalyses");
const latestMatchElement = document.getElementById("latestMatch");
const bestMatchElement = document.getElementById("bestMatch");
const savedJobsElement = document.getElementById("savedJobsCount");

const analyses = JSON.parse(
    localStorage.getItem("analysisHistory") || "[]"
);

const savedJobs = JSON.parse(
    localStorage.getItem("savedJobData") || "[]"
);

// Total analyses //
if (totalAnalysesElement) {
    totalAnalysesElement.textContent = analyses.length;
}

// Latest match //
if (latestMatchElement) {
    latestMatchElement.textContent =
        analyses.length > 0 ? analyses[0].percentage + "%" : "0%";
}

// Best match //
if (bestMatchElement) {
    const bestPercentage = analyses.length > 0
        ? Math.max(...analyses.map(item => Number(item.percentage) || 0))
        : 0;

    bestMatchElement.textContent = bestPercentage + "%";
}

// Saved jobs //
if (savedJobsElement) {
    savedJobsElement.textContent = savedJobs.length;
}


// --Recent Analyses-- //

const recentAnalysesElement =
    document.getElementById("recentanalyses");

if (recentAnalysesElement) {
    if (analyses.length === 0) {
        recentAnalysesElement.innerHTML =
            "<p>No analyses yet.</p>";
    } else {
        recentAnalysesElement.innerHTML = analyses
            .slice(0, 3)
            .map(item => `
                <div class="recent-item">
                    <h3>${item.role}</h3>
                    <p>${item.company}</p>
                    <p>Match: ${item.percentage}%</p>
                    <p>Date: ${item.date}</p>
                </div>
            `).join("");
    }
}