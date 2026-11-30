const REMOTIVE_API_URL = "https://remotive.com/api/remote-jobs";

// Fetch remote jobs from Remotive API
export async function getRemotiveJobs(searchText = "") {
    try {
        const url = new URL(REMOTIVE_API_URL);

        // Search keyword
        if (searchText.trim()) {
            url.searchParams.set("search", searchText.trim());
        }

        // Limit results
        url.searchParams.set("limit", "20");

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        // Return jobs array
        return Array.isArray(data.jobs) ? data.jobs : [];

    } catch (error) {
        console.error("Remotive API Error:", error);
        throw error;
    }
}