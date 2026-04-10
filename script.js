let timers = { parada: null, rcp: null, adrenalina: null };
let startTimes = { parada: 0, rcp: 0, adrenalina: 0 };
let logEvents = [];

function formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    let m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    let s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function updateLog(msg) {
    const time = new Date().toLocaleTimeString();
    const resp = document.getElementById('responsavel').value || "Equipe";
    const entry = `[${time}] ${resp}: ${msg}`;
    logEvents.push(entry);
    document.getElementById('log-content').innerText = logEvents.join('\n');
}

// Lógica de Start/Stop genérica
function toggleTimer(type, displayId, btnId) {
    const btn = document.getElementById(btnId);
    if (!timers[type]) {
        startTimes[type] = Date.now();
        timers[type] = setInterval(() => {
            const diff = Date.now() - startTimes[type];
            document.getElementById(displayId).innerText = formatTime(diff);
        }, 1000);
        btn.innerText = "Stop " + type.charAt(0).toUpperCase() + type.slice(1);
        updateLog("Iniciou " + type);
    } else {
        clearInterval(timers[type]);
        timers[type] = null;
        btn.innerText = "Start " + type.charAt(0).toUpperCase() + type.slice(1);
        updateLog("Parou " + type);
    }
}

document.getElementById('btn-parada').onclick = () => toggleTimer('parada', 'display-parada', 'btn-parada');
document.getElementById('btn-rcp').onclick = () => toggleTimer('rcp', 'display-rcp', 'btn-rcp');

document.getElementById('btn-adrenalina').onclick = () => {
    // Adrenalina geralmente reseta o ciclo de contagem ao aplicar
    startTimes.adrenalina = Date.now();
    if(!timers.adrenalina) {
        timers.adrenalina = setInterval(() => {
            const diff = Date.now() - startTimes.adrenalina;
            document.getElementById('display-adrenalina').innerText = formatTime(diff);
        }, 1000);
    }
    updateLog("Aplicou Adrenalina (1mg)");
};

document.getElementById('btn-reg-med').onclick = () => {
    const med = document.getElementById('outra-med').value;
    if(med) {
        updateLog(`Medicação: ${med}`);
        document.getElementById('outra-med').value = "";
    }
};

document.getElementById('btn-choque').onclick = () => {
    const j = document.getElementById('joules').value;
    updateLog(`Choque aplicado: ${j || 200}J`);
};

document.getElementById('btn-finalizar').onclick = () => {
    Object.keys(timers).forEach(k => clearInterval(timers[k]));
    updateLog("ATENDIMENTO FINALIZADO");
};

document.getElementById('btn-reset').onclick = () => {
    if(confirm("Deseja resetar todos os dados?")) {
        location.reload();
    }
};