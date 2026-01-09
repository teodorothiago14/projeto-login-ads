// ===== LOGIN =====
function login() {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuario === "" || senha === "") {
        mensagem.style.color = "red";
        mensagem.innerText = "Preencha todos os campos!";
        return;
    }

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.senha === senha
    );

    if (usuarioEncontrado) {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "dashboard.html";
    } else {
        mensagem.style.color = "red";
        mensagem.innerText = "Usuário ou senha incorretos!";
    }
}

// ===== CADASTRO =====
function cadastrar() {
    const usuario = document.getElementById("novoUsuario").value;
    const senha = document.getElementById("novaSenha").value;
    const mensagem = document.getElementById("mensagemCadastro");

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuario === "" || senha === "") {
        mensagem.style.color = "red";
        mensagem.innerText = "Preencha todos os campos!";
        return;
    }

    const existe = usuarios.some(u => u.usuario === usuario);
    if (existe) {
        mensagem.style.color = "red";
        mensagem.innerText = "Usuário já cadastrado!";
        return;
    }

    // Validação de senha forte
    const temLetra = /[a-zA-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);

    if (senha.length < 8 || !temLetra || !temNumero) {
        mensagem.style.color = "red";
        mensagem.innerText =
            "Senha fraca! Use no mínimo 8 caracteres, com letras e números.";
        return;
    }

    usuarios.push({ usuario, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    localStorage.setItem("usuarioLogado", usuario);
    window.location.href = "dashboard.html";
}

// ===== DASHBOARD =====
function carregarUsuario() {
    const usuario = localStorage.getItem("usuarioLogado");
    const elemento = document.getElementById("usuarioLogado");

    if (elemento && usuario) {
        elemento.innerText = `Olá, ${usuario}! Você está logado.`;
    }
}
// ===== LOGOUT =====
function logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
}
function protegerDashboard() {
    const usuario = localStorage.getItem("usuarioLogado");

    if (!usuario && window.location.pathname.includes("dashboard.html")) {
        window.location.href = "index.html";
    }
}

protegerDashboard();



