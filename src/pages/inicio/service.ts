
import axios from "axios";

export async function getUserInfos(u84k: number, token: string) {
    const path = `/usr8/b3q8/${u84k}`;

    const baseURL = process.env.EXPO_PUBLIC_API_URL;

    if (!baseURL) {
        throw new Error("EXPO_PUBLIC_API_URL não foi configurada.");
    }

    try {
        const response = await axios.get(
            `${baseURL}${path}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                "Erro ao carregar dados:",
                error.response?.data
            );
        }

        throw error;
    }
}
