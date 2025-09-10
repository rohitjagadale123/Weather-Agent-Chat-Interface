export interface WeatherAgentPayload {
  messages: { role: string; content: string }[];
  runId: string;
  maxRetries: number;
  maxSteps: number;
  temperature: number;
  topP: number;
  runtimeContext: Record<string, never>;
  threadId: string;
  resourceId: string;
}


export interface WeatherAgentResponse {
  data: ReadableStream;
}

export  interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UseChatProps {
  threadId: string;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}