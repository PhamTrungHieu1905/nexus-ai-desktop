import { sidebarStyles } from "../styles/sidebarStyles";
import { useMemo, useState } from "react";

function Sidebar({

    memory,
    onNewChat,
    allChats,
    currentChatId,
    setCurrentChatId,
    deleteChat,
    renameChat

}) {

    const [editingChatId, setEditingChatId] = useState(null);
    const [editValue, setEditValue] = useState("");
    const [searchText, setSearchText] = useState("");

    // =========================
    // FILTER CHAT (OPTIMIZED)
    // =========================
    const filteredChats = useMemo(() => {

        return allChats.filter((chat) =>
            chat.title
                .toLowerCase()
                .includes(searchText.toLowerCase())
        );

    }, [allChats, searchText]);

    return (
        <div style={sidebarStyles.sidebar}>

            {/* TITLE */}
            <h2 style={sidebarStyles.sidebarTitle}>
                Nexus AI
            </h2>

            {/* NEW CHAT */}
            <button
                style={sidebarStyles.newChatButton}
                onClick={onNewChat}
            >
                + New Chat
            </button>

            {/* SEARCH */}
            <input
                placeholder="Search chats..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={sidebarStyles.searchInput}
            />

            {/* CHAT LIST */}
            <div style={sidebarStyles.chatList}>

                {filteredChats.map((chat) => (
                    <div
                        key={chat.id}
                        style={
                            currentChatId === chat.id
                                ? sidebarStyles.activeChatItem
                                : sidebarStyles.chatItem
                        }
                    >

                        {/* TITLE AREA */}
                        <div
                            style={{
                                flex: 1,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                cursor: "pointer"
                            }}
                            onClick={() => setCurrentChatId(chat.id)}
                        >

                            {editingChatId === chat.id ? (
                                <input

                                    value={editValue}
                                    autoFocus

                                    onChange={(e) =>
                                        setEditValue(e.target.value)
                                    }

                                    onBlur={() => {
                                        renameChat(
                                            chat.id,
                                            editValue || "New Chat"
                                        );
                                        setEditingChatId(null);
                                    }}

                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            renameChat(
                                                chat.id,
                                                editValue || "New Chat"
                                            );
                                            setEditingChatId(null);
                                        }
                                    }}

                                    style={sidebarStyles.renameInput}
                                />
                            ) : (
                                <div
                                    onDoubleClick={() => {
                                        setEditingChatId(chat.id);
                                        setEditValue(chat.title);
                                    }}
                                >
                                    {chat.title}
                                </div>
                            )}

                        </div>

                        {/* DELETE BUTTON */}
                        <button
                            style={sidebarStyles.deleteButton}
                            onClick={() => deleteChat(chat.id)}
                        >
                            ×
                        </button>

                    </div>
                ))}

            </div>

            {/* MEMORY */}
            {memory && (
                <div style={sidebarStyles.memoryBox}>

                    <h3 style={sidebarStyles.memoryTitle}>
                        Saved Memory
                    </h3>

                    <p>User: {memory.user_name}</p>
                    <p>Recruiter: {memory.recruiter_name}</p>
                    <p>Company: {memory.company}</p>

                </div>
            )}

        </div>
    );
}

export default Sidebar;