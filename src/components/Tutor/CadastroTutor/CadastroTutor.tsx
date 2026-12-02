import { useState, type FormEvent } from "react";
import type { NovoTutor } from "../types";
import "./CadastroTutor.css";

interface CadastroTutorProps {
    onCadastrar: (tutor: NovoTutor) => void;
}

function CadastroTutor({ onCadastrar }: CadastroTutorProps) {
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [nascimento, setNascimento] = useState("");
    const [telefone, setTelefone] = useState("");
    const [mensagem, setMensagem] = useState("");

    function salvar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        onCadastrar({ nome, cpf, nascimento, telefone });

        setNome("");
        setCpf("");
        setNascimento("");
        setTelefone("");
        setMensagem("Tutor cadastrado com sucesso!");
    }

    return (
        <form className="cadastro-tutor" onSubmit={salvar}>
            <h2>Cadastrar Tutor</h2>

            <label>
                Nome:
                <input
                    type="text"
                    value={nome}
                    onChange={(evento) => setNome(evento.target.value)}
                    placeholder="Digite o nome completo"
                    required
                />
            </label>

            <label>
                CPF:
                <input
                    type="text"
                    value={cpf}
                    onChange={(evento) => setCpf(evento.target.value)}
                    placeholder="000.000.000-00"
                    required
                />
            </label>

            <label>
                Data de nascimento:
                <input
                    type="text"
                    value={nascimento}
                    onChange={(evento) => setNascimento(evento.target.value)}
                    placeholder="dd/mm/aaaa"
                    required
                />
            </label>

            <label>
                Telefone:
                <input
                    type="text"
                    value={telefone}
                    onChange={(evento) => setTelefone(evento.target.value)}
                    placeholder="(00) 0000-0000"
                    required
                />
            </label>

            <button type="submit">Salvar</button>

            {mensagem && <p className="mensagem">{mensagem}</p>}
        </form>
    );
}

export default CadastroTutor;
