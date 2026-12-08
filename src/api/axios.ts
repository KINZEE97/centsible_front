import axios, { isAxiosError } from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
const AUTH_PATH = ["/login", "/register"];
let redirecting = false;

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
        const url = error.config?.url ?? "";
        const isAuthRoute = AUTH_PATH.some((path) => url.endsWith(path));

        if (
            isAxiosError(error) &&
            error.response?.status === 401 &&
            !isAuthRoute &&
            !redirecting
        ) {
            redirecting = true;
            localStorage.removeItem("token");
            window.location.assign("/login");
        }

        return Promise.reject(error);
    },
);

export default api;
