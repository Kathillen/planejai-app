
import axios from "axios";

export const api = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor para identificar as respostas da API
api.interceptors.response.use(
    (response) => {
        console.log("========== RESPOSTA API ==========");
        console.log("Status:", response.status);
        console.log("URL:", response.config.url);
        console.log("Dados:", response.data);
        console.log("==================================");

        return response;
    },
    (error) => {
        console.log("========== ERRO API ==========");
        console.log("Mensagem:", error.message);
        console.log("Status:", error.response?.status);
        console.log("Dados:", error.response?.data);
        console.log("URL:", error.config?.url);
        console.log("==============================");

        return Promise.reject(error);
    }
);
