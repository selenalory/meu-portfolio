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
    glow.addEventListener('animationend', () => glow.remove()); // Remove o brilho do DOM após a animação terminar
});

// ==== Projetos: botão "Ver mais projetos" ==== //
const pjToggle = document.getElementById('pj-toggle'); // Botão "Ver mais projetos"
const pjMore = document.getElementById('pj-more'); // Grade com os projetos complementares (começa escondida)

if (pjToggle && pjMore) {
    pjToggle.addEventListener('click', () => {
        const vaiAbrir = pjMore.hidden; // Se está escondida, vai abrir
        pjMore.hidden = !vaiAbrir; // Mostra ou esconde a grade
        pjToggle.setAttribute('aria-expanded', String(vaiAbrir)); // Avisa leitores de tela
        pjToggle.textContent = vaiAbrir ? 'Ver menos projetos' : 'Ver mais projetos'; // Troca o texto do botão
    });
}

// ==== Contato: copiar e-mail ==== //
const EMAIL = 'selenalory.dev@gmail.com'; // E-mail que será copiado
const copyBtn = document.getElementById('copy-email'); // Botão "Copiar e-mail"
const feedback = document.getElementById('copy-feedback'); // Texto de confirmação

// Mostra uma mensagem e apaga depois de 2,5 segundos
function showFeedback(msg) {
    feedback.textContent = msg;
    setTimeout(() => { feedback.textContent = ''; }, 2500);
}

if (copyBtn && feedback) {
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(EMAIL); // Copia usando a área de transferência do navegador
            showFeedback('E-mail copiado!');
        } catch (err) {
            // Plano B para navegadores que bloqueiam a cópia direta
            const temp = document.createElement('textarea');
            temp.value = EMAIL;
            document.body.appendChild(temp);
            temp.select();
            const ok = document.execCommand('copy');
            temp.remove();
            showFeedback(ok ? 'E-mail copiado!' : 'Não foi possível copiar. Selecione o e-mail acima.');
        }
    });
}

// =====================================================
// MINI PLAYER
// =====================================================

   const PLAYLIST = [
    {
        title: 'Neon Rain',
        artist: 'Saturn 3 Music',
        src: 'audio/neon-rain.mp3',
        category: 'Lo-fi'
    },
    {
        title: 'Going West',
        artist: 'Saavane',
        src: 'audio/going-west.mp3',
        category: 'Lo-fi'
    },
    {
        title: 'Close',
        artist: 'SoulProdMusic',
        src: 'audio/close.mp3',
        category: 'Lo-fi'
    },
    {
        title: 'Lo-fi Rhodes',
        artist: 'TuesdayNight',
        src: 'audio/lofi-rhodes.mp3',
        category: 'Lo-fi'
    }
];

const PLAYER_INITIAL_VOLUME = 0.2;

(function initPlayer() {
    const $ = (id) => document.getElementById(id);
    const player = $('player');
    if (!player) return;

    const audio = $('player-audio');   // elemento HTMLAudioElement que toca de verdade
    const el = {
        title: $('player-title'), artist: $('player-artist'),
        current: $('player-current'), duration: $('player-duration'),
        seek: $('player-seek'), volume: $('player-volume'),
        shuffle: $('player-shuffle'), prev: $('player-prev'), next: $('player-next'),
        repeat: $('player-repeat'), mute: $('player-mute'),
        listBtn: $('player-list-btn'), list: $('player-playlist'),
        minBtn: $('player-min'), status: $('player-status')
    };
    const playButtons = player.querySelectorAll('[data-player="play"]');  // botão da barra + botão principal

    // ---------- Estado ----------
    let index = 0;               // posição da faixa atual em PLAYLIST
    let shuffleOn = false;
    let repeatMode = 'off';      // 'off' | 'all' | 'one'
    const history = [];          // faixas já tocadas, para o botão "anterior"

    // ---------- Utilitários ----------
    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return '0:00';
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return m + ':' + String(s).padStart(2, '0');
    }

    function setIcon(button, symbolId) {
        button.querySelector('use').setAttribute('href', '#' + symbolId);
    }

    // Atualiza a parte "preenchida" da barra (usada pelo CSS via --fill)
    function setFill(range) {
        range.style.setProperty('--fill', (range.value / range.max * 100) + '%');
    }

    function setStatus(message) { el.status.textContent = message; }

    // ---------- Playlist na tela ----------
    // Usa textContent (e não innerHTML) para que títulos nunca sejam interpretados como HTML.
    function renderPlaylist() {
        el.list.textContent = '';
        PLAYLIST.forEach((track, i) => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            const name = document.createElement('strong');
            const info = document.createElement('small');
            btn.type = 'button';
            btn.className = 'player__track';
            btn.dataset.index = i;
            name.textContent = track.title;
            info.textContent = track.artist + (track.category ? ' · ' + track.category : '');
            btn.append(name, info);
            li.appendChild(btn);
            el.list.appendChild(li);
        });
    }

    function markCurrentTrack() {
        el.list.querySelectorAll('.player__track').forEach((btn, i) => {
            if (i === index) btn.setAttribute('aria-current', 'true');
            else btn.removeAttribute('aria-current');
        });
    }

    // ---------- Carregar e tocar ----------
    function loadTrack(i) {
        index = i;
        const track = PLAYLIST[index];
        audio.src = track.src;   // com preload="none", o arquivo só é baixado no play()
        el.title.textContent = track.title;
        el.artist.textContent = track.artist;
        el.seek.value = 0;
        setFill(el.seek);
        el.current.textContent = '0:00';
        el.duration.textContent = '0:00';
        setStatus('');
        markCurrentTrack();
    }

    async function play() {
        try {
            await audio.play();   // play() devolve uma Promise; pode ser recusada
        } catch (err) {
            // NotAllowedError: o navegador exigiu interação do usuário
            if (err.name === 'NotAllowedError') setStatus('O navegador bloqueou a reprodução. Clique em play novamente.');
            // Outros erros de carregamento chegam pelo evento "error" abaixo
        }
    }

    function togglePlay() {
        if (audio.paused) play();
        else audio.pause();
    }

    function pickNextIndex() {
        if (shuffleOn && PLAYLIST.length > 1) {
            let n;
            do { n = Math.floor(Math.random() * PLAYLIST.length); } while (n === index);
            return n;
        }
        return (index + 1) % PLAYLIST.length;
    }

    function next() {
        history.push(index);
        if (history.length > 50) history.shift();
        loadTrack(pickNextIndex());
        play();
    }

    function previous() {
        // Depois de 3s de música, "anterior" reinicia a faixa (comportamento comum em players)
        if (audio.currentTime > 3 || history.length === 0) {
            audio.currentTime = 0;
            return;
        }
        loadTrack(history.pop());
        play();
    }

    // ---------- Eventos do áudio: a interface sempre reflete o estado real ----------
    function syncPlayState() {
        const playing = !audio.paused;
        player.classList.toggle('is-playing', playing);   // o CSS gira o disco e anima o equalizador
        playButtons.forEach((btn) => {
            setIcon(btn, playing ? 'pl-pause' : 'pl-play');
            btn.setAttribute('aria-label', playing ? 'Pausar' : 'Reproduzir');
        });
    }

    audio.addEventListener('play', syncPlayState);
    audio.addEventListener('pause', syncPlayState);

    audio.addEventListener('loadedmetadata', () => {
        el.duration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
        el.current.textContent = formatTime(audio.currentTime);
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            el.seek.value = (audio.currentTime / audio.duration) * 100;
            setFill(el.seek);
        }
    });

    audio.addEventListener('waiting', () => setStatus('Carregando…'));
    audio.addEventListener('playing', () => setStatus(''));

    audio.addEventListener('error', () => {
        setStatus('Não foi possível carregar "' + PLAYLIST[index].title + '".');
        const btn = el.list.querySelectorAll('.player__track')[index];
        if (btn) btn.classList.add('is-error');
    });

    audio.addEventListener('ended', () => {
        if (repeatMode === 'one') {          // repete a mesma faixa
            audio.currentTime = 0;
            play();
            return;
        }
        const isLast = !shuffleOn && index === PLAYLIST.length - 1;
        if (isLast && repeatMode === 'off') {   // fim da playlist: volta ao início, em pausa
            loadTrack(0);
            return;
        }
        next();                               // avança sozinho
    });

    audio.addEventListener('volumechange', () => {
        const silent = audio.muted || audio.volume === 0;
        el.volume.value = audio.muted ? 0 : audio.volume;
        setFill(el.volume);
        setIcon(el.mute, silent ? 'pl-mute' : 'pl-volume');
        el.mute.setAttribute('aria-label', silent ? 'Ativar o som' : 'Silenciar');
    });

    // ---------- Controles do usuário ----------
    playButtons.forEach((btn) => btn.addEventListener('click', togglePlay));
    el.next.addEventListener('click', next);
    el.prev.addEventListener('click', previous);

    el.seek.addEventListener('input', () => {
        if (!Number.isFinite(audio.duration)) return;   // ainda sem metadados
        audio.currentTime = (el.seek.value / 100) * audio.duration;
        setFill(el.seek);
    });

    el.volume.addEventListener('input', () => {
        audio.volume = Number(el.volume.value);
        audio.muted = audio.volume === 0;
    });

    el.mute.addEventListener('click', () => { audio.muted = !audio.muted; });

    el.shuffle.addEventListener('click', () => {
        shuffleOn = !shuffleOn;
        el.shuffle.setAttribute('aria-pressed', String(shuffleOn));
    });

    const REPEAT_LABELS = {
        off: 'Repetição: desligada',
        all: 'Repetição: todas as músicas',
        one: 'Repetição: música atual'
    };

    el.repeat.addEventListener('click', () => {
        repeatMode = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
        el.repeat.dataset.repeat = repeatMode;
        el.repeat.setAttribute('aria-label', REPEAT_LABELS[repeatMode]);
    });

    el.listBtn.addEventListener('click', () => {
        const willOpen = el.list.hidden;
        el.list.hidden = !willOpen;
        el.listBtn.setAttribute('aria-expanded', String(willOpen));
    });

    // Um único listener para todas as faixas (delegação de eventos)
    el.list.addEventListener('click', (e) => {
        const btn = e.target.closest('.player__track');
        if (!btn) return;
        loadTrack(Number(btn.dataset.index));
        play();
    });

    // ---------- Minimizar / expandir (o áudio continua tocando) ----------
    function setMinimized(minimized) {
        player.classList.toggle('is-min', minimized);
        el.minBtn.setAttribute('aria-expanded', String(!minimized));
        el.minBtn.setAttribute('aria-label', minimized ? 'Expandir player' : 'Minimizar player');
    }

    el.minBtn.addEventListener('click', () => setMinimized(!player.classList.contains('is-min')));
    setMinimized(window.matchMedia('(max-width: 600px)').matches);   // no celular começa minimizado

    // ---------- Inicialização ----------
    if (PLAYLIST.length === 0) {
        el.title.textContent = 'Playlist vazia';
        el.artist.textContent = 'Adicione músicas em audio/';
        player.querySelectorAll('button:not(#player-min), input').forEach((item) => { item.disabled = true; });
        return;
    }

    renderPlaylist();
    loadTrack(0);                          // só prepara a faixa: nada toca sem interação
    audio.volume = PLAYER_INITIAL_VOLUME;
    el.volume.value = PLAYER_INITIAL_VOLUME;
    setFill(el.volume);
    syncPlayState();
})();