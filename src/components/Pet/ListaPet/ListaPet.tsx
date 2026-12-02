import type { Tutor } from "../../Tutor/types";
import type { Pet } from "../types";
import "./ListaPet.css";

interface ListaPetProps {
    pets: Pet[];
    tutores: Tutor[];
}

function ListaPet({ pets, tutores }: ListaPetProps) {
    function nomeDoTutor(idTutor: number) {
        const tutor = tutores.find((tutor) => tutor.id === idTutor);
        return tutor ? tutor.nome : "Tutor não encontrado";
    }

    return (
        <div className="lista-pet">
            <h2>Pets</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Animal</th>
                        <th>Raça</th>
                        <th>Tutor</th>
                    </tr>
                </thead>
                <tbody>
                    {pets.map((pet) => (
                        <tr key={pet.id}>
                            <td>{pet.id}</td>
                            <td>{pet.nome}</td>
                            <td>{pet.animal}</td>
                            <td>{pet.raca}</td>
                            <td>{nomeDoTutor(pet.id_tutor)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {pets.length === 0 && (
                <p className="sem-resultado">Nenhum pet cadastrado.</p>
            )}
        </div>
    );
}

export default ListaPet;
