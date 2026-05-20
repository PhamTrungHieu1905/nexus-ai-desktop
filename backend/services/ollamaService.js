const axios = require("axios");
const { loadMemory, saveMemory } = require("./memoryService");

const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";

// =========================
// NORMALIZE TEXT
// =========================
function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// =========================
// SYSTEM PROMPT BUILDER
// =========================
function buildSystemPrompt(memory) {
    return `
Ban la Nexus AI - tro ly thong minh.

THONG TIN DA GHI NHO:
- Ten nguoi dung: ${memory.user_name || "Chua co"}
- Recruiter: ${memory.recruiter_name || "Chua co"}
- Cong ty: ${memory.company || "Chua co"}

QUY TAC:
- Tra loi tieng Viet tu nhien
- Ngan gon (1-3 cau)
- Khong lan man
- Khong tu gioi thieu lai

KIEN THUC:
- Viet Nam hinh chu S
- Ha Noi la thu do Viet Nam
- Tokyo la thu do Nhat Ban

CODE:
- Neu co code → dung markdown
`;
}

// =========================
// HANDLE MEMORY COMMANDS
// =========================
function handleMemory(message, memory) {
    const lower = normalizeText(message);

    // SAVE NAME
    if (lower.startsWith("toi ten la")) {
        const name = message.slice(11).trim();
        if (!name) return null;

        memory.user_name = name;
        saveMemory(memory);

        return `Da ghi nho ten cua ban la ${name}.`;
    }

    // SAVE RECRUITER
    if (lower.startsWith("nguoi tuyen dung cua toi la")) {
        const recruiter = message.replace(/nguoi tuyen dung cua toi la/i, "").trim();
        if (!recruiter) return null;

        memory.recruiter_name = recruiter;
        saveMemory(memory);

        return `Da ghi nho recruiter cua ban la ${recruiter}.`;
    }

    // SAVE COMPANY
    if (lower.startsWith("cong ty cua toi la")) {
        const company = message.replace(/cong ty cua toi la/i, "").trim();
        if (!company) return null;

        memory.company = company;
        saveMemory(memory);

        return `Da ghi nho cong ty cua ban la ${company}.`;
    }

    return null;
}

// =========================
// DIRECT MEMORY QUESTIONS
// =========================
function handleDirectMemory(message, memory) {
    const lower = normalizeText(message);

    if (lower.includes("toi ten gi")) {
        return `Ban ten la ${memory.user_name || "chua co"}.`;
    }

    if (lower.includes("nguoi tuyen dung cua toi la ai")) {
        return `Nguoi tuyen dung cua ban la ${memory.recruiter_name || "chua co"}.`;
    }

    if (lower.includes("cong ty cua toi la gi")) {
        return `Cong ty cua ban la ${memory.company || "chua co"}.`;
    }

    return null;
}

// =========================
// MAIN FUNCTION
// =========================
async function askOllama(message, history = []) {
    try {
        const memory = loadMemory();

        // 1. HANDLE MEMORY SAVE
        const memorySave = handleMemory(message, memory);
        if (memorySave) return memorySave;

        // 2. HANDLE DIRECT MEMORY QUERY
        const direct = handleDirectMemory(message, memory);
        if (direct) return direct;

        // 3. BUILD HISTORY
        const historyText = history
            .map(item =>
                item.role === "user"
                    ? `User: ${item.text}`
                    : `AI: ${item.text}`
            )
            .join("\n");

        // 4. SYSTEM PROMPT
        const systemPrompt = buildSystemPrompt(memory);

        const finalPrompt = `
${systemPrompt}

LICH SU:
${historyText}

TIN NHAN MOI:
${message}
`;

        // 5. CALL OLLAMA
        const response = await axios({
            method: "post",
            url: OLLAMA_URL,
            data: {
                model: "qwen2.5:3b",
                prompt: finalPrompt,
                stream: true
            },
            responseType: "stream"
        });

        return response.data;

    } catch (error) {
        console.log("OLLAMA ERROR:", error.message);

        return {
            error: true,
            message: "AI local tam thoi khong hoat dong"
        };
    }
}

module.exports = { askOllama };