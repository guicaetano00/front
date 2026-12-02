import { useState } from "react";
import Navegacao from "../../components/Navegacao/Navegacao";
import CadastroAgendamento from "../../components/Agendamento/CadastroAgendamento/CadastroAgendamento";
import ListaAgendamento from "../../components/Agendamento/ListaAgendamento/ListaAgendamento";
import type { Agendamento, NovoAgendamento } from "../../components/Agendamento/types";
import type { Pet } from "../../components/Pet/types";
import type { Tutor } from "../../components/Tutor/types";
import agendamentosIniciais from "../../assets/data/agendamento.json";

interface PAgendamentoProps {
    tutores: Tutor[];
    pets: Pet[];
}

function PAgendamento({ tutores, pets }: PAgendamentoProps) {
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>(agendamentosIniciais);

    function cadastrar(novoAgendamento: NovoAgendamento) {
        const id =
            agendamentos.length > 0
                ? Math.max(...agendamentos.map((agendamento) => agendamento.id)) + 1
                : 1;

        setAgendamentos([...agendamentos, { id, ...novoAgendamento }]);
    }

    return (
        <>
            <Navegacao />
            <h1>Agendamento</h1>
            <CadastroAgendamento
                pets={pets}
                tutores={tutores}
                onCadastrar={cadastrar}
            />
            <ListaAgendamento
                agendamentos={agendamentos}
                pets={pets}
                tutores={tutores}
            />
        </>
    );
}

export default PAgendamento;
