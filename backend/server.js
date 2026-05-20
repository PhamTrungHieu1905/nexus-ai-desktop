const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { askOllama } = require("./services/ollamaService");
const { loadMemory } = require("./services/memoryService");

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// HOME
// =========================
app.get("/", (req, res) => {
    res.json({
        status: "ONLINE",
        project: process.env.APP_NAME || "Nexus Personal Hub",
        author: "Pham Trung Hieu",
        backend: "Node.js + Express",
        ai: "Ollama Local AI",
        model: "Qwen 2.5 3B",
        realtime: "Streaming Ready"
    });
});

// =========================
// MEMORY
// =========================
app.get("/memory", (req, res) => {
    res.json(loadMemory());
});

// =========================
// HEALTH CHECK
// =========================
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is running",
        ai_server: "Ollama"
    });
});

// =========================
// AI CHAT
// =========================
app.post("/api/ai", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                error: "Message is required"
            });
        }

        const aiReply = await askOllama(message, history);

        // =========================
        // NON-STREAM RESPONSE
        // =========================
        if (typeof aiReply === "string") {
            return res.json({
                success: true,
                reply: aiReply
            });
        }

        // =========================
        // STREAM RESPONSE (OLLAMA)
        // =========================
        let fullReply = "";

        aiReply.on("data", (chunk) => {
            const lines = chunk.toString().split("\n");

            for (const line of lines) {
                if (!line.trim()) continue;

                try {
                    const parsed = JSON.parse(line);

                    if (parsed.response) {
                        fullReply += parsed.response;
                    }
                } catch (e) {}
            }
        });

        aiReply.on("end", () => {
            return res.json({
                success: true,
                reply: fullReply
            });
        });

    } catch (error) {
        console.log("API ERROR:", error.message);

        return res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
});

// =========================
// START SERVER
// =========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("=================================");
    console.log("NEXUS PERSONAL HUB BACKEND");
    console.log("Status   : ONLINE");
    console.log("AI Engine: OLLAMA");
    console.log("Model    : QWEN 2.5 3B");
    console.log("PORT     :", PORT);
    console.log("URL      : http://localhost:" + PORT);
    console.log("=================================");
});