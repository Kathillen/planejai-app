export interface Meta {
    id: number;
    nome: string;
    valor_objetivo: number;
    valor_atual: number;
    data_limite?: string | null;
    status: string;
}