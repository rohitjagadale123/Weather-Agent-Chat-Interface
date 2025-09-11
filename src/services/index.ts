import axios from 'axios';
const baseUrl = import.meta.env.VITE_BASE_URL;

const instance = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
    'Accept': '*/*',
    'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
    'Connection': 'keep-alive',
    'x-mastra-dev-playground': 'true',
  },
  responseType: 'stream',
});

const axiosInstances = {
  instance,
};

export default axiosInstances;