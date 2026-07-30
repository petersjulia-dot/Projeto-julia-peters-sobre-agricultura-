document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Rolagem Suave para os Links do Menu
    const linksDoMenu = document.querySelectorAll('nav ul li a');

    linksDoMenu.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Impede o comportamento padrão de pulo do link
            
            const idDoAlvo = link.getAttribute('href');
            const secaoAlvo = document.querySelector(idDoAlvo);

            if (secaoAlvo) {
                // Rola até a seção com efeito suave
                secaoAlvo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Animação de Surgimento (Fade-in) ao Rolar a Página
    const secoesParaAnimar = document.querySelectorAll('.section, .card');

    // Configuração do observador: ativa quando 15% do elemento aparece na tela
    const opcoesDoObservador = {
        root: null,
        threshold: 0.15
    };

    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target); // Para de observar após animar
            }
        });
    }, opcoesDoObservador);

    secoesParaAnimar.forEach(secao => {
        // Adiciona a classe inicial de animação e começa a observar
        secao.classList.add('escondido');
        observador.observe(secao);
    });
});