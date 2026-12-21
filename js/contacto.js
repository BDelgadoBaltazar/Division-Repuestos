document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formContacto');

    //Guardo cada uno de los campos del formulario
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const tipoConsulta = document.getElementById('tipoConsulta');
    const mensaje = document.getElementById('mensaje');
    const aceptoContacto = document.getElementById('aceptoContacto');

    //Guardo los elementos donde muestro los mensajes de error o exito
    const errorNombre = document.getElementById('errorNombre');
    const errorEmail = document.getElementById('errorEmail');
    const errorTelefono = document.getElementById('errorTelefono');
    const errorConsulta = document.getElementById('errorConsulta');
    const errorCliente = document.getElementById('errorCliente');
    const errorMensaje = document.getElementById('errorMensaje');
    const errorAcepto = document.getElementById('errorAcepto');
    const mensajeExito = document.getElementById('mensajeExito');

    //Funcion para borrar todos los mensajes de error y exito de intentos anteriores
    function limpiarMensajes() {
        const errores = [
            errorNombre,
            errorEmail,
            errorTelefono,
            errorConsulta,
            errorCliente,
            errorMensaje,
            errorAcepto
        ];
        
        //Recorro el array de errores y vacio el texto de cada uno (si existe)
        errores.forEach((el) => {
            if(el) el.textContent = '';
        });

        //Vacio tambien el mensaje de exito
        if(mensajeExito) mensajeExito.textContent = '';
    }

    //Funcion para verificar si el email tiene formato valido
    function esEmailValido(correo) {
        //Busco algo sin espacios, un "@", mas texto, un punto y mas texto
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        //.test devuelve true si cumple el formato
        return regex.test(correo);
    }

    //Cuando el usuario hace clic en enviar
    form.addEventListener('submit', (e) => {
        //Evito que la pagina se recargue sola (este comportamiento es por defecto en formularios)
        e.preventDefault();
        
        //Limpio errores viejos antes de volver a validar
        limpiarMensajes();

        //Arranco asumiendo que todo va bien con una bandera 
        let esValido = true;

        //Valido nombre (.trim() quita espacios en blanco al principio y al final)
        if(nombre.value.trim() === ''){
            errorNombre.textContent = 'Por favor, ingresa tu nombre y apellido';
            esValido = false;
        }

        //Valido email: primero que no este vacio, y despues que tenga formato correcto
        if(email.value.trim() === ''){
            errorEmail.textContent = 'Por favor, ingresa tu correo electronico';
            esValido = false;
        }
        else if(!esEmailValido(email.value.trim())){
            errorEmail.textContent = 'Ingresa un correo electronico valido';
            esValido = false;
        }

        //Valido telefono
        if(telefono.value.trim() === ''){
            errorTelefono.textContent = 'Por favor, ingresa tu telefono o WhatsApp';
            esValido = false;
        }

        //Valido el select (si el value sigue siendo "", no eligio ninguna opcion)
        if(tipoConsulta.value === ''){
            errorConsulta.textContent = 'Selecciona un tipo de consulta';
            esValido = false;
        }

        //Valido los radio buttons (busco si hay alguno con el atributo :checked)
        const clienteSeleccionado = document.querySelector('input[name="tipoCliente"]:checked');
        if(!clienteSeleccionado){
            errorCliente.textContent = 'Selecciona el tipo de cliente';
            esValido = false;
        }

        //Valido el textarea del mensaje
        if(mensaje.value.trim() === ''){
            errorMensaje.textContent = 'Contanos que repuesto necesitas';
            esValido = false;
        }

        //Valido el checkbox (.checked devuelve true o false)
        if(!aceptoContacto.checked){
            errorAcepto.textContent = 'Debes aceptar ser contactado para enviar la consulta';
            esValido = false;
        }

        //Si no fallo ninguno muestro exito y limpio el form
        if(esValido){
            mensajeExito.textContent = 'Gracias por tu consulta! Te responderemos a la brevedad';
            
            //.reset() deja todos los campos vacios otra vez
            form.reset();
        }
    })
})