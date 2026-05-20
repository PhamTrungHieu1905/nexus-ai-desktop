import {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    sendMessageToAI
} from "../services/aiService";

import {
    createAIMessage,
    createNewChatObject,
    createUserMessage,
    generateChatTitle
} from"../../helpers/chatHelpers";

// =========================
// useChat Hook
// =========================

export function useChat() {

    const [loading, setLoading] = useState(false);

    // =========================
    // ALL CHATS
    // =========================
    const [allChats, setAllChats] = useState(() => {

        const saved = localStorage.getItem("nexus_all_chats");

        if (saved) {
            return JSON.parse(saved);
        }

        return [createNewChatObject()];
    });

    // =========================
    // CURRENT CHAT ID (SAFE INIT)
    // =========================
    const [currentChatId, setCurrentChatId] = useState(() => {

        const savedId = localStorage.getItem("nexus_current_chat_id");

        if (savedId) return Number(savedId);

        const savedChats = localStorage.getItem("nexus_all_chats");

        if (savedChats) {
            const parsed = JSON.parse(savedChats);
            return parsed?.[0]?.id || null;
        }

        return null;
    });

    // =========================
    // CURRENT CHAT
    // =========================
    const currentChat = useMemo(() => {

        return allChats.find(
            (chat) => chat.id === currentChatId
        );

    }, [allChats, currentChatId]);

    // =========================
    // CHAT HISTORY (SAFE)
    // =========================
    const chatHistory = useMemo(() => {
        return currentChat?.messages ?? [];
    }, [currentChat]);

    // =========================
    // AUTO SCROLL
    // =========================
    const chatEndRef = useRef(null);

    useEffect(() => {

        chatEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [chatHistory, loading]);

    // =========================
    // SAVE LOCAL STORAGE
    // =========================
    useEffect(() => {
        localStorage.setItem(
            "nexus_all_chats",
            JSON.stringify(allChats)
        );
    }, [allChats]);

    useEffect(() => {
        if (currentChatId) {
            localStorage.setItem(
                "nexus_current_chat_id",
                currentChatId
            );
        }
    }, [currentChatId]);

    // =========================
    // CREATE NEW CHAT
    // =========================
    function createNewChat() {

        const newChat = createNewChatObject();

        setAllChats((prev) => [
            newChat,
            ...prev
        ]);

        setCurrentChatId(newChat.id);
    }

    // =========================
    // DELETE CHAT
    // =========================
    function deleteChat(chatId) {

        const filteredChats = allChats.filter(
            (chat) => chat.id !== chatId
        );

        // luôn giữ ít nhất 1 chat
        if (filteredChats.length === 0) {

            const newChat = createNewChatObject();

            setAllChats([newChat]);
            setCurrentChatId(newChat.id);

            return;
        }

        setAllChats(filteredChats);

        // nếu xóa chat hiện tại
        if (currentChatId === chatId) {
            setCurrentChatId(filteredChats[0].id);
        }
    }

    // =========================
    // RENAME CHAT
    // =========================
    function renameChat(chatId, newTitle) {

        setAllChats((prev) =>
            prev.map((chat) => {

                if (chat.id === chatId) {
                    return {
                        ...chat,
                        title: newTitle
                    };
                }

                return chat;
            })
        );
    }

    // =========================
    // SEND MESSAGE
    // =========================
    async function sendMessage(message) {

        if (loading) return;
        if (!message.trim()) return;

        setLoading(true);

        const userMessage = createUserMessage(message);
        const aiMessage = createAIMessage();

        // add messages
        setAllChats((prev) => {

            return prev.map((chat) => {

                if (chat.id === currentChatId) {

                    return {
                        ...chat,
                        messages: [
                            ...chat.messages,
                            userMessage,
                            aiMessage
                        ]
                    };
                }

                return chat;
            });
        });

        // history
        const updatedHistory = [
            ...chatHistory,
            userMessage
        ];

        // stream AI
        await sendMessageToAI(
            message,
            updatedHistory,
            (streamText) => {

                setAllChats((prev) => {

                    return prev.map((chat) => {

                        if (chat.id === currentChatId) {

                            return {
                                ...chat,
                                messages: chat.messages.map((msg) => {

                                    if (msg.id === aiMessage.id) {
                                        return {
                                            ...msg,
                                            text: streamText
                                        };
                                    }

                                    return msg;
                                })
                            };
                        }

                        return chat;
                    });
                });

            }
        );

        // auto title
        setAllChats((prev) => {

            return prev.map((chat) => {

                if (
                    chat.id === currentChatId &&
                    chat.title === "New Chat"
                ) {
                    return {
                        ...chat,
                        title: generateChatTitle(message)
                    };
                }

                return chat;
            });

        });

        setLoading(false);
    }

    // =========================
    // RETURN
    // =========================
    return {

        loading,
        allChats,
        currentChatId,
        setCurrentChatId,
        currentChat,
        chatHistory,
        sendMessage,
        createNewChat,
        deleteChat,
        renameChat,
        chatEndRef
    };
}