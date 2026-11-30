 // Get latest saved analysis 
const history = JSON.parse(localStorage.getItem("analysisHistory")) || [];

const suggestionList = document.getElementById("suggestionList");

// Learning suggestions //
const learningData = {
    "react": "Learn React components, props, state and hooks.",
    "bootstrap": "Learn Bootstrap grid, buttons and responsive layouts.",
    "rest api": "Practise API requests using Fetch and JSON.",
    "git": "Learn Git commits, branches and GitHub basics.",
    "python": "Practise Python functions, loops and data structures.",
    "javascript": "Practise DOM manipulation, events and async JavaScript.",
    "html": "Learn semantic HTML and accessible forms.",
    "css": "Practise Flexbox, Grid and responsive design.",
    "mysql": "Learn SQL queries, joins and database basics.",
    "node.js": "Learn Node.js fundamentals and server-side JavaScript."
};

// Load progress //
let progress = JSON.parse(localStorage.getItem("skillProgress")) || {};

// Display suggestions for latest analysis
if (history.length > 0) {
    displaySuggestions(history[0].missing || []);
}

// --Display suggestions-- //
function displaySuggestions(missingSkills) {
    if (missingSkills.length === 0) {
        suggestionList.innerHTML = `
            <p>Great! No missing skills in your latest saved analysis.</p>
        `;
        return;
    }

    suggestionList.innerHTML = missingSkills.map(skill => {
        const key = skill.toLowerCase();
        const suggestion = learningData[key] ||
            `Search for beginner tutorials and practise ${skill}.`;

        const status = progress[key] || "Not Started";

        return `
            <div class="suggestion-card">
                <h3>${escapeHTML(skill)}</h3>
                <p>${escapeHTML(suggestion)}</p>

                <label>Learning Status:</label>

                <select class="learning-status" data-skill="${escapeHTML(key)}">
                    <option value="Not Started" ${status === "Not Started" ? "selected" : ""}>
                        Not Started
                    </option>

                    <option value="Learning" ${status === "Learning" ? "selected" : ""}>
                        Learning
                    </option>

                    <option value="Completed" ${status === "Completed" ? "selected" : ""}>
                        Completed
                    </option>
                </select>
            </div>
        `;
    }).join("");
}

// --Handle status changes using event delegation--  //
suggestionList.addEventListener("change", function(event) {
    if (!event.target.matches(".learning-status")) return;

    const skill = event.target.dataset.skill;
    const status = event.target.value;

    progress[skill] = status;

    localStorage.setItem("skillProgress", JSON.stringify(progress));

    alert("Learning progress updated!");
});

// --Protect HTML output--//
function escapeHTML(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}