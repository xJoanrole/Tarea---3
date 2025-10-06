// script.js

// Función que se ejecuta cuando el usuario envía el formulario
function submitForm() {
    // Obtener los valores de los campos del formulario
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let email = document.getElementById("email").value;
    let telefono = document.getElementById("telefono").value;
    let direccion = document.getElementById("direccion").value;

    // Verificar si los campos están vacíos
    if (!nombre || !email || !telefono || !direccion) {
        alert("Por favor, completa todos los campos.");
        return; // Si algún campo está vacío, no se envía el formulario
    }

    // Crear un mensaje con los datos ingresados
    let mensaje = `
        <h3>Datos del Cliente</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Nombre:</strong> ${apellido}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <p><strong>Dirección:</strong> ${direccion}</p>
    `;

    // Mostrar los datos en el contenedor de resultados
    document.getElementById("resultado").innerHTML = mensaje;

    // Limpiar los campos del formulario después de enviar
    document.getElementById("clienteForm").reset();
}
