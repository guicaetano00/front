import type { Tutor } from "../../Tutor/types";
import type { Pet } from "../../Pet/types";
import type { Agendamento } from "../types";
import "./ListaAgendamento.css";

interface ListaAgendamentoProps {
    agendamentos: Agendamento[];
    pets: Pet[];
    tutores: Tutor[];
}

function ListaAgendamento({ agendamentos, pets, tutores }: ListaAgendamentoProps) {
    // a data está no formato dd/mm/aaaa, então inverte para aaaamm-dd para poder ordenar
    function dataParaOrdenar(data: string) {
        const [dia, mes, ano] = data.split("/");
        return `${ano}-${mes}-${dia}`;
    }

    const agendamentosOrdenados = [...agendamentos].sort((a, b) =>
        dataParaOrdenar(a.data).localeCompare(dataParaOrdenar(b.data))
    );

    function petDoAgendamento(idPet: number) {
        return pets.find((pet) => pet.id === idPet);
    }

    function tutorDoPet(idTutor: number) {
        return tutores.find((tutor) => tutor.id === idTutor);
    }

    return (
        <div className="lista-agendamento">
            <h2>Agendamentos</h2>

            <div className="tabela-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Dia</th>
                            <th>Pet</th>
                            <th>Animal</th>
                            <th>Raça</th>
                            <th>Tutor</th>
                            <th>CPF</th>
                            <th>Nascimento</th>
                            <th>Telefone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agendamentosOrdenados.map((agendamento) => {
                            const pet = petDoAgendamento(agendamento.id_pet);
                            const tutor = pet ? tutorDoPet(pet.id_tutor) : undefined;

                            return (
                                <tr key={agendamento.id}>
                                    <td>{agendamento.id}</td>
                                    <td>{agendamento.data}</td>
                                    <td>{pet ? pet.nome : "Pet não encontrado"}</td>
                                    <td>{pet ? pet.animal : "-"}</td>
                                    <td>{pet ? pet.raca : "-"}</td>
                                    <td>{tutor ? tutor.nome : "Tutor não encontrado"}</td>
                                    <td>{tutor ? tutor.cpf : "-"}</td>
                                    <td>{tutor ? tutor.nascimento : "-"}</td>
                                    <td>{tutor ? tutor.telefone : "-"}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {agendamentosOrdenados.length === 0 && (
                <p className="sem-resultado">Nenhum agendamento cadastrado.</p>
            )}
        </div>
    );
}

export default ListaAgendamento;
