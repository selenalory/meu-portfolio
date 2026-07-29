// ==== Configuração / brilhos ==== //
const bgSymbols = ['·', '·', '·', '·', '·', // pontinhos repetidos = maioria das estrelas
    '.', '.', '.',
    '✦', '✧', '⋆', '★', '☆', // estrelas de tamanhos diferentes
    '✨',                     // brilho
    '.',                      // cometa raro
    '+', '✛'                  // cruzinhas espalhadas
];

const totalStars = 90; // Número total de estrelas

// Símbolos que saem no rastro do cursor 
const cursonSymbols = ['✦', '✧', '+', '⋆'];

// ==== Fundo com brilhinhos piscando ==== //
const starsLayer = document.getElementById('stars-layer');

for (let i = 0; i < totalStars; i++) {
    // Loop para criar cada estrela
    const star = document.createElement('span');
    // Cria um elemento <span> para cada estrela
    star.className = 'bg-star';
    // Adiciona a classe CSS 'bg-star' para estilização
    star.textContent = bgSymbols[Math.floor(Math.random() * bgSymbols.length)];
    // Escolhe um símbolo aleatório do array bgSymbols

    // posição aleatória na tela
    star.style.left = Math.random() * 100 + 'vw';
    // Posição horizontal aleatória
    star.style.top = Math.random() * 100 + 'vh';
    // Posição vertical aleatória

    // tamanho e velocidade de piscar aleatórios, pra não ficar tudo igual
    star.style.fontSize = (10 + Math.random() * 14) + 'px';
    // Tamanho aleatório entre 10px e 24px
    star.style.animationDuration = (2 + Math.random() * 3) + 's';
    // Duração da animação aleatória entre 2s e 5s
    star.style.animationDelay = (Math.random() * 3) + 's';
    // Atraso aleatório da animação entre 0s e 3s

    starsLayer.appendChild(star);
    // Adiciona a estrela ao layer de estrelas
}

// ==== Brilho que aparece atrás do cursor ao mover ==== //
let lastSpawn = 0; // Timestamp do último brilho gerado
const spawnEveryMs = 40; // Intervalo mínimo entre brilhos (em milissegundos)

document.addEventListener('mousemove', (e) => {
    const now = Date.now(); // Timestamp atual
    if (now - lastSpawn < spawnEveryMs) return; // Se não passou o intervalo, não gera brilho
    lastSpawn = now; // Atualiza o timestamp do último brilho gerado

    const glow = document.createElement('span'); // Cria um elemento <span> para o brilho
    glow.className = 'cursor-glow'; // Adiciona a classe CSS 'cursor-glow' para estilização
    glow.textContent = cursonSymbols[Math.floor(Math.random() * cursonSymbols.length)]; // Escolhe um símbolo aleatório do array cursonSymbols

    // pequeno desvio aleatório pra não ficar tudo em cima do cursor
    const offsetX = (Math.random() - 0.5) * 12; // Desvio horizontal aleatório entre -6px e 6px
    const offsetY = (Math.random() - 0.5) * 12; // Desvio vertical aleatório entre -6px e 6px

    glow.style.left = (e.clientX + offsetX) + 'px'; // Define a posição horizontal do brilho
    glow.style.top = (e.clientY + offsetY) + 'px'; // Define a posição vertical do brilho

    document.body.appendChild(glow); // Adiciona o brilho ao body

    // remove o elemento do DOM depois que a animação termina
    glow.addEventListeber('animationend', () => glow.remove()); // Remove o brilho do DOM após a animação terminar
})