/* ============================================================
   app.js — Router, Progress tracking, Theory UI rendering
   ============================================================ */

// ======================== PROGRESS ========================
const Progress = (() => {
  const KEY = 'aiRoadmap_progress';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || defaultState();
    } catch { return defaultState(); }
  }

  function defaultState() {
    return {
      completedTopics: [],
      interviewHistory: [],
      demoInteractions: {},
      lastVisitedSection: 'theory',
      lastVisitedCategory: 'math'
    };
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function markComplete(topicId) {
    const s = load();
    if (!s.completedTopics.includes(topicId)) {
      s.completedTopics.push(topicId);
      save(s);
    }
  }

  function markIncomplete(topicId) {
    const s = load();
    s.completedTopics = s.completedTopics.filter(id => id !== topicId);
    save(s);
  }

  function isComplete(topicId) {
    return load().completedTopics.includes(topicId);
  }

  function getPercentage() {
    const s = load();
    const total = THEORY_CATEGORIES.reduce((acc, cat) => acc + cat.topics.length, 0);
    return total === 0 ? 0 : Math.round((s.completedTopics.length / total) * 100);
  }

  function addInterviewHistory(record) {
    const s = load();
    s.interviewHistory.unshift(record);
    if (s.interviewHistory.length > 20) s.interviewHistory = s.interviewHistory.slice(0, 20);
    save(s);
  }

  function trackDemo(demoId) {
    const s = load();
    s.demoInteractions[demoId] = (s.demoInteractions[demoId] || 0) + 1;
    save(s);
  }

  function setLastVisited(section, category) {
    const s = load();
    s.lastVisitedSection = section;
    if (category) s.lastVisitedCategory = category;
    save(s);
  }

  return { load, save, markComplete, markIncomplete, isComplete, getPercentage, addInterviewHistory, trackDemo, setLastVisited };
})();

// ======================== ROUTER ========================
const Router = (() => {
  let currentSection = 'theory';

  function navigate(section) {
    document.querySelectorAll('.section-panel').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === section);
    });
    const panel = document.getElementById(`section-${section}`);
    if (panel) panel.classList.remove('hidden');
    currentSection = section;
    Progress.setLastVisited(section);
    updateProgressBadge();
  }

  function init() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.section));
    });
    const saved = Progress.load().lastVisitedSection || 'theory';
    navigate(saved);
  }

  return { init, navigate, getCurrent: () => currentSection };
})();

// ======================== PROGRESS BADGE ========================
function updateProgressBadge() {
  const pct = Progress.getPercentage();
  const el = document.getElementById('progress-text');
  if (el) el.textContent = `${pct}% 完成`;
}

// ======================== HERO BANNER ========================
function initHero() {
  const banner = document.getElementById('hero-banner');
  if (!banner) return;
  const s = Progress.load();
  if (s.completedTopics.length === 0 && Object.keys(s.demoInteractions).length === 0) {
    banner.classList.remove('hidden');
  }
}

// ======================== THEORY SECTION ========================
const TheoryUI = (() => {
  let activeCategory = null;

  function init() {
    const saved = Progress.load().lastVisitedCategory || THEORY_CATEGORIES[0].id;
    renderSidebar();
    renderMobileNav();
    setCategory(saved);
  }

  function renderSidebar() {
    const nav = document.getElementById('theory-nav');
    if (!nav) return;
    nav.innerHTML = THEORY_CATEGORIES.map(cat => {
      const completed = cat.topics.filter(t => Progress.isComplete(t.id)).length;
      const total = cat.topics.length;
      return `<button class="theory-nav-item" data-cat="${cat.id}">
        <span class="nav-icon">${cat.icon}</span>
        <span>${cat.title}</span>
        <span class="nav-progress">${completed}/${total}</span>
      </button>`;
    }).join('');

    nav.querySelectorAll('.theory-nav-item').forEach(btn => {
      btn.addEventListener('click', () => setCategory(btn.dataset.cat));
    });
  }

  function renderMobileNav() {
    const nav = document.getElementById('theory-nav-mobile');
    if (!nav) return;
    nav.innerHTML = THEORY_CATEGORIES.map(cat =>
      `<button class="theory-mobile-pill" data-cat="${cat.id}">${cat.icon} ${cat.title}</button>`
    ).join('');
    nav.querySelectorAll('.theory-mobile-pill').forEach(btn => {
      btn.addEventListener('click', () => setCategory(btn.dataset.cat));
    });
  }

  function setCategory(catId) {
    activeCategory = catId;
    const cat = THEORY_CATEGORIES.find(c => c.id === catId);
    if (!cat) return;
    Progress.setLastVisited('theory', catId);

    document.querySelectorAll('.theory-nav-item').forEach(btn =>
      btn.classList.toggle('active', btn.dataset.cat === catId));
    document.querySelectorAll('.theory-mobile-pill').forEach(btn =>
      btn.classList.toggle('active', btn.dataset.cat === catId));

    renderCategoryHeader(cat);
    renderTopics(cat);
  }

  function renderCategoryHeader(cat) {
    const container = document.getElementById('theory-category-header');
    if (!container) return;
    const completed = cat.topics.filter(t => Progress.isComplete(t.id)).length;
    const total = cat.topics.length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    const circumference = 2 * Math.PI * 18;
    const offset = circumference * (1 - pct / 100);

    container.innerHTML = `
      <div class="category-header">
        <div class="flex items-start gap-4">
          <div class="cat-icon">${cat.icon}</div>
          <div>
            <div class="cat-title">${cat.title}</div>
            <div class="cat-desc">${cat.desc}</div>
            <div class="mt-2 text-xs text-slate-500">${completed} / ${total} 已完成</div>
          </div>
        </div>
        <div class="cat-progress-ring">
          <svg viewBox="0 0 40 40" width="52" height="52">
            <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="3"/>
            <circle cx="20" cy="20" r="18" fill="none" stroke="#7c3aed" stroke-width="3"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${offset}"
              stroke-linecap="round"
              transform="rotate(-90 20 20)"
              style="transition: stroke-dashoffset 0.5s ease"/>
          </svg>
          <div class="ring-text">${pct}%</div>
        </div>
      </div>`;
  }

  function renderTopics(cat) {
    const container = document.getElementById('theory-topics');
    if (!container) return;
    container.innerHTML = cat.topics.map(topic => buildTopicCard(topic)).join('');

    container.querySelectorAll('.topic-card').forEach(card => {
      const topicId = card.dataset.topic;
      const header = card.querySelector('.topic-card-header');
      const checkbox = card.querySelector('.complete-checkbox');

      header.addEventListener('click', (e) => {
        if (e.target.closest('.complete-checkbox')) return;
        card.classList.toggle('open');
      });

      checkbox.addEventListener('click', (e) => {
        e.stopPropagation();
        const isChecked = checkbox.classList.contains('checked');
        if (isChecked) {
          Progress.markIncomplete(topicId);
          checkbox.classList.remove('checked');
          card.classList.remove('completed');
        } else {
          Progress.markComplete(topicId);
          checkbox.classList.add('checked');
          card.classList.add('completed');
        }
        // Refresh sidebar counts and header
        renderSidebar();
        renderMobileNav();
        renderCategoryHeader(cat);
        updateProgressBadge();
      });
    });
  }

  function buildTopicCard(topic) {
    const isCompleted = Progress.isComplete(topic.id);
    const diffMap = { beginner: '入门', intermediate: '进阶', advanced: '高阶' };
    const diffClass = `diff-${topic.difficulty}`;
    const completedClass = isCompleted ? 'completed' : '';
    const checkedClass = isCompleted ? 'checked' : '';

    const conceptsHtml = topic.concepts.map(c =>
      `<div class="concept-tag">${c}</div>`
    ).join('');

    const resourcesHtml = topic.resources.map(r =>
      `<a class="resource-link" href="${r.url}" target="_blank" rel="noopener">${r.title}</a>`
    ).join('');

    return `
    <div class="topic-card ${completedClass}" data-topic="${topic.id}">
      <div class="topic-progress-bar" style="width:${isCompleted ? '100' : '0'}%"></div>
      <div class="topic-card-header">
        <span class="topic-icon">${topic.icon}</span>
        <div class="flex-1 min-w-0">
          <div class="topic-title">${topic.title}</div>
          <div class="topic-meta mt-1">
            <span class="topic-time">⏱ ${topic.time}</span>
            <span class="difficulty-chip ${diffClass}">${diffMap[topic.difficulty]}</span>
          </div>
        </div>
        <div class="complete-checkbox ${checkedClass}" title="标记完成"></div>
        <svg class="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 6l4 4 4-4"/>
        </svg>
      </div>
      <div class="topic-detail">
        <div class="topic-detail-inner">
          <p class="text-sm text-slate-400 leading-relaxed mb-4">${topic.summary}</p>
          <div class="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">核心概念</div>
          <div class="concepts-grid mb-4">${conceptsHtml}</div>
          <div class="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">学习资源</div>
          <div class="resources-list">${resourcesHtml}</div>
        </div>
      </div>
    </div>`;
  }

  return { init, setCategory };
})();

// ======================== DEMO SECTION ========================
const DemoUI = (() => {
  function init() {
    const grid = document.getElementById('demo-selector');
    if (!grid) return;
    grid.innerHTML = DEMO_CONFIGS.map(demo => `
      <div class="demo-card" data-demo="${demo.id}">
        <div class="demo-card-icon">${demo.icon}</div>
        <div class="demo-card-title">${demo.title}</div>
        <div class="demo-card-desc">${demo.desc}</div>
        <div class="demo-card-tag">${demo.tag}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.demo-card').forEach(card => {
      card.addEventListener('click', () => launchDemo(card.dataset.demo));
    });

    document.getElementById('demo-back-btn')?.addEventListener('click', closeDemo);
  }

  function launchDemo(demoId) {
    document.getElementById('demo-selector').classList.add('hidden');
    const workspace = document.getElementById('demo-workspace');
    workspace.classList.remove('hidden');

    const config = DEMO_CONFIGS.find(d => d.id === demoId);
    if (config) document.getElementById('demo-title').textContent = config.title;

    Progress.trackDemo(demoId);

    const canvas = document.getElementById('demo-canvas');
    resizeCanvas(canvas);

    if (typeof DemoEngine !== 'undefined') {
      DemoEngine.launch(demoId, canvas);
    }
  }

  function closeDemo() {
    document.getElementById('demo-selector').classList.remove('hidden');
    document.getElementById('demo-workspace').classList.add('hidden');
    if (typeof DemoEngine !== 'undefined') DemoEngine.stop();
  }

  function resizeCanvas(canvas) {
    const wrapper = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const w = wrapper.offsetWidth;
    const h = wrapper.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
  }

  return { init };
})();

// ======================== INIT ========================
document.addEventListener('DOMContentLoaded', () => {
  updateProgressBadge();
  initHero();
  Router.init();
  TheoryUI.init();
  DemoUI.init();
});
