import { useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Welcome! Ask me anything about your Work Orders, Deals, Revenue or Pipeline.",
    },
  ]);

  const sendMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
      },
      {
        sender: "ai",
        text: "This is a temporary AI response. In the next phase, this will come from the backend.",
      },
    ]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl h-[550px] flex flex-col">

      <div className="flex-1 overflow-y-auto p-6">
        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            sender={msg.sender}
            text={msg.text}
          />
        ))}
      </div>

      <ChatInput onSend={sendMessage} />

    </div>
  );
}

export default ChatWindow;