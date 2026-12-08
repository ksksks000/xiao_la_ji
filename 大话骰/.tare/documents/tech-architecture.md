## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["index.html - 页面结构"]
        B["style.css - 样式与动画"]
        C["script.js - 游戏逻辑"]
    end
    subgraph "游戏引擎层"
        D["骰子系统"]
        E["叫号系统"]
        F["AI决策系统"]
        G["结算系统"]
    end
    subgraph "交互层"
        H["触摸事件"]
        I["震动API"]
        J["音效接口"]
    end
    A --> C
    B --> A
    C --> D
    C --> E
    C --> F
    C --> G
    C --> H
    C --> I
    C --> J
```

## 2. 技术说明
- **前端**：纯 HTML5 + CSS3 + 原生 JavaScript（ES6+），无框架依赖
- **构建工具**：无需构建，直接浏览器运行，兼容 HBuilderX 打包
- **后端**：无（纯前端本地运行）
- **数据存储**：localStorage 保存游戏设置和积分记录
- **音效**：HTML5 Audio API，预留 mp3 文件接口

## 3. 文件结构
| 文件 | 用途 |
|------|------|
| index.html | 主页面结构，包含所有界面元素和模态框 |
| style.css | 全部样式、CSS动画、响应式布局 |
| script.js | 游戏核心逻辑、AI逻辑、事件处理 |

## 4. 核心数据结构

### 4.1 游戏状态
```javascript
gameState = {
    players: [
        { name: '玩家1', dice: [3,5,1,2,6], isAI: false, score: 0 }
    ],
    currentPlayerIndex: 0,
    currentBid: { count: 0, face: 0 },
    isZhaiMode: false,
    phase: 'setup' | 'rolling' | 'bidding' | 'revealing' | 'result',
    roundNumber: 1
}
```

### 4.2 叫号合法性校验
- 新叫号数量M > 当前叫号数量M → 合法
- 新叫号数量M == 当前叫号数量M 且 新叫号点数N > 当前叫号点数N → 合法
- 其他情况 → 不合法

### 4.3 结算逻辑
- 统计所有玩家骰子中目标点数N的数量
- 若 isZhaiMode 为 false，1点也算作目标点数
- 总数 >= M → 质疑者输
- 总数 < M → 被质疑者输

## 5. AI决策算法
- **叫号策略**：根据自己骰子中目标点数的数量，估算全场该点数总数（自己数量 × 玩家总数），在此基础上加1-2作为叫号
- **质疑策略**：当上家叫号数量超过估算值一定阈值时，选择质疑
- **难度分级**：AI根据估算偏差范围随机决策，模拟不同水平

## 6. 音效接口设计
```javascript
const SoundManager = {
    roll: new Audio('audio/roll.mp3'),
    reveal: new Audio('audio/reveal.mp3'),
    bid: new Audio('audio/bid.mp3'),
    win: new Audio('audio/win.mp3'),
    lose: new Audio('audio/lose.mp3'),
    play(name) { this[name]?.play() }
}
```
