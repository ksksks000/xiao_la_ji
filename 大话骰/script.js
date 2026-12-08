const DICE_DOT_MAP = {
    1: [0,0,0, 0,1,0, 0,0,0],
    2: [0,0,1, 0,0,0, 1,0,0],
    3: [0,0,1, 0,1,0, 1,0,0],
    4: [1,0,1, 0,0,0, 1,0,1],
    5: [1,0,1, 0,1,0, 1,0,1],
    6: [1,0,1, 1,0,1, 1,0,1]
};

const AI_NAMES = ['赌神', '千王', '老千'];

const SoundManager = {
    roll: null,
    reveal: null,
    bid: null,
    win: null,
    lose: null,
    init() {
        try {
            this.roll = new Audio('audio/roll.mp3');
            this.reveal = new Audio('audio/reveal.mp3');
            this.bid = new Audio('audio/bid.mp3');
            this.win = new Audio('audio/win.mp3');
            this.lose = new Audio('audio/lose.mp3');
        } catch(e) {}
    },
    play(name) {
        try {
            if (this[name]) {
                this[name].currentTime = 0;
                this[name].play().catch(() => {});
            }
        } catch(e) {}
    }
};

let game = {
    players: [],
    currentPlayerIndex: 0,
    currentBid: null,
    lastBidPlayerIndex: -1,
    wildOne: true,
    phase: 'setup',
    roundNumber: 1,
    dicePerPlayer: 5,
    myDiceVisible: false,
    hasRolled: false,
    playerCount: 3,
    startPlayerIndex: 0
};

let bidModal = {
    count: 1,
    face: 2
};

function init() {
    SoundManager.init();
    setupEventListeners();
    loadSettings();
}

function setupEventListeners() {
    document.querySelectorAll('.count-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            game.playerCount = parseInt(btn.dataset.count);
            updatePlayerSetupList();
        });
    });

    document.getElementById('start-btn').addEventListener('click', startGame);

    document.querySelectorAll('.face-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.face-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            bidModal.face = parseInt(btn.dataset.face);
            validateBid();
        });
    });
}

function loadSettings() {
    try {
        const saved = localStorage.getItem('liars_dice_settings');
        if (saved) {
            const s = JSON.parse(saved);
            if (s.playerCount) {
                game.playerCount = s.playerCount;
                document.querySelectorAll('.count-btn').forEach(b => {
                    b.classList.toggle('active', parseInt(b.dataset.count) === game.playerCount);
                });
                updatePlayerSetupList();
            }
            if (s.wildOne !== undefined) {
                game.wildOne = s.wildOne;
                document.getElementById('wild-one-toggle').checked = s.wildOne;
            }
        }
    } catch(e) {}
}

function saveSettings() {
    try {
        localStorage.setItem('liars_dice_settings', JSON.stringify({
            playerCount: game.playerCount,
            wildOne: game.wildOne
        }));
    } catch(e) {}
}

function updatePlayerSetupList() {
    const list = document.getElementById('player-setup-list');
    const count = game.playerCount;
    let html = '';
    html += `<div class="player-setup-item">
        <span class="player-tag you">你</span>
        <input type="text" class="player-name-input" data-index="0" value="我" maxlength="6" placeholder="输入昵称">
    </div>`;
    for (let i = 1; i < count; i++) {
        const defaultName = AI_NAMES[i - 1] || ('AI' + i);
        html += `<div class="player-setup-item">
            <span class="player-tag ai">AI</span>
            <input type="text" class="player-name-input" data-index="${i}" value="${defaultName}" maxlength="6" placeholder="输入昵称">
        </div>`;
    }
    list.innerHTML = html;
}

function startGame() {
    game.wildOne = document.getElementById('wild-one-toggle').checked;
    game.playerCount = parseInt(document.querySelector('.count-btn.active').dataset.count);
    saveSettings();

    game.players = [];
    const inputs = document.querySelectorAll('.player-name-input');
    inputs.forEach((input, i) => {
        game.players.push({
            name: input.value.trim() || (i === 0 ? '我' : AI_NAMES[i-1]),
            dice: [],
            isAI: i > 0,
            score: 0
        });
    });

    game.roundNumber = 1;
    game.startPlayerIndex = 0;
    game.currentPlayerIndex = 0;
    game.currentBid = null;
    game.lastBidPlayerIndex = -1;
    game.phase = 'rolling';
    game.hasRolled = false;
    game.myDiceVisible = false;

    showScreen('game-screen');
    renderGame();
    showToast('摇骰开始！');
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function renderGame() {
    renderOpponents();
    renderMyArea();
    renderBidDisplay();
    renderTurnIndicator();
    updateActionButtons();
}

function renderOpponents() {
    const area = document.getElementById('opponents-area');
    let html = '';
    for (let i = 1; i < game.players.length; i++) {
        const p = game.players[i];
        const isActive = game.currentPlayerIndex === i;
        html += `<div class="opponent-card ${isActive ? 'active-turn' : ''}">
            <div class="opponent-name">${p.name}</div>
            <div class="opponent-score">积分: ${p.score}</div>
            <div class="opponent-dice-row">`;
        for (let d = 0; d < game.dicePerPlayer; d++) {
            if (game.phase === 'result' && p.dice[d] !== undefined) {
                html += `<span class="mini-dice revealed">${p.dice[d]}</span>`;
            } else if (game.hasRolled) {
                html += `<span class="mini-dice">?</span>`;
            } else {
                html += `<span class="mini-dice">-</span>`;
            }
        }
        html += `</div></div>`;
    }
    area.innerHTML = html;
}

function renderMyArea() {
    if (game.players.length === 0) return;
    const me = game.players[0];
    document.getElementById('my-name').textContent = me.name;
    document.getElementById('my-score').textContent = '积分: ' + me.score;

    const playerArea = document.querySelector('.player-area');
    playerArea.classList.toggle('active-turn', game.currentPlayerIndex === 0 && game.phase === 'bidding');

    const cup = document.getElementById('dice-cup');
    const myDice = document.getElementById('my-dice');

    if (!game.hasRolled) {
        cup.style.display = 'flex';
        myDice.classList.add('hidden');
        document.querySelector('.cup-text').textContent = '先摇骰子';
        return;
    }

    if (game.myDiceVisible) {
        cup.style.display = 'none';
        myDice.classList.remove('hidden');
        myDice.innerHTML = me.dice.map((val, idx) =>
            createDiceHTML(val, idx * 80, game.wildOne && val === 1)
        ).join('');
    } else {
        cup.style.display = 'flex';
        myDice.classList.add('hidden');
        document.querySelector('.cup-text').textContent = '点击查看';
    }
}

function createDiceHTML(value, delay, isWild) {
    const dots = DICE_DOT_MAP[value] || DICE_DOT_MAP[1];
    let html = `<div class="dice reveal-anim" style="animation-delay: ${delay}ms">`;
    for (let i = 0; i < 9; i++) {
        const cls = dots[i] ? (isWild ? 'dot visible wild' : 'dot visible') : 'dot';
        html += `<span class="${cls}"></span>`;
    }
    html += '</div>';
    return html;
}

function createMiniDiceHTML(value, isTarget, isWild, delay) {
    const dots = DICE_DOT_MAP[value] || DICE_DOT_MAP[1];
    let cls = 'reveal-dice';
    if (isTarget) cls += ' target-match';
    else if (isWild) cls += ' wild-match';
    let html = `<div class="${cls}" style="animation-delay: ${delay}ms">`;
    for (let i = 0; i < 9; i++) {
        const dCls = dots[i] ? (isWild && !isTarget ? 'dot visible wild' : 'dot visible') : 'dot';
        html += `<span class="${dCls}"></span>`;
    }
    html += '</div>';
    return html;
}

function renderBidDisplay() {
    const display = document.getElementById('bid-display');
    if (!game.currentBid) {
        if (game.phase === 'bidding') {
            display.innerHTML = '<div class="bid-placeholder">请叫号或开盅</div>';
        } else if (game.phase === 'rolling') {
            display.innerHTML = '<div class="bid-placeholder">摇骰开始游戏</div>';
        } else {
            display.innerHTML = '<div class="bid-placeholder">等待中...</div>';
        }
        return;
    }
    const bidder = game.players[game.lastBidPlayerIndex];
    const wildNote = game.wildOne ? '<div class="bid-wild-note">（1点可当任意点数）</div>' : '';
    display.innerHTML = `<div class="bid-content">
        <div class="bid-player-name">${bidder.name} 叫了</div>
        <div class="bid-value">
            <span class="bid-count">${game.currentBid.count}</span>个<span class="bid-face">${game.currentBid.face}</span>
        </div>
        ${wildNote}
    </div>`;
}

function renderTurnIndicator() {
    const indicator = document.getElementById('turn-indicator');
    document.getElementById('round-indicator').textContent = `第 ${game.roundNumber} 局`;

    if (game.phase === 'rolling') {
        indicator.textContent = '';
        return;
    }
    if (game.phase === 'result' || game.phase === 'revealing') {
        indicator.textContent = '';
        return;
    }
    const current = game.players[game.currentPlayerIndex];
    if (current.isAI) {
        indicator.textContent = `${current.name} 思考中...`;
    } else {
        indicator.textContent = '轮到你了！';
    }
}

function updateActionButtons() {
    const rollBtn = document.getElementById('roll-btn');
    const bidBtn = document.getElementById('bid-btn');
    const challengeBtn = document.getElementById('challenge-btn');

    rollBtn.disabled = game.phase !== 'rolling' || game.hasRolled;
    bidBtn.disabled = game.phase !== 'bidding' || game.currentPlayerIndex !== 0;
    challengeBtn.disabled = game.phase !== 'bidding' || game.currentPlayerIndex !== 0 || !game.currentBid;
}

function rollDice() {
    if (game.phase !== 'rolling' || game.hasRolled) return;

    game.hasRolled = true;
    game.myDiceVisible = false;

    const cup = document.getElementById('dice-cup');
    cup.classList.add('shaking');
    SoundManager.play('roll');
    vibrate(300);

    setTimeout(() => {
        cup.classList.remove('shaking');
        game.players.forEach(p => {
            p.dice = [];
            for (let i = 0; i < game.dicePerPlayer; i++) {
                p.dice.push(Math.floor(Math.random() * 6) + 1);
            }
        });

        game.phase = 'bidding';
        game.currentPlayerIndex = game.startPlayerIndex;
        game.currentBid = null;
        game.lastBidPlayerIndex = -1;

        renderGame();
        showToast('点击骰盅查看你的骰子');

        if (game.players[game.currentPlayerIndex].isAI) {
            setTimeout(() => aiTurn(game.currentPlayerIndex), 1000 + Math.random() * 500);
        }
    }, 600);
}

function toggleMyDice() {
    if (!game.hasRolled) return;
    game.myDiceVisible = !game.myDiceVisible;
    renderMyArea();
}

function vibrate(ms) {
    try {
        if (navigator.vibrate) {
            navigator.vibrate(ms);
        }
    } catch(e) {}
}

function openBidModal() {
    if (game.phase !== 'bidding' || game.currentPlayerIndex !== 0) return;

    if (game.currentBid) {
        bidModal.count = game.currentBid.count;
        bidModal.face = game.currentBid.face > 2 ? game.currentBid.face : 2;
    } else {
        bidModal.count = 1;
        bidModal.face = 2;
    }

    document.getElementById('bid-count-display').textContent = bidModal.count;
    document.querySelectorAll('.face-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.face) === bidModal.face);
    });

    const info = document.getElementById('current-bid-info');
    if (game.currentBid) {
        const bidder = game.players[game.lastBidPlayerIndex];
        info.innerHTML = `上家 <strong>${bidder.name}</strong> 叫了 <strong>${game.currentBid.count}个${game.currentBid.face}</strong>，你必须叫得更大`;
    } else {
        info.innerHTML = '你是第一个叫号，任意叫号均可';
    }

    document.getElementById('bid-validation').textContent = '';
    document.getElementById('confirm-bid-btn').disabled = true;

    document.getElementById('bid-modal').classList.add('active');
    SoundManager.play('bid');
    validateBid();
}

function closeBidModal() {
    document.getElementById('bid-modal').classList.remove('active');
}

function adjustBidCount(delta) {
    const maxCount = game.players.length * game.dicePerPlayer;
    bidModal.count = Math.max(1, Math.min(maxCount, bidModal.count + delta));
    document.getElementById('bid-count-display').textContent = bidModal.count;
    validateBid();
}

function validateBid() {
    const validation = document.getElementById('bid-validation');
    const confirmBtn = document.getElementById('confirm-bid-btn');

    if (!game.currentBid) {
        validation.textContent = '✓ 叫号合法';
        validation.className = 'bid-validation valid';
        confirmBtn.disabled = false;
        return;
    }

    const isNewBidBigger =
        bidModal.count > game.currentBid.count ||
        (bidModal.count === game.currentBid.count && bidModal.face > game.currentBid.face);

    if (isNewBidBigger) {
        validation.textContent = '✓ 叫号合法';
        validation.className = 'bid-validation valid';
        confirmBtn.disabled = false;
    } else {
        validation.textContent = '✗ 必须比上家叫得更大！';
        validation.className = 'bid-validation';
        confirmBtn.disabled = true;
    }
}

function confirmBid() {
    if (!isBidValid()) return;

    game.currentBid = { count: bidModal.count, face: bidModal.face };
    game.lastBidPlayerIndex = 0;

    closeBidModal();
    SoundManager.play('bid');

    advanceTurn();
}

function isBidValid() {
    if (!game.currentBid) return true;
    return bidModal.count > game.currentBid.count ||
        (bidModal.count === game.currentBid.count && bidModal.face > game.currentBid.face);
}

function challenge() {
    if (game.phase !== 'bidding' || game.currentPlayerIndex !== 0 || !game.currentBid) return;

    game.phase = 'revealing';
    SoundManager.play('reveal');
    vibrate(200);

    renderGame();
    setTimeout(() => resolveChallenge(0), 400);
}

function resolveChallenge(challengerIndex) {
    const bid = game.currentBid;
    const targetFace = bid.face;
    const targetCount = bid.count;

    let totalCount = 0;
    let directCount = 0;
    let wildCount = 0;

    game.players.forEach(p => {
        p.dice.forEach(d => {
            if (d === targetFace) {
                totalCount++;
                directCount++;
            } else if (game.wildOne && d === 1 && targetFace !== 1) {
                wildCount++;
                totalCount++;
            }
        });
    });

    const bidderWins = totalCount >= targetCount;
    const loserIndex = bidderWins ? challengerIndex : game.lastBidPlayerIndex;
    const winnerIndex = bidderWins ? game.lastBidPlayerIndex : challengerIndex;

    game.players[loserIndex].score -= 1;
    game.players[winnerIndex].score += 1;

    game.phase = 'result';
    renderGame();

    setTimeout(() => {
        showResultModal({
            bidderWins,
            totalCount,
            directCount,
            wildCount,
            targetFace,
            targetCount,
            bidderName: game.players[game.lastBidPlayerIndex].name,
            challengerName: game.players[challengerIndex].name,
            winnerName: game.players[winnerIndex].name,
            loserName: game.players[loserIndex].name,
            winnerIndex,
            loserIndex
        });
    }, 600);
}

function showResultModal(info) {
    const modal = document.getElementById('result-modal');
    const playerWon = info.winnerIndex === 0;

    document.getElementById('result-icon').textContent = playerWon ? '🏆' : '💔';
    const titleEl = document.getElementById('result-title');
    titleEl.textContent = playerWon ? '你赢了！' : '你输了！';
    titleEl.className = 'result-title ' + (playerWon ? 'win' : 'lose');

    if (playerWon) {
        SoundManager.play('win');
    } else {
        SoundManager.play('lose');
    }

    let detailsHtml = `<div>${info.challengerName} 质疑了 ${info.bidderName} 的叫号</div>`;
    detailsHtml += `<div>叫号：<span class="highlight">${info.targetCount}个${info.targetFace}</span></div>`;
    detailsHtml += `<div>实际数量：<span class="highlight">${info.totalCount}</span>个${info.targetFace}`;
    if (info.wildCount > 0) {
        detailsHtml += `（含<span class="danger">${info.wildCount}个1点癞子</span>）`;
    }
    detailsHtml += `</div>`;
    detailsHtml += `<div>${info.totalCount >= info.targetCount ? '数量足够，叫号成立！' : '数量不足，叫号不成立！'}</div>`;
    detailsHtml += `<div style="margin-top:8px"><span class="danger">${info.loserName}</span> 输了这一局（-1分）</div>`;
    document.getElementById('result-details').innerHTML = detailsHtml;

    let diceHtml = '';
    let playerDelay = 0;
    game.players.forEach((p) => {
        diceHtml += `<div class="reveal-player">
            <div class="reveal-player-name">${p.name}</div>
            <div class="reveal-dice-row">`;
        p.dice.forEach((d, di) => {
            const isTarget = d === info.targetFace;
            const isWild = game.wildOne && d === 1 && info.targetFace !== 1;
            diceHtml += createMiniDiceHTML(d, isTarget, isWild && !isTarget, playerDelay + di * 100);
        });
        diceHtml += `</div></div>`;
        playerDelay += 300;
    });
    document.getElementById('all-dice-reveal').innerHTML = diceHtml;

    modal.classList.add('active');
}

function nextRound() {
    document.getElementById('result-modal').classList.remove('active');

    game.roundNumber++;
    game.startPlayerIndex = (game.startPlayerIndex + 1) % game.players.length;
    game.currentBid = null;
    game.lastBidPlayerIndex = -1;
    game.phase = 'rolling';
    game.hasRolled = false;
    game.myDiceVisible = false;
    game.players.forEach(p => { p.dice = []; });

    renderGame();

    const starter = game.players[game.startPlayerIndex];
    if (starter.isAI) {
        showToast(`${starter.name} 先手，自动摇骰...`);
        setTimeout(() => {
            game.hasRolled = true;
            game.myDiceVisible = false;
            const cup = document.getElementById('dice-cup');
            cup.classList.add('shaking');
            SoundManager.play('roll');
            vibrate(300);
            setTimeout(() => {
                cup.classList.remove('shaking');
                game.players.forEach(p => {
                    p.dice = [];
                    for (let i = 0; i < game.dicePerPlayer; i++) {
                        p.dice.push(Math.floor(Math.random() * 6) + 1);
                    }
                });
                game.phase = 'bidding';
                game.currentPlayerIndex = game.startPlayerIndex;
                game.currentBid = null;
                game.lastBidPlayerIndex = -1;
                renderGame();
                showToast('点击骰盅查看你的骰子');
                setTimeout(() => aiTurn(game.currentPlayerIndex), 800 + Math.random() * 500);
            }, 600);
        }, 1000);
    } else {
        showToast(`第 ${game.roundNumber} 局，你先手！`);
    }
}

function advanceTurn() {
    let nextIndex = (game.currentPlayerIndex + 1) % game.players.length;
    game.currentPlayerIndex = nextIndex;

    renderGame();

    if (game.players[nextIndex].isAI) {
        setTimeout(() => aiTurn(nextIndex), 800 + Math.random() * 800);
    }
}

function aiTurn(playerIndex) {
    if (game.phase !== 'bidding') return;
    if (game.currentPlayerIndex !== playerIndex) return;

    const ai = game.players[playerIndex];
    const myDice = ai.dice;

    const shouldChallenge = decideChallenge(ai, playerIndex);

    if (shouldChallenge && game.currentBid) {
        showToast(`${ai.name} 选择开盅！`);
        vibrate(100);
        game.phase = 'revealing';
        SoundManager.play('reveal');
        renderGame();
        setTimeout(() => resolveChallenge(playerIndex), 600);
        return;
    }

    const newBid = generateAIBid(ai);
    if (!newBid) {
        if (game.currentBid) {
            showToast(`${ai.name} 选择开盅！`);
            vibrate(100);
            game.phase = 'revealing';
            SoundManager.play('reveal');
            renderGame();
            setTimeout(() => resolveChallenge(playerIndex), 600);
            return;
        }
        return;
    }

    game.currentBid = newBid;
    game.lastBidPlayerIndex = playerIndex;
    showToast(`${ai.name} 叫了 ${newBid.count}个${newBid.face}`);
    SoundManager.play('bid');

    advanceTurn();
}

function decideChallenge(ai, playerIndex) {
    if (!game.currentBid) return false;

    const bid = game.currentBid;
    const myDice = ai.dice;
    const myCountOfFace = myDice.filter(d => d === bid.face).length +
        (game.wildOne ? myDice.filter(d => d === 1 && bid.face !== 1).length : 0);

    const otherPlayers = game.players.length - 1;
    const expectedFromOthers = otherPlayers * (5 / 6);
    const estimatedTotal = myCountOfFace + expectedFromOthers;

    const deficit = bid.count - estimatedTotal;

    const challengeProbability = Math.max(0, Math.min(0.85, deficit / 4 + 0.25));

    if (bid.count > game.players.length * game.dicePerPlayer * 0.65) {
        return Math.random() < 0.85;
    }

    if (myCountOfFace === 0 && bid.count >= otherPlayers * 2) {
        return Math.random() < 0.6;
    }

    return Math.random() < challengeProbability;
}

function generateAIBid(ai) {
    const myDice = ai.dice;
    const faceCounts = {};
    for (let f = 2; f <= 6; f++) {
        faceCounts[f] = myDice.filter(d => d === f).length;
        if (game.wildOne) {
            faceCounts[f] += myDice.filter(d => d === 1).length;
        }
    }

    let bestFace = 2;
    let bestCount = 0;
    for (let f = 2; f <= 6; f++) {
        if (faceCounts[f] > bestCount || (faceCounts[f] === bestCount && f > bestFace)) {
            bestCount = faceCounts[f];
            bestFace = f;
        }
    }

    const otherPlayers = game.players.length - 1;
    const estimatedExtra = Math.round(otherPlayers * (5 / 6));
    let targetCount = bestCount + Math.max(1, estimatedExtra);

    if (game.currentBid) {
        const mustBeBigger =
            targetCount > game.currentBid.count ||
            (targetCount === game.currentBid.count && bestFace > game.currentBid.face);

        if (!mustBeBigger) {
            if (targetCount >= game.currentBid.count) {
                for (let f = game.currentBid.face + 1; f <= 6; f++) {
                    if (faceCounts[f] >= bestCount - 1) {
                        bestFace = f;
                        break;
                    }
                }
                if (bestFace <= game.currentBid.face || (targetCount === game.currentBid.count && bestFace <= game.currentBid.face)) {
                    targetCount = game.currentBid.count + 1;
                    let maxFace = 2;
                    let maxC = 0;
                    for (let f = 2; f <= 6; f++) {
                        if (faceCounts[f] > maxC || (faceCounts[f] === maxC && f > maxFace)) {
                            maxC = faceCounts[f];
                            maxFace = f;
                        }
                    }
                    bestFace = maxFace;
                }
            } else {
                targetCount = game.currentBid.count + 1;
            }
        }
    }

    targetCount = Math.max(1, Math.min(targetCount, game.players.length * game.dicePerPlayer));

    const randomFactor = Math.random();
    if (randomFactor < 0.15 && targetCount > 1) {
        targetCount -= 1;
    } else if (randomFactor > 0.85) {
        targetCount += 1;
    }

    if (game.currentBid) {
        const isValid = targetCount > game.currentBid.count ||
            (targetCount === game.currentBid.count && bestFace > game.currentBid.face);
        if (!isValid) {
            targetCount = game.currentBid.count + 1;
        }
    }

    targetCount = Math.min(targetCount, game.players.length * game.dicePerPlayer);

    return { count: targetCount, face: bestFace };
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 1800);
}

function renderDecoDice() {
    document.querySelectorAll('.deco-dice').forEach(el => {
        const face = parseInt(el.dataset.face);
        const dots = DICE_DOT_MAP[face];
        let html = '';
        for (let i = 0; i < 9; i++) {
            html += `<span class="dot ${dots[i] ? 'visible' : ''}" style="width:8px;height:8px;display:inline-block;border-radius:50%;background:${dots[i] ? 'var(--dice-dot)' : 'transparent'}"></span>`;
        }
        el.innerHTML = html;
        el.style.display = 'grid';
        el.style.gridTemplateColumns = 'repeat(3, 1fr)';
        el.style.gridTemplateRows = 'repeat(3, 1fr)';
        el.style.padding = '6px';
        el.style.gap = '1px';
        el.style.alignItems = 'center';
        el.style.justifyItems = 'center';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    init();
    renderDecoDice();
});
