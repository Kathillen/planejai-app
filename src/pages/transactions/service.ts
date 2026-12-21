
import axios from "axios";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL não foi configurada.");
}

export async function getOutputsPerCategory(
    u84k: number,
    token: string
) {
    const path = `/usr8/k9ty/${u84k}`;

    try {
        const response = await axios.get(
            `${API_URL}${path}`,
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
                "Erro ao carregar gastos:",
                error.response?.data
            );
        }

        throw error;
    }
}

export async function getAccountsForPaid(
    u84k: number,
    token: string
) {
    const path = `/usr8/klio/${u84k}`;

    try {
        const response = await axios.get(
            `${API_URL}${path}`,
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
                "Erro ao carregar contas a pagar:",
                error.response?.data
            );
        }

        throw error;
    }
}
