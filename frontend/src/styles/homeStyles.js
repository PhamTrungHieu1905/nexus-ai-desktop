export const homeStyles = {

    // =========================
    // MAIN WRAPPER
    // =========================
    container: {
        background: "linear-gradient(to bottom right, #020617, #0f172a, #111827)",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        overflow: "hidden"
    },

    // =========================
    // RIGHT CONTENT AREA
    // =========================
    mainContent: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100vh"
    },

    // =========================
    // HEADER
    // =========================
    header: {
        padding: "18px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(10px)",
        background: "rgba(15, 23, 42, 0.6)"
    },

    headerTitle: {
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "4px",
        letterSpacing: "0.5px"
    },

    headerSub: {
        opacity: 0.7,
        fontSize: "14px"
    }
};