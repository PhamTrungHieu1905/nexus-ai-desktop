const fs = require("fs");
const path = require("path");

const memoryPath = path.join(__dirname, "../memory.json");

// =========================
// DEFAULT MEMORY
// =========================
const defaultMemory = {
    user_name: "",
    recruiter_name: "",
    company: "",
    interests: [],
    notes: []
};

// =========================
// LOAD MEMORY
// =========================
function loadMemory() {
    try {
        if (!fs.existsSync(memoryPath)) {
            saveMemory(defaultMemory);
            return defaultMemory;
        }

        const data = fs.readFileSync(memoryPath, "utf-8");

        const parsed = JSON.parse(data);

        return {
            ...defaultMemory,
            ...parsed
        };

    } catch (error) {
        console.log("LOAD MEMORY ERROR:", error.message);
        return defaultMemory;
    }
}

// =========================
// SAVE MEMORY
// =========================
function saveMemory(memory) {
    try {
        const data = {
            ...defaultMemory,
            ...memory
        };

        fs.writeFileSync(
            memoryPath,
            JSON.stringify(data, null, 4),
            "utf-8"
        );

    } catch (error) {
        console.log("SAVE MEMORY ERROR:", error.message);
    }
}

module.exports = {
    loadMemory,
    saveMemory
};