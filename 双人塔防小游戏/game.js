const CONFIG = {
    INITIAL_GOLD: 200,
    BASE_HP: 100,
    GOLD_PER_SECOND: 5,
    WAVE_INTERVAL: 15,
    GRID_COLS: 10,
    GRID_ROWS: 8,
    TOWERS: {
        archer: { cost: 50, damage: 10, range: 120, attackSpeed: 0.8, color: '#00d4ff', name: '弓箭塔' },
        cannon: { cost: 100, damage: 30, range: 90, attackSpeed: 1.5, splashRadius: 40, color: '#ff8800', name: '炮塔' },
        freeze: { cost: 75, damage: 5, range: 100, attackSpeed: 1.2, slowFactor: 0.5, slowDuration: 2, color: '#88ddff', name: '冰冻塔' }
    },
    UNITS: {
        swarm: { cost: 40, hp: 30, speed: 80, count: 5, reward: 5, color: '#ff4488', name: '小怪群', size: 8 },
        elite: { cost: 80, hp: 150, speed: 50, count: 1, reward: 20, color: '#ffaa00', name: '精英怪', size: 18 }
    },
    WAVE_ENEMY_HP: 25,
    WAVE_ENEMY_SPEED: 55,
    WAVE_ENEMY_REWARD: 8,
    WAVE_ENEMY_SIZE: 10,
    WAVE_ENEMY_COLOR: '#cc44ff',
    BASE_DAMAGE: 10,
    COLORS: {
        blue: '#00d4ff',
        red: '#ff0066',
        green: '#00ff88',
        purple: '#b44dff',
        bg: '#0a0a1a',
        grid: 'rgba(255,255,255,0.04)',
        pathBlue: 'rgba(0,212,255,0.15)',
        pathRed: 'rgba(255,0,102,0.15)'
    }
};

const LEVELS = [
    {
        name: '数据通道',
        totalWaves: 5,
        waveInterval: 18,
        waveHpMult: 1,
        waveCountBase: 3,
        waveCountGrowth: 1,
        initialGold: 250,
        baseHp: 120,
        goldPerSec: 6,
        pathFn: (ax, ay, aw, ah, baseY) => {
            const cx = ax + aw / 2;
            return [
                { x: cx, y: ay },
                { x: cx, y: ay + ah * 0.2 },
                { x: ax + aw * 0.8, y: ay + ah * 0.2 },
                { x: ax + aw * 0.8, y: ay + ah * 0.5 },
                { x: ax + aw * 0.2, y: ay + ah * 0.5 },
                { x: ax + aw * 0.2, y: ay + ah * 0.75 },
                { x: cx, y: ay + ah * 0.75 },
                { x: cx, y: baseY }
            ];
        }
    },
    {
        name: '霓虹迷宫',
        totalWaves: 7,
        waveInterval: 16,
        waveHpMult: 1.3,
        waveCountBase: 4,
        waveCountGrowth: 2,
        initialGold: 280,
        baseHp: 120,
        goldPerSec: 6,
        pathFn: (ax, ay, aw, ah, baseY) => {
            const cx = ax + aw / 2;
            return [
                { x: ax + aw * 0.15, y: ay },
                { x: ax + aw * 0.15, y: ay + ah * 0.25 },
                { x: ax + aw * 0.85, y: ay + ah * 0.25 },
                { x: ax + aw * 0.85, y: ay + ah * 0.45 },
                { x: ax + aw * 0.3, y: ay + ah * 0.45 },
                { x: ax + aw * 0.3, y: ay + ah * 0.65 },
                { x: ax + aw * 0.7, y: ay + ah * 0.65 },
                { x: ax + aw * 0.7, y: ay + ah * 0.8 },
                { x: cx, y: ay + ah * 0.8 },
                { x: cx, y: baseY }
            ];
        }
    },
    {
        name: '赛博峡谷',
        totalWaves: 8,
        waveInterval: 14,
        waveHpMult: 1.6,
        waveCountBase: 5,
        waveCountGrowth: 2,
        initialGold: 300,
        baseHp: 130,
        goldPerSec: 7,
        pathFn: (ax, ay, aw, ah, baseY) => {
            const cx = ax + aw / 2;
            return [
                { x: ax + aw * 0.9, y: ay },
                { x: ax + aw * 0.9, y: ay + ah * 0.15 },
                { x: ax + aw * 0.1, y: ay + ah * 0.15 },
                { x: ax + aw * 0.1, y: ay + ah * 0.3 },
                { x: ax + aw * 0.75, y: ay + ah * 0.3 },
                { x: ax + aw * 0.75, y: ay + ah * 0.5 },
                { x: ax + aw * 0.25, y: ay + ah * 0.5 },
                { x: ax + aw * 0.25, y: ay + ah * 0.7 },
                { x: ax + aw * 0.6, y: ay + ah * 0.7 },
                { x: ax + aw * 0.6, y: ay + ah * 0.85 },
                { x: cx, y: ay + ah * 0.85 },
                { x: cx, y: baseY }
            ];
        }
    },
    {
        name: '量子风暴',
        totalWaves: 10,
        waveInterval: 13,
        waveHpMult: 2.0,
        waveCountBase: 5,
        waveCountGrowth: 3,
        initialGold: 320,
        baseHp: 140,
        goldPerSec: 7,
        pathFn: (ax, ay, aw, ah, baseY) => {
            const cx = ax + aw / 2;
            return [
                { x: ax + aw * 0.5, y: ay },
                { x: ax + aw * 0.5, y: ay + ah * 0.1 },
                { x: ax + aw * 0.15, y: ay + ah * 0.1 },
                { x: ax + aw * 0.15, y: ay + ah * 0.25 },
                { x: ax + aw * 0.85, y: ay + ah * 0.25 },
                { x: ax + aw * 0.85, y: ay + ah * 0.4 },
                { x: ax + aw * 0.2, y: ay + ah * 0.4 },
                { x: ax + aw * 0.2, y: ay + ah * 0.55 },
                { x: ax + aw * 0.8, y: ay + ah * 0.55 },
                { x: ax + aw * 0.8, y: ay + ah * 0.7 },
                { x: ax + aw * 0.35, y: ay + ah * 0.7 },
                { x: ax + aw * 0.35, y: ay + ah * 0.85 },
                { x: cx, y: ay + ah * 0.85 },
                { x: cx, y: baseY }
            ];
        }
    },
    {
        name: '终焉核心',
        totalWaves: 12,
        waveInterval: 12,
        waveHpMult: 2.5,
        waveCountBase: 6,
        waveCountGrowth: 3,
        initialGold: 350,
        baseHp: 150,
        goldPerSec: 8,
        pathFn: (ax, ay, aw, ah, baseY) => {
            const cx = ax + aw / 2;
            return [
                { x: ax + aw * 0.1, y: ay },
                { x: ax + aw * 0.1, y: ay + ah * 0.12 },
                { x: ax + aw * 0.9, y: ay + ah * 0.12 },
                { x: ax + aw * 0.9, y: ay + ah * 0.24 },
                { x: ax + aw * 0.15, y: ay + ah * 0.24 },
                { x: ax + aw * 0.15, y: ay + ah * 0.38 },
                { x: ax + aw * 0.7, y: ay + ah * 0.38 },
                { x: ax + aw * 0.7, y: ay + ah * 0.5 },
                { x: ax + aw * 0.3, y: ay + ah * 0.5 },
                { x: ax + aw * 0.3, y: ay + ah * 0.62 },
                { x: ax + aw * 0.85, y: ay + ah * 0.62 },
                { x: ax + aw * 0.85, y: ay + ah * 0.76 },
                { x: ax + aw * 0.4, y: ay + ah * 0.76 },
                { x: ax + aw * 0.4, y: ay + ah * 0.88 },
                { x: cx, y: ay + ah * 0.88 },
                { x: cx, y: baseY }
            ];
        }
    }
];

class Particle {
    constructor(x, y, vx, vy, life, color, size) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.life = life;
        this.maxLife = life;
        this.color = color;
        this.size = size;
    }
    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.life -= dt;
        this.vx *= 0.98;
        this.vy *= 0.98;
    }
    get alpha() {
        return Math.max(0, this.life / this.maxLife);
    }
    get alive() {
        return this.life > 0;
    }
}

class Bullet {
    constructor(x, y, target, type, damage, ownerPlayer) {
        this.x = x;
        this.y = y;
        this.target = target;
        this.type = type;
        this.damage = damage;
        this.ownerPlayer = ownerPlayer;
        this.speed = type === 'arrow' ? 400 : type === 'cannon' ? 300 : 250;
        this.alive = true;
        this.trail = [];
        this.maxTrail = type === 'arrow' ? 8 : type === 'cannon' ? 5 : 6;
    }
    update(dt) {
        if (!this.target || !this.target.alive) {
            this.alive = false;
            return;
        }
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.maxTrail) this.trail.shift();
        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 10) {
            this.hit();
            return;
        }
        const vx = (dx / dist) * this.speed;
        const vy = (dy / dist) * this.speed;
        this.x += vx * dt;
        this.y += vy * dt;
    }
    hit() {
        this.alive = false;
        if (this.target && this.target.alive) {
            this.target.takeDamage(this.damage);
            if (this.type === 'freeze' && this.target.alive) {
                this.target.applySlow(CONFIG.TOWERS.freeze.slowFactor, CONFIG.TOWERS.freeze.slowDuration);
            }
        }
    }
}

class Enemy {
    constructor(x, y, hp, speed, reward, size, color, path, ownerPlayer, type) {
        this.x = x;
        this.y = y;
        this.hp = hp;
        this.maxHp = hp;
        this.baseSpeed = speed;
        this.speed = speed;
        this.reward = reward;
        this.size = size;
        this.color = color;
        this.path = path;
        this.pathIndex = 0;
        this.ownerPlayer = ownerPlayer;
        this.type = type || 'wave';
        this.alive = true;
        this.slowTimer = 0;
        this.slowFactor = 1;
        this.angle = 0;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.trailParticles = [];
    }
    applySlow(factor, duration) {
        this.slowFactor = factor;
        this.slowTimer = duration;
    }
    takeDamage(dmg) {
        this.hp -= dmg;
        if (this.hp <= 0) {
            this.hp = 0;
            this.alive = false;
        }
    }
    update(dt) {
        if (this.slowTimer > 0) {
            this.slowTimer -= dt;
            this.speed = this.baseSpeed * this.slowFactor;
        } else {
            this.speed = this.baseSpeed;
            this.slowFactor = 1;
        }
        this.pulsePhase += dt * 3;
        if (this.pathIndex >= this.path.length - 1) return;
        const target = this.path[this.pathIndex + 1];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        this.angle = Math.atan2(dy, dx);
        if (dist < this.speed * dt + 2) {
            this.x = target.x;
            this.y = target.y;
            this.pathIndex++;
        } else {
            this.x += (dx / dist) * this.speed * dt;
            this.y += (dy / dist) * this.speed * dt;
        }
        if (Math.random() < 0.3) {
            this.trailParticles.push(new Particle(
                this.x + (Math.random() - 0.5) * 4,
                this.y + (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                0.4,
                this.color,
                this.size * 0.3
            ));
        }
        for (let i = this.trailParticles.length - 1; i >= 0; i--) {
            this.trailParticles[i].update(dt);
            if (!this.trailParticles[i].alive) this.trailParticles.splice(i, 1);
        }
    }
    get reachedEnd() {
        return this.pathIndex >= this.path.length - 1;
    }
}

class Tower {
    constructor(gridX, gridY, type, player) {
        this.gridX = gridX;
        this.gridY = gridY;
        this.type = type;
        this.player = player;
        const cfg = CONFIG.TOWERS[type];
        this.range = cfg.range;
        this.damage = cfg.damage;
        this.attackSpeed = cfg.attackSpeed;
        this.color = cfg.color;
        this.lastAttack = 0;
        this.attackTimer = 0;
        this.target = null;
        this.angle = 0;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.x = 0;
        this.y = 0;
    }
    findTarget(enemies) {
        let closest = null;
        let closestDist = this.range + 1;
        for (const e of enemies) {
            if (!e.alive) continue;
            const dx = e.x - this.x;
            const dy = e.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < closestDist && dist <= this.range) {
                closest = e;
                closestDist = dist;
            }
        }
        this.target = closest;
        if (closest) {
            this.angle = Math.atan2(closest.y - this.y, closest.x - this.x);
        }
    }
    update(dt, enemies, bullets, particles) {
        this.pulsePhase += dt * 2;
        this.attackTimer -= dt;
        this.findTarget(enemies);
        if (this.target && this.attackTimer <= 0) {
            this.attackTimer = this.attackSpeed;
            const b = new Bullet(this.x, this.y, this.target, this.type, this.damage, this.player);
            bullets.push(b);
            for (let i = 0; i < 3; i++) {
                particles.push(new Particle(
                    this.x, this.y,
                    (Math.random() - 0.5) * 60,
                    (Math.random() - 0.5) * 60,
                    0.3,
                    this.color,
                    3
                ));
            }
        }
    }
}

class Player {
    constructor(id, color, accentColor, levelConfig) {
        this.id = id;
        this.gold = levelConfig.initialGold;
        this.baseHp = levelConfig.baseHp;
        this.maxBaseHp = levelConfig.baseHp;
        this.color = color;
        this.accentColor = accentColor;
        this.towers = [];
        this.enemies = [];
        this.bullets = [];
        this.particles = [];
        this.wave = 0;
        this.totalWaves = levelConfig.totalWaves;
        this.waveTimer = levelConfig.waveInterval;
        this.waveInterval = levelConfig.waveInterval;
        this.goldTimer = 0;
        this.goldPerSec = levelConfig.goldPerSec;
        this.levelConfig = levelConfig;
        this.selectedTower = null;
        this.selectedUnit = null;
        this.path = [];
        this.baseX = 0;
        this.baseY = 0;
        this.areaX = 0;
        this.areaY = 0;
        this.areaW = 0;
        this.areaH = 0;
        this.cellW = 0;
        this.cellH = 0;
        this.shakeAmount = 0;
        this.shakeDecay = 0;
        this.gridOccupied = [];
        this.basePulse = 0;
        this.allWavesSpawned = false;
    }
    initArea(x, y, w, h) {
        this.areaX = x;
        this.areaY = y;
        this.areaW = w;
        this.areaH = h;
        this.cellW = w / CONFIG.GRID_COLS;
        this.cellH = h / CONFIG.GRID_ROWS;
        this.gridOccupied = Array.from({ length: CONFIG.GRID_ROWS }, () => Array(CONFIG.GRID_COLS).fill(false));
        this.baseX = x + w / 2;
        this.baseY = y + h - 40;
        this.buildPath();
    }
    buildPath() {
        this.path = this.levelConfig.pathFn(this.areaX, this.areaY, this.areaW, this.areaH, this.baseY);
        this.markPathOnGrid();
    }
    markPathOnGrid() {
        for (let i = 0; i < this.path.length - 1; i++) {
            const p1 = this.path[i];
            const p2 = this.path[i + 1];
            const steps = Math.ceil(Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2) / Math.min(this.cellW, this.cellH));
            for (let s = 0; s <= steps; s++) {
                const t = s / steps;
                const px = p1.x + (p2.x - p1.x) * t;
                const py = p1.y + (p2.y - p1.y) * t;
                const gx = Math.floor((px - this.areaX) / this.cellW);
                const gy = Math.floor((py - this.areaY) / this.cellH);
                if (gx >= 0 && gx < CONFIG.GRID_COLS && gy >= 0 && gy < CONFIG.GRID_ROWS) {
                    this.gridOccupied[gy][gx] = true;
                    if (gx + 1 < CONFIG.GRID_COLS) this.gridOccupied[gy][gx + 1] = true;
                    if (gy + 1 < CONFIG.GRID_ROWS) this.gridOccupied[gy + 1][gx] = true;
                }
            }
        }
        const baseGx = Math.floor((this.baseX - this.areaX) / this.cellW);
        const baseGy = Math.floor((this.baseY - this.areaY) / this.cellH);
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const gx2 = baseGx + dx;
                const gy2 = baseGy + dy;
                if (gx2 >= 0 && gx2 < CONFIG.GRID_COLS && gy2 >= 0 && gy2 < CONFIG.GRID_ROWS) {
                    this.gridOccupied[gy2][gx2] = true;
                }
            }
        }
    }
    canPlaceTower(gx, gy) {
        if (gx < 0 || gx >= CONFIG.GRID_COLS || gy < 0 || gy >= CONFIG.GRID_ROWS) return false;
        return !this.gridOccupied[gy][gx];
    }
    placeTower(gx, gy, type) {
        const cfg = CONFIG.TOWERS[type];
        if (this.gold < cfg.cost) return false;
        if (!this.canPlaceTower(gx, gy)) return false;
        this.gold -= cfg.cost;
        const tower = new Tower(gx, gy, type, this);
        tower.x = this.areaX + gx * this.cellW + this.cellW / 2;
        tower.y = this.areaY + gy * this.cellH + this.cellH / 2;
        this.towers.push(tower);
        this.gridOccupied[gy][gx] = true;
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8;
            this.particles.push(new Particle(
                tower.x, tower.y,
                Math.cos(angle) * 40, Math.sin(angle) * 40,
                0.5, cfg.color, 4
            ));
        }
        return true;
    }
    sendUnit(type, opponent) {
        const cfg = CONFIG.UNITS[type];
        if (this.gold < cfg.cost) return false;
        this.gold -= cfg.cost;
        const path = [...opponent.path];
        for (let i = 0; i < cfg.count; i++) {
            const offset = i * 12;
            const enemy = new Enemy(
                path[0].x + (Math.random() - 0.5) * offset,
                path[0].y + (Math.random() - 0.5) * offset,
                cfg.hp,
                cfg.speed + (Math.random() - 0.5) * 10,
                cfg.reward,
                cfg.size,
                this.accentColor,
                path,
                this,
                type
            );
            opponent.enemies.push(enemy);
        }
        return true;
    }
    spawnWave() {
        if (this.allWavesSpawned) return;
        this.wave++;
        if (this.wave >= this.totalWaves) {
            this.allWavesSpawned = true;
        }
        const lc = this.levelConfig;
        const count = lc.waveCountBase + (this.wave - 1) * lc.waveCountGrowth;
        const hpMult = lc.waveHpMult * (1 + (this.wave - 1) * 0.25);
        for (let i = 0; i < count; i++) {
            const delay = i * 0.4;
            setTimeout(() => {
                if (!game || game.gameOver) return;
                const enemy = new Enemy(
                    this.path[0].x + (Math.random() - 0.5) * 20,
                    this.path[0].y,
                    CONFIG.WAVE_ENEMY_HP * hpMult,
                    CONFIG.WAVE_ENEMY_SPEED + (Math.random() - 0.5) * 10,
                    CONFIG.WAVE_ENEMY_REWARD,
                    CONFIG.WAVE_ENEMY_SIZE,
                    CONFIG.WAVE_ENEMY_COLOR,
                    this.path,
                    null,
                    'wave'
                );
                this.enemies.push(enemy);
            }, delay * 1000);
        }
    }
    shake(amount) {
        this.shakeAmount = amount;
        this.shakeDecay = amount;
    }
    update(dt) {
        this.basePulse += dt * 2;
        this.goldTimer += dt;
        if (this.goldTimer >= 1) {
            this.goldTimer -= 1;
            this.gold += this.goldPerSec;
        }
        this.waveTimer -= dt;
        if (this.waveTimer <= 0 && !this.allWavesSpawned) {
            this.waveTimer = this.waveInterval;
            this.spawnWave();
        }
        for (const tower of this.towers) {
            tower.update(dt, this.enemies, this.bullets, this.particles);
        }
        for (const enemy of this.enemies) {
            enemy.update(dt);
        }
        for (const bullet of this.bullets) {
            bullet.update(dt);
        }
        for (let i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update(dt);
            if (!this.particles[i].alive) this.particles.splice(i, 1);
        }
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            if (!this.bullets[i].alive) {
                const b = this.bullets[i];
                if (b.type === 'cannon') {
                    for (let j = 0; j < 12; j++) {
                        const angle = (Math.PI * 2 * j) / 12;
                        this.particles.push(new Particle(
                            b.x, b.y,
                            Math.cos(angle) * 80 + (Math.random() - 0.5) * 30,
                            Math.sin(angle) * 80 + (Math.random() - 0.5) * 30,
                            0.6, '#ff8800', 5
                        ));
                    }
                    for (const e of this.enemies) {
                        if (!e.alive) continue;
                        const dx = e.x - b.x;
                        const dy = e.y - b.y;
                        if (Math.sqrt(dx * dx + dy * dy) <= CONFIG.TOWERS.cannon.splashRadius) {
                            e.takeDamage(b.damage * 0.5);
                        }
                    }
                }
                this.bullets.splice(i, 1);
            }
        }
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const e = this.enemies[i];
            if (!e.alive) {
                this.gold += e.reward;
                for (let j = 0; j < 10; j++) {
                    const angle = (Math.PI * 2 * j) / 10;
                    this.particles.push(new Particle(
                        e.x, e.y,
                        Math.cos(angle) * 60 + (Math.random() - 0.5) * 30,
                        Math.sin(angle) * 60 + (Math.random() - 0.5) * 30,
                        0.5, e.color, e.size * 0.4
                    ));
                }
                this.enemies.splice(i, 1);
                continue;
            }
            if (e.reachedEnd) {
                this.baseHp -= CONFIG.BASE_DAMAGE;
                this.shake(8);
                for (let j = 0; j < 15; j++) {
                    const angle = (Math.PI * 2 * j) / 15;
                    this.particles.push(new Particle(
                        this.baseX, this.baseY,
                        Math.cos(angle) * 100 + (Math.random() - 0.5) * 40,
                        Math.sin(angle) * 100 + (Math.random() - 0.5) * 40,
                        0.8, '#ff0000', 6
                    ));
                }
                this.enemies.splice(i, 1);
            }
        }
        if (this.shakeDecay > 0) {
            this.shakeDecay -= dt * 30;
            if (this.shakeDecay < 0) this.shakeDecay = 0;
            this.shakeAmount = this.shakeDecay;
        }
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.player1 = null;
        this.player2 = null;
        this.gameOver = false;
        this.running = false;
        this.paused = false;
        this.currentLevel = 0;
        this.lastTime = 0;
        this.hoverCell = null;
        this.hoverPlayer = null;
        this.ambientParticles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('click', (e) => this.onClick(e));
        this.canvas.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.cancelSelection();
        });
        window.addEventListener('keydown', (e) => {
            if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
                this.togglePause();
            }
        });
        this.setupUI();
        this.initAmbientParticles();
    }
    initAmbientParticles() {
        for (let i = 0; i < 40; i++) {
            this.ambientParticles.push({
                x: Math.random() * (this.canvas.width || 1920),
                y: Math.random() * (this.canvas.height || 1080),
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                size: Math.random() * 2 + 0.5,
                alpha: Math.random() * 0.3 + 0.05,
                color: Math.random() > 0.5 ? '#00d4ff' : '#ff0066'
            });
        }
    }
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        if (this.player1) {
            const panelW = 180;
            const gap = 4;
            const totalW = this.canvas.width - panelW * 2 - gap * 2;
            const halfW = totalW / 2;
            const areaH = this.canvas.height - 20;
            this.player1.initArea(panelW + gap, 10, halfW, areaH);
            this.player2.initArea(panelW + gap + halfW, 10, halfW, areaH);
            for (const t of this.player1.towers) {
                t.x = this.player1.areaX + t.gridX * this.player1.cellW + this.player1.cellW / 2;
                t.y = this.player1.areaY + t.gridY * this.player1.cellH + this.player1.cellH / 2;
            }
            for (const t of this.player2.towers) {
                t.x = this.player2.areaX + t.gridX * this.player2.cellW + this.player2.cellW / 2;
                t.y = this.player2.areaY + t.gridY * this.player2.cellH + this.player2.cellH / 2;
            }
        }
    }
    setupUI() {
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('restartBtn').addEventListener('click', () => this.backToMenu());
        document.getElementById('retryBtn').addEventListener('click', () => this.retryLevel());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.querySelectorAll('.tower-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const playerId = parseInt(btn.dataset.player);
                const type = btn.dataset.type;
                const player = playerId === 1 ? this.player1 : this.player2;
                if (!player) return;
                const panel = playerId === 1 ? document.getElementById('p1Panel') : document.getElementById('p2Panel');
                panel.querySelectorAll('.tower-btn').forEach(b => b.classList.remove('selected'));
                panel.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('selected'));
                if (player.selectedTower === type) {
                    player.selectedTower = null;
                } else {
                    player.selectedTower = type;
                    player.selectedUnit = null;
                    btn.classList.add('selected');
                }
            });
        });
        document.querySelectorAll('.unit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const playerId = parseInt(btn.dataset.player);
                const type = btn.dataset.type;
                const player = playerId === 1 ? this.player1 : this.player2;
                const opponent = playerId === 1 ? this.player2 : this.player1;
                if (!player || !opponent) return;
                if (player.gold >= CONFIG.UNITS[type].cost) {
                    player.sendUnit(type, opponent);
                }
            });
        });
        this.drawTowerIcons();
    }
    drawTowerIcons() {
        const iconCanvases = document.querySelectorAll('.tower-icon-canvas');
        iconCanvases.forEach(c => {
            const ctx = c.getContext('2d');
            const btn = c.closest('.tower-btn');
            const type = btn.dataset.type;
            const cx = 18, cy = 18;
            ctx.clearRect(0, 0, 36, 36);
            ctx.shadowBlur = 8;
            if (type === 'archer') {
                ctx.shadowColor = '#00d4ff';
                ctx.fillStyle = '#00d4ff';
                ctx.beginPath();
                ctx.moveTo(cx, cy - 12);
                ctx.lineTo(cx + 10, cy + 8);
                ctx.lineTo(cx - 10, cy + 8);
                ctx.closePath();
                ctx.fill();
            } else if (type === 'cannon') {
                ctx.shadowColor = '#ff8800';
                ctx.fillStyle = '#ff8800';
                drawHexagon(ctx, cx, cy, 11);
                ctx.fill();
            } else if (type === 'freeze') {
                ctx.shadowColor = '#88ddff';
                ctx.fillStyle = '#88ddff';
                ctx.beginPath();
                ctx.moveTo(cx, cy - 12);
                ctx.lineTo(cx + 9, cy);
                ctx.lineTo(cx, cy + 12);
                ctx.lineTo(cx - 9, cy);
                ctx.closePath();
                ctx.fill();
            }
        });
    }
    start() {
        this.currentLevel = 0;
        this.startLevel(0);
    }
    startLevel(levelIndex) {
        if (levelIndex >= LEVELS.length) {
            this.showAllClear();
            return;
        }
        this.currentLevel = levelIndex;
        const lc = LEVELS[levelIndex];
        document.getElementById('startScreen').style.display = 'none';
        document.getElementById('gameOverScreen').style.display = 'none';
        document.getElementById('levelCompleteScreen').style.display = 'none';
        document.getElementById('pauseBtn').style.display = 'block';
        document.getElementById('pauseBtn').textContent = '⏸ 暂停';
        document.getElementById('pauseBtn').classList.remove('resume');
        this.player1 = new Player(1, CONFIG.COLORS.blue, CONFIG.COLORS.red, lc);
        this.player2 = new Player(2, CONFIG.COLORS.red, CONFIG.COLORS.blue, lc);
        this.gameOver = false;
        this.paused = false;
        this.running = true;
        this.resize();
        this.player1.waveTimer = 5;
        this.player2.waveTimer = 5;
        this.lastTime = performance.now();
        this.cancelSelection();
        this.loop();
    }
    retryLevel() {
        document.getElementById('gameOverScreen').style.display = 'none';
        this.startLevel(this.currentLevel);
    }
    nextLevel() {
        document.getElementById('levelCompleteScreen').style.display = 'none';
        this.startLevel(this.currentLevel + 1);
    }
    backToMenu() {
        document.getElementById('gameOverScreen').style.display = 'none';
        document.getElementById('startScreen').style.display = 'flex';
        this.running = false;
        document.getElementById('pauseBtn').style.display = 'none';
    }
    cancelSelection() {
        if (this.player1) {
            this.player1.selectedTower = null;
            this.player1.selectedUnit = null;
        }
        if (this.player2) {
            this.player2.selectedTower = null;
            this.player2.selectedUnit = null;
        }
        document.querySelectorAll('.tower-btn, .unit-btn').forEach(b => b.classList.remove('selected'));
    }
    togglePause() {
        if (this.gameOver || !this.running) return;
        this.paused = !this.paused;
        const btn = document.getElementById('pauseBtn');
        if (this.paused) {
            btn.textContent = '▶ 继续';
            btn.classList.add('resume');
        } else {
            btn.textContent = '⏸ 暂停';
            btn.classList.remove('resume');
            this.lastTime = performance.now();
        }
    }
    onMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        this.hoverCell = null;
        this.hoverPlayer = null;
        if (!this.player1 || !this.player2) return;
        for (const player of [this.player1, this.player2]) {
            if (mx >= player.areaX && mx < player.areaX + player.areaW &&
                my >= player.areaY && my < player.areaY + player.areaH) {
                const gx = Math.floor((mx - player.areaX) / player.cellW);
                const gy = Math.floor((my - player.areaY) / player.cellH);
                this.hoverCell = { gx, gy };
                this.hoverPlayer = player;
                break;
            }
        }
    }
    onClick(e) {
        if (this.gameOver || !this.player1 || !this.player2) return;
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (const player of [this.player1, this.player2]) {
            if (mx >= player.areaX && mx < player.areaX + player.areaW &&
                my >= player.areaY && my < player.areaY + player.areaH) {
                if (player.selectedTower) {
                    const gx = Math.floor((mx - player.areaX) / player.cellW);
                    const gy = Math.floor((my - player.areaY) / player.cellH);
                    const success = player.placeTower(gx, gy, player.selectedTower);
                    if (success && player.gold < CONFIG.TOWERS[player.selectedTower].cost) {
                        player.selectedTower = null;
                        const panel = player.id === 1 ? document.getElementById('p1Panel') : document.getElementById('p2Panel');
                        panel.querySelectorAll('.tower-btn').forEach(b => b.classList.remove('selected'));
                    }
                }
                break;
            }
        }
    }
    loop() {
        if (!this.running) return;
        const now = performance.now();
        const dt = Math.min((now - this.lastTime) / 1000, 0.05);
        this.lastTime = now;
        if (!this.paused) {
            this.update(dt);
        }
        this.render();
        if (this.paused) {
            this.renderPauseOverlay();
        }
        requestAnimationFrame(() => this.loop());
    }
    update(dt) {
        if (this.gameOver) return;
        this.player1.update(dt);
        this.player2.update(dt);
        if (this.player1.baseHp <= 0) {
            this.endGame(2);
        } else if (this.player2.baseHp <= 0) {
            this.endGame(1);
        } else if (this.checkLevelComplete()) {
            this.levelComplete();
        }
        this.updateUI();
        for (const p of this.ambientParticles) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
        }
    }
    checkLevelComplete() {
        return this.player1.allWavesSpawned && this.player2.allWavesSpawned &&
               this.player1.enemies.length === 0 && this.player2.enemies.length === 0;
    }
    levelComplete() {
        this.gameOver = true;
        const screen = document.getElementById('levelCompleteScreen');
        document.getElementById('levelCompleteName').textContent =
            `第 ${this.currentLevel + 1} 关 - ${LEVELS[this.currentLevel].name}`;
        if (this.currentLevel >= LEVELS.length - 1) {
            document.getElementById('nextLevelBtn').textContent = '🏆 全部通关！';
        } else {
            document.getElementById('nextLevelBtn').textContent = '下一关';
        }
        screen.style.display = 'flex';
    }
    showAllClear() {
        const screen = document.getElementById('gameOverScreen');
        const text = document.getElementById('winnerText');
        text.textContent = 'ALL CLEAR!';
        text.style.color = '#00ff88';
        text.style.textShadow = '0 0 30px #00ff88';
        document.getElementById('gameoverSub').textContent = '恭喜通关全部关卡！';
        screen.style.display = 'flex';
    }
    endGame(winnerId) {
        this.gameOver = true;
        const screen = document.getElementById('gameOverScreen');
        const text = document.getElementById('winnerText');
        const sub = document.getElementById('gameoverSub');
        if (winnerId === 1) {
            text.textContent = 'RED FALLEN';
            text.style.color = CONFIG.COLORS.red;
            text.style.textShadow = `0 0 30px ${CONFIG.COLORS.red}`;
            sub.textContent = `第 ${this.currentLevel + 1} 关失败 - 红方基地被摧毁`;
        } else {
            text.textContent = 'BLUE FALLEN';
            text.style.color = CONFIG.COLORS.blue;
            text.style.textShadow = `0 0 30px ${CONFIG.COLORS.blue}`;
            sub.textContent = `第 ${this.currentLevel + 1} 关失败 - 蓝方基地被摧毁`;
        }
        screen.style.display = 'flex';
    }
    updateUI() {
        document.getElementById('p1Gold').textContent = Math.floor(this.player1.gold);
        document.getElementById('p2Gold').textContent = Math.floor(this.player2.gold);
        document.getElementById('p1HpText').textContent = Math.max(0, Math.ceil(this.player1.baseHp));
        document.getElementById('p2HpText').textContent = Math.max(0, Math.ceil(this.player2.baseHp));
        const hp1Pct = Math.max(0, this.player1.baseHp / this.player1.maxBaseHp * 100);
        const hp2Pct = Math.max(0, this.player2.baseHp / this.player2.maxBaseHp * 100);
        document.getElementById('p1HpBar').style.width = hp1Pct + '%';
        document.getElementById('p2HpBar').style.width = hp2Pct + '%';
        document.getElementById('p1Wave').textContent = this.player1.wave;
        document.getElementById('p2Wave').textContent = this.player2.wave;
        document.getElementById('p1MaxWave').textContent = this.player1.totalWaves;
        document.getElementById('p2MaxWave').textContent = this.player2.totalWaves;
        if (this.player1.allWavesSpawned) {
            document.getElementById('p1WaveTimer').textContent = '终';
        } else {
            document.getElementById('p1WaveTimer').textContent = Math.ceil(this.player1.waveTimer) + 's';
        }
        if (this.player2.allWavesSpawned) {
            document.getElementById('p2WaveTimer').textContent = '终';
        } else {
            document.getElementById('p2WaveTimer').textContent = Math.ceil(this.player2.waveTimer) + 's';
        }
    }
    render() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.fillStyle = CONFIG.COLORS.bg;
        ctx.fillRect(0, 0, w, h);
        this.renderAmbient(ctx);
        this.renderPlayer(ctx, this.player1);
        this.renderPlayer(ctx, this.player2);
        this.renderDivider(ctx);
        this.renderWaveWarnings(ctx);
        this.renderLevelInfo(ctx);
        if (this.hoverCell && this.hoverPlayer && this.hoverPlayer.selectedTower) {
            this.renderPlacementPreview(ctx);
        }
    }
    renderAmbient(ctx) {
        for (const p of this.ambientParticles) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 4;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    renderWaveWarnings(ctx) {
        if (!this.player1 || !this.player2) return;
        const time = performance.now() / 1000;
        for (const player of [this.player1, this.player2]) {
            if (player.waveTimer <= 3 && !player.allWavesSpawned) {
                const flash = Math.sin(time * 6) * 0.5 + 0.5;
                ctx.save();
                ctx.globalAlpha = flash * 0.6;
                ctx.fillStyle = player.color;
                ctx.shadowBlur = 20;
                ctx.shadowColor = player.color;
                ctx.beginPath();
                ctx.arc(player.path[0].x, player.path[0].y, 15 + flash * 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    }
    renderLevelInfo(ctx) {
        if (this.currentLevel < LEVELS.length) {
            const lc = LEVELS[this.currentLevel];
            ctx.save();
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = '#b44dff';
            ctx.shadowBlur = 6;
            ctx.shadowColor = '#b44dff';
            ctx.font = '600 13px Rajdhani';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(`第${this.currentLevel + 1}关 · ${lc.name}`, this.canvas.width / 2, 38);
            ctx.restore();
        }
    }
    renderPlayer(ctx, player) {
        ctx.save();
        let shakeX = 0, shakeY = 0;
        if (player.shakeAmount > 0) {
            shakeX = (Math.random() - 0.5) * player.shakeAmount * 2;
            shakeY = (Math.random() - 0.5) * player.shakeAmount * 2;
        }
        ctx.translate(shakeX, shakeY);
        this.renderGrid(ctx, player);
        this.renderPath(ctx, player);
        this.renderBase(ctx, player);
        for (const tower of player.towers) {
            this.renderTower(ctx, tower, player);
        }
        for (const enemy of player.enemies) {
            this.renderEnemy(ctx, enemy, player);
        }
        for (const bullet of player.bullets) {
            this.renderBullet(ctx, bullet, player);
        }
        for (const particle of player.particles) {
            this.renderParticle(ctx, particle);
        }
        ctx.restore();
    }
    renderGrid(ctx, player) {
        for (let gy = 0; gy < CONFIG.GRID_ROWS; gy++) {
            for (let gx = 0; gx < CONFIG.GRID_COLS; gx++) {
                const x = player.areaX + gx * player.cellW;
                const y = player.areaY + gy * player.cellH;
                ctx.save();
                if (player.gridOccupied[gy][gx]) {
                    ctx.fillStyle = 'rgba(255,0,50,0.04)';
                    ctx.fillRect(x, y, player.cellW, player.cellH);
                } else {
                    ctx.fillStyle = player.id === 1 ? 'rgba(0,212,255,0.06)' : 'rgba(255,0,102,0.06)';
                    ctx.fillRect(x, y, player.cellW, player.cellH);
                    ctx.strokeStyle = player.id === 1 ? 'rgba(0,212,255,0.12)' : 'rgba(255,0,102,0.12)';
                    ctx.lineWidth = 0.5;
                    ctx.setLineDash([2, 4]);
                    ctx.strokeRect(x + 1, y + 1, player.cellW - 2, player.cellH - 2);
                    ctx.setLineDash([]);
                    ctx.fillStyle = player.id === 1 ? 'rgba(0,212,255,0.2)' : 'rgba(255,0,102,0.2)';
                    ctx.font = '8px Orbitron';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('+', x + player.cellW / 2, y + player.cellH / 2);
                }
                ctx.restore();
            }
        }
        ctx.strokeStyle = CONFIG.COLORS.grid;
        ctx.lineWidth = 0.3;
        for (let i = 0; i <= CONFIG.GRID_COLS; i++) {
            const x = player.areaX + i * player.cellW;
            ctx.beginPath();
            ctx.moveTo(x, player.areaY);
            ctx.lineTo(x, player.areaY + player.areaH);
            ctx.stroke();
        }
        for (let j = 0; j <= CONFIG.GRID_ROWS; j++) {
            const y = player.areaY + j * player.cellH;
            ctx.beginPath();
            ctx.moveTo(player.areaX, y);
            ctx.lineTo(player.areaX + player.areaW, y);
            ctx.stroke();
        }
        ctx.save();
        ctx.strokeStyle = player.color;
        ctx.globalAlpha = 0.15;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = player.color;
        ctx.strokeRect(player.areaX, player.areaY, player.areaW, player.areaH);
        ctx.restore();
    }
    renderPath(ctx, player) {
        const pathColor = player.id === 1 ? CONFIG.COLORS.pathBlue : CONFIG.COLORS.pathRed;
        const glowColor = player.id === 1 ? 'rgba(0,212,255,0.3)' : 'rgba(255,0,102,0.3)';
        ctx.save();
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 30;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowBlur = 20;
        ctx.shadowColor = player.color;
        ctx.beginPath();
        ctx.moveTo(player.path[0].x, player.path[0].y);
        for (let i = 1; i < player.path.length; i++) {
            ctx.lineTo(player.path[i].x, player.path[i].y);
        }
        ctx.stroke();
        ctx.strokeStyle = pathColor;
        ctx.lineWidth = 18;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(player.path[0].x, player.path[0].y);
        for (let i = 1; i < player.path.length; i++) {
            ctx.lineTo(player.path[i].x, player.path[i].y);
        }
        ctx.stroke();
        ctx.restore();
    }
    renderBase(ctx, player) {
        const bx = player.baseX;
        const by = player.baseY;
        const pulse = Math.sin(player.basePulse) * 0.15 + 1;
        const size = 28 * pulse;
        ctx.save();
        ctx.shadowBlur = 25;
        ctx.shadowColor = player.color;
        ctx.strokeStyle = player.color;
        ctx.lineWidth = 2.5;
        ctx.fillStyle = player.id === 1 ? 'rgba(0,212,255,0.12)' : 'rgba(255,0,102,0.12)';
        drawOctagon(ctx, bx, by, size);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 15;
        ctx.fillStyle = player.color;
        ctx.globalAlpha = 0.4 + Math.sin(player.basePulse * 1.5) * 0.2;
        ctx.beginPath();
        ctx.arc(bx, by, size * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();
    }
    renderTower(ctx, tower, player) {
        const tx = tower.x;
        const ty = tower.y;
        const pulse = Math.sin(tower.pulsePhase) * 0.08 + 1;
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = tower.color;
        if (tower.type === 'archer') {
            const s = 14 * pulse;
            ctx.fillStyle = tower.color;
            ctx.beginPath();
            ctx.moveTo(tx, ty - s);
            ctx.lineTo(tx + s * 0.85, ty + s * 0.6);
            ctx.lineTo(tx - s * 0.85, ty + s * 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
        } else if (tower.type === 'cannon') {
            const s = 13 * pulse;
            ctx.fillStyle = tower.color;
            drawHexagon(ctx, tx, ty, s);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = 'rgba(255,200,0,0.5)';
            ctx.beginPath();
            ctx.arc(tx, ty, s * 0.35, 0, Math.PI * 2);
            ctx.fill();
        } else if (tower.type === 'freeze') {
            const s = 13 * pulse;
            ctx.fillStyle = tower.color;
            ctx.beginPath();
            ctx.moveTo(tx, ty - s);
            ctx.lineTo(tx + s * 0.7, ty);
            ctx.lineTo(tx, ty + s);
            ctx.lineTo(tx - s * 0.7, ty);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
            for (let i = 0; i < 3; i++) {
                const a = tower.pulsePhase * 2 + (Math.PI * 2 * i) / 3;
                const px = tx + Math.cos(a) * 10;
                const py = ty + Math.sin(a) * 10;
                ctx.fillStyle = 'rgba(136,221,255,0.4)';
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        if (tower.target && tower.target.alive) {
            ctx.strokeStyle = player.id === 1 ? 'rgba(0,212,255,0.15)' : 'rgba(255,0,102,0.15)';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(tx, ty, tower.range, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        ctx.restore();
    }
    renderEnemy(ctx, enemy, player) {
        ctx.save();
        for (const tp of enemy.trailParticles) {
            ctx.globalAlpha = tp.alpha * 0.5;
            ctx.fillStyle = tp.color;
            ctx.beginPath();
            ctx.arc(tp.x, tp.y, tp.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        const pulse = Math.sin(enemy.pulsePhase) * 0.1 + 1;
        const sz = enemy.size * pulse;
        ctx.shadowBlur = 10;
        ctx.shadowColor = enemy.color;
        if (enemy.type === 'elite') {
            ctx.fillStyle = enemy.color;
            drawStar(ctx, enemy.x, enemy.y, sz, sz * 0.45, 5);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.5)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.shadowBlur = 25;
            ctx.shadowColor = enemy.color;
            ctx.strokeStyle = enemy.color;
            ctx.globalAlpha = 0.3 + Math.sin(enemy.pulsePhase * 2) * 0.2;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(enemy.x, enemy.y, sz * 1.6, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 9px Orbitron';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('E', enemy.x, enemy.y);
        } else if (enemy.type === 'swarm') {
            ctx.fillStyle = enemy.color;
            ctx.beginPath();
            ctx.arc(enemy.x, enemy.y, sz, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.shadowBlur = 8;
            ctx.shadowColor = enemy.color;
            ctx.strokeStyle = enemy.color;
            ctx.globalAlpha = 0.3;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(enemy.x, enemy.y, sz + 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
        } else {
            ctx.fillStyle = enemy.color;
            drawHexagon(ctx, enemy.x, enemy.y, sz);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        if (enemy.slowTimer > 0) {
            ctx.strokeStyle = 'rgba(136,221,255,0.6)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(enemy.x, enemy.y, sz + 4, 0, Math.PI * 2);
            ctx.stroke();
        }
        if (enemy.hp < enemy.maxHp) {
            const barW = sz * 2.5;
            const barH = 3;
            const barX = enemy.x - barW / 2;
            const barY = enemy.y - sz - 10;
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(barX, barY, barW, barH);
            const hpPct = enemy.hp / enemy.maxHp;
            ctx.fillStyle = hpPct > 0.5 ? '#00ff88' : hpPct > 0.25 ? '#ffaa00' : '#ff0044';
            ctx.fillRect(barX, barY, barW * hpPct, barH);
        }
        ctx.restore();
    }
    renderBullet(ctx, bullet, player) {
        ctx.save();
        const color = bullet.type === 'arrow' ? '#00d4ff' :
                      bullet.type === 'cannon' ? '#ff8800' : '#88ddff';
        if (bullet.trail.length > 1) {
            for (let i = 1; i < bullet.trail.length; i++) {
                const alpha = i / bullet.trail.length * 0.6;
                ctx.strokeStyle = color;
                ctx.globalAlpha = alpha;
                ctx.lineWidth = bullet.type === 'cannon' ? 3 : 2;
                ctx.beginPath();
                ctx.moveTo(bullet.trail[i - 1].x, bullet.trail[i - 1].y);
                ctx.lineTo(bullet.trail[i].x, bullet.trail[i].y);
                ctx.stroke();
            }
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        if (bullet.type === 'arrow') {
            const angle = bullet.target && bullet.target.alive ?
                Math.atan2(bullet.target.y - bullet.y, bullet.target.x - bullet.x) : 0;
            ctx.save();
            ctx.translate(bullet.x, bullet.y);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(8, 0);
            ctx.lineTo(-4, -3);
            ctx.lineTo(-4, 3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        } else if (bullet.type === 'cannon') {
            ctx.beginPath();
            ctx.arc(bullet.x, bullet.y, 5, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.arc(bullet.x, bullet.y, 6, 0, Math.PI * 2);
            ctx.globalAlpha = 0.5;
            ctx.fill();
            ctx.globalAlpha = 0.8;
            ctx.beginPath();
            ctx.arc(bullet.x, bullet.y, 3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
    renderParticle(ctx, particle) {
        ctx.save();
        ctx.globalAlpha = particle.alpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = particle.color;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * particle.alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    renderDivider(ctx) {
        const w = this.canvas.width;
        const h = this.canvas.height;
        const cx = w / 2;
        const gradient = ctx.createLinearGradient(cx, 0, cx, h);
        gradient.addColorStop(0, 'rgba(0,212,255,0.6)');
        gradient.addColorStop(0.5, 'rgba(180,77,255,0.8)');
        gradient.addColorStop(1, 'rgba(255,0,102,0.6)');
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#b44dff';
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, h);
        ctx.stroke();
        const time = performance.now() / 1000;
        for (let y = 0; y < h; y += 40) {
            const pulse = Math.sin(time * 3 + y * 0.05) * 0.5 + 0.5;
            ctx.fillStyle = `rgba(180,77,255,${pulse * 0.6})`;
            ctx.beginPath();
            ctx.arc(cx, y + (time * 30 % 40), 3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
    renderPauseOverlay() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.save();
        ctx.fillStyle = 'rgba(5,5,20,0.7)';
        ctx.fillRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#b44dff';
        ctx.strokeStyle = '#b44dff';
        ctx.lineWidth = 2;
        const bw = 280, bh = 120;
        ctx.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
        ctx.fillStyle = 'rgba(15,15,40,0.85)';
        ctx.fillRect(cx - bw / 2, cy - bh / 2, bw, bh);
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#b44dff';
        ctx.fillStyle = '#b44dff';
        ctx.font = '900 36px Orbitron';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAUSED', cx, cy - 15);
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '600 14px Rajdhani';
        ctx.fillText('按 P / Esc 继续', cx, cy + 25);
        ctx.restore();
    }
    renderPlacementPreview(ctx) {
        const player = this.hoverPlayer;
        const { gx, gy } = this.hoverCell;
        const towerType = player.selectedTower;
        const cfg = CONFIG.TOWERS[towerType];
        const cx = player.areaX + gx * player.cellW + player.cellW / 2;
        const cy = player.areaY + gy * player.cellH + player.cellH / 2;
        const canPlace = player.canPlaceTower(gx, gy) && player.gold >= cfg.cost;
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.strokeStyle = canPlace ? '#00ff88' : '#ff0044';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(
            player.areaX + gx * player.cellW,
            player.areaY + gy * player.cellH,
            player.cellW, player.cellH
        );
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.15;
        ctx.fillStyle = canPlace ? '#00ff88' : '#ff0044';
        ctx.fillRect(
            player.areaX + gx * player.cellW,
            player.areaY + gy * player.cellH,
            player.cellW, player.cellH
        );
        if (canPlace) {
            ctx.globalAlpha = 0.2;
            ctx.strokeStyle = cfg.color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, cfg.range, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 0.5;
            ctx.shadowBlur = 8;
            ctx.shadowColor = cfg.color;
            ctx.fillStyle = cfg.color;
            if (towerType === 'archer') {
                ctx.beginPath();
                ctx.moveTo(cx, cy - 14);
                ctx.lineTo(cx + 12, cy + 8);
                ctx.lineTo(cx - 12, cy + 8);
                ctx.closePath();
                ctx.fill();
            } else if (towerType === 'cannon') {
                drawHexagon(ctx, cx, cy, 13);
                ctx.fill();
            } else if (towerType === 'freeze') {
                ctx.beginPath();
                ctx.moveTo(cx, cy - 13);
                ctx.lineTo(cx + 9, cy);
                ctx.lineTo(cx, cy + 13);
                ctx.lineTo(cx - 9, cy);
                ctx.closePath();
                ctx.fill();
            }
        }
        ctx.restore();
    }
}

function drawHexagon(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
}

function drawOctagon(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
        const angle = (Math.PI / 4) * i - Math.PI / 8;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
}

function drawStar(ctx, x, y, outerR, innerR, points) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
        const angle = (Math.PI / points) * i - Math.PI / 2;
        const r = i % 2 === 0 ? outerR : innerR;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
}

const game = new Game();
