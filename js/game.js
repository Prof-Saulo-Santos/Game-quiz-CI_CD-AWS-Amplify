const QUESTIONS = {
    geral: [
        {
            q: 'Qual é o maior país do mundo em extensão territorial?',
            opts: ['China', 'Rússia', 'Canadá', 'Brasil'],
            a: 1,
        },
        { q: 'Quantos países existem no mundo?', opts: ['178', '195', '210', '187'], a: 1 },
        {
            q: 'Qual é o oceano mais profundo do mundo?',
            opts: ['Atlântico', 'Índico', 'Pacífico', 'Ártico'],
            a: 2,
        },
        {
            q: 'Qual é a capital da Austrália?',
            opts: ['Sydney', 'Melbourne', 'Brisbane', 'Camberra'],
            a: 3,
        },
        { q: 'Quantos continentes existem na Terra?', opts: ['5', '6', '7', '8'], a: 2 },
        {
            q: 'Qual língua tem mais falantes nativos no mundo?',
            opts: ['Inglês', 'Mandarim', 'Espanhol', 'Hindi'],
            a: 1,
        },
        {
            q: 'Qual é o animal terrestre mais rápido?',
            opts: ['Leão', 'Guepardo', 'Cavalo', 'Avestruz'],
            a: 1,
        },
        { q: 'Quantos lados tem um hexágono?', opts: ['5', '6', '7', '8'], a: 1 },
        {
            q: 'Qual planeta é conhecido como o Planeta Vermelho?',
            opts: ['Júpiter', 'Saturno', 'Marte', 'Vênus'],
            a: 2,
        },
        {
            q: 'Quem escreveu "Dom Quixote"?',
            opts: ['Shakespeare', 'Cervantes', 'Dante', 'Homero'],
            a: 1,
        },
    ],
    ciencia: [
        { q: 'Qual é a fórmula química da água?', opts: ['CO₂', 'H₂O₂', 'H₂O', 'NaCl'], a: 2 },
        {
            q: 'Quantos elementos existem na tabela periódica?',
            opts: ['98', '108', '118', '128'],
            a: 2,
        },
        {
            q: 'Quem formulou a Teoria da Relatividade?',
            opts: ['Newton', 'Tesla', 'Einstein', 'Curie'],
            a: 2,
        },
        { q: 'Qual é o símbolo químico do Ouro?', opts: ['Go', 'Ou', 'Ag', 'Au'], a: 3 },
        {
            q: 'A velocidade da luz é aproximadamente:',
            opts: ['300 km/s', '3.000 km/s', '300.000 km/s', '30.000 km/s'],
            a: 2,
        },
        {
            q: 'DNA significa:',
            opts: [
                'Dinâmica Nuclear Ativa',
                'Ácido Desoxirribonucleico',
                'Ácido Dinitrogênio',
                'Nenhuma das anteriores',
            ],
            a: 1,
        },
        {
            q: 'Qual gás é mais abundante na atmosfera terrestre?',
            opts: ['Oxigênio', 'Dióxido de Carbono', 'Nitrogênio', 'Argônio'],
            a: 2,
        },
        { q: 'Quantos ossos tem um adulto humano?', opts: ['206', '196', '215', '187'], a: 0 },
        {
            q: 'O que estuda a sismologia?',
            opts: ['Estrelas', 'Terremotos', 'Mares', 'Fósseis'],
            a: 1,
        },
        {
            q: 'Qual é o menor planeta do Sistema Solar?',
            opts: ['Marte', 'Vênus', 'Mercúrio', 'Plutão'],
            a: 2,
        },
    ],
    historia: [
        { q: 'Em que ano o Brasil foi descoberto?', opts: ['1492', '1500', '1510', '1498'], a: 1 },
        {
            q: 'Quem foi o primeiro presidente do Brasil?',
            opts: ['D. Pedro II', 'Getúlio Vargas', 'Tiradentes', 'Deodoro da Fonseca'],
            a: 3,
        },
        {
            q: 'A Segunda Guerra Mundial terminou em:',
            opts: ['1943', '1944', '1945', '1946'],
            a: 2,
        },
        { q: 'A Revolução Francesa ocorreu em:', opts: ['1776', '1789', '1804', '1815'], a: 1 },
        {
            q: 'Quem conquistou o Egito na Antiguidade?',
            opts: ['César', 'Napoleão', 'Alexandre, o Grande', 'Carlomagno'],
            a: 2,
        },
        {
            q: 'A Primeira Guerra Mundial começou em:',
            opts: ['1912', '1913', '1914', '1918'],
            a: 2,
        },
        {
            q: 'Em que século ocorreu a Revolução Industrial?',
            opts: ['XVI', 'XVII', 'XVIII', 'XIX'],
            a: 2,
        },
        {
            q: 'Cleopatra foi rainha de qual país antigo?',
            opts: ['Roma', 'Grécia', 'Pérsia', 'Egito'],
            a: 3,
        },
        { q: 'O Muro de Berlim caiu em:', opts: ['1987', '1988', '1989', '1990'], a: 2 },
        {
            q: 'Quem proclamou a República no Brasil?',
            opts: ['D. Pedro I', 'D. Pedro II', 'Marechal Deodoro', 'Tiradentes'],
            a: 2,
        },
    ],
    tech: [
        {
            q: 'Quem criou o Linux?',
            opts: ['Bill Gates', 'Steve Jobs', 'Linus Torvalds', 'Dennis Ritchie'],
            a: 2,
        },
        {
            q: 'HTML significa:',
            opts: [
                'HyperText Markup Language',
                'High Tech Modern Language',
                'HyperText Modern Link',
                'HyperLink Text Markup',
            ],
            a: 0,
        },
        {
            q: 'Qual empresa desenvolveu o JavaScript?',
            opts: ['Microsoft', 'Google', 'Netscape', 'Apple'],
            a: 2,
        },
        {
            q: 'O que significa CPU?',
            opts: [
                'Central Process Unit',
                'Central Processing Unit',
                'Computer Process Unit',
                'Core Processing Unit',
            ],
            a: 1,
        },
        {
            q: 'Qual linguagem é conhecida como a linguagem da Web?',
            opts: ['Python', 'Java', 'JavaScript', 'PHP'],
            a: 2,
        },
        {
            q: 'GPS significa:',
            opts: [
                'Global Positioning System',
                'General Positioning Service',
                'Global Positioning Service',
                'Geographic Position System',
            ],
            a: 0,
        },
        {
            q: 'O que é RAM?',
            opts: [
                'Read Access Memory',
                'Random Access Memory',
                'Remote Access Memory',
                'Read Array Memory',
            ],
            a: 1,
        },
        {
            q: 'Quem fundou a Apple?',
            opts: ['Bill Gates', 'Steve Jobs', 'Elon Musk', 'Mark Zuckerberg'],
            a: 1,
        },
        {
            q: 'CSS significa:',
            opts: [
                'Creative Style Sheets',
                'Cascading Style Sheets',
                'Colored Style Sheets',
                'Computer Style Sheets',
            ],
            a: 1,
        },
        {
            q: 'Qual foi o primeiro sistema operacional da Microsoft?',
            opts: ['Windows', 'MS-DOS', 'OS/2', 'UNIX'],
            a: 1,
        },
    ],
};

const CAT_LABELS = {
    geral: '🌍 Geral',
    ciencia: '🔬 Ciência',
    historia: '📜 História',
    tech: '💻 Tecnologia',
};
const LETTERS = ['A', 'B', 'C', 'D'];

let selectedCat = 'geral',
    questions = [],
    currentQ = 0,
    score = 0,
    answers = [];
let timerInterval, timeLeft;
const TIMER = 20;

// ── Seleção de categoria ──────────────────────────────────────
document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedCat = btn.dataset.cat;
    });
});

document.getElementById('start-btn').addEventListener('click', startQuiz);
document
    .getElementById('play-again-btn')
    .addEventListener('click', () => showScreen('start-screen'));

// ── Utilitários de tela ───────────────────────────────────────
function showScreen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ── Iniciar Quiz ──────────────────────────────────────────────
function startQuiz() {
    questions = [...QUESTIONS[selectedCat]].sort(() => Math.random() - 0.5).slice(0, 10);
    currentQ = 0;
    score = 0;
    answers = [];
    setupDots();
    showScreen('quiz-screen');
    loadQuestion();
}

// ── Dots de progresso ─────────────────────────────────────────
function setupDots() {
    const dots = document.getElementById('progress-dots');
    dots.innerHTML = '';
    questions.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' current' : '');
        d.id = 'dot-' + i;
        dots.appendChild(d);
    });
}

// ── Carregar Pergunta ─────────────────────────────────────────
function loadQuestion() {
    clearInterval(timerInterval);
    timeLeft = TIMER;
    const q = questions[currentQ];

    document.getElementById('q-counter').textContent = `${currentQ + 1}/${questions.length}`;
    document.getElementById('category-badge').textContent = CAT_LABELS[selectedCat];
    document.getElementById('question-text').textContent = q.q;
    document.getElementById('feedback').textContent = '';
    document.getElementById('timer-text').textContent = TIMER;
    document.getElementById('timer-bar').style.width = '100%';
    document.getElementById('timer-bar').style.background =
        'linear-gradient(90deg,#64ffda,#00b4d8)';

    const opts = document.getElementById('options');
    opts.innerHTML = '';
    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.innerHTML = `<span class="option-letter">${LETTERS[i]}</span>${opt}`;
        btn.addEventListener('click', () => selectOption(i));
        opts.appendChild(btn);
    });

    // Timer regressivo
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer-text').textContent = timeLeft;
        document.getElementById('timer-bar').style.width = (timeLeft / TIMER) * 100 + '%';
        if (timeLeft <= 7)
            document.getElementById('timer-bar').style.background =
                'linear-gradient(90deg,#ffd166,#ef476f)';
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectOption(-1);
        }
    }, 1000);
}

// ── Selecionar Resposta ───────────────────────────────────────
function selectOption(chosen) {
    clearInterval(timerInterval);
    const q = questions[currentQ];
    const opts = document.querySelectorAll('.option');

    opts.forEach((btn) => (btn.style.cursor = 'not-allowed'));

    const correct = chosen === q.a;
    if (correct) score += timeLeft > 10 ? 15 : timeLeft > 5 ? 10 : 5;

    if (chosen >= 0) opts[chosen].classList.add(correct ? 'correct' : 'wrong');
    opts[q.a].classList.add('correct');

    const fb = document.getElementById('feedback');
    if (chosen === -1) {
        fb.textContent = '⏱ Tempo esgotado!';
        fb.style.color = '#ff6b6b';
    } else if (correct) {
        fb.textContent = '✅ Correto! +' + (timeLeft > 10 ? 15 : timeLeft > 5 ? 10 : 5) + ' pts';
        fb.style.color = '#64ffda';
    } else {
        fb.textContent = `❌ Errado! Resposta: ${LETTERS[q.a]}`;
        fb.style.color = '#ff6b6b';
    }

    answers.push({ q: q.q, chosen, correct, correct_idx: q.a, opts: q.opts });

    const dot = document.getElementById('dot-' + currentQ);
    dot.classList.remove('current');
    dot.classList.add(correct ? 'done-correct' : 'done-wrong');

    setTimeout(() => {
        currentQ++;
        if (currentQ < questions.length) {
            document.getElementById('dot-' + currentQ)?.classList.add('current');
            loadQuestion();
        } else {
            showResult();
        }
    }, 1200);
}

// ── Exibir Resultado Final ────────────────────────────────────
function showResult() {
    const total = questions.length;
    const correct = answers.filter((a) => a.correct).length;
    const pct = Math.round((correct / total) * 100);

    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '😊' : pct >= 40 ? '😅' : '😬';
    const title =
        pct >= 80
            ? 'Excelente!'
            : pct >= 60
              ? 'Muito Bom!'
              : pct >= 40
                ? 'Pode Melhorar'
                : 'Continue Estudando!';

    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('result-title').textContent = title;
    document.getElementById('ring-score').textContent = pct + '%';
    document.getElementById('score-ring').style.setProperty('--val', pct + '%');
    document.getElementById('rs-correct').textContent = correct;
    document.getElementById('rs-wrong').textContent = total - correct;
    document.getElementById('rs-score').textContent = score;

    const review = document.getElementById('result-review');
    review.innerHTML =
        '<div style="font-size:.7rem;color:#8892b0;letter-spacing:1px;text-transform:uppercase;margin-bottom:10px">REVISÃO</div>';
    answers.forEach((a) => {
        const div = document.createElement('div');
        div.className = 'review-item ' + (a.correct ? 'correct' : 'wrong');
        div.innerHTML = `<div class="rv-q">${a.q}</div>
      <div class="rv-a">
        ${
            a.correct
                ? `<span class="rv-correct">✓ ${a.opts[a.correct_idx]}</span>`
                : `<span class="rv-wrong">✗ ${a.chosen >= 0 ? a.opts[a.chosen] : 'Tempo esgotado'}</span>
             <span class="rv-correct"> → ${a.opts[a.correct_idx]}</span>`
        }
      </div>`;
        review.appendChild(div);
    });

    showScreen('result-screen');
}
