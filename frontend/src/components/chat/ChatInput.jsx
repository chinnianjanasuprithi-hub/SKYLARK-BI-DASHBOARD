import { Send } from "lucide-react";
import { useState } from "react";

function ChatInput({ onSend }) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="flex gap-3 border-t border-slate-800 p-4">
      <input
        className="flex-1 bg-slate-800 rounded-xl px-5 py-3 outline-none text-white"
        placeholder="Ask about your business..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
      />

      <button
        onClick={handleSend}
        className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl"
      >
        <Send />
      </button>
    </div>
  );
}

export default ChatInput;