import type { Message } from "./weatherAgentServiceInterface";

export interface ChatMessageProps {
  message: Message;
}

export interface UseChatProps {
  threadId: string;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}