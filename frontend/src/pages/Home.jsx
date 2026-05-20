import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import MessageInput from "../components/MessageInput";

import { getMemory } from "../services/aiService";
import { useChat } from "../hooks/useChat";

import { homeStyles } from "../styles/homeStyles";

function Home() {
    const [memory, setMemory] = useState(null);

    const {
        loading,
        chatHistory,
        sendMessage,
        createNewChat,
        allChats,
        deleteChat,
        renameChat,
        currentChatId,
        setCurrentChatId,
        chatEndRef
    } = useChat();

    // =========================
    // LOAD MEMORY
    // =========================
    useEffect(() => {
        (async () => {
            try {
                const data = await getMemory();
                setMemory(data);
            } catch (error) {
                console.log("Load memory error:", error.message);
            }
        })();
    }, []);

    return (
        <div style={homeStyles.container}>

            {/* SIDEBAR */}
            <Sidebar
                deleteChat={deleteChat}
                renameChat={renameChat}
                memory={memory}
                onNewChat={createNewChat}
                allChats={allChats}
                currentChatId={currentChatId}
                setCurrentChatId={setCurrentChatId}
            />

            {/* MAIN */}
            <div style={homeStyles.mainContent}>

                {/* HEADER */}
                <div style={homeStyles.header}>
                    <h1 style={homeStyles.headerTitle}>
                        Nexus Personal Hub
                    </h1>

                    <p style={homeStyles.headerSub}>
                        Local AI Assistant • Ollama • Qwen
                    </p>
                </div>

                {/* CHAT */}
                <ChatBox
                    chatHistory={chatHistory}
                    loading={loading}
                    chatEndRef={chatEndRef}
                />

                {/* INPUT */}
                <MessageInput
                    onSend={sendMessage}
                    loading={loading}
                />

            </div>

        </div>
    );
}

export default Home;