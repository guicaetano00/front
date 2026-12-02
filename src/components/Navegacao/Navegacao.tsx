import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import './Navegacao.css';

function Navegacao() {
    const navigate = useNavigate();
    const [username] = useState("Nome do usuário"); // fazer set se necessário
    const [isLoggedIn] = useState(true); // fazer set se necessário

    const logout = () => {
        // AuthRequests.removeToken();
        navigate('/login');
    };

    return (
        <nav className="menu">
            <ul>
                <li>
                    <Link
                        to="/tutor"
                    >
                        Tutor
                    </Link>
                </li>
                <li>
                    <Link
                        to="/pet"
                    >
                        Pet
                    </Link>
                </li>
                <li>
                    <Link
                        to="/agendamento"
                    >
                        Agendamento
                    </Link>
                </li>
                {isLoggedIn ? <>
                    <li>
                        <span className="me-3">Olá, {username}</span>
                        <Button variant="light" onClick={logout}>Sair</Button>
                    </li>
                </> : <>
                    <li>
                        <Link to="/login">
                            Login
                        </Link>
                    </li>
                </>}
            </ul>
        </nav>
    );
}

export default Navegacao;
