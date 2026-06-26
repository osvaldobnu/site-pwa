function favoritar(local) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  if (!favoritos.includes(local)) {
    favoritos.push(local);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    alert("Adicionado aos favoritos!");
  } else {
    alert("Já está nos favoritos!");
  }
}

// só pra debug inicial (pode remover depois)
console.log("Favoritos:", JSON.parse(localStorage.getItem("favoritos")));

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("Service Worker registrado!"))
    .catch(err => console.log("Erro:", err));
}