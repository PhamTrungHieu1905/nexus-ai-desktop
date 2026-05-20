import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

function ChatBox({ chatHistory, loading, chatEndRef }) {
    return (
        <div style={styles.chatBox}>

            {chatHistory.map((chat) => (
                <ChatMessage
                    key={chat.id}
                    chat={chat}
                />
            ))}

            {loading && <TypingIndicator />}

            {/* AUTO SCROLL TARGET */}
            <div ref={chatEndRef} />
        </div>
    );
}

export default ChatBox;

// =========================
// STYLES
// =========================
const styles = {
    chatBox: {
        flex: 1,
        overflowY: "auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",

        // smooth UX giống ChatGPT
        scrollBehavior: "smooth"
    }
};