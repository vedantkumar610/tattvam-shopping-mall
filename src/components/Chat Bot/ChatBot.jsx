// ChatBot.jsx
import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [position, setPosition] = useState(null);
  const modalRef = useRef(null);

  // toggle open/close and clear history on close
  const toggleChat = () => {
    if (isOpen) {
      setMessages([]);
    } else {
      setMessages([{ sender: "bot", text: "Hi 👋, how can I help you today?" }]);
    }
    setIsOpen(!isOpen);
  };

  // Send message to API
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((m) => [...m, userMessage]);
    const question = input;
    setInput("");

    // show typing
    setMessages((m) => [...m, { sender: "bot", text: "🤔 Thinking..." }]);

    try {
      const response = await fetch("https://tattvam-backend-1.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });

      const data = await response.json();

      setMessages((m) => [
        ...m.filter((msg) => msg.text !== "🤔 Thinking..."),
        { sender: "bot", text: data.reply || "⚠️ No response from bot" },
      ]);
    } catch (error) {
      console.error("Chat API Error:", error);
      setMessages((m) => [
        ...m.filter((msg) => msg.text !== "🤔 Thinking..."),
        { sender: "bot", text: "❌ Sorry, I couldn't connect to the chat server." },
      ]);
    }
  };

  // --- Drag handlers (mouse + touch) ---
  const startDrag = (clientX, clientY) => {
    const rect = modalRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition((pos) => pos ?? { x: rect.left, y: rect.top });
    dragStartRef.current = { x: clientX - rect.left, y: clientY - rect.top };
    setIsDragging(true);
    document.body.style.userSelect = "none";
  };

  const onPointerMove = (clientX, clientY) => {
    if (!isDragging) return;
    const newLeft = clientX - dragStartRef.current.x;
    const newTop = clientY - dragStartRef.current.y;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const modalRect = modalRef.current?.getBoundingClientRect();
    const w = modalRect?.width ?? 320;
    const h = modalRect?.height ?? 480;

    const clampedX = Math.min(Math.max(newLeft, 8), vw - w - 8);
    const clampedY = Math.min(Math.max(newTop, 8), vh - h - 8);

    setPosition({ x: clampedX, y: clampedY });
  };

  useEffect(() => {
    const onMouseMove = (e) => onPointerMove(e.clientX, e.clientY);
    const onMouseUp = () => {
      if (!isDragging) return;
      setIsDragging(false);
      document.body.style.userSelect = "";
    };

    const onTouchMove = (e) => {
      const t = e.touches[0];
      onPointerMove(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      if (!isDragging) return;
      setIsDragging(false);
      document.body.style.userSelect = "";
    };

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isDragging]);

  const handleMouseDownHeader = (e) => {
    e.preventDefault();
    startDrag(e.clientX, e.clientY);
  };
  const handleTouchStartHeader = (e) => {
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  };

  const modalStyle = position
    ? { position: "fixed", left: `${position.x}px`, top: `${position.y}px`, width: 320, zIndex: 9999 }
    : { position: "fixed", right: 24, bottom: 80, width: 320, zIndex: 9999 };

  return (
    <>
      {/* Sticky Chatbot Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition"
          aria-label="Open chat"
        >
          {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>

      {/* Chat Modal */}
      {isOpen && (
        <div
          ref={modalRef}
          style={modalStyle}
          className="rounded-xl shadow-xl border border-gray-200 flex flex-col"
        >
          {/* Header (drag handle) */}
          <div
            onMouseDown={handleMouseDownHeader}
            onTouchStart={handleTouchStartHeader}
            className={`flex items-center justify-between px-3 py-2 rounded-t-xl ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{
              background: "rgba(16,185,129,0.95)",
              color: "white",
              WebkitUserSelect: "none",
            }}
            aria-label="Drag chat"
          >
            <div className="font-semibold text-sm">Chat Support</div>
            <button
              onClick={toggleChat}
              className="p-1 rounded-md hover:bg-white/20 transition"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div
            className="flex-1 p-3 overflow-y-auto text-sm"
            style={{
              backgroundColor: "rgba(255,255,255,0.82)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              maxHeight: "360px",
            }}
          >
            {messages.length === 0 ? (
              <div className="text-center text-gray-500">No messages yet</div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} mb-2`}
                >
                  <div
                    className={`px-3 py-2 rounded-lg shadow ${
                      msg.sender === "user" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="flex items-center px-2 py-2 border-t" style={{ background: "rgba(255,255,255,0.9)" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
