import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [...prev, { text: userText, sender: "user" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4002/bot/v1/message",
        { text: userText }
      );

      setMessages((prev) => [
        ...prev,
        { text: res.data.botMessage, sender: "bot" },
      ]);
    } catch (error) {
      console.error("API error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Server error. Try again.", sender: "bot" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-white">
      {/* Header */}
      <header className="fixed top-0 w-full border-b border-gray-800 bg-[#0d0d0d] z-10">
        <div className="flex justify-between items-center px-6 py-4">
          <h1 className="text-lg font-bold">Chat-Page</h1>
          <FaUserCircle size={30} />
        </div>
      </header>

      {/* Chat */}
      <main className="flex-1 overflow-y-auto pt-20 pb-24 px-4">
        <div className="max-w-4xl mx-auto flex flex-col space-y-3">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 text-lg">
              Hi, I'm <span className="text-blue-500">Chat-Page</span>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`px-4 py-2 rounded-xl max-w-[75%] ${
                msg.sender === "user"
                  ? "bg-blue-600 self-end"
                  : "bg-gray-800 self-start"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="bg-gray-700 px-4 py-2 rounded-xl self-start">
              Bot is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input */}
      <footer className="fixed bottom-0 w-full border-t border-gray-800 bg-[#0d0d0d]">
        <div className="max-w-4xl mx-auto flex gap-2 px-4 py-3">
          <input
            className="flex-1 bg-gray-900 rounded-full px-4 py-2 outline-none"
            placeholder="Ask Chat-Page..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 px-4 py-2 rounded-full"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}

export default Bot;
