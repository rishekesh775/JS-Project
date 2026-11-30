const historyList = document.getElementById("historyList");
const searchHistory = document.getElementById("searchHistory");
const filterRole = document.getElementById("filterRole");
const sortHistory = document.getElementById("sortHistory");

let historyData = JSON.parse(
    localStorage.getItem("analysisHistory") || "[]"
);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

// --Role dropdown-- //
function loadRoles() {
    const roles = [...new Set(historyData.map(item => item.role))];

    filterRole.innerHTML = '<option value="all">All Roles</option>';

    roles.forEach(role => {
        filterRole.innerHTML += `
            <option value="${escapeHTML(role)}">
                ${escapeHTML(role)}
            </option>
        `;
    });
}

// --Display history-- //
function displayHistory() {
    let filtered = [...historyData];

    const searchText = searchHistory.value.toLowerCase();
    const selectedRole = filterRole.value;

    // --Search-- //
    filtered = filtered.filter(item =>
        (item.company || "").toLowerCase().includes(searchText) ||
        (item.role || "").toLowerCase().includes(searchText)
    );

    // --Role filter-- //
    if (selectedRole !== "all") {
        filtered = filtered.filter(item => item.role === selectedRole);
    }

    // --Sort-- //
    if (sortHistory.value === "newest") {
        filtered.sort((a, b) => b.id - a.id);
    } else if (sortHistory.value === "oldest") {
        filtered.sort((a, b) => a.id - b.id);
    } else if (sortHistory.value === "highest") {
        filtered.sort((a, b) => b.percentage - a.percentage);
    } else if (sortHistory.value === "lowest") {
        filtered.sort((a, b) => a.percentage - b.percentage);
    }

    // --Empty state-- //
    if (filtered.length === 0) {
        historyList.innerHTML = `
            <div class="history-empty">
                <h3>No Analysis Found</h3>
                <p>Save your resume analysis to see it here.</p>
            </div>
        `;
        return;
    }

    // --Cards-- //
    historyList.innerHTML = filtered.map(item => `
        <div class="history-card">

            <h3>${escapeHTML(item.role)}</h3>
            <p><strong>Company:</strong> ${escapeHTML(item.company)}</p>
            <p><strong>Date:</strong> ${escapeHTML(item.date)}</p>

            <h2>${item.percentage}% Match</h2>

            <p>
                Matching Skills: ${item.matching.length}
                &nbsp; | &nbsp;
                Missing Skills: ${item.missing.length}
            </p>

            <button onclick="viewDetails('${item.id}')">
                View Details
            </button>

            <button class="delete-btn"
                    onclick="deleteHistory('${item.id}')">
                Delete
            </button>

            <div id="details-${item.id}" class="history-details"
                 style="display:none">

                <h4>Matching Skills</h4>
                <p>${escapeHTML(item.matching.join(", ") || "None")}</p>

                <h4>Missing Skills</h4>
                <p>${escapeHTML(item.missing.join(", ") || "None")}</p>

                <h4>Additional Skills</h4>
                <p>${escapeHTML(item.additional.join(", ") || "None")}</p>

            </div>

        </div>
    `).join("");
}

// --View details-- //
function viewDetails(id) {
    const details = document.getElementById(`details-${id}`);

    details.style.display =
        details.style.display === "none" ? "block" : "none";
}

// --Delete history-- //
function deleteHistory(id) {
    if (!confirm("Delete this analysis?")) return;

    historyData = historyData.filter(item => String(item.id) !== String(id));

    localStorage.setItem("analysisHistory", JSON.stringify(historyData));

    loadRoles();
    displayHistory();
}

// --Events-- //
searchHistory.addEventListener("input", displayHistory);
filterRole.addEventListener("change", displayHistory);
sortHistory.addEventListener("change", displayHistory);

// --Initial load-- //
loadRoles();
displayHistory();