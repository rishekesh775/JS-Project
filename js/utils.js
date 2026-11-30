// Utility Functions

const Utils = {
    formatDate(date) {
        return new Date(date).toLocaleDateString("en-IN");
    },

    formatText(text) {
        return String(text || "").trim();
    },

    generateId() {
        return Date.now().toString(36) +
            Math.random().toString(36).substring(2);
    },

    showMessage(message, type = "info") {
        console.log(`[${type.toUpperCase()}] ${message}`);
    },

    capitalize(text) {
        return String(text || "")
            .charAt(0).toUpperCase() +
            String(text || "").slice(1);
    },

    isEmpty(value) {
        return value === null ||
            value === undefined ||
            String(value).trim() === "";
    }
};

if (typeof module !== "undefined") {
    module.exports = Utils;
}

export const {
    formatDate, generateId
}=Utils;
