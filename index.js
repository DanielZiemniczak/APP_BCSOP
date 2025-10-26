const FIREBASE_URL = "https://operacional-bcs-default-rtdb.firebaseio.com/usuarios";

function mostrarCarregando() {
  document.getElementById("loading-overlay").style.display = "flex";
}

function esconderCarregando() {
  document.getElementById("loading-overlay").style.display = "none";
}

document.getElementById("auth-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();

  mostrarCarregando();

  fetch(`${FIREBASE_URL}/${usuario}.json`)
    .then(res => res.json())
    .then(data => {
      esconderCarregando();
      if (data && data.senha === senha) {
        window.location.href = "saida.html";
      } else {
        alert("Usuário ou senha inválidos.");
      }
    })
    .catch(error => {
      esconderCarregando();
      console.error("Erro ao validar login:", error);
      alert("Erro ao validar login.");
    });
});

document.getElementById("create-user-link").addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("popup-cadastro").style.display = "flex";
});

document.getElementById("fechar-popup").addEventListener("click", function () {
  document.getElementById("popup-cadastro").style.display = "none";
});

document.getElementById("btn-cadastrar").addEventListener("click", function () {
  const usuario = document.getElementById("novo-usuario").value.trim();
  const senha = document.getElementById("nova-senha").value.trim();
  const email = document.getElementById("novo-email").value.trim();

  if (!usuario || !senha || !email) {
    alert("Preencha todos os campos.");
    return;
  }

  mostrarCarregando();

  fetch(`${FIREBASE_URL}/${usuario}.json`)
    .then(res => res.json())
    .then(data => {
      if (data) {
        esconderCarregando();
        alert("Usuário já existe.");
        return;
      }

      // Criar novo usuário
      fetch(`${FIREBASE_URL}/${usuario}.json`, {
        method: "PUT",
        body: JSON.stringify({ senha, email })
      })
        .then(() => {
          esconderCarregando();
          alert("Usuário criado com sucesso!");

          // Limpar campos e fechar popup
          document.getElementById("popup-cadastro").style.display = "none";
          document.getElementById("novo-usuario").value = "";
          document.getElementById("nova-senha").value = "";
          document.getElementById("novo-email").value = "";

          // Login automático
          window.location.href = "saida.html";
        })
        .catch(error => {
          esconderCarregando();
          console.error("Erro ao criar usuário:", error);
          alert("Erro ao criar usuário.");
        });
    });
});
