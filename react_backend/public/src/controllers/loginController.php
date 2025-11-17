<?php
session_start();
//permisos
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

//cors
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once("../../config/config.php");


//descodifico el json
$input = file_get_contents("php://input");
$data = json_decode($input, true);

//si llego el json
if (!$data) {
    echo json_encode(["success" => false, "message" => "Datos inválidos"]);
    exit;
}


$correo = $data["correo"] ?? "";
$contraseña = $data["contrasena"] ?? "";


$sql = "SELECT * FROM usuario WHERE correo = ? AND contrasena = ?";
$stmt = mysqli_prepare($conexion, $sql);
mysqli_stmt_bind_param($stmt, "ss", $correo, $contraseña);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
if ($row = mysqli_fetch_assoc($result)) {
    $id_usuario = $row["id_usuario"];
    $id_rol = $row["id_rol"];

    $_SESSION["id_usuario"] = $id_usuario;
    $_SESSION["SESSION"] = $_SESSION;

    echo json_encode(["success"=>true,"id_usuario"=>$id_usuario,"id_rol"=>$id_rol,"message"=>"Fue exitoso el Inicio de Session"]);
}else{
    echo json_encode(["success"=>false,"message"=>"No se pudo obtener resultado"]);
}

