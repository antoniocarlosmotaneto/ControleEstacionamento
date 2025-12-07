function togglePassword() {
  const campo = document.getElementById("senhaLogin");
  campo.type = campo.type === "password" ? "text" : "password";
}

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailLogin.value;
  const senha = senhaLogin.value;
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const user = usuarios.find(u => u.email === email && u.senha === senha);

  if (!user) {
    loginError.textContent = "E-mail ou senha incorretos!";
    return;
  }

  localStorage.setItem("logado", JSON.stringify(user));
  window.location.href = "estacionamento_controle_carros.html";
});
