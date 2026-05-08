// Este código garante que as ações só ocorram após a página carregar por completo
document.addEventListener('DOMContentLoaded', () => {
    
    // Função para simular uma animação de entrada (Fade In)
    // Selecionamos todos os cartões que têm a classe 'glass-card'
    const cards = document.querySelectorAll('.glass-card');
    
    // Iteramos sobre cada cartão para aplicar um atraso na animação e dar um efeito em cascata
    cards.forEach((card, index) => {
        card.style.opacity = '0'; // Começa invisível
        card.style.transform = 'translateY(20px)'; // Começa um pouco abaixo
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Timeout cria o efeito de carregar um por vez baseado no index
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index); 
    });

});

/**
 * Função responsável por capturar o clique no botão de agendamento.
 * Na prática, aqui poderíamos redirecionar o cliente para um link do WhatsApp.
 * 
 * @param {string} modalidade - O nome do serviço que o cliente clicou
 */
function iniciarAgendamento(modalidade) {
    // Exibe um alerta dinâmico na tela do cliente.
    // Dica de UX: Mensagens personalizadas aumentam a conexão com o usuário.
    alert(`Excelente escolha! Você está a um passo de agendar a sua sessão de Massagem ${modalidade}. O valor do investimento é R$ 159,99.`);
    
    // EXEMPLO DE COMO DIRECIONAR PARA O WHATSAPP (comentado):
    // const mensagem = encodeURIComponent(`Olá, gostaria de agendar uma Massagem ${modalidade}.`);
    // window.open(`https://wa.me/5511999999999?text=${mensagem}`, '_blank');
}