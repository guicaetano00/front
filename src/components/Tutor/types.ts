export interface Tutor {
    id: number;
    nome: string;
    cpf: string;
    nascimento: string;
    telefone: string;
}

export type NovoTutor = Omit<Tutor, "id">;
