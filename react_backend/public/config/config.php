<?php 

$servidor = "localhost";
$usuario = "root";
$password = "";
$base = "agricultura";

$conexion = mysqli_connect($servidor,$usuario,$password,$base) or die("Error");