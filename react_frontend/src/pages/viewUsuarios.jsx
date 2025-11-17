import { useEffect, useState } from "react";
import Viewlogin from "../App";

function Usuarios(){
    const [view,setView] = useState('usuarios');

    useEffect(() => {
        fetch("http://localhost/php_react_1/react_backend/public/src/controllers/checkSession.php",{
            method: "GET",
            credentials: "include"
        })
        .then((res) => res.json())
        .then(data => {
            if(!data.logged){
                setView("login");
            }
        })
        .catch(err => {
            console.error("Error",err);
            setView("login");
        })
    },[])

    if(view === "login") return <Viewlogin />
    return(
        <div>
            <h2>Bienvenido Agricultor o Usuario</h2>
        </div>
    )
}

export default Usuarios;