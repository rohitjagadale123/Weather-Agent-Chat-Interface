import type { WeatherAgentPayload } from "../interfaces/weatherAgentServiceInterface";
const baseUrl = import.meta.env.VITE_BASE_URL;
export const sendWeatherAgentMessage = async (payload: WeatherAgentPayload) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "*/*",
      "x-mastra-dev-playground": "true",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      `Something went wrong please try again later! Status: ${response.status}`
    );
  }

  if (!response.body) {
    throw new Error("No response body");
  }

  return response.body;
};
