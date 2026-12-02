import Navegacao from "../../components/Navegacao/Navegacao";
import CadastroPet from "../../components/Pet/CadastroPet/CadastroPet";
import ListaPet from "../../components/Pet/ListaPet/ListaPet";
import type { NovoPet, Pet } from "../../components/Pet/types";
import type { Tutor } from "../../components/Tutor/types";

interface PPetProps {
    tutores: Tutor[];
    pets: Pet[];
    onCadastrar: (pet: NovoPet) => void;
}

function PPet({ tutores, pets, onCadastrar }: PPetProps) {
    return (
        <>
            <Navegacao />
            <h1>Pet</h1>
            <CadastroPet tutores={tutores} onCadastrar={onCadastrar} />
            <ListaPet pets={pets} tutores={tutores} />
        </>
    );
}

export default PPet;
