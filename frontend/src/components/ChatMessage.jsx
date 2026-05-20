import { useState } from "react";
import { chatMessageStyles } from "../styles/chatMessageStyles";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function ChatMessage({ chat }) {
    const [copied, setCopied] = useState(false);

    function copyCode(code) {
        navigator.clipboard.writeText(code);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 1200);
    }

    return (
        <div
            style={
                chat.role === "user"
                    ? chatMessageStyles.userWrapper
                    : chatMessageStyles.aiWrapper
            }
        >

            {/* AVATAR */}
            <div style={chatMessageStyles.avatar}>
                {chat.role === "user" ? "U" : "AI"}
            </div>

            {/* MESSAGE */}
            <div
                style={
                    chat.role === "user"
                        ? chatMessageStyles.userMessage
                        : chatMessageStyles.aiMessage
                }
            >

                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        code({ inline, className, children }) {

                            const match = /language-(\w+)/.exec(className || "");

                            const codeString = String(children).replace(/\n$/, "");

                            // =========================
                            // CODE BLOCK (NO INLINE)
                            // =========================
                            if (!inline && match) {
                                return (
                                    <div style={{ position: "relative" }}>

                                        <button
                                            style={chatMessageStyles.copyButton}
                                            onClick={() => copyCode(codeString)}
                                        >
                                            {copied ? "Copied!" : "Copy"}
                                        </button>

                                        <SyntaxHighlighter
                                            style={oneDark}
                                            language={match[1]}
                                            PreTag="div"
                                        >
                                            {codeString}
                                        </SyntaxHighlighter>

                                    </div>
                                );
                            }

                            // =========================
                            // INLINE CODE
                            // =========================
                            return (
                                <code className={className}>
                                    {children}
                                </code>
                            );
                        }
                    }}
                >
                    {chat.text}
                </ReactMarkdown>

                {/* TIME */}
                <div style={chatMessageStyles.timeText}>
                    {chat.time}
                </div>

            </div>
        </div>
    );
}

export default ChatMessage;