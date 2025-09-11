import axiosInstances from ".";
import type { WeatherAgentPayload } from "../interfaces/weatherAgentServiceInterface";

export const sendWeatherAgentMessage = async (payload: WeatherAgentPayload) => {
  const response = await axiosInstances.instance.post(
    "/agents/weatherAgent/stream",
    payload
  );

  if (!response || !response.data) {
    throw new Error("No response data");
  }

  return response.data;
};
