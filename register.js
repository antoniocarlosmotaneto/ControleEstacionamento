document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailRegister.value;
  const senha = senhaRegister.value;
  const confirmar = confirmarSenha.value;
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (senha !== confirmar) {
    registerMsg.textContent = "Senhas não coincidem!";
    return;
  }

  if (usuarios.some(u => u.email === email)) {
    registerMsg.textContent = "E-mail já cadastrado!";
    return;
  }

  usuarios.push({ email, senha });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  registerMsg.style.color = "green";
  registerMsg.textContent = "Cadastro realizado! Entrando...";
  setTimeout(() => window.location.href = "index.html", 1500);
});
