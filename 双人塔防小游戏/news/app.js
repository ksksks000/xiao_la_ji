/**
 * ============================================================
 *  热点追踪 - 实时新闻查询工具
 * ============================================================
 *
 *  【API Key 配置说明】
 *
 *  本工具使用 GNews API 作为新闻数据源（免费版每天 100 次请求）。
 *
 *  申请步骤：
 *  1. 访问 https://gnews.io/ 注册账号
 *  2. 登录后在 Dashboard 页面即可看到你的 API Key
 *  3. 将下方 GNEWS_API_KEY 的值替换为你的 Key
 *
 *  备选方案：NewsAPI.org (https://newsapi.org/)
 *  - 同样提供免费额度，申请方式类似
 *  - 如需切换，需修改 fetchNews() 中的请求地址和响应解析逻辑
 *
 * ============================================================
 */

// ⬇⬇⬇ 在这里填入你的 GNews API Key ⬇⬇⬇
const GNEWS_API_KEY = "8c4b5ee490969e1e6fda938b37cab866";
// ⬆⬆⬇⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆⬆

const GNEWS_BASE_URL = "https://gnews.io/api/v4/search";

const DEMO_MODE = false;

const HISTORY_KEY = "news_search_history";
const MAX_HISTORY = 10;

const searchInput = document.getElementById("searchInput");
const timeFilter = document.getElementById("timeFilter");
const searchBtn = document.getElementById("searchBtn");
const historyTags = document.getElementById("historyTags");
const historySection = document.getElementById("historySection");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("errorMsg");
const newsGrid = document.getElementById("newsGrid");

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
});

function handleSearch() {
    const keyword = searchInput.value.trim();
    if (!keyword) {
        searchInput.focus();
        return;
    }
    const timeRange = timeFilter.value;
    fetchNews(keyword, timeRange);
    saveHistory(keyword);
}

async function fetchNews(keyword, timeRange) {
    setLoading(true);
    hideError();
    newsGrid.innerHTML = "";

    if (GNEWS_API_KEY === "YOUR_API_KEY_HERE" && !DEMO_MODE) {
        setLoading(false);
        showError(
            "⚠️",
            "请先配置 API Key！<br>打开 app.js 文件，将 <code>GNEWS_API_KEY</code> 替换为你从 <a href='https://gnews.io/' target='_blank' style='color:#ff6b35'>gnews.io</a> 获取的密钥。"
        );
        return;
    }

    if (DEMO_MODE) {
        await new Promise((r) => setTimeout(r, 1200));
        const demoArticles = generateDemoData(keyword);
        renderNews(demoArticles, true);
        setLoading(false);
        return;
    }

    const dateFrom = getDateFrom(timeRange);

    const params = new URLSearchParams({
        q: keyword,
        lang: "zh",
        country: "cn",
        max: 10,
        from: dateFrom,
        apikey: GNEWS_API_KEY,
    });

    try {
        const response = await fetch(`${GNEWS_BASE_URL}?${params}`);

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            if (response.status === 403 || response.status === 401) {
                throw new Error("API Key 无效或账号未激活，请前往 https://gnews.io/dashboard 验证邮箱");
            }
            throw new Error(errData.errors?.[0] || `请求失败 (${response.status})`);
        }

        const data = await response.json();

        if (!data.articles || data.articles.length === 0) {
            showError("📭", `今日暂无关于「${keyword}」的相关报道`);
            return;
        }

        renderNews(data.articles);
    } catch (err) {
        console.error("获取新闻失败:", err);
        showError("😞", `获取新闻失败：${err.message}`);
    } finally {
        setLoading(false);
    }
}

function generateDemoData(keyword) {
    const sources = ["新华社", "澎湃新闻", "界面新闻", "36氪", "虎嗅网", "科技日报", "第一财经", "环球网", "南方周末", "财新网"];
    const now = new Date();

    const templates = [
        { title: `${keyword}领域迎来重大突破，行业格局或将重塑`, desc: `近日，${keyword}相关技术取得关键性进展，多家头部企业纷纷布局。业内专家表示，这标志着该领域进入全新发展阶段，预计将在未来三年内深刻改变现有产业生态。` },
        { title: `全球${keyword}市场规模突破万亿，中国成最大增长引擎`, desc: `据最新行业报告显示，全球${keyword}市场规模已突破万亿大关，其中中国市场贡献了超过40%的增量，成为推动全球增长的绝对主力。` },
        { title: `${keyword}伦理问题引发热议：技术进步与人文关怀如何平衡？`, desc: `随着${keyword}技术的快速普及，其带来的伦理争议日益凸显。多位学者呼吁，在追求技术突破的同时，应建立完善的监管框架和伦理准则。` },
        { title: `教育部发文：将${keyword}纳入中小学必修课程体系`, desc: `教育部今日发布通知，要求全国中小学自下学期起将${keyword}相关内容纳入必修课程，旨在培养青少年的科技素养和创新思维能力。` },
        { title: `独家调查：${keyword}产业链上下游企业现状实录`, desc: `本报记者深入走访了${keyword}产业链上下游十余家企业，发现虽然行业整体向好，但中小企业仍面临资金短缺、人才匮乏等现实困境。` },
        { title: `${keyword}赋能医疗健康，远程诊疗准确率提升至95%`, desc: `最新临床数据显示，基于${keyword}技术的远程诊疗系统准确率已提升至95%，在偏远地区医疗资源匮乏的背景下，这一突破意义重大。` },
        { title: `多国竞相出台${keyword}国家战略，全球竞争进入白热化`, desc: `美国、欧盟、日本等经济体近期密集发布${keyword}相关国家战略文件，全球科技竞争进入新阶段。分析人士指出，政策支持力度将成为关键变量。` },
        { title: `${keyword}初创公司获超10亿元融资，创年内最大单笔纪录`, desc: `一家专注于${keyword}应用的初创企业宣布完成超10亿元C轮融资，由多家顶级投资机构联合领投。此轮融资刷新了该领域年内最大单笔融资纪录。` },
        { title: `深度解读：${keyword}将如何改变普通人的日常生活？`, desc: `从智能家居到自动驾驶，从个性化推荐到虚拟助手，${keyword}正在以潜移默化的方式重塑我们的日常。本文从五个维度为您详细解读。` },
        { title: `专家圆桌：${keyword}的下一个十年，机遇与挑战并存`, desc: `在近日举办的${keyword}高峰论坛上，多位行业顶尖专家围绕未来十年的发展趋势展开深入讨论，一致认为机遇与挑战并存，创新是破局关键。` },
    ];

    return templates.map((t, i) => {
        const hoursAgo = Math.floor(Math.random() * 23) + 1;
        const pubDate = new Date(now.getTime() - hoursAgo * 3600000);
        const prompt = encodeURIComponent(`${keyword} news technology concept art, modern digital illustration`);
        return {
            title: t.title,
            description: t.desc,
            source: { name: sources[i % sources.length] },
            publishedAt: pubDate.toISOString(),
            url: "https://gnews.io/",
            image: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${prompt}&image_size=landscape_4_3`,
        };
    });
}

function getDateFrom(range) {
    const now = new Date();
    switch (range) {
        case "day":
            now.setHours(now.getHours() - 24);
            break;
        case "week":
            now.setDate(now.getDate() - 7);
            break;
        case "month":
            now.setMonth(now.getMonth() - 1);
            break;
    }
    return now.toISOString();
}

function renderNews(articles, isDemo = false) {
    newsGrid.innerHTML = "";

    if (isDemo) {
        const banner = document.createElement("div");
        banner.className = "demo-banner";
        banner.innerHTML = "🧪 演示模式 — 当前展示模拟数据。请前往 <a href='https://gnews.io/dashboard' target='_blank' style='color:#ff6b35'>gnews.io</a> 验证邮箱激活 API 后，将 app.js 中 <code>DEMO_MODE</code> 改为 <code>false</code> 即可获取真实新闻。";
        newsGrid.appendChild(banner);
    }

    articles.forEach((article) => {
        const card = document.createElement("article");
        card.className = "news-card";
        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");

        const title = escapeHtml(article.title || "无标题");
        const source = escapeHtml(article.source?.name || "未知来源");
        const time = formatTime(article.publishedAt);
        const desc = escapeHtml(article.description || "暂无摘要");
        const url = article.url || "#";
        const image = article.image || "";

        const imageHtml = image
            ? `<div class="news-card-cover"><img src="${image}" alt="${title}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>`
            : `<div class="news-card-cover news-card-cover-placeholder"><span>📰</span></div>`;

        card.innerHTML = `
            ${imageHtml}
            <div class="news-card-body">
                <h3 class="news-card-title">${title}</h3>
                <div class="news-card-meta">
                    <span class="news-card-source">${source}</span>
                    <span class="news-card-time">${time}</span>
                </div>
                <p class="news-card-desc">${desc}</p>
                <span class="news-card-link">阅读详情 →</span>
            </div>
        `;

        card.addEventListener("click", () => window.open(url, "_blank", "noopener,noreferrer"));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter") window.open(url, "_blank", "noopener,noreferrer");
        });

        newsGrid.appendChild(card);
    });
}

function formatTime(dateStr) {
    if (!dateStr) return "未知时间";

    const published = new Date(dateStr);
    const now = new Date();
    const diffMs = now - published;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffSec < 60) return "刚刚";
    if (diffMin < 60) return `${diffMin}分钟前`;
    if (diffHour < 24) return `${diffHour}小时前`;
    if (diffDay === 1) return "昨天";
    if (diffDay < 7) return `${diffDay}天前`;
    if (diffDay < 30) return `${Math.floor(diffDay / 7)}周前`;
    return `${Math.floor(diffDay / 30)}月前`;
}

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function setLoading(active) {
    loading.classList.toggle("active", active);
    searchBtn.classList.toggle("loading", active);
    searchBtn.disabled = active;
}

function showError(icon, message) {
    errorMsg.innerHTML = `<span class="error-icon">${icon}</span><p>${message}</p>`;
    errorMsg.classList.add("active");
}

function hideError() {
    errorMsg.classList.remove("active");
}

function saveHistory(keyword) {
    let history = getHistory();
    history = history.filter((item) => item !== keyword);
    history.unshift(keyword);
    if (history.length > MAX_HISTORY) {
        history = history.slice(0, MAX_HISTORY);
    }
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderHistory();
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
        return [];
    }
}

function renderHistory() {
    const history = getHistory();
    historyTags.innerHTML = "";

    if (history.length === 0) {
        historySection.style.display = "none";
        return;
    }

    historySection.style.display = "flex";

    history.forEach((keyword) => {
        const tag = document.createElement("span");
        tag.className = "history-tag";
        tag.textContent = keyword;
        tag.addEventListener("click", () => {
            searchInput.value = keyword;
            handleSearch();
        });
        historyTags.appendChild(tag);
    });
}

renderHistory();
