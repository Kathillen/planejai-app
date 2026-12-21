
import axios from "axios";

interface CreateAccountData {
    name: string;
    email: string;
    password: string;
}

export async function createAccount(data: CreateAccountData) {
    const path = "/api/v2/usr8/createaccount";

    const baseURL = process.env.EXPO_PUBLIC_API_URL;

    if (!baseURL) {
        throw new Error("A variável EXPO_PUBLIC_API_URL não foi configurada.");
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
            console.error(
                "Erro ao criar conta:",
                error.response?.data
            );
        }

        throw error;
    }
}
