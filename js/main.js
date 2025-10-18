// ============================================================
// ==== FUNÇÕES GERAIS ====
// ============================================================

/**
 * Formata um número como moeda em reais (BRL - Real brasileiro)
 * 
 * @param {number} valor - Valor numérico a ser formatado
 * @returns {string} - Valor formatado, ex: R$ 1.234,56
 */
function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', { 
    style: 'currency',    // Define o formato como moeda
    currency: 'BRL'       // Define a moeda como Real brasileiro
  }).format(valor);
}


// ============================================================
// ==== MENU LATERAL ====
// ============================================================

/**
 * Aguarda o carregamento completo do DOM antes de executar
 */
document.addEventListener('DOMContentLoaded', () => {
  // Seleciona o botão do menu (ícone de abrir/fechar)
  const menuBotao = document.getElementById('menuBotao');

  // Seleciona o menu lateral (painel que abre e fecha)
  const menuLateral = document.getElementById('menuLateral');

  // Garante que ambos os elementos existam na página antes de aplicar eventos
  if (menuBotao && menuLateral) {

    // Adiciona o comportamento de abrir/fechar o menu ao clicar no botão
    menuBotao.addEventListener('click', () => {
      menuLateral.classList.toggle('ativo'); 
      // A classe "ativo" é usada no CSS para mostrar ou esconder o menu
    });

    // Fecha o menu caso o usuário clique fora dele
    document.addEventListener('click', (e) => {
      // Se o clique NÃO for dentro do menu nem no botão, o menu é fechado
      if (!menuLateral.contains(e.target) && !menuBotao.contains(e.target)) {
        menuLateral.classList.remove('ativo');
      }
    });
  }
});
