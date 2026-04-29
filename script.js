function validarLogin() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagemErro = document.getElementById("mensagemErro");

    let usuarioCorreto = "admin";
    let senhaCorreta = "1234";

    if (usuario === "" || senha === "") {
        mensagemErro.innerText = "Preencha todos os campos.";
        return;
    }

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        window.location.href = "home.html";
    } else {
        mensagemErro.innerText = "Usuário ou senha incorretos.";
    }
}