export interface Agendamento {
    id: number;
    id_pet: number;
    data: string;
}

export type NovoAgendamento = Omit<Agendamento, "id">;
