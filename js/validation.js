// Form Validation Functions

const Validation = {

    isRequired(value) {
        return value !== null &&
            value !== undefined &&
            String(value).trim() !== "";
    },

    isValidEmail(email) {
        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(String(email || "").trim());
    },

    isValidPhone(phone) {
        const pattern = /^[0-9+\-\s()]{7,15}$/;

        return pattern.test(String(phone || "").trim());
    },

    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },

    validateResume(resume) {
        const errors = [];

        if (!this.isRequired(resume.name)) {
            errors.push("Name is required");
        }

        if (!this.isValidEmail(resume.email)) {
            errors.push("Valid email is required");
        }

        if (!this.isRequired(resume.skills)) {
            errors.push("Skills are required");
        }

        return {
            valid: errors.length === 0,
            errors
        };
    },

    validateJob(job) {
        const errors = [];

        if (!this.isRequired(job.title)) {
            errors.push("Job title is required");
        }

        if (!this.isRequired(job.company)) {
            errors.push("Company name is required");
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }
};

if (typeof module !== "undefined") {
    module.exports = Validation;
}

export const {
    isValidEmail, isValidPhone
}=Validation;