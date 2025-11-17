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

$usuarios = [];

$sql = "SELECT * FROM tipo_documento";
$stmt = mysqli_query($conexion,$sql);

while($row = mysqli_fetch_assoc($stmt)){
    $usuarios[] = $row;
}


echo json_encode($usuarios);



