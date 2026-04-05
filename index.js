let pontos = 0;

const tarefas = [
  { nome: "Leitura 20 min", pontos: 8 },
  { nome: "Anki 10 frases", pontos: 6 },
  { nome: "Exercício", pontos: 12 }
];

const recompensas = [
  { nome: "Episódio 22 min", custo: 18 },
  { nome: "Jogatina 30 min", custo: 20 }
];

// Atualiza pontos na tela
function atualizarPontos() {
  document.getElementById("pontos").innerText = pontos;
}

// Criar botões de tarefas
function carregarTarefas() {
  const div = document.getElementById("tarefas");

  tarefas.forEach(tarefa => {
    const btn = document.createElement("button");
    btn.innerText = `${tarefa.nome} (+${tarefa.pontos})`;

    btn.onclick = () => {
      pontos += tarefa.pontos;
      atualizarPontos();
    };

    div.appendChild(btn);
  });
}

// Criar botões de recompensas
function carregarRecompensas() {
  const div = document.getElementById("recompensas");

  recompensas.forEach(recompensa => {
    const btn = document.createElement("button");
    btn.innerText = `${recompensa.nome} (-${recompensa.custo})`;

    btn.onclick = () => {
      if (pontos >= recompensa.custo) {
        pontos -= recompensa.custo;
        atualizarPontos();
      } else {
        alert("Pontos insuficientes!");
      }
    };

    div.appendChild(btn);
  });
}

// Inicialização
carregarTarefas();
carregarRecompensas();
atualizarPontos();