import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import ViewRegister from './pages/viewRegister';
import ViewAdministrador from './pages/viewAdministrador';
import ViewUsuario from './pages/viewUsuarios';

function App() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [view, setView] = useState('');
  const [mensaje,setMenaje] = useState('');
  const [idUsuario,setIdUsuario] = useState('');

  const HandleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost/php_react_1/react_backend/public/src/controllers/loginController.php", {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      credentials: "include",
      body: JSON.stringify({ correo, contrasena })
    });

    const data = await res.json();

    if(data.success){
      setIdUsuario(data.id_usuario);
        if(data.id_rol == 1){
          setView("admin");
        }else if(data.id_rol == 2){
          setView("usuario");
        }
    }else{
      if(data.message){
        setMenaje(data.message);
      }
    }
  };

  if (view === "register") return <ViewRegister />
  if(view === "admin") return <ViewAdministrador />
  if(view === "usuario") return <ViewUsuario />

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-200 via-green-300 to-teal-400 font-display">
      <div className="relative bg-white/30 backdrop-blur-xl shadow-2xl rounded-3xl p-8 w-full max-w-md border border-white/40">
        
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="Logo" className="w-16 h-16 mb-3 animate-spin-slow" />
          <h1 className="text-3xl font-bold text-gray-800 drop-shadow">Iniciar Sesión</h1>
          <p className="text-gray-600 text-sm mt-1">Bienvenido de nuevo 👋</p>
        </div>

        <form onSubmit={HandleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Correo</label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="correo@ejemplo.com"
              required
              className="w-full px-4 py-2 rounded-xl bg-white/70 border border-gray-300 focus:border-emerald-500 focus:ring focus:ring-emerald-300 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Contraseña</label>
            <input
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="•••••••"
              required
              className="w-full px-4 py-2 rounded-xl bg-white/70 border border-gray-300 focus:border-emerald-500 focus:ring focus:ring-emerald-300 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-xl shadow-lg transition-all duration-200 active:scale-95"
          >
            Entrar
          </button>
          {mensaje && <p className='text-red-600 font-semibold mt-3'>{mensaje}</p>}
        </form>

        <p className="text-center text-sm text-gray-700 mt-6">
          ¿No tienes cuenta?{" "}
            <button
          type="button" 
          onClick={() => setView('register')}
          className="text-emerald-700 hover:underline font-semibold"
        >
    Regístrate aquí
  </button>
        </p>
      </div>
    </div>
  );
}

export default App;
