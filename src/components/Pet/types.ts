export interface Pet {
    id: number;
    nome: string;
    id_tutor: number;
    animal: string;
    raca: string;
}

export type NovoPet = Omit<Pet, "id">;
