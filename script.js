
/* ================= LOGICA E ORGANIZAÇÃO JS ================= */

// Estado Global
let stats = { regular: 0, risco: 0 };
let fontSize = 16;
let usuarioAtual = "Anónimo";

// 1. Navegação
function goTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if(target) target.classList.add('active');
    window.scrollTo(0,0);
}

// 2. Cadastro -> Fluxo para Próxima Tela
function realizarCadastro() {
    const nome = document.getElementById('reg-nome').value.trim();
    if(nome !== "") usuarioAtual = nome;
    
    // Mostra feedback e vai para o Lembrete
    alert("Bem-vindo(a), " + usuarioAtual + "! Vamos definir seu alarme.");
    goTo('lembrete');
}

// 3. Acessibilidade
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

function changeFontSize(delta) {
    fontSize += delta;
    document.documentElement.style.setProperty('--font-size-base', fontSize + 'px');
}

// 4. Lembrete e Estatísticas
function registrarDose(tipo) {
    if(tipo === 'regular') {
        stats.regular++;
        alert("Parabéns! Continue cuidando da sua saúde.");
    } else {
        stats.risco++;
        alert("Não desista. Amanhã é uma nova oportunidade.");
    }
    atualizarEstatisticas();
}

function atualizarEstatisticas() {
    document.getElementById("stat-regular").textContent = stats.regular;
    document.getElementById("stat-risco").textContent = stats.risco;

    let total = stats.regular + stats.risco;
    if(total > 0) {
        document.getElementById("progress-regular").value = (stats.regular / total) * 100;
        document.getElementById("progress-risco").value = (stats.risco / total) * 100;
    }
}

// 5. Comunidade (Posts)
function publicarPost() {
    const input = document.getElementById('postInput');
    const texto = input.value.trim();
    if(!texto) return;

    const container = document.getElementById('postsContainer');
    const post = document.createElement('div');
    post.className = 'card';
    post.innerHTML = `<strong>👤 ${usuarioAtual}:</strong><br>${texto}`;
    
    container.prepend(post);
    input.value = "";
}

// 6. Mensagens e IA
function enviarMensagem() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if(!msg) return;

    const container = document.getElementById('mensagens');
    const div = document.createElement('div');
    div.className = 'msg user';
    div.textContent = msg;
    container.appendChild(div);
    input.value = "";
    container.scrollTop = container.scrollHeight;
}

function perguntarIA() {
    const input = document.getElementById('iaInput');
    const pergunta = input.value.trim().toLowerCase();
    if(!pergunta) return;

    const container = document.getElementById('mensagensIA');
    
    // Mensagem do usuário
    const uDiv = document.createElement('div');
    uDiv.className = 'msg user';
    uDiv.textContent = input.value;
    container.appendChild(uDiv);

    // Resposta da IA
    setTimeout(() => {
        const rDiv = document.createElement('div');
        rDiv.className = 'msg bot';
        
        if(pergunta.includes("medicação") || pergunta.includes("remédio")) {
            rDiv.textContent = "⏰ A regularidade é a chave. Tente tomar sempre no mesmo horário.";
        } else if(pergunta.includes("medo") || pergunta.includes("triste")) {
            rDiv.textContent = "🌱 O que você sente é válido. A comunidade VIVA está aqui para te apoiar.";
        } else {
            rDiv.textContent = "💚 Estou aqui para ajudar. Você é forte!";
        }
        
        container.appendChild(rDiv);
        container.scrollTop = container.scrollHeight;
    }, 600);

    input.value = "";
}

// Inicialização
window.onload = () => {
    atualizarEstatisticas();
};

