<?php 
session_start();
//permisos
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if (isset($_SESSION["id_usuario"])) {
    echo json_encode([
        "logged" => true,
        "id_usuario" => $_SESSION["id_usuario"]
    ]);
} else {
    echo json_encode(["logged" => false]);
}