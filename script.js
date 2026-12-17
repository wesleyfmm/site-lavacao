// Número de WhatsApp da Estética Automotiva (55 + DDD + Número)
const WHATSAPP_ESTETICA = "5547996505230";

let porteAtual = "hatch";
let porteLabelAtual = "Hatch / Compacto";

// Atualiza os valores dos cards conforme o porte do veículo selecionado
const botoesPorte = document.querySelectorAll(".vehicle-btn");
const cardsServico = document.querySelectorAll(".service-card");

botoesPorte.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesPorte.forEach(btn => btn.classList.remove("active"));
    botao.classList.add("active");

    porteAtual = botao.getAttribute("data-porte");
    porteLabelAtual = botao.getAttribute("data-label");

    cardsServico.forEach(card => {
      const novoValor = card.getAttribute(`data-${porteAtual}`);
      const elementoPreco = card.querySelector(".price");
      elementoPreco.textContent = `R$ ${novoValor}`;
    });
  });
});

// Envia o pedido de agendamento já com o serviço, porte do carro e valor
const botoesServico = document.querySelectorAll(".btn-card");

botoesServico.forEach(botao => {
  botao.addEventListener("click", () => {
    const card = botao.closest(".service-card");
    const servico = botao.getAttribute("data-servico");
    const valor = card.querySelector(".price").textContent;

    const mensagem =
      `Olá! Vi os pacotes no site e gostaria de agendar:\n\n` +
      `*Serviço:* ${servico}\n` +
      `*Porte do Veículo:* ${porteLabelAtual}\n` +
      `*Valor estimado:* ${valor}\n\n` +
      `Quais horários vocês têm disponíveis?`;

    abrirWhatsApp(mensagem);
  });
});

// Botões gerais de orçamento rápido
const botoesGerais = document.querySelectorAll(".btn-wpp-geral");

botoesGerais.forEach(botao => {
  botao.addEventListener("click", () => {
    const mensagem = "Olá! Vim pelo site e gostaria de tirar uma dúvida / pedir um orçamento para o meu carro.";
    abrirWhatsApp(mensagem);
  });
});

function abrirWhatsApp(texto) {
  const url = `https://wa.me{WHATSAPP_ESTETICA}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}
