$(document).ready(function () {
    $("#btn_procesar").click(function () {

        const nombre = $("#nombre").val().trim();
        const edad = parseInt($("#edad").val());
        const sueldo = parseFloat($("#sueldo").val());

        // validaciones
        if (!nombre) {
            Swal.fire('Error', 'El nombre no puede estar vacío.', 'error');
            return;
        }
        if (isNaN(edad) || edad < 1 || edad > 100) {
            Swal.fire('Error', 'La edad debe ser un número entre 1 y 100.', 'error');
            return;
        }
        if (isNaN(sueldo) || sueldo <= 0) {
            Swal.fire('Error', 'El sueldo debe ser un número mayor a 0.', 'error');
            return;
        }

        // petición
        $.ajax({
            url: 'app/models/index.php',
            type: 'POST',
            data: {
                nombre: nombre,
                edad: edad,
                sueldo: sueldo
            },
            success: function(response) {
                const data = response;
                if (data.status) {
                    Swal.fire('Éxito', data.mensaje, 'success');
                } else {
                    Swal.fire('Error', data.mensaje, 'error');
                }
            },
            error: function() {
                Swal.fire('Error', 'Error en la solicitud al servidor.', 'error');
            }
        });
    });
});