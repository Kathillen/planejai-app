
import axios from "axios";

interface LoginData {
    email: string;
    password: string;
}

export async function loginUser(data: LoginData) {
    const path = "/a9x4/login";

    const baseURL = process.env.EXPO_PUBLIC_API_URL;

    if (!baseURL) {
        throw new Error("EXPO_PUBLIC_API_URL não foi configurada.");
    }

    try {
        const response = await axios.post(
            `${baseURL}${path}`,
            data,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Erro no login:", error.response?.data);
        }

        throw error;
    }
}
