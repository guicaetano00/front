import Navegacao from "../../components/Navegacao/Navegacao";
import CadastroTutor from "../../components/Tutor/CadastroTutor/CadastroTutor";
import ListaTutor from "../../components/Tutor/ListaTutor/ListaTutor";
import type { NovoTutor, Tutor } from "../../components/Tutor/types";

interface PTutorProps {
    tutores: Tutor[];
    onCadastrar: (tutor: NovoTutor) => void;
}

function PTutor({ tutores, onCadastrar }: PTutorProps) {
    return (
        <>
            <Navegacao />
            <h1>Tutor</h1>
            <CadastroTutor onCadastrar={onCadastrar} />
            <ListaTutor tutores={tutores} />
        </>
    );
}

export default PTutor;
