import { useEffect, useState } from "react";
import ViewLogin from '../App';

function Register() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [numero_documento, setNumeroDocumento] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [view, setView] = useState('');
  const [tipo_documento, setTipoDocumento] = useState([]);
  const [listaDocumentos, setListaDocumentos] = useState('');

  useEffect(() => {
    fetch("http://localhost/php_react_1/react_backend/public/src/models/getDocumentos.php")
      .then((res) => res.json())
      .then((data) => setTipoDocumento(data))
      .catch((err) => console.error(err));
  }, []);

  if (view === "login") return <ViewLogin />;

  const HandleRegister = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost/php_react_1/react_backend/public/src/controllers/registerController.php", {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo, contrasena, listaDocumentos, numero_documento})
    });

    const data = await res.json();

    if (data.success) {
      setView("login");
    } else {
      if (data.message) {
        setMensaje(data.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">Registro de Usuario</h1>

        <form onSubmit={HandleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre de Usuario</label>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre de Usuario"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Correo de Usuario</label>
            <input
              type="email"
              name="correo"
              placeholder="Correo de Usuario"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              name="contrasena"
              placeholder="Contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo de Documento</label>
            <select
              name="documento"
              value={listaDocumentos}
              onChange={(e) => setListaDocumentos(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
            >
              <option value={0}>Seleccionar un tipo de documento</option>
              {tipo_documento.map(t => (
                <option value={t.id_tipo_documento} key={t.id_tipo_documento}>{t.tipo}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Número de Documento</label>
            <input
              type="number"
              name="documento"
              placeholder="Número de Documento"
              value={numero_documento}
              onChange={(e) => setNumeroDocumento(e.target.value)}
              required
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition duration-200 font-semibold"
          >
            Registrar Usuario
          </button>

          {mensaje && <p className="text-red-600 text-center font-semibold mt-3">{mensaje}</p>}
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          ¿Ya tienes cuenta?{" "}
          <button onClick={() => setView("login")} className="text-green-600 hover:underline font-medium">
            Inicia sesión
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
