/* ═══════════════════════════════════════════════
   MenteFocus – TDAH: Detecta & Entrena
   script.js
═══════════════════════════════════════════════ */

/* ─────────────── NAVEGACIÓN ───────────────── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  document.querySelectorAll('.nav-tab').forEach((t, i) => {
    const ids = ['home', 'test', 'games', 'tips'];
    t.classList.toggle('active', ids[i] === id);
  });
}

/* ─────────────── PREGUNTAS ────────────────── */
const questions = [
  // Inatención
  { dim: 'inat',  text: '¿Con qué frecuencia tienes dificultad para mantener la atención en tareas o actividades de juego?',      opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'inat',  text: '¿Cometes errores por descuido en el trabajo, escuela o actividades diarias?',                             opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'inat',  text: '¿Pierdes cosas necesarias para tareas (llaves, teléfono, útiles escolares)?',                            opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'inat',  text: '¿Te distraes fácilmente con estímulos externos no relacionados?',                                        opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'inat',  text: '¿Tienes dificultad para organizar tareas y actividades?',                                                opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  // Hiperactividad
  { dim: 'hiper', text: '¿Te mueves o retuerces con frecuencia cuando debes permanecer sentado?',                                 opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'hiper', text: '¿Hablas excesivamente o interrumpes conversaciones de otros?',                                           opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'hiper', text: '¿Te resulta difícil participar tranquilamente en actividades de ocio?',                                  opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'hiper', text: "¿Sientes como si estuvieras 'siempre en movimiento' o con motor interno?",                              opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  // Impulsividad
  { dim: 'impul', text: '¿Respondes antes de que terminen las preguntas o actúas sin pensar?',                                    opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'impul', text: '¿Tienes dificultad para esperar tu turno en juegos o situaciones grupales?',                             opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  { dim: 'impul', text: '¿Tomas decisiones impulsivas que luego lamentas?',                                                       opts: ['Nunca o casi nunca','Ocasionalmente','A menudo','Muy frecuentemente'] },
  // Impacto funcional
  { dim: 'func',  text: '¿Estas dificultades afectan tu rendimiento escolar o laboral?',                                          opts: ['Para nada','Levemente','Moderadamente','Significativamente'] },
  { dim: 'func',  text: '¿Estas dificultades afectan tus relaciones sociales o familiares?',                                      opts: ['Para nada','Levemente','Moderadamente','Significativamente'] },
  { dim: 'func',  text: '¿Cuánto tiempo llevan presentes estas dificultades?',                                                    opts: ['Menos de 6 meses','6 meses a 2 años','2 a 5 años','Desde la infancia'] },
];

let currentQ = 0;
let answers   = new Array(questions.length).fill(-1);

function renderQuestion() {
  const q    = questions[currentQ];
  const fill = ((currentQ) / questions.length * 100).toFixed(0);

  document.getElementById('q-fill').style.width       = fill + '%';
  document.getElementById('q-counter').textContent    = `Pregunta ${currentQ + 1} de ${questions.length}`;
  document.getElementById('q-back').style.display     = currentQ > 0 ? 'inline-flex' : 'none';
  document.getElementById('q-next').textContent       = currentQ === questions.length - 1 ? '✅ Ver Resultado' : 'Siguiente →';

  const html = `
    <div class="q-card">
      <h3>${currentQ + 1}. ${q.text}</h3>
      <div class="q-options">
        ${q.opts.map((o, i) => `
          <button class="q-opt ${answers[currentQ] === i ? 'selected' : ''}" onclick="selectOpt(${i})">
            ${['①','②','③','④'][i]} ${o}
          </button>`).join('')}
      </div>
    </div>`;

  document.getElementById('q-container').innerHTML = html;
}

function selectOpt(i) { answers[currentQ] = i; renderQuestion(); }
function qPrev()       { if (currentQ > 0) { currentQ--; renderQuestion(); } }

function qNext() {
  if (answers[currentQ] === -1) { alert('Por favor selecciona una respuesta'); return; }
  if (currentQ < questions.length - 1) { currentQ++; renderQuestion(); }
  else { showResult(); }
}

function showResult() {
  document.getElementById('test-section').style.display   = 'none';
  document.getElementById('result-section').style.display = 'block';

  // Calcular puntuaciones por dimensión
  const dims = { inat: [], hiper: [], impul: [], func: [] };
  questions.forEach((q, i) => dims[q.dim].push(answers[i]));

  const avg       = arr => arr.reduce((a, b) => a + b, 0) / arr.length / 3 * 100;
  const inatScore  = avg(dims.inat);
  const hiperScore = avg(dims.hiper);
  const impulScore = avg(dims.impul);
  const funcScore  = avg(dims.func);
  const total      = inatScore * .35 + hiperScore * .3 + impulScore * .25 + funcScore * .1;

  // Determinar nivel
  let level, levelClass, emoji, desc;
  if (total < 35) {
    level = 'Indicadores Bajos'; levelClass = 'level-low'; emoji = '✅';
    desc  = 'No se detectan indicadores significativos de TDAH. Tus respuestas sugieren un nivel funcional dentro del rango esperado. ¡Sigue practicando para mantener tu mente aguda!';
  } else if (total < 65) {
    level = 'Indicadores Moderados'; levelClass = 'level-mid'; emoji = '⚠️';
    desc  = 'Presentas algunos indicadores compatibles con TDAH en nivel moderado. Puede ser beneficioso explorar estrategias de organización y atención. Considera una evaluación profesional si estas dificultades afectan tu vida diaria.';
  } else {
    level = 'Indicadores Elevados'; levelClass = 'level-high'; emoji = '🔴';
    desc  = 'Tus respuestas muestran indicadores significativos en múltiples áreas del TDAH. Se recomienda fuertemente consultar con un neuropsicólogo o psiquiatra para una evaluación formal. Los juegos de esta app pueden ayudarte como complemento.';
  }

  // Ring SVG
  const circumference = 2 * Math.PI * 54;
  const offset        = circumference * (1 - total / 100);

  document.getElementById('result-main').innerHTML = `
    <div class="score-ring">
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="10"/>
        <circle cx="65" cy="65" r="54" fill="none" stroke="url(#rg)" stroke-width="10"
          stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
        <defs>
          <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stop-color="#7c3aed"/>
            <stop offset="100%" stop-color="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="score-num">${Math.round(total)}</div>
    </div>
    <span class="level-badge ${levelClass}">${emoji} ${level}</span>
    <p style="margin-top:.8rem;color:var(--muted);font-size:.9rem;line-height:1.6;max-width:440px;margin-left:auto;margin-right:auto">${desc}</p>`;

  // Dimensiones
  const dimData = [
    { label: 'Inatención',       score: inatScore,  color: '#7c3aed' },
    { label: 'Hiperactividad',   score: hiperScore, color: '#ef4444' },
    { label: 'Impulsividad',     score: impulScore, color: '#f59e0b' },
    { label: 'Impacto funcional',score: funcScore,  color: '#06b6d4' },
  ];

  document.getElementById('dim-grid').innerHTML = dimData.map(d => `
    <div class="dim-card">
      <div class="d-label">${d.label}</div>
      <div style="font-size:1.4rem;font-weight:900;color:${d.color}">${Math.round(d.score)}%</div>
      <div class="dim-bar"><div class="dim-bar-fill" style="width:${d.score}%;background:${d.color}"></div></div>
    </div>`).join('');

  // Recomendaciones
  const recs = [];
  if (inatScore  > 55) recs.push({ icon: '🃏', title: 'Juego recomendado: Memoria Oculta',    desc: 'Practica diariamente para mejorar tu atención sostenida y memoria visual.' });
  if (hiperScore > 55) recs.push({ icon: '🧘', title: 'Juego recomendado: Respiración 4-7-8', desc: 'Realiza la técnica de respiración 2-3 veces al día para regular la hiperactividad.' });
  if (impulScore > 55) recs.push({ icon: '🛑', title: 'Juego recomendado: Stop Signal',       desc: 'El control de impulsos mejora con práctica. Juega 10 min diarios.' });
  recs.push({ icon: '📋', title: 'Revisa las estrategias', desc: 'En la sección "Consejos" encontrarás técnicas basadas en evidencia para el día a día.' });

  document.getElementById('result-details').innerHTML = recs.map(r => `
    <div class="result-detail"><h4>${r.icon} ${r.title}</h4><p>${r.desc}</p></div>`).join('');

  gameStats.sessions++;
  saveStats();
}

function resetTest() {
  currentQ = 0;
  answers  = new Array(questions.length).fill(-1);
  document.getElementById('test-section').style.display   = 'block';
  document.getElementById('result-section').style.display = 'none';
  renderQuestion();
}

/* ─────────────── ESTADÍSTICAS ─────────────── */
let gameStats = JSON.parse(localStorage.getItem('mfStats') || '{"sessions":0,"points":0,"streak":0,"lastDate":""}');

function saveStats() {
  localStorage.setItem('mfStats', JSON.stringify(gameStats));
  document.getElementById('stat-sessions').textContent = gameStats.sessions;
  document.getElementById('stat-points').textContent   = gameStats.points;
  document.getElementById('stat-streak').textContent   = gameStats.streak;
}

function addPoints(p) {
  gameStats.points   += p;
  gameStats.sessions++;
  saveStats();
}

/* ─────────────── JUEGOS ────────────────────── */
function openGame(id) {
  document.getElementById('gameModal').classList.add('open');
  document.body.style.overflow = 'hidden';

  const titles = {
    simon:     '🔴 Simón Dice',
    stop:      '🛑 Stop Signal',
    balloon:   '🎈 Globos de Atención',
    memory:    '🃏 Memoria Oculta',
    breathing: '🧘 Respiración 4-7-8',
  };
  document.getElementById('modal-title').textContent = titles[id];

  const renders = { simon: renderSimon, stop: renderStop, balloon: renderBalloon, memory: renderMemory, breathing: renderBreathing };
  renders[id]();
}

function closeGame() {
  document.getElementById('gameModal').classList.remove('open');
  document.body.style.overflow = '';
  stopAllGames();
}

function stopAllGames() {
  simonStop();
  stopSignalStop();
  balloonStop();
  breathStop();
}

/* ── JUEGO: SIMÓN DICE ──────────────────────── */
let simonSeq = [], simonPlayer = [], simonLevel = 0, simonPlaying = false, simonTimeout = null;

function renderSimon() {
  document.getElementById('modal-content').innerHTML = `
    <p style="color:var(--muted);font-size:.85rem;margin-bottom:1rem">Observa la secuencia de colores y repítela en el mismo orden.</p>
    <div id="simon-info" class="text-center" style="margin-bottom:1rem">
      <span style="font-size:1.2rem;font-weight:800" id="simon-level">Nivel 1</span>
      <span style="color:var(--muted);margin-left:1rem" id="simon-status">Pulsa Iniciar</span>
    </div>
    <div class="simon-grid">
      <button class="simon-btn" id="sb0" onclick="simonPress(0)"></button>
      <button class="simon-btn" id="sb1" onclick="simonPress(1)"></button>
      <button class="simon-btn" id="sb2" onclick="simonPress(2)"></button>
      <button class="simon-btn" id="sb3" onclick="simonPress(3)"></button>
    </div>
    <div class="flex-center mt1">
      <button class="btn btn-primary" onclick="simonStart()">▶ Iniciar</button>
    </div>`;
  simonSeq = []; simonLevel = 0;
}

function simonStart() {
  simonSeq = []; simonLevel = 0;
  document.getElementById('simon-status').textContent = '¡Observa!';
  simonNextRound();
}

function simonNextRound() {
  simonSeq.push(Math.floor(Math.random() * 4));
  simonLevel++;
  document.getElementById('simon-level').textContent = 'Nivel ' + simonLevel;
  simonPlaying = false;
  simonPlaySeq(0);
}

function simonPlaySeq(i) {
  if (i >= simonSeq.length) {
    simonPlaying = true; simonPlayer = [];
    document.getElementById('simon-status').textContent = '¡Tu turno!';
    return;
  }
  document.getElementById('simon-status').textContent = '¡Observa!';
  setTimeout(() => {
    const btn = document.getElementById('sb' + simonSeq[i]);
    btn.classList.add('lit');
    setTimeout(() => { btn.classList.remove('lit'); simonPlaySeq(i + 1); }, 600);
  }, i === 0 ? 600 : 300);
}

function simonPress(i) {
  if (!simonPlaying) return;
  const btn = document.getElementById('sb' + i);
  btn.classList.add('lit');
  setTimeout(() => btn.classList.remove('lit'), 200);
  simonPlayer.push(i);
  const pos = simonPlayer.length - 1;
  if (simonPlayer[pos] !== simonSeq[pos]) {
    document.getElementById('simon-status').textContent = '❌ ¡Incorrecto! Ganaste ' + ((simonLevel - 1) * 10) + ' pts';
    simonPlaying = false;
    addPoints((simonLevel - 1) * 10);
    return;
  }
  if (simonPlayer.length === simonSeq.length) {
    document.getElementById('simon-status').textContent = '✅ ¡Correcto!';
    setTimeout(simonNextRound, 1000);
  }
}

function simonStop() {
  simonPlaying = false;
  if (simonTimeout) clearTimeout(simonTimeout);
}

/* ── JUEGO: STOP SIGNAL ─────────────────────── */
let stopInterval = null, stopCorrect = 0, stopWrong = 0, stopRunning = false, stopTotal = 0;
let stopCurrent = null, stopTimerVal = 100;

function renderStop() {
  document.getElementById('modal-content').innerHTML = `
    <p style="color:var(--muted);font-size:.85rem;margin-bottom:1rem">
      Pulsa cuando sea <span style="color:var(--accent4)">🟢 VERDE</span>.
      ¡NO pulses cuando sea <span style="color:var(--danger)">🔴 ROJO</span>!
    </p>
    <div class="text-center">
      <div style="display:flex;justify-content:center;gap:2rem;margin-bottom:1rem">
        <span>✅ <strong id="s-correct">0</strong></span>
        <span>❌ <strong id="s-wrong">0</strong></span>
        <span>📊 <strong id="s-total">0</strong>/20</span>
      </div>
      <div class="timer-bar"><div class="timer-fill" id="stop-timer" style="width:100%"></div></div>
      <button class="stop-circle" id="stop-btn" onclick="stopPress()">❓</button>
      <div id="stop-feedback" style="height:24px;font-weight:800;margin:.5rem 0"></div>
    </div>
    <div class="flex-center"><button class="btn btn-primary" onclick="stopStart()">▶ Iniciar</button></div>`;
}

function stopStart() {
  stopCorrect = 0; stopWrong = 0; stopTotal = 0; stopRunning = false;
  document.getElementById('s-correct').textContent = '0';
  document.getElementById('s-wrong').textContent   = '0';
  document.getElementById('s-total').textContent   = '0';
  stopNext();
}

function stopNext() {
  if (stopTotal >= 20) { stopEnd(); return; }
  stopTotal++;
  document.getElementById('s-total').textContent = stopTotal;
  stopCurrent  = Math.random() > .38 ? 'go' : 'stop';
  const btn    = document.getElementById('stop-btn');
  btn.className = 'stop-circle ' + (stopCurrent === 'go' ? 'go' : 'stop');
  btn.textContent = stopCurrent === 'go' ? '🟢' : '🔴';
  stopRunning  = true;
  stopTimerVal = 100;
  const tm   = stopCurrent === 'go' ? 1200 : 900;
  const step = 100 / (tm / 50);
  if (stopInterval) clearInterval(stopInterval);
  stopInterval = setInterval(() => {
    stopTimerVal -= step;
    const el = document.getElementById('stop-timer');
    if (el) el.style.width = Math.max(0, stopTimerVal) + '%';
    if (stopTimerVal <= 0) {
      clearInterval(stopInterval);
      if (stopRunning) {
        if (stopCurrent === 'go') {
          stopWrong++;
          document.getElementById('s-wrong').textContent = stopWrong;
          showFeedback('⏰ ¡Muy lento!', 'var(--accent3)');
        } else {
          stopCorrect++;
          document.getElementById('s-correct').textContent = stopCorrect;
          showFeedback('✅ ¡Bien frenado!', 'var(--accent4)');
        }
        stopRunning = false;
        setTimeout(stopNext, 600);
      }
    }
  }, 50);
}

function stopPress() {
  if (!stopRunning) return;
  stopRunning = false; clearInterval(stopInterval);
  if (stopCurrent === 'go') {
    stopCorrect++;
    document.getElementById('s-correct').textContent = stopCorrect;
    showFeedback('✅ ¡Correcto!', 'var(--accent4)');
  } else {
    stopWrong++;
    document.getElementById('s-wrong').textContent = stopWrong;
    showFeedback('❌ ¡Impulsivo!', 'var(--danger)');
  }
  setTimeout(stopNext, 500);
}

function showFeedback(msg, color) {
  const el = document.getElementById('stop-feedback');
  if (el) { el.textContent = msg; el.style.color = color; }
}

function stopEnd() {
  clearInterval(stopInterval);
  const pts = stopCorrect * 15;
  addPoints(pts);
  document.getElementById('modal-content').innerHTML = `
    <div class="text-center">
      <div style="font-size:3rem;margin-bottom:1rem">🏆</div>
      <h3>¡Completado!</h3>
      <p style="color:var(--muted);margin:.8rem 0">Aciertos: ${stopCorrect}/20 &nbsp;|&nbsp; Errores: ${stopWrong}</p>
      <p style="color:var(--accent3);font-weight:800;font-size:1.2rem">+${pts} puntos</p>
      <div class="flex-center mt1">
        <button class="btn btn-primary" onclick="renderStop();stopStart()">🔄 Repetir</button>
      </div>
    </div>`;
}

function stopSignalStop() { clearInterval(stopInterval); stopRunning = false; }

/* ── JUEGO: GLOBOS ──────────────────────────── */
let balloonAnim = null, balloons = [], balloonTarget = '', balloonScore = 0, balloonMisses = 0;
const bColors = ['#ef4444','#06b6d4','#f59e0b','#10b981','#7c3aed'];
const bNames  = ['rojo','azul','amarillo','verde','morado'];

function renderBalloon() {
  document.getElementById('modal-content').innerHTML = `
    <div id="balloon-info" class="text-center" style="margin-bottom:.5rem">
      <span style="font-weight:800;font-size:1rem" id="b-target">Cargando...</span>
      <span style="color:var(--muted);margin-left:1rem">✅<strong id="b-score">0</strong> ❌<strong id="b-miss">0</strong></span>
    </div>
    <canvas id="balloonCanvas"></canvas>
    <div class="flex-center mt1"><button class="btn btn-primary" onclick="balloonStart()">▶ Iniciar</button></div>`;
  balloons = []; balloonScore = 0; balloonMisses = 0;
  const canvas = document.getElementById('balloonCanvas');
  canvas.addEventListener('click', balloonClick);
}

function balloonStart() {
  balloons = []; balloonScore = 0; balloonMisses = 0;
  const ti = Math.floor(Math.random() * 5);
  balloonTarget = bNames[ti];
  document.getElementById('b-target').innerHTML =
    `Pincha los globos <span style="color:${bColors[ti]};font-weight:900">${balloonTarget.toUpperCase()}</span>`;
  balloonLoop();
}

function balloonLoop() {
  if (balloonScore >= 10) { balloonEnd(); return; }
  if (Math.random() < .35) spawnBalloon();
  balloons.forEach(b => { b.y -= b.speed; b.x += Math.sin(b.t) * 0.5; b.t += 0.05; });
  balloons = balloons.filter(b => {
    if (b.y < -60) {
      if (b.color === balloonTarget) {
        balloonMisses++;
        const e = document.getElementById('b-miss');
        if (e) e.textContent = balloonMisses;
      }
      return false;
    }
    return true;
  });
  drawBalloons();
  balloonAnim = requestAnimationFrame(balloonLoop);
}

function spawnBalloon() {
  const ci     = Math.floor(Math.random() * 5);
  const canvas = document.getElementById('balloonCanvas');
  if (!canvas) return;
  balloons.push({
    x:     40 + Math.random() * (canvas.width - 80),
    y:     canvas.height + 30,
    color: bNames[ci],
    fill:  bColors[ci],
    speed: 1 + Math.random() * 1.5,
    t:     Math.random() * 6.28,
    r:     22 + Math.random() * 10,
  });
}

function drawBalloons() {
  const canvas = document.getElementById('balloonCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  balloons.forEach(b => {
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = b.fill + 'cc'; ctx.fill();
    ctx.strokeStyle = b.fill; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(b.x, b.y + b.r); ctx.lineTo(b.x, b.y + b.r + 18);
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(b.x - b.r * .3, b.y - b.r * .3, b.r * .2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
  });
}

function balloonClick(e) {
  const canvas = document.getElementById('balloonCanvas');
  if (!canvas) return;
  const rect   = canvas.getBoundingClientRect();
  const scaleX = canvas.width  / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top)  * scaleY;
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (Math.hypot(mx - b.x, my - b.y) < b.r) {
      if (b.color === balloonTarget) {
        balloonScore++;
        const el = document.getElementById('b-score');
        if (el) el.textContent = balloonScore;
      } else {
        balloonMisses++;
        const em = document.getElementById('b-miss');
        if (em) em.textContent = balloonMisses;
      }
      balloons.splice(i, 1);
      break;
    }
  }
}

function balloonEnd() {
  cancelAnimationFrame(balloonAnim);
  const pts = balloonScore * 12;
  addPoints(pts);
  document.getElementById('modal-content').innerHTML = `
    <div class="text-center">
      <div style="font-size:3rem">🎈🏆</div>
      <h3 style="margin:.8rem 0">¡10 globos correctos!</h3>
      <p style="color:var(--muted)">Fallos: ${balloonMisses}</p>
      <p style="color:var(--accent3);font-weight:800;font-size:1.2rem">+${pts} puntos</p>
      <div class="flex-center mt1">
        <button class="btn btn-primary" onclick="renderBalloon();balloonStart()">🔄 Repetir</button>
      </div>
    </div>`;
}

function balloonStop() { cancelAnimationFrame(balloonAnim); balloonAnim = null; }

/* ── JUEGO: MEMORIA OCULTA ──────────────────── */
const emojis = ['🌈','⭐','🌙','🔥','💎','🍀','🌸','🦋'];
let memCards = [], memFlipped = [], memMatched = 0, memLocked = false, memMoves = 0;

function renderMemory() {
  const pairs = [...emojis, ...emojis].sort(() => Math.random() - .5);
  memCards    = pairs.map((e, i) => ({ id: i, emoji: e, flipped: false, matched: false }));
  memFlipped  = []; memMatched = 0; memLocked = false; memMoves = 0;
  drawMemory();
}

function drawMemory() {
  document.getElementById('modal-content').innerHTML = `
    <p style="color:var(--muted);font-size:.85rem;margin-bottom:.8rem;text-align:center">
      Encuentra las parejas. Movimientos: <strong id="mem-moves">0</strong>
    </p>
    <div class="memory-grid">
      ${memCards.map((c, i) => `
        <button class="mem-card ${c.flipped || c.matched ? 'flipped' : ''} ${c.matched ? 'matched' : ''}"
                onclick="memFlip(${i})">
          <div class="back">❓</div>
          <div class="front">${c.emoji}</div>
        </button>`).join('')}
    </div>`;
}

function memFlip(i) {
  if (memLocked || memCards[i].flipped || memCards[i].matched) return;
  memCards[i].flipped = true;
  memFlipped.push(i);
  drawMemory();
  if (memFlipped.length === 2) {
    memMoves++;
    document.getElementById('mem-moves').textContent = memMoves;
    memLocked = true;
    if (memCards[memFlipped[0]].emoji === memCards[memFlipped[1]].emoji) {
      memCards[memFlipped[0]].matched = memCards[memFlipped[1]].matched = true;
      memMatched += 2; memFlipped = []; memLocked = false;
      drawMemory();
      if (memMatched === memCards.length) {
        setTimeout(() => {
          const pts = Math.max(100, 300 - memMoves * 5);
          addPoints(pts);
          alert('🏆 ¡Completado en ' + memMoves + ' movimientos! +' + pts + ' pts');
          renderMemory();
        }, 300);
      }
    } else {
      setTimeout(() => {
        memCards[memFlipped[0]].flipped = memCards[memFlipped[1]].flipped = false;
        memFlipped = []; memLocked = false;
        drawMemory();
      }, 1000);
    }
  }
}

/* ── JUEGO: RESPIRACIÓN 4-7-8 ───────────────── */
let breathInterval = null, breathPhase = 0, breathCycles = 0;
const breathPhases = [
  { label: 'Inhala',  dur: 4, class: 'inhale' },
  { label: 'Mantén',  dur: 7, class: '' },
  { label: 'Exhala',  dur: 8, class: 'exhale' },
];

function renderBreathing() {
  document.getElementById('modal-content').innerHTML = `
    <p style="color:var(--muted);font-size:.85rem;margin-bottom:1rem;text-align:center">
      La técnica 4-7-8 activa el nervio vago y reduce la hiperactividad del sistema nervioso.
    </p>
    <div class="breath-circle" id="breath-circle">Listo</div>
    <div class="text-center" style="margin:.8rem 0">
      <span id="breath-count" style="color:var(--muted);font-size:.9rem">Ciclos: 0 / 4</span>
    </div>
    <div id="breath-timer" class="text-center" style="font-size:2rem;font-weight:900;color:var(--accent1);height:48px"></div>
    <div class="flex-center">
      <button class="btn btn-primary" onclick="breathStart()">▶ Iniciar</button>
    </div>`;
}

function breathStart() { breathPhase = 0; breathCycles = 0; breathRun(); }

function breathRun() {
  if (breathCycles >= 4) { breathDone(); return; }
  if (breathPhase >= 3) {
    breathPhase = 0; breathCycles++;
    document.getElementById('breath-count').textContent = 'Ciclos: ' + breathCycles + ' / 4';
    if (breathCycles >= 4) { breathDone(); return; }
  }
  const phase  = breathPhases[breathPhase];
  const circle = document.getElementById('breath-circle');
  if (!circle) return;
  circle.textContent = phase.label;
  circle.className   = 'breath-circle ' + (phase.class || '');
  let rem = phase.dur;
  const timerEl = document.getElementById('breath-timer');
  if (timerEl) timerEl.textContent = rem;
  if (breathInterval) clearInterval(breathInterval);
  breathInterval = setInterval(() => {
    rem--;
    const t = document.getElementById('breath-timer');
    if (t) t.textContent = rem;
    if (rem <= 0) {
      clearInterval(breathInterval);
      breathPhase++;
      setTimeout(breathRun, 400);
    }
  }, 1000);
}

function breathDone() {
  clearInterval(breathInterval);
  addPoints(50);
  const c = document.getElementById('breath-circle');
  if (c) { c.textContent = '😌'; c.className = 'breath-circle'; }
  const t = document.getElementById('breath-timer');
  if (t) t.textContent = '✅ ¡Completado! +50pts';
}

function breathStop() { clearInterval(breathInterval); breathInterval = null; }

/* ─────────────── INICIALIZACIÓN ───────────── */
saveStats();
renderQuestion();
