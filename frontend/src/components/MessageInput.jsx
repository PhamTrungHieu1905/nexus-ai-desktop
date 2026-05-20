import { useState } from "react";

function MessageInput({ onSend, loading }) {

    const [message, setMessage] = useState("");

    function handleSubmit() {
        if (!message.trim() || loading) return;

        onSend(message);
        setMessage("");
    }

    return (
        <div style={styles.container}>

            <textarea

                style={styles.textarea}

                value={message}

                placeholder="Nhập tin nhắn..."

                onChange={(e) => setMessage(e.target.value)}

                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit();
                    }
                }}

            />

            <button
                style={{
                    ...styles.button,
                    opacity: loading ? 0.6 : 1,
                    cursor: loading ? "not-allowed" : "pointer"
                }}
                onClick={handleSubmit}
                disabled={loading}
            >
                {loading ? "Đang gửi..." : "Gửi"}
            </button>

        </div>
    );
}

const styles = {

    container: {
        display: "flex",
        gap: "10px",
        padding: "20px",
        borderTop: "1px solid #1e293b",
        background: "rgba(15,23,42,0.6)"
    },

    textarea: {
        flex: 1,
        height: "60px",
        borderRadius: "10px",
        padding: "10px",
        background: "#0f172a",
        color: "white",
        border: "1px solid #1e293b",
        outline: "none",
        resize: "none"
    },

    button: {
        width: "120px",
        border: "none",
        borderRadius: "10px",
        backgroundColor: "#2563eb",
        color: "white",
        fontWeight: "bold",
        transition: "0.2s"
    }
};

export default MessageInput;