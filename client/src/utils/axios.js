import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

const api = axios.create({
    baseURL,
    timeout: 10000,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const requestUrl = error.config?.url || "";
        const isAuthCredentialRequest =
            requestUrl.includes("/auth/login") || requestUrl.includes("/auth/register");

        if (error.response?.status === 401 && !isAuthCredentialRequest) {
            localStorage.removeItem("token");
            window.dispatchEvent(new Event("auth:unauthorized"));
        }

        return Promise.reject(error);
    }
);

export default api;
