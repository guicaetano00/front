import { useState, type FormEvent } from "react";
import type { Pet } from "../../Pet/types";
import type { Tutor } from "../../Tutor/types";
import type { NovoAgendamento } from "../types";
import "./CadastroAgendamento.css";

interface CadastroAgendamentoProps {
    pets: Pet[];
    tutores: Tutor[];
    onCadastrar: (agendamento: NovoAgendamento) => void;
}

function CadastroAgendamento({ pets, tutores, onCadastrar }: CadastroAgendamentoProps) {
    const [idPet, setIdPet] = useState("");
    const [data, setData] = useState("");
    const [mensagem, setMensagem] = useState("");

    const petSelecionado = pets.find((pet) => pet.id === Number(idPet));
    const tutorDoPet = petSelecionado
        ? tutores.find((tutor) => tutor.id === petSelecionado.id_tutor)
        : undefined;

    function salvar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        // o input date entrega a data como aaaa-mm-dd, guardamos como dd/mm/aaaa
        const [ano, mes, dia] = data.split("-");

        onCadastrar({
            id_pet: Number(idPet),
            data: `${dia}/${mes}/${ano}`,
        });

        setIdPet("");
        setData("");
        setMensagem("Agendamento cadastrado com sucesso!");
    }

    return (
        <form className="cadastro-agendamento" onSubmit={salvar}>
            <h2>Cadastrar Agendamento</h2>

            <label>
                Pet:
                <select
                    value={idPet}
                    onChange={(evento) => setIdPet(evento.target.value)}
                    required
                >
                    <option value="">Selecione o pet</option>
                    {pets.map((pet) => (
                        <option key={pet.id} value={pet.id}>
                            {pet.nome} - {pet.animal}
                        </option>
                    ))}
                </select>
            </label>

            {tutorDoPet && (
                <p className="dados-tutor">
                    Tutor: {tutorDoPet.nome} - CPF {tutorDoPet.cpf} - Tel {tutorDoPet.telefone}
                </p>
            )}

            <label>
                Dia do agendamento:
                <input
                    type="date"
                    value={data}
                    onChange={(evento) => setData(evento.target.value)}
                    required
                />
            </label>

            <button type="submit">Salvar</button>

            {mensagem && <p className="mensagem">{mensagem}</p>}
        </form>
    );
}

export default CadastroAgendamento;
