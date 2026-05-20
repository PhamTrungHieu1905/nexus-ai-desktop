function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

// =========================
// USER MESSAGE
// =========================
export function createUserMessage(text) {
    return {
        id: generateId(),
        role: "user",
        text,
        time: new Date().toLocaleTimeString()
    };
}

// =========================
// AI MESSAGE
// =========================
export function createAIMessage() {
    return {
        id: generateId(),
        role: "ai",
        text: "",
        time: new Date().toLocaleTimeString()
    };
}

// =========================
// NEW CHAT
// =========================
export function createNewChatObject() {

    const firstMessageId = generateId();

    return {
        id: generateId(),
        title: "New Chat",
        messages: [
            {
                id: firstMessageId,
                role: "ai",
                text: "Xin chào, tôi là Nexus AI",
                time: new Date().toLocaleTimeString()
            }
        ]
    };
}

// =========================
// CHAT TITLE
// =========================
export function generateChatTitle(text) {

    if (!text) return "New Chat";

    return text.length > 25
        ? text.slice(0, 25) + "..."
        : text;
}