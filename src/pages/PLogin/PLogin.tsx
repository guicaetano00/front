import FormLogin from "../../components/FormLogin/FormLogin";
import Navegacao from "../../components/Navegacao/Navegacao";

function PLogin() {
    return(
        <nav>
            <Navegacao />
            <h1>Login</h1>
            <FormLogin />
        </nav>
    );
}

export default PLogin;