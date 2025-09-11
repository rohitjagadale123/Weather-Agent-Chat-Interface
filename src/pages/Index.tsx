import React, { useState, useRef, useEffect, useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import type { Message } from "../interfaces/weatherAgentServiceInterface";
import ChatMessage from "../components/ChatMessage";
import { useChat } from "../hooks/useChat";
import { Icons } from "../assets/icons";
import { THREAD_ID } from "../utils/Constant";

const Home: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  const { sendMessage, isLoading, error, clearError } = useChat({
    threadId: THREAD_ID,
    messages,
    setMessages,
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [messages, error, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    await sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }

    if (e.key === "Enter" && e.shiftKey) {
      setInput((prev) => prev + "\n");
    }
  };

  const clearChat = () => {
    setMessages([]);
    clearError();
    inputRef.current?.focus();
    setInput("");
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <header
        className={`fixed top-0 left-0 w-full z-10 p-4 ${
          isDarkMode ? "bg-gray-900" : "bg-white"
        } flex items-center md:p-6`}
      >
        <div className="flex items-center justify-end space-x-2 md:space-x-4 w-full">
          <button
            onClick={toggleTheme}
            className={`px-3 py-1 rounded ${
              isDarkMode ? "text-white" : "text-black"
            } text-md md:text-base flex items-center justify-center cursor-pointer`}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Icons.Moon size={20} /> : <Icons.Sun size={20} />}
          </button>
          <button
            onClick={clearChat}
            className="px-3 py-1 rounded text-red-500 text-sm md:text-base flex items-center justify-center cursor-pointer"
            aria-label="Clear chat"
          >
            <Icons.Trash size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 pt-20 pb-20 md:p-6 md:pt-24 md:pb-20">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        <div ref={messagesEndRef} />
        {isLoading && (
          <div
            className={`flex justify-start mb-4 animate-pulse ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <div
              className={`p-3 rounded-lg ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } `}
            >
              Typing...
            </div>
          </div>
        )}
        {error && (
          <div className="text-red-500 text-center mb-20">Error: {error}</div>
        )}
      </main>

      <footer
        className={`fixed bottom-0 left-0 w-full p-2  xs:pb-5 ${
          isDarkMode ? "bg-gray-900" : "bg-white"
        }  md:pl-8 md:pr-8`}
      >
        <div
          className={`flex items-center rounded-lg border shadow-md ${
            isDarkMode
              ? "bg-gray-700 border-gray-600"
              : "bg-white border-gray-300"
          } overflow-hidden`}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className={`flex-1 p-2 resize-none text-sm md:text-base md:p-3 ${
              isDarkMode
                ? "bg-gray-700 text-white placeholder-gray-400"
                : "bg-white text-gray-900 placeholder-gray-500"
            } focus:outline-none `}
            rows={1}
            style={{ minHeight: "112px", maxHeight: "150px" }}
            disabled={isLoading}
            aria-label="Message input"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`p-2 rounded-[10px] h-[40px] w-[40px] ${
              isDarkMode ? "bg-blue-600 text-white" : "bg-black text-white"
            } disabled:opacity-50  mt-6 mr-2`}
            aria-label="Send message"
          >
            <Icons.PaperPlane size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Home;
