const URL_API_JSON = 'https://raw.githubusercontent.com/BDelgadoBaltazar/Division-Repuestos/refs/heads/main/productos.json';

//Obtengo los elementos del HTML que voy a manipular
const contenedorProductos = document.getElementById('contenedor-productos');
const estadoCarga = document.getElementById('estadoCarga');
const btnTodos = document.getElementById('btnTodos');
const btnCaros = document.getElementById('btnCaros');

//Array vacio donde voy a guardar los productos que traiga el fetch para poder filtrarlos despues
let productosCargados = [];

//Funcion que recibe una lista de productos y los dibuja con <article> en el HTML
function mostrarProductos(lista){
    //Limpio el contenedor antes de dibujar para que no se dupliquen al filtrar
    contenedorProductos.innerHTML = '';

    //Si la lista esta vacia, avisamos al usuario y cortamos la funcion con return
    if(lista.length === 0){
        estadoCarga.textContent = 'No se encontraron productos para este filtro';
        return;
    }

    //Si hay productos, borro el mensaje de "Cargando repuestos..."
    estadoCarga.textContent = '';

    //Recorro cada producto de la lista
    lista.forEach((producto) => {
        //Creo un <article> nuevo en memoria
        const card = document.createElement('article');

        //Le inyecto el HTML con template literals
        //Number(...).toLocaleString('es-AR') formatea el precio con puntos de miles (ej. 85.000)
        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion || ''}</p>
            <p><strong>$${Number(producto.precio).toLocaleString('es-AR')}</strong></p>
            <a href="contacto.html">Consultar stock</a>
        `;

        //Agrego la card creada dentro del contenedor en el DOM
        contenedorProductos.appendChild(card);
    });
}

//Funcion asincrona para hacer la peticion GET al JSON / API publica
async function obtenerProductos(){
    try{
        //Muestro un mensaje mientras llega la respuesta de internet
        estadoCarga.textContent = 'Cargando repuestos...';

        //Hago la peticion HTTP GET con fetch y espero la respuesta con await
        const respuesta = await fetch(URL_API_JSON);

        //Si la respuesta no es exitosa (ej: error 404 o 500), lanzo un error manual para que lo agarre el catch
        if(!respuesta.ok){
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        //Convierto la respuesta a JSON
        const datos = await respuesta.json();

        //Verifico que lo recibido sea un array, sino, guardo un array vacio
        productosCargados = Array.isArray(datos) ? datos : [];

        //Llamo a la funcion para dibujar los productos en pantalla
        mostrarProductos(productosCargados);
    } catch (error){
        //Si falla la URL, internet o el JSON, lo muestro en consola y aviso en pantalla
        console.error('Error al cargar los productos:', error);
        estadoCarga.textContent = 'No se pudieron cargar los productos en este momento';
    }
}

//Si existe el boton "Todos", cuando hago clic muestro el array completo original
if(btnTodos){
    btnTodos.addEventListener('click', () => {
        mostrarProductos(productosCargados);
    });
}

//Si existe el boton "Mayor a $50.000", filtro el array con filter()
if(btnCaros){
    btnCaros.addEventListener('click', () => {
        const filtrados = productosCargados.filter((p) => Number(p.precio) > 50000);
        mostrarProductos(filtrados);
    })
}

obtenerProductos();