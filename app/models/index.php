<?php
header('Content-Type: application/json');

// datos del POST
$nombre = $_POST['nombre'] ?? '';
$edad = (int)($_POST['edad'] ?? 0);
$sueldo = (float)($_POST['sueldo'] ?? 0);

// renta: descuento del 10%
$renta = $sueldo * 0.10;

// evaluación de Perfil
$aprueba = ($edad >= 18) && (($sueldo - $renta) > 450);

if ($aprueba) {
    $status = true;
    $mensaje = "Felicidades $nombre, su perfil es apto. Su sueldo neto tras impuestos será de $" . number_format($sueldo - $renta, 2) . ".";
} else {
    $status = false;
    $mensaje = "Solicitud rechazada. El perfil no cumple con los criterios mínimos de edad o ingresos (Ingreso calculado: $" . number_format(($sueldo - $renta), 2) . ").";
}

echo json_encode([
    'status' => $status,
    'mensaje' => $mensaje
]);
?>