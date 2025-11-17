<?php


//permisos
header("Access-Control-Allow-Origin: *");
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
error_log("JSON recibido: " . $input);
$data = json_decode($input, true);



//si llego el json
if (!$data) {
    echo json_encode(["success" => false, "message" => "Datos inválidos"]);
    exit;
}

$nombre = $data["nombre"] ?? "";
$correo = $data["correo"] ?? "";
$contrasena = $data["contrasena"] ?? "";
$id_tipo_documento = $data["listaDocumentos"] ?? "";
$numero_documento = $data["numero_documento"] ?? "";
$id_rol = 2;

if (!preg_match("/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/", $contrasena)) {
        echo json_encode(["success"=>false,"message"=>"La contraseña debe tener mínimo 8 caracteres, incluir mayúscula, minúscula y número, y no contener símbolos."]);
        return;
    }


$sql = "INSERT INTO usuario(nombre,correo,contrasena,id_tipo_documento,documento,id_rol)VALUES(?,?,?,?,?,?)";
$stmt = mysqli_prepare($conexion,$sql);
mysqli_stmt_bind_param($stmt,"sssisi",$nombre,$correo,$contrasena,$id_tipo_documento,$numero_documento,$id_rol);
if(mysqli_stmt_execute($stmt)){
    echo json_encode(["success"=>true]);
}else{
    echo json_encode(["success"=>false,"message"=>"Error al Insertar el Usuario"]);
}