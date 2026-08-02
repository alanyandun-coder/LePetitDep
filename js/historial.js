const historial =
JSON.parse(localStorage.getItem("pedidos")) || [];

const contenedor =
document.getElementById("historial");

if(historial.length===0){

    contenedor.innerHTML="<p>No existen pedidos.</p>";

}else{

    historial.forEach(pedido=>{

        let productos="";

        pedido.productos.forEach(p=>{

            productos +=
            `<li>${p.nombre} x ${p.cantidad}</li>`;

        });

        contenedor.innerHTML += `

        <div class="producto">

        <h3>Orden #${pedido.numero}</h3>

        <p>${pedido.fecha}</p>

        <ul>

        ${productos}

        </ul>

        <strong>

        Total: $${pedido.total.toFixed(2)}

        </strong>

        </div>

        `;

    });

}