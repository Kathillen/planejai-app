
import { api } from "../../services/api";

export async function loginDemo() {
    try {
        const response = await api.post("/a9x4/demo");

        return response.data;

    } catch (error) {
        console.error("Erro ao acessar a demonstração:", error);
        throw error;
    }
}
