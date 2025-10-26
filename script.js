const FIREBASE_URL = "https://operacional-bcs-default-rtdb.firebaseio.com/grupos";

const form = document.getElementById("equip-form");
const grupoInput = document.getElementById("grupo");
const nomeInput = document.getElementById("nome");
const codigoInput = document.getElementById("codigo");
const valorInput = document.getElementById("valor");
const gruposMenu = document.getElementById("grupos-menu");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const grupo = grupoInput.value.trim();
  const nome = nomeInput.value.trim();
  const codigo = codigoInput.value.trim();
  const valor = valorInput.value.trim();

  if (grupo && nome && codigo && valor) {
    fetch(`${FIREBASE_URL}/${grupo}/${codigo}.json`, {
      method: "PUT",
      body: JSON.stringify({ nome, codigo, valor })
    })
    .then(() => {
      alert("Equipamento cadastrado com sucesso!");
      form.reset();
      carregarEquipamentosPorGrupo();
    })
    .catch(() => alert("Erro ao cadastrar"));
  }
});

function carregarEquipamentosPorGrupo() {
  fetch(`${FIREBASE_URL}.json`)
    .then(res => res.json())
    .then(data => {
      gruposMenu.innerHTML = "";
      if (!data) return;

      for (const grupo in data) {
        const grupoDiv = document.createElement("div");
        grupoDiv.className = "grupo-bloco";

        const titulo = document.createElement("h3");
        titulo.textContent = `▶ ${grupo}`;
        titulo.className = "grupo-titulo";
        titulo.onclick = () => {
          const lista = grupoDiv.querySelector("ul");
          const isExpanded = lista.classList.contains("expanded");
          lista.classList.toggle("expanded");
          titulo.textContent = `${isExpanded ? "▶" : "▼"} ${grupo}`;
        };
        grupoDiv.appendChild(titulo);

        const ul = document.createElement("ul");

        const lista = Object.values(data[grupo]);
        lista.sort((a, b) => a.nome.localeCompare(b.nome)); // ✅ ordenação por nome

        lista.forEach(equip => {
          const li = document.createElement("li");
          li.textContent = `${equip.codigo} - ${equip.nome} (R$ ${equip.valor})`;

          const editBtn = document.createElement("button");
          editBtn.textContent = "✏️";
          editBtn.onclick = () => {
            const novoGrupo = prompt("Novo grupo:", grupo);
            const novoNome = prompt("Novo nome:", equip.nome);
            const novoCodigo = prompt("Novo código:", equip.codigo);
            const novoValor = prompt("Novo valor:", equip.valor);
            if (novoGrupo && novoNome && novoCodigo && novoValor) {
              editarEquipamento(grupo, equip.codigo, novoGrupo, novoCodigo, novoNome, novoValor);
            }
          };

          const deleteBtn = document.createElement("button");
          deleteBtn.textContent = "⌫";
          deleteBtn.onclick = () => {
            if (confirm("Confirmar exclusão?")) {
              excluirEquipamento(grupo, equip.codigo);
            }
          };

          li.appendChild(editBtn);
          li.appendChild(deleteBtn);
          ul.appendChild(li);
        });

        grupoDiv.appendChild(ul);
        gruposMenu.appendChild(grupoDiv);
      }
    })
    .catch(() => {
      gruposMenu.innerHTML = "<p>Erro ao carregar os dados.</p>";
    });
}

function editarEquipamento(grupoAntigo, codigoAntigo, novoGrupo, novoCodigo, novoNome, novoValor) {
  excluirEquipamento(grupoAntigo, codigoAntigo);
  fetch(`${FIREBASE_URL}/${novoGrupo}/${novoCodigo}.json`, {
    method: "PUT",
    body: JSON.stringify({ nome: novoNome, codigo: novoCodigo, valor: novoValor })
  })
  .then(() => {
    alert("Equipamento editado!");
    carregarEquipamentosPorGrupo();
  });
}

function excluirEquipamento(grupo, codigo) {
  fetch(`${FIREBASE_URL}/${grupo}/${codigo}.json`, {
    method: "DELETE"
  })
  .then(() => {
    alert("Equipamento excluído!");
    carregarEquipamentosPorGrupo();
  });
}

carregarEquipamentosPorGrupo();
