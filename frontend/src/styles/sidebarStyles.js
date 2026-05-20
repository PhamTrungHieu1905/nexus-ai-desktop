export const sidebarStyles = {

    // =========================
    // SIDEBAR WRAPPER
    // =========================
    sidebar: {
        width: "260px",
        backgroundColor: "rgba(15, 23, 42, 0.96)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        height: "100vh",
        boxSizing: "border-box"
    },

    // =========================
    // TITLE
    // =========================
    sidebarTitle: {
        fontSize: "22px",
        fontWeight: "bold",
        marginBottom: "6px"
    },

    // =========================
    // NEW CHAT BUTTON
    // =========================
    newChatButton: {
        background: "linear-gradient(135deg, #2563eb, #3b82f6)",
        border: "none",
        color: "white",
        padding: "10px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.2s"
    },

    // =========================
    // SEARCH
    // =========================
    searchInput: {
        width: "100%",
        padding: "10px",
        borderRadius: "10px",
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.05)",
        color: "white",
        outline: "none",
        marginTop: "10px"
    },

    // =========================
    // CHAT LIST
    // =========================
    chatList: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        marginTop: "10px",
        overflowY: "auto",
        flex: 1
    },

    chatItem: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        borderRadius: "10px",
        background: "rgba(255,255,255,0.05)",
        cursor: "pointer",
        transition: "0.2s",
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis"
    },

    activeChatItem: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        borderRadius: "10px",
        background: "linear-gradient(135deg, #2563eb, #3b82f6)",
        cursor: "pointer",
        fontWeight: "bold",
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis"
    },

    // =========================
    // BUTTONS
    // =========================
    deleteButton: {
        background: "transparent",
        border: "none",
        color: "#94a3b8",
        cursor: "pointer",
        fontSize: "16px",
        marginLeft: "8px",
        opacity: 0.7,
        transition: "0.2s"
    },

    renameInput: {
        width: "100%",
        background: "transparent",
        border: "1px solid #3b82f6",
        color: "white",
        borderRadius: "6px",
        padding: "4px 8px",
        outline: "none"
    },

    // =========================
    // MEMORY BOX
    // =========================
    memoryBox: {
        marginTop: "15px",
        padding: "12px",
        borderRadius: "12px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.05)",
        lineHeight: "1.6"
    },

    memoryTitle: {
        marginBottom: "8px",
        fontSize: "16px",
        fontWeight: "bold"
    }
};