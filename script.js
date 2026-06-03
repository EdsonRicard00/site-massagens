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

function iniciarAgendamento(modalidade) {
    // Número do seu amigo (coloque o dele aqui)
    const telefone = "5511999999999"; 
    
    // Monta a mensagem personalizada
    const texto = `Olá! Gostaria de agendar uma sessão de massagem: ${modalidade}. Pode me passar os horários disponíveis?`;
    
    // Codifica para a URL (para tratar espaços e acentos)
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
    
    // Abre em uma nova aba
    window.open(url, '_blank');
}