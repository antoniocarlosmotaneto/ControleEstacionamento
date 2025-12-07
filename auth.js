const usuarioLogado = JSON.parse(localStorage.getItem("logado"));
if (!usuarioLogado) {
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("logado");
  window.location.href = "index.html";
}
