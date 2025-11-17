import '../App.css';
import ViewLogin from '../App';
import ViewRegistro from './viewAdministradorRegistro';
import { useState } from 'react';

function Admin(id_usuario){
    const [view,setView] = useState('');

    if(view === "login") return <ViewLogin />
    if(view === "registro") return <ViewRegistro />
    
    
    return(
        <div>
            <h1>Bienvenido Administrador</h1>
            <button onClick={(e) => setView("registro")}>Registrar Usuario</button>
            <button onClick={(e) => setView("login")} >Volver</button>
        </div>
    )
}

export default Admin;