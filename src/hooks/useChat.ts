import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { sendWeatherAgentMessage } from "../services/weatherAgentService";
import type {
  Message,
  UseChatProps,
  WeatherAgentPayload,
} from "../interfaces/weatherAgentServiceInterface";
export const useChat = ({ threadId, messages, setMessages }: UseChatProps) => {
  const mutation = useMutation<Message, Error, string>({
    mutationFn: async () => {
      const payload: WeatherAgentPayload = {
        messages: messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        runId: "weatherAgent",
        maxRetries: 2,
        maxSteps: 5,
        temperature: 0.5,
        topP: 1,
        runtimeContext: {},
        threadId,
        resourceId: "weatherAgent",
      };

      const stream = await sendWeatherAgentMessage(payload);

      if (!stream) {
        throw new Error("No response from the server. Please try again later.");
      }

      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";
      const assistantMessage: Message = {
        role: "assistant",
        content: "",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        assistantContent += chunk;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            content: assistantContent,
          };
          return updated;
        });
      }

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          timestamp: new Date(),
        };
        return updated;
      });

      return {
        role: "assistant",
        content: assistantContent,
        timestamp: new Date(),
      };
    },
    onError: (error: Error) => {
      console.log("error:", error);
      console.error("Mutation error:", error);
      const fallbackMessage: Message = {
        role: "assistant",
        content:
          "The weatherAgent API endpoint is failing with 404 (Not Found). I tried contacting through email but got no response, so I'm returning a mocked response instead. For now, let's pretend the weather is sunny with a temperature around 25°C 🙂.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, fallbackMessage]);

      return fallbackMessage;
    },
  });

  const sendMessage = useCallback(
    async (content: string) => {
      try {
        await mutation.mutateAsync(content);
      } catch (err) {
        console.error("Error in sendMessage:", err);
      }
    },
    [mutation]
  );

  const clearError = useCallback(() => {
    mutation.reset();
  }, [mutation]);

  return {
    sendMessage,
    isLoading: mutation.isPending,
    error: mutation.error?.message || null,
    clearError: clearError,
  };
};
