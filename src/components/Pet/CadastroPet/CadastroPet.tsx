import { useState, type FormEvent } from "react";
import type { Tutor } from "../../Tutor/types";
import type { NovoPet } from "../types";
import "./CadastroPet.css";

interface CadastroPetProps {
    tutores: Tutor[];
    onCadastrar: (pet: NovoPet) => void;
}

function CadastroPet({ tutores, onCadastrar }: CadastroPetProps) {
    const [nome, setNome] = useState("");
    const [animal, setAnimal] = useState("");
    const [raca, setRaca] = useState("");
    const [idTutor, setIdTutor] = useState("");
    const [mensagem, setMensagem] = useState("");

    function salvar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        onCadastrar({
            nome,
            animal,
            raca,
            id_tutor: Number(idTutor),
        });

        setNome("");
        setAnimal("");
        setRaca("");
        setIdTutor("");
        setMensagem("Pet cadastrado com sucesso!");
    }

    return (
        <form className="cadastro-pet" onSubmit={salvar}>
            <h2>Cadastrar Pet</h2>

            <label>
                Nome:
                <input
                    type="text"
                    value={nome}
                    onChange={(evento) => setNome(evento.target.value)}
                    placeholder="Digite o nome do pet"
                    required
                />
            </label>

            <label>
                Animal:
                <input
                    type="text"
                    value={animal}
                    onChange={(evento) => setAnimal(evento.target.value)}
                    placeholder="Cachorro, Gato..."
                    required
                />
            </label>

            <label>
                Raça:
                <input
                    type="text"
                    value={raca}
                    onChange={(evento) => setRaca(evento.target.value)}
                    placeholder="Digite a raça"
                    required
                />
            </label>

            <label>
                Tutor:
                <select
                    value={idTutor}
                    onChange={(evento) => setIdTutor(evento.target.value)}
                    required
                >
                    <option value="">Selecione o tutor</option>
                    {tutores.map((tutor) => (
                        <option key={tutor.id} value={tutor.id}>
                            {tutor.nome} - {tutor.cpf}
                        </option>
                    ))}
                </select>
            </label>

            <button type="submit">Salvar</button>

            {mensagem && <p className="mensagem">{mensagem}</p>}
        </form>
    );
}

export default CadastroPet;
