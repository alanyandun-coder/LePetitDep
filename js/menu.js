const usuario = JSON.parse(localStorage.getItem("usuarioActual"));

if(!usuario){
    window.location.href="login.html";
}

document.getElementById("saludo").innerHTML =
"Bienvenido " + usuario.nombre;

const productos = [

    {
        id:1,
        nombre:"Espresso",
        precio:2.50
    },

    {
        id:2,
        nombre:"Capuccino",
        precio:3.00
    },

    {
        id:3,
        nombre:"Latte",
        precio:3.50
    },

    {
        id:4,
        nombre:"Croissant",
        precio:2.00
    },

    {
        id:5,
        nombre:"Muffin",
        precio:2.75
    },

    {
        id:6,
        nombre:"Brownie",
        precio:3.25
    }

];

const contenedor =
document.getElementById("productos");

productos.forEach(producto=>{

contenedor.innerHTML +=`

<div class="producto">

<h3>${producto.nombre}</h3>

<p>$${producto.precio.toFixed(2)}</p>

<button onclick="agregar(${producto.id})">

Agregar

</button>

</div>

`;

});

function agregar(id){

    let carrito =
    JSON.parse(localStorage.getItem("carrito")) || [];

    const producto =
    productos.find(p=>p.id===id);

    const existe =
    carrito.find(p=>p.id===id);

    if(existe){

        existe.cantidad++;

    }else{

        carrito.push({

            ...producto,

            cantidad:1

        });

    }

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    alert("Producto agregado al carrito");

}

function cerrarSesion(){

    localStorage.removeItem("usuarioActual");

    window.location.href="index.html";

}