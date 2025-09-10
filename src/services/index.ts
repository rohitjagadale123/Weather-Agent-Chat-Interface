import axios from 'axios';

// const SERVER_URL = 'https://millions-screeching-vulture.mastra.cloud/api/agents/weatherAgent/stream';

const SERVER_URL='http://localhost:4000/api';

const instance = axios.create({
  baseURL: SERVER_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': '*/*',
    'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
    'Connection': 'keep-alive',
    'x-mastra-dev-playground': 'true',
  },
  responseType: 'stream', // Required for streaming API
});

const axiosInstances = {
  instance,
};

export default axiosInstances;