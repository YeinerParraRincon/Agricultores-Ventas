# 🌱 Agricultores Ventas

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=flat&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

Aplicación web para la venta de productos agrícolas. El frontend está hecho en **React** y se comunica con un backend en **PHP** que guarda los datos en **MySQL**.

> 🚧 Proyecto en desarrollo.

---

## ✨ Funcionalidades actuales

- 🔐 Inicio de sesión y registro de usuarios
- 👥 Roles de usuario: cada rol ve su propio panel (administrador o usuario)
- 🧾 Registro con tipo y número de documento
- 🔄 Verificación de sesión activa

---

## 📁 Estructura del proyecto
```
Agricultores-Ventas/
├── react_frontend/        # Interfaz en React + Tailwind
│   └── src/
│       ├── App.jsx        # Inicio de sesión y navegación
│       └── pages/         # Paneles de administrador, usuario y registro
└── react_backend/         # Backend en PHP
    └── public/
        ├── config/        # Conexión a la base de datos
        └── src/
            ├── controllers/  # Login, registro y sesión
            └── models/       # Consultas de roles y documentos
```

---

## 🚀 Cómo correrlo

**1. Backend (PHP + MySQL)**
- Copia la carpeta del proyecto en `htdocs` (XAMPP) con el nombre `php_react_1`, porque el frontend llama a `http://localhost/php_react_1/react_backend/...`
- Crea una base de datos llamada `agricultura` con las tablas `usuario`, `rol` y `tipo_documento`
- Revisa los datos de conexión en `react_backend/public/config/config.php`

**2. Frontend (React)**
```bash
cd react_frontend
npm install
npm start
```
La aplicación abre en `http://localhost:3000`.

---

## 👤 Autor

**Yeiner Parra Rincón**  
[GitHub](https://github.com/YeinerParraRincon)
