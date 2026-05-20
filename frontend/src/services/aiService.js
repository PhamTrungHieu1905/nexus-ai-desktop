const API_URL = "http://localhost:5000/api/ai";

// =========================
// SEND MESSAGE TO AI (STREAM)
// =========================
export async function sendMessageToAI(message, history, onChunk) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                history
            })
        });

        if (!response.ok) {
            throw new Error("API Error");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        let fullText = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });

            fullText += chunk;

            let displayText = fullText;

            // =========================
            // TRY PARSE JSON RESPONSE
            // =========================
            try {
                const parsed = JSON.parse(fullText);

                if (parsed.reply) {
                    displayText = parsed.reply;
                }
            } catch (error) {
    console.log(error);
}

            if (onChunk) {
                onChunk(displayText);
            }
        }

        return fullText;

    } catch (error) {
        console.log("AI SERVICE ERROR:", error.message);

        return "AI tam thoi khong hoat dong";
    }
}

// =========================
// GET MEMORY
// =========================
export async function getMemory() {
    try {
        const response = await fetch("http://localhost:5000/memory");

        if (!response.ok) {
            throw new Error("Memory API error");
        }

        return await response.json();

    } catch (error) {
        console.log("MEMORY ERROR:", error.message);

        return {
            user_name: "",
            recruiter_name: "",
            company: "",
            interests: [],
            notes: []
        };
    }
}