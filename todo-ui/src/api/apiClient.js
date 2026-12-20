
import axios from "axios";

let authToken = null;

export const setAuthToken = (token) => {
    authToken = token;
};

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});

apiClient.interceptors.request.use(config => {
    if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
});

export default apiClient;
