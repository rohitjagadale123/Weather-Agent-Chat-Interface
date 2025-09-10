import React from "react";
import type { ChatMessageProps } from "../interfaces/chatMessageInterface";

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === "user";
  const alignment = isUser ? "justify-end" : "justify-start";
  const bgColor = isUser ? "bg-[#F5F5F5] text-black" : "bg-white text-black";

  return (
    <div className={`flex ${alignment} mb-4 animate-fade-in`}>
      <div
        className={`max-w-[80%] p-3 rounded-lg  ${
          isUser ? "shadow" : "none"
        }   ${bgColor} text-black flex items-center`}
      >
        <div>
          <p className={`text-[16px] font-[400] `}>{message.content}</p>
          <span
            className={`text-xs  "text-gray-500"
          block mt-1`}
          >
            {message.timestamp.toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
