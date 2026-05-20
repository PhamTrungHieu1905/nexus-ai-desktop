export const chatMessageStyles = {

    // =========================
    // WRAPPERS
    // =========================
    userWrapper: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
        marginBottom: "12px"
    },

    aiWrapper: {
        display: "flex",
        gap: "10px",
        marginBottom: "12px"
    },

    // =========================
    // AVATAR
    // =========================
    avatar: {
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#334155",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        flexShrink: 0,
        color: "#fff"
    },

    // =========================
    // MESSAGE BUBBLES
    // =========================
    userMessage: {
        background: "linear-gradient(135deg, #2563eb, #3b82f6)",
        padding: "14px 16px",
        borderRadius: "18px",
        maxWidth: "75%",
        lineHeight: "1.6",
        color: "white",
        boxShadow: "0 4px 20px rgba(37,99,235,0.25)",
        wordBreak: "break-word",
        position: "relative"
    },

    aiMessage: {
        background: "rgba(30, 41, 59, 0.85)",
        backdropFilter: "blur(10px)",
        padding: "14px 16px",
        borderRadius: "18px",
        maxWidth: "75%",
        lineHeight: "1.6",
        border: "1px solid rgba(255,255,255,0.05)",
        color: "#e5e7eb",
        wordBreak: "break-word",
        position: "relative"
    },

    // =========================
    // META TEXT
    // =========================
    timeText: {
        fontSize: "11px",
        opacity: 0.6,
        marginTop: "6px",
        textAlign: "right"
    },

    // =========================
    // COPY BUTTON
    // =========================
    copyButton: {
        position: "absolute",
        top: "8px",
        right: "8px",
        background: "#2563eb",
        color: "white",
        border: "none",
        padding: "5px 8px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "11px",
        transition: "0.2s",
        opacity: 0.8
    }
};