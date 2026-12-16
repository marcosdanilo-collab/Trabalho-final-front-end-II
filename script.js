// ----- Dados (array de objetos, sem salvar nada) -----
let atividades = [
  { id: 1, disciplina: "JavaScript", atividade: "Estudar JavaScript", data: "2026-12-20", prioridade: "Alta",  concluida: false },
  { id: 2, disciplina: "Bootstrap",  atividade: "Praticar Bootstrap", data: "2026-12-22", prioridade: "Média", concluida: false },
  { id: 3, disciplina: "HTML e CSS", atividade: "Revisar HTML e CSS", data: "2026-12-25", prioridade: "Baixa", concluida: true }
];

let proximoId = 4;
let idParaExcluir = null;

// ----- Elementos -----
const formulario = document.getElementById("formulario");
const campoDisciplina = document.getElementById("disciplina");
const campoAtividade = document.getElementById("atividade");
const campoData = document.getElementById("data");
const campoPrioridade = document.getElementById("prioridade");
const campoBusca = document.getElementById("busca");
const campoFiltro = document.getElementById("filtro-prioridade");
const listaCards = document.getElementById("lista");
const mensagemVazia = document.getElementById("mensagem-vazia");
const areaAlerta = document.getElementById("area-alerta");
const textoModal = document.getElementById("texto-modal");
const botaoConfirmar = document.getElementById("botao-confirmar-exclusao");
const modalExcluir = new bootstrap.Modal(document.getElementById("modal-excluir"));

// ----- Validação (R2) -----
function mostrarErro(idCampo, mensagem) {
  document.getElementById("erro-" + idCampo).textContent = mensagem;
}

function limparErros() {
  mostrarErro("disciplina", "");
  mostrarErro("atividade", "");
  mostrarErro("data", "");
  mostrarErro("prioridade", "");
}

function validarFormulario() {
  let valido = true;
  limparErros();

  const disciplina = campoDisciplina.value.trim();
  const atividade = campoAtividade.value.trim();

  if (disciplina === "") {
    mostrarErro("disciplina", "Preencha a disciplina.");
    valido = false;
  } else if (disciplina.length < 3) {
    mostrarErro("disciplina", "A disciplina deve ter pelo menos 3 caracteres.");
    valido = false;
  }

  if (atividade === "") {
    mostrarErro("atividade", "Preencha a atividade.");
    valido = false;
  } else if (atividade.length < 3) {
    mostrarErro("atividade", "A atividade deve ter pelo menos 3 caracteres.");
    valido = false;
  }

  if (campoData.value === "") {
    mostrarErro("data", "Escolha a data de entrega.");
    valido = false;
  }

  if (campoPrioridade.value === "") {
    mostrarErro("prioridade", "Escolha a prioridade.");
    valido = false;
  }

  return valido;
}

// ----- Cadastro (R3) -----
function mostrarAlertaSucesso() {
  areaAlerta.innerHTML =
    '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
    "Atividade cadastrada com sucesso!" +
    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>' +
    "</div>";
}

function cadastrarAtividade(evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    return; // mantém o que foi digitado
  }

  const novaAtividade = {
    id: proximoId,
    disciplina: campoDisciplina.value.trim(),
    atividade: campoAtividade.value.trim(),
    data: campoData.value,
    prioridade: campoPrioridade.value,
    concluida: false
  };

  proximoId++; // nunca reutiliza id
  atividades.push(novaAtividade);

  formulario.reset();
  mostrarAlertaSucesso();
  atualizarTela();
}

// ----- Ações dos cards (R5) -----
function concluirAtividade(id) {
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      atividades[i].concluida = !atividades[i].concluida;
    }
  }
  atualizarTela();
}

function abrirModalExcluir(id) {
  idParaExcluir = id;
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].id === id) {
      textoModal.textContent = 'Deseja realmente excluir "' + atividades[i].atividade + '"?';
    }
  }
  modalExcluir.show();
}

function confirmarExclusao() {
  atividades = atividades.filter(function (item) {
    return item.id !== idParaExcluir;
  });
  idParaExcluir = null;
  modalExcluir.hide();
  atualizarTela();
}

// ----- Exibição (R4, R6) -----
function formatarData(dataIso) {
  const partes = dataIso.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function classePrioridade(prioridade) {
  if (prioridade === "Alta") return "prioridade-alta";
  if (prioridade === "Média") return "prioridade-media";
  return "prioridade-baixa";
}

function corBadge(prioridade) {
  if (prioridade === "Alta") return "bg-danger";
  if (prioridade === "Média") return "bg-warning text-dark";
  return "bg-success";
}

function criarCard(item) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "card card-atividade h-100 " + classePrioridade(item.prioridade);
  if (item.concluida) {
    card.classList.add("concluida");
  }

  const corpo = document.createElement("div");
  corpo.className = "card-body d-flex flex-column";

  const disciplina = document.createElement("h6");
  disciplina.className = "text-primary mb-1";
  disciplina.textContent = item.disciplina;

  const titulo = document.createElement("h5");
  titulo.className = "titulo-atividade";
  titulo.textContent = item.atividade;

  const data = document.createElement("p");
  data.className = "mb-2 text-muted";
  data.textContent = "📅 Entrega: " + formatarData(item.data);

  const linhaBadges = document.createElement("div");
  linhaBadges.className = "mb-3";

  const badgePrioridade = document.createElement("span");
  badgePrioridade.className = "badge me-2 " + corBadge(item.prioridade);
  badgePrioridade.textContent = item.prioridade;

  const badgeStatus = document.createElement("span");
  badgeStatus.className = item.concluida ? "badge bg-success-subtle text-success" : "badge bg-danger-subtle text-danger";
  badgeStatus.textContent = item.concluida ? "Concluída" : "Pendente";

  linhaBadges.appendChild(badgePrioridade);
  linhaBadges.appendChild(badgeStatus);

  const botoes = document.createElement("div");
  botoes.className = "mt-auto d-flex gap-2";

  const botaoConcluir = document.createElement("button");
  botaoConcluir.className = "btn btn-success btn-sm flex-fill";
  botaoConcluir.textContent = item.concluida ? "Reabrir" : "Concluir";
  botaoConcluir.addEventListener("click", function () {
    concluirAtividade(item.id);
  });

  const botaoExcluir = document.createElement("button");
  botaoExcluir.className = "btn btn-danger btn-sm flex-fill";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    abrirModalExcluir(item.id);
  });

  botoes.appendChild(botaoConcluir);
  botoes.appendChild(botaoExcluir);

  corpo.appendChild(disciplina);
  corpo.appendChild(titulo);
  corpo.appendChild(data);
  corpo.appendChild(linhaBadges);
  corpo.appendChild(botoes);
  card.appendChild(corpo);
  coluna.appendChild(card);

  return coluna;
}

function filtrarAtividades() {
  const texto = campoBusca.value.trim().toLowerCase();
  const prioridade = campoFiltro.value;

  return atividades.filter(function (item) {
    const textoItem = (item.disciplina + " " + item.atividade).toLowerCase();
    const combinaTexto = textoItem.includes(texto);
    const combinaPrioridade = prioridade === "" || item.prioridade === prioridade;
    return combinaTexto && combinaPrioridade;
  });
}

function mostrarAtividades() {
  const filtradas = filtrarAtividades();
  listaCards.innerHTML = "";

  for (let i = 0; i < filtradas.length; i++) {
    listaCards.appendChild(criarCard(filtradas[i]));
  }

  if (filtradas.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }
}

// ----- Contadores (R7) -----
function atualizarContadores() {
  const total = atividades.length;
  let concluidas = 0;
  for (let i = 0; i < atividades.length; i++) {
    if (atividades[i].concluida) concluidas++;
  }
  document.getElementById("contador-total").textContent = total;
  document.getElementById("contador-pendentes").textContent = total - concluidas;
  document.getElementById("contador-concluidas").textContent = concluidas;
}

function atualizarTela() {
  mostrarAtividades();
  atualizarContadores();
}

// ----- Eventos -----
formulario.addEventListener("submit", cadastrarAtividade);
campoBusca.addEventListener("input", mostrarAtividades);
campoFiltro.addEventListener("change", mostrarAtividades);
botaoConfirmar.addEventListener("click", confirmarExclusao);

atualizarTela();
