





const SENTENCES = {
  normal: [
    { text: "the quick brown fox jumps over the lazy dog", category: "🔤 Classic" },
    { text: "practice makes perfect so keep on typing every single day", category: "🔤 Common Words" },
    { text: "a journey of a thousand miles begins with a single step", category: "📖 Quotes" },
    { text: "to be or not to be that is the question", category: "📖 Shakespeare" },
    { text: "all that glitters is not gold and not everything is as it seems", category: "📖 Quotes" },
    { text: "the best time to plant a tree was twenty years ago the second best time is now", category: "📖 Proverbs" },
    { text: "you miss one hundred percent of the shots you never take so always try your best", category: "📖 Quotes" },
    { text: "life is what happens when you are busy making other plans for the future", category: "📖 Quotes" },
    { text: "in the middle of difficulty lies opportunity always look for the bright side", category: "📖 Einstein" },
    { text: "the only way to do great work is to love what you do every single day", category: "💼 Motivation" },
  ],
  hard: [
    { text: "sphinx of black quartz judge my vow faithfully and with great precision", category: "🔤 Pangram" },
    { text: "we promptly judged antique ivory buckles from the last exciting blaze quite feverishly", category: "🔤 Pangram" },
    { text: "his machiavellian tactics and labyrinthine schemes were comprehensible only to the quintessential layman", category: "📚 Vocabulary" },
    { text: "the serendipitous juxtaposition of ephemeral circumstances created an unprecedented melancholy", category: "📚 Vocabulary" },
    { text: "pneumonoultramicroscopicsilicovolcanoconiosis is known as the longest word in the dictionary", category: "📚 Long Words" },
    { text: "the surreptitious clandestine operation was executed with impeccable precision and ubiquitous stealth", category: "📚 Vocabulary" },
    { text: "her idiosyncratic tendencies and esoteric knowledge made her an enigma to her contemporaries", category: "📚 Vocabulary" },
    { text: "supercalifragilisticexpialidocious were the words she said when something atrocious happened", category: "🎵 Musical" },
    { text: "antidisestablishmentarianism is one of the longest historical words in the english language", category: "📚 Long Words" },
    { text: "the cacophony of the metropolitan bustling streets exacerbated his existential trepidation", category: "📚 Vocabulary" },
  ],
  insane: [
    { text: "the floccinaucinihilipilification of the grandiloquent orator diatribe astonished the erudite audience", category: "🤯 Absurd Volcab" },
    { text: "sesquipedalian loquaciousness often obfuscates the underlying perspicacity of a perspicuous argument", category: "🤯 Absurd Volcab" },
    { text: "an ultracrepidarian pontificating on quantum electrodynamics is tantamount to intellectual defenestration", category: "🤯 Absurd Volcab" },
    { text: "the antidisestablishmentarian vehemently opposed the latitudinarian perspectives of the heterodox episcopalian", category: "🤯 Absurd Volcab" },
    { text: "his idiosyncratic idiosyncrasies were exacerbated by the ubiquitous paradigm shifts in the sociopolitical milieu", category: "🤯 Absurd Volcab" },
    { text: "the pusillanimous sycophant capitulated to the draconian demands of the megalomaniacal autocrat", category: "🤯 Absurd Volcab" },
    { text: "myrmecophilous organisms exhibit an extraordinary symbiosis with their hymenopteran counterparts", category: "🦠 Biology Volcab" },
    { text: "the quixotic endeavor to amalgamate disparate epistemological frameworks proved sisyphean in its futility", category: "🤯 Absurd Volcab" },
    { text: "a prophylactic administration of acetylsalicylic acid can mitigate the deleterious effects of thrombotic events", category: "⚕️ Medical" },
    { text: "the eleemosynary institution was indispensable for the amelioration of the indigent population destitution", category: "🤯 Absurd Volcab" },
  ]
};


let state = {
  difficulty: 'normal',
  round: 1,
  totalRounds: 0,
  alivePlayers: 100,
  totalPlayers: 100,
  sentence: '',
  category: '',
  players: [],
  myProgress: 0,
  myErrors: 0,
  myCharsTyped: 0,
  startTime: null,
  roundTimer: null,
  timerInterval: null,
  inputEnabled: false,
  currentChar: 0,
  peakWPM: 0,
  totalChars: 0,
  totalErrors: 0,
  roundsSurvived: 0,
  gameMode: 'solo',
  isEliminated: false,
  leaderboard: JSON.parse(localStorage.getItem('gettingqwerty_leaderboard') || '[]')
};


const ELIM_CONFIG = {
  normal:  { perRound: 10, timeLimit: 35, rounds: 10 },
  hard:    { perRound: 12, timeLimit: 28, rounds: 9  },
  insane:  { perRound: 15, timeLimit: 22, rounds: 7  },
};


const PLAYER_NAMES = [
  'KeyMaster','SpeedTyper','BlazeFinger','QuantumKeys','NightOwl','SwiftHands','TheTypist',
  'KeyRacer','DarkTyper','FlashKeys','ProCoder','NeonWriter','ByteRunner','CipherType',
  'MacroKing','ZeroLatency','ClockSpeed','TypeHunter','NinjaKeys','PixelPuncher',
  'AlphaType','BetaWriter','GammaPress','DeltaKey','EpsilonFly','ZetaStrike',
  'EtaBlast','ThetaRush','IotaDash','KappaFlow','LambdaGo','MuWave','NuStorm',
  'XiBlaze','PiSpark','SigmaSurge','TauBoost','PhiPulse','ChiRun','PsiWind',
  'OmegaKey','RuneTyper','ShadowFist','GhostPress','VoidWriter','DarkMatter',
  'StarType','CosmicKey','NebulaClick','GalaxySurge','VortexType','TurboPres',
  'UltraTyp','MegaPress','GigaKey','TeraType','PetaFinger','CerberusKey',
  'PhoenixType','DragonPress','HydraFly','GriffinWrite','MantisKey','ViperType',
  'CobraPress','FalconFly','EagleKey','HawkWrite','OwlType','RavenPress',
  'WolfKey','LionWrite','TigerType','PantherPress','CheetahFly','LeopardKey',
  'JaguarWrite','PumaType','BobcatPress','OcelotFly','LynxKey','ServalWrite',
  'CloudKey','StormType','TempestPress','CycloneFly','HurricaneKey','TornadoWrite',
  'ThunderType','LightningPress','BoltFly','ArcKey','SparkWrite','FlashType',
  'BlitzPress','ZapFly','JoltKey','ShockWrite','VoltType','AmpsPress','WattFly',
  'OhmKey','HzWrite','MHzType',
];


function getRandSentence() {
  const pool = SENTENCES[state.difficulty];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const sentenceCount = Math.min(state.round, 10);
  
  let parts = [];
  for(let i=0; i<sentenceCount; i++) {
     parts.push(shuffled[i % pool.length].text);
  }
  
  return {
    text: parts.join(' '),
    category: shuffled[0].category + (sentenceCount > 1 ? ` · ${sentenceCount}x Length` : '')
  };
}

function getRandFloat(min, max) { return Math.random() * (max - min) + min; }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function setDifficulty(d) {
  state.difficulty = d;
}


function initParticles() {
  const container = document.getElementById('particles');
  container.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${getRandFloat(5, 15)}s`;
    p.style.animationDelay = `${-Math.random() * 15}s`;
    p.style.opacity = `${getRandFloat(0.1, 0.5)}`;
    p.style.width = p.style.height = `${getRandFloat(2, 5)}px`;
    p.style.background = `hsl(${getRandFloat(250, 290)}, 80%, 60%)`;
    container.appendChild(p);
  }
}


function setupPlayers() {
  state.players = [];
  const names = [...PLAYER_NAMES].sort(() => Math.random() - 0.5).slice(0, 99);
  names.forEach((name, i) => {
    state.players.push({
      id: i, name, wpm: 0,
      progress: 0,
      alive: true,
      isMe: false,
    });
  });
  state.players.push({
    id: 99, name: 'You', wpm: 0, progress: 0, alive: true, isMe: true,
  });
}

function setupPlayersBar() {
  const bar = document.getElementById('players-bar');
  bar.innerHTML = '';
  [...state.players].sort(p => p.isMe ? 1 : -1).forEach(p => {
    const dot = document.createElement('div');
    dot.className = 'player-dot' + (p.isMe ? ' me' : '');
    dot.id = `dot-${p.id}`;
    dot.title = p.name;
    bar.appendChild(dot);
  });
}


function renderSentence() {
  const display = document.getElementById('sentence-display');
  display.innerHTML = '';
  [...state.sentence].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'char' + (i === 0 ? ' current' : ' pending');
    span.id = `ch-${i}`;
    span.textContent = ch === ' ' ? '\u00a0' : ch;
    display.appendChild(span);
  });
  state.currentChar = 0;
}


function handleTyping(e) {
  if (!state.inputEnabled) return;
  const input = e.target;
  const typed = input.value;
  const expected = state.sentence[state.currentChar];

  if (!state.startTime) state.startTime = Date.now();


  if (typed.length > 0) {
    const lastChar = typed[typed.length - 1];
    input.value = '';


    const charEl = document.getElementById(`ch-${state.currentChar}`);
    if (charEl) charEl.classList.remove('current');

    if (lastChar === expected) {
      if (charEl) charEl.classList.replace('pending', 'correct');
      state.currentChar++;
      state.myCharsTyped++;
    } else {
      if (charEl) {
        charEl.classList.add('incorrect');
        charEl.classList.remove('pending');

        input.style.borderColor = '#ef4444';
        setTimeout(() => { input.style.borderColor = ''; }, 200);
      }
      state.myErrors++;
      state.totalErrors++;
    }


    const nextEl = document.getElementById(`ch-${state.currentChar}`);
    if (nextEl) nextEl.classList.add('current');


    const progress = state.currentChar / state.sentence.length;
    state.myProgress = progress;
    document.getElementById('progress-bar').style.width = `${progress * 100}%`;


    const elapsed = (Date.now() - state.startTime) / 60000;
    const wpm = elapsed > 0 ? Math.round((state.myCharsTyped / 5) / elapsed) : 0;
    state.peakWPM = Math.max(state.peakWPM, wpm);
    document.getElementById('wpm-value').textContent = wpm;


    const totalAttempts = state.myCharsTyped + state.myErrors;
    const acc = totalAttempts > 0 ? Math.round((state.myCharsTyped / totalAttempts) * 100) : 100;
    document.getElementById('acc-value').textContent = acc;


    const me = state.players.find(p => p.isMe);
    if (me) { me.wpm = wpm; me.progress = progress; }

    updateRanking();


    if (state.currentChar >= state.sentence.length) {
      onSentenceComplete();
    }
  }
}


let botInterval = null;
function startBotSimulation() {
  if (botInterval) clearInterval(botInterval);
  const config = ELIM_CONFIG[state.difficulty];
  const baseWPM = { normal: [35,90], hard: [50,120], insane: [70,160] }[state.difficulty];

  state.players.forEach(p => {
    if (!p.isMe && p.alive) {
      p.targetWPM = getRandFloat(baseWPM[0], baseWPM[1]);
      p.progress = 0;
      p.wpm = 0;
    }
  });

  botInterval = setInterval(() => {
    const elapsed = state.roundTimer !== null ? (ELIM_CONFIG[state.difficulty].timeLimit - state.roundTimer) : 0;
    state.players.forEach(p => {
      if (!p.isMe && p.alive) {
        const charsPerSecond = (p.targetWPM * 5) / 60;
        p.progress = Math.min(1, (elapsed * charsPerSecond) / state.sentence.length);
        p.wpm = Math.round(p.targetWPM * (0.9 + Math.random() * 0.2));
      }
    });
    updateRanking();
  }, 200);
}


function updateRanking() {
  const alive = state.players.filter(p => p.alive).sort((a, b) => b.progress - a.progress || b.wpm - a.wpm);
  const list = document.getElementById('ranking-list');
  list.innerHTML = '';
  alive.slice(0, 20).forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'rank-item' + (p.isMe ? ' me-rank' : '');
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
    div.innerHTML = `
      <span class="rank-num">${i + 1}</span>
      <span class="rank-badge">${medal || (p.isMe ? '👤' : '')}</span>
      <span class="rank-name">${p.name}</span>
      <span class="rank-wpm">${p.wpm} <span style="opacity:0.5;font-size:9px">WPM</span></span>
    `;
    list.appendChild(div);
  });
}


function startRoundTimer() {
  const config = ELIM_CONFIG[state.difficulty];
  const timerEl = document.getElementById('round-timer');

  if (state.gameMode === 'practice') {
     state.roundTimer = 0;
     timerEl.textContent = state.roundTimer;
     timerEl.style.color = 'var(--success)';
     if (state.timerInterval) clearInterval(state.timerInterval);
     state.timerInterval = setInterval(() => {
        state.roundTimer++;
        timerEl.textContent = state.roundTimer;
     }, 1000);
     return;
  }

  state.roundTimer = config.timeLimit;
  timerEl.textContent = state.roundTimer;

  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.roundTimer--;
    timerEl.textContent = state.roundTimer;


    if (state.roundTimer <= 5) {
      timerEl.style.color = '#ef4444';
      timerEl.style.animation = 'countPulse 0.5s ease';
    } else if (state.roundTimer <= 10) {
      timerEl.style.color = '#f59e0b';
    }

    if (state.roundTimer <= 0) {
      clearInterval(state.timerInterval);
      endRound();
    }
  }, 1000);
}


function startRound() {
  const config = ELIM_CONFIG[state.difficulty];
  const sentObj = getRandSentence();
  state.sentence = sentObj.text;
  state.category = sentObj.category;
  state.myProgress = 0;
  state.myCharsTyped = 0;
  state.myErrors = 0;
  state.startTime = null;
  state.inputEnabled = false;


  document.getElementById('round-num').textContent = state.round;
  if (state.gameMode === 'practice') {
    document.getElementById('alive-count').textContent = '—';
    document.getElementById('round-badge').textContent = `PRACTICE ROUND ${state.round}`;
  } else {
    document.getElementById('alive-count').textContent = state.alivePlayers;
    document.getElementById('round-badge').textContent = `ROUND ${state.round} — ${state.alivePlayers} PLAYERS`;
  }
  document.getElementById('category-badge').textContent = state.category;
  document.getElementById('progress-bar').style.width = '0%';
  document.getElementById('wpm-value').textContent = '0';
  document.getElementById('acc-value').textContent = '100';
  document.getElementById('round-timer').style.color = '';
  document.getElementById('elim-banner').classList.add('hidden');

  const input = document.getElementById('typing-input');
  input.value = '';
  input.disabled = true;

  renderSentence();
  setupPlayersBar();
  if (state.gameMode !== 'practice') {
    startBotSimulation();
  }


  showScreen('countdown-screen');
  document.getElementById('countdown-sub').textContent = state.gameMode === 'practice' 
    ? `Practice Round ${state.round}` 
    : `Round ${state.round} · ${state.alivePlayers} Players`;
  let cd = 3;
  document.getElementById('countdown-num').textContent = cd;

  const cdInterval = setInterval(() => {
    cd--;
    if (cd <= 0) {
      clearInterval(cdInterval);
      document.getElementById('countdown-num').textContent = 'GO!';
      setTimeout(() => {
        showScreen('game-screen');
        state.inputEnabled = true;
        input.disabled = false;
        input.focus();
        startRoundTimer();
      }, 600);
    } else {
      document.getElementById('countdown-num').textContent = cd;
      document.getElementById('countdown-num').style.animation = 'none';
      document.getElementById('countdown-num').offsetHeight; // reflow
      document.getElementById('countdown-num').style.animation = 'countPulse 0.5s ease';
    }
  }, 1000);
}

function onSentenceComplete() {

  const input = document.getElementById('typing-input');
  input.disabled = true;
  state.inputEnabled = false;
  if (state.timerInterval) clearInterval(state.timerInterval);
  const me = state.players.find(p => p.isMe);
  if (me) me.progress = 1;

  setTimeout(endRound, 1200);
}

function endRound() {
  if (botInterval) clearInterval(botInterval);
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.inputEnabled = false;

  if (state.gameMode === 'practice') {
     const banner = document.getElementById('elim-banner');
     banner.classList.remove('hidden');
     banner.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.4))';
     banner.style.borderColor = 'var(--success)';
     banner.style.color = '#a7f3d0';
     banner.innerHTML = `<span id="elim-text">✔️ Round ${state.round} Complete!</span>`;
     state.roundsSurvived = state.round;
     state.round++;
     
     if (state.round > 10) {
        setTimeout(() => showResult(true), 2000);
     } else {
        setTimeout(() => startRound(), 2500);
     }
     return;
  }

  const config = ELIM_CONFIG[state.difficulty];


  const alive = state.players.filter(p => p.alive);
  const sorted = [...alive].sort((a, b) => {
    const pa = a.isMe ? state.myProgress : a.progress;
    const pb = b.isMe ? state.myProgress : b.progress;
    return pa - pb; // ascending, lowest progress = eliminated first
  });


  const elimCount = Math.min(config.perRound, alive.length - 1);
  const toEliminate = sorted.slice(0, elimCount);

  let playerEliminated = false;
  toEliminate.forEach(p => {
    p.alive = false;
    state.alivePlayers--;
    const dot = document.getElementById(`dot-${p.id}`);
    if (dot) dot.classList.add('eliminated');
    if (p.isMe) playerEliminated = true;
  });


  document.getElementById('alive-count').textContent = state.alivePlayers;


  const banner = document.getElementById('elim-banner');
  banner.classList.remove('hidden');
  if (playerEliminated) {
    banner.style.background = 'linear-gradient(135deg, #7f1d1d, #991b1b)';
    banner.innerHTML = `<span id="elim-text">💀 You were eliminated in Round ${state.round}!</span>`;
  } else {
    banner.innerHTML = `<span id="elim-text">💀 ${elimCount} players eliminated! ${state.alivePlayers} remain</span>`;
  }

  state.roundsSurvived = state.round;
  state.round++;

  setTimeout(() => {
    if (playerEliminated) {
      showResult(false);
    } else if (state.alivePlayers <= 1) {
      showResult(true);
    } else {
      startRound();
    }
  }, 2000);
}


function showResult(won) {
  const me = state.players.find(p => p.isMe);
  const alive = state.players.filter(p => p.alive);
  const rank = state.totalPlayers - state.alivePlayers + (won ? 1 : 0);

  document.getElementById('result-icon').textContent = won ? '🏆' : '💀';
  document.getElementById('result-title').textContent = won ? 'VICTORY!' : 'ELIMINATED!';
  document.getElementById('result-sub').textContent = won
    ? 'You outlasted all 99 opponents!'
    : `You survived ${state.roundsSurvived} round${state.roundsSurvived !== 1 ? 's' : ''}`;

  document.getElementById('res-wpm').textContent = state.peakWPM;
  const totalAtt = state.myCharsTyped + state.totalErrors;
  const acc = totalAtt > 0 ? Math.round((state.myCharsTyped / totalAtt) * 100) : 100;
  document.getElementById('res-acc').textContent = acc + '%';
  document.getElementById('res-rounds').textContent = state.roundsSurvived;
  document.getElementById('res-rank').textContent = `#${state.totalPlayers - state.alivePlayers + 1}`;


  const entry = {
    wpm: state.peakWPM,
    acc,
    rounds: state.roundsSurvived,
    rank: state.totalPlayers - state.alivePlayers + 1,
    difficulty: state.difficulty,
    date: new Date().toLocaleDateString(),
    won
  };
  state.leaderboard.unshift(entry);
  state.leaderboard = state.leaderboard.slice(0, 50);
  localStorage.setItem('gettingqwerty_leaderboard', JSON.stringify(state.leaderboard));

  showScreen('result-screen');
}


function startSoloGame() {
  state.round = 1;
  state.alivePlayers = 1;
  state.totalPlayers = 1;
  state.peakWPM = 0;
  state.myCharsTyped = 0;
  state.totalErrors = 0;
  state.roundsSurvived = 0;
  state.isEliminated = false;
  state.gameMode = 'practice';

  state.players = [{
    id: 99, name: 'You', wpm: 0, progress: 0, alive: true, isMe: true,
  }];
  
  showScreen('game-screen');
  startRound();
}

function startSimulatedGame() {
  state.round = 1;
  state.alivePlayers = 100;
  state.totalPlayers = 100;
  state.peakWPM = 0;
  state.myCharsTyped = 0;
  state.totalErrors = 0;
  state.roundsSurvived = 0;
  state.isEliminated = false;
  state.gameMode = 'battle';

  setupPlayers();
  showScreen('game-screen');
  startRound();
}

function quitMatch() {
  if (botInterval) clearInterval(botInterval);
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.inputEnabled = false;
  document.getElementById('typing-input').disabled = true;
  showScreen('splash-screen');
}

function showLeaderboard() {
  renderLeaderboard('global');
  showScreen('leaderboard-screen');
}

function switchLBTab(type, btn) {
  document.querySelectorAll('.lb-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderLeaderboard(type);
}

function renderLeaderboard(type) {
  const list = document.getElementById('lb-list');
  list.innerHTML = '';

  let data = [];
  if (type === 'personal') {
    data = state.leaderboard.map((e, i) => ({
      rank: i + 1,
      name: 'You',
      score: `${e.wpm} WPM`,
      detail: `${e.difficulty.toUpperCase()} · ${e.rounds} rounds · ${e.date}`,
      won: e.won
    }));
  } else {

    const sampleRecords = [
      { name: 'ThunderKeys', wpm: 180, rounds: 10, diff: 'INSANE' },
      { name: 'NightTyper', wpm: 165, rounds: 10, diff: 'INSANE' },
      { name: 'SpeedDaemon', wpm: 158, rounds: 9, diff: 'HARD' },
      { name: 'QuantumFist', wpm: 145, rounds: 10, diff: 'INSANE' },
      { name: 'MacroGod', wpm: 143, rounds: 8, diff: 'HARD' },
      { name: 'KeyHunter99', wpm: 138, rounds: 10, diff: 'HARD' },
      { name: 'BlazePro', wpm: 132, rounds: 7, diff: 'INSANE' },
      { name: 'TypeLord', wpm: 128, rounds: 9, diff: 'HARD' },
      { name: 'NeonCoder', wpm: 122, rounds: 10, diff: 'NORMAL' },
      { name: 'PhantomKey', wpm: 118, rounds: 8, diff: 'HARD' },
    ];
    data = sampleRecords.map((f, i) => ({
      rank: i + 1,
      name: f.name,
      score: `${f.wpm} WPM`,
      detail: `${f.diff} · ${f.rounds} rounds · 🏆 Winner`,
      won: true
    }));
  }

  if (data.length === 0) {
    list.innerHTML = '<div style="color:var(--muted);font-family:var(--mono);text-align:center;padding:40px">No records yet. Play a match!</div>';
    return;
  }

  data.forEach((d, i) => {
    const div = document.createElement('div');
    div.className = `lb-item ${i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : ''}`;
    const trophies = ['🥇', '🥈', '🥉'];
    div.innerHTML = `
      <span class="lb-pos">${d.rank}</span>
      <span class="lb-trophy">${trophies[i] || ''}</span>
      <div style="flex:1">
        <div class="lb-name">${d.name}</div>
        <div class="lb-detail">${d.detail}</div>
      </div>
      <div class="lb-score">${d.score}</div>
    `;
    list.appendChild(div);
  });
}


document.getElementById('typing-input').addEventListener('input', handleTyping);


document.getElementById('typing-input').addEventListener('paste', e => e.preventDefault());


initParticles();
renderLeaderboard('global');


document.addEventListener('keydown', e => {
  if (document.getElementById('game-screen').classList.contains('active')) {
    const input = document.getElementById('typing-input');
    if (document.activeElement !== input && !input.disabled) {
      input.focus();
    }
  }
});

let isDraggingDifficulty = false;
const selectorTrack = document.querySelector('.cyber-selector');
if (selectorTrack) {
  const updateFromPos = (x) => {
    const rect = selectorTrack.getBoundingClientRect();
    const percent = (x - rect.left) / rect.width;
    let diff = 'normal';
    if (percent > 0.66) diff = 'insane';
    else if (percent > 0.33) diff = 'hard';
    
    document.getElementById(`diff-${diff}`).checked = true;
    setDifficulty(diff);
  };

  selectorTrack.addEventListener('mousedown', e => {
    isDraggingDifficulty = true;
    updateFromPos(e.clientX);
  });

  window.addEventListener('mousemove', e => {
    if (isDraggingDifficulty) updateFromPos(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDraggingDifficulty = false;
  });

  selectorTrack.addEventListener('touchstart', e => {
    isDraggingDifficulty = true;
    updateFromPos(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', e => {
    if (isDraggingDifficulty) updateFromPos(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDraggingDifficulty = false;
  });
}
