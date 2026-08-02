function registrar() {

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;

    if (nombre === "" || correo === "" || password === "") {
        alert("Complete todos los campos.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verificar si el correo ya existe
    const existe = usuarios.find(usuario => usuario.correo === correo);

    if (existe) {
        alert("Este correo ya está registrado.");
        return;
    }

    usuarios.push({
        nombre: nombre,
        correo: correo,
        password: password
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("¡Registro exitoso!");

    window.location.href = "login.html";
}