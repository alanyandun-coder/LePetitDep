function login(){

    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuario = usuarios.find(u =>
        u.correo === correo &&
        u.password === password
    );

    if(!usuario){
        alert("Correo o contraseña incorrectos.");
        return;
    }

    localStorage.setItem(
        "usuarioActual",
        JSON.stringify(usuario)
    );

    alert("Bienvenido " + usuario.nombre);

    window.location.href = "menu.html";

}