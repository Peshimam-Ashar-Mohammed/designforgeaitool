import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export default function ChatInterface({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-interface">
      {messages.length === 0 && !loading && (
        <div className="chat-empty">
          <span className="chat-empty-icon">/</span>
          <p>No messages yet — start a conversation above.</p>
        </div>
      )}
      {messages.map((msg, i) => (
        <div key={i} className={`chat-bubble ${msg.role} fade-in`}>
          <div className="bubble-label">
            {msg.role === "user" ? "You" : "DesignForge AI"}
          </div>
          <div className="bubble-content">
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </div>
        </div>
      ))}
      {loading && (
        <div className="chat-bubble ai fade-in">
          <div className="bubble-label">DesignForge AI</div>
          <div className="bubble-content loading-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
