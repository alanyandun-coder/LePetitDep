let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

mostrarCarrito();

function mostrarCarrito(){

    const lista = document.getElementById("listaCarrito");
    const total = document.getElementById("total");

    lista.innerHTML="";

    let suma=0;

    if(carrito.length===0){

        lista.innerHTML="<p>El carrito está vacío.</p>";
        total.innerHTML="";
        return;

    }

    carrito.forEach((producto,index)=>{

        suma += producto.precio * producto.cantidad;

        lista.innerHTML += `

        <div class="producto">

            <h3>${producto.nombre}</h3>

            <p>Precio: $${producto.precio}</p>

            <p>Cantidad: ${producto.cantidad}</p>

            <button onclick="sumar(${index})">+</button>

            <button onclick="restar(${index})">-</button>

        </div>

        `;

    });

    total.innerHTML="Total: $" + suma.toFixed(2);

}

function sumar(i){

    carrito[i].cantidad++;

    guardar();

}

function restar(i){

    carrito[i].cantidad--;

    if(carrito[i].cantidad<=0){

        carrito.splice(i,1);

    }

    guardar();

}

function guardar(){

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    mostrarCarrito();

}

function realizarPedido(){

    if(carrito.length===0){

        alert("El carrito está vacío.");

        return;

    }

    let pedidos =
    JSON.parse(localStorage.getItem("pedidos")) || [];

    let total = 0;

    carrito.forEach(p=>{

        total += p.precio * p.cantidad;

    });

    const pedido = {

        numero: pedidos.length + 1,

        fecha: new Date().toLocaleString(),

        productos: carrito,

        total: total

    };

    pedidos.push(pedido);

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    localStorage.removeItem("carrito");

    alert("Pedido realizado correctamente.\nOrden #" + pedido.numero);

    window.location.href="historial.html";

}