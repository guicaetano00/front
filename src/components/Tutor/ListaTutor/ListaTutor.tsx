import { useState } from "react";
import type { Tutor } from "../types";
import "./ListaTutor.css";

interface ListaTutorProps {
    tutores: Tutor[];
}

function ListaTutor({ tutores }: ListaTutorProps) {
    const [busca, setBusca] = useState("");

    const tutoresFiltrados = tutores.filter((tutor) => {
        const termo = busca.toLowerCase();
        return (
            tutor.nome.toLowerCase().includes(termo) ||
            tutor.cpf.includes(termo) ||
            tutor.telefone.includes(termo)
        );
    });

    return (
        <div className="lista-tutor">
            <h2>Tutores</h2>

            <input
                type="text"
                className="campo-busca"
                placeholder="Digite o nome, CPF ou telefone"
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Nascimento</th>
                        <th>Telefone</th>
                    </tr>
                </thead>
                <tbody>
                    {tutoresFiltrados.map((tutor) => (
                        <tr key={tutor.id}>
                            <td>{tutor.id}</td>
                            <td>{tutor.nome}</td>
                            <td>{tutor.cpf}</td>
                            <td>{tutor.nascimento}</td>
                            <td>{tutor.telefone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {tutoresFiltrados.length === 0 && (
                <p className="sem-resultado">Nenhum tutor encontrado.</p>
            )}
        </div>
    );
}

export default ListaTutor;
