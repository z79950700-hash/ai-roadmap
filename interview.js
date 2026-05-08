/* ============================================================
   interview.js — Question engine, timer, self-grading, results
   ============================================================ */

const InterviewEngine = (() => {
  // Session state
  let sessionConfig = { category: 'theory', difficulty: 'mid', count: 5 };
  let sessionQuestions = [];
  let currentIdx = 0;
  let scores = [];
  let sessionStart = 0;
  let timer = { interval: null, remaining: 0, total: 0 };
  let hintsUsed = 0;
  let currentHintIdx = 0;
  let sessionActive = false;

  // ======================== SETUP UI ========================
  function initSetup() {
    renderOptionBtns('interview-category-btns', [
      { value: 'theory', label: '📖 理论问答', desc: '核心概念与原理' },
      { value: 'coding', label: '💻 编程题', desc: '手写代码实现' },
      { value: 'system-design', label: '🏗️ 系统设计', desc: 'ML 系统架构设计' }
    ], sessionConfig.category, (val) => { sessionConfig.category = val; });

    renderOptionBtns('interview-difficulty-btns', [
      { value: 'junior', label: '🟢 初级', desc: '1-2 年经验' },
      { value: 'mid', label: '🟡 中级', desc: '3-5 年经验' },
      { value: 'senior', label: '🔴 高级', desc: '5+ 年经验' }
    ], sessionConfig.difficulty, (val) => { sessionConfig.difficulty = val; });

    renderOptionBtns('interview-count-btns', [
      { value: '3', label: '3 题', desc: '约 10 分钟' },
      { value: '5', label: '5 题', desc: '约 20 分钟' },
      { value: '10', label: '10 题', desc: '约 40 分钟' }
    ], String(sessionConfig.count), (val) => { sessionConfig.count = parseInt(val); });

    document.getElementById('interview-start-btn')?.addEventListener('click', startSession);
    document.getElementById('retry-btn')?.addEventListener('click', () => { showScreen('setup'); });
    document.getElementById('review-theory-btn')?.addEventListener('click', goToWeakArea);

    renderHistory();
  }

  function renderOptionBtns(containerId, options, selected, onChange) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = options.map(opt => `
      <button class="interview-option-btn ${opt.value === selected ? 'selected' : ''}" data-value="${opt.value}">
        <div class="font-medium">${opt.label}</div>
        <div class="text-xs text-slate-500 mt-0.5">${opt.desc}</div>
      </button>
    `).join('');
    container.querySelectorAll('.interview-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.interview-option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        onChange(btn.dataset.value);
      });
    });
  }

  function renderHistory() {
    const history = Progress.load().interviewHistory;
    const container = document.getElementById('interview-history-list');
    if (!container) return;

    if (history.length === 0) {
      container.innerHTML = `<div class="text-sm text-slate-600 text-center py-4">暂无历史记录，完成首次面试后将在此显示</div>`;
      return;
    }

    const catLabel = { theory: '理论', coding: '编程', 'system-design': '系统设计' };
    const diffLabel = { junior: '初级', mid: '中级', senior: '高级' };
    const scoreColor = (s) => s >= 80 ? '#10b981' : s >= 60 ? '#f59e0b' : '#ef4444';

    container.innerHTML = history.slice(0, 5).map(h => `
      <div class="history-item">
        <div class="history-score" style="color:${scoreColor(h.score)}">${h.score}%</div>
        <div class="flex-1">
          <div class="text-sm text-slate-300">${catLabel[h.category] || h.category} · ${diffLabel[h.difficulty] || h.difficulty} · ${h.count} 题</div>
          <div class="text-xs text-slate-600 mt-0.5">${new Date(h.date).toLocaleDateString('zh-CN', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })}</div>
        </div>
        <div class="text-xs px-2 py-1 rounded" style="background:rgba(255,255,255,0.04);color:#64748b">${getBand(h.score).label}</div>
      </div>
    `).join('');
  }

  // ======================== SESSION ========================
  function startSession() {
    const pool = INTERVIEW_QUESTIONS.filter(q =>
      q.category === sessionConfig.category &&
      q.difficulty === sessionConfig.difficulty
    );

    if (pool.length === 0) {
      alert(`暂无 ${sessionConfig.category}/${sessionConfig.difficulty} 题目，请选择其他组合`);
      return;
    }

    // Shuffle and pick
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    sessionQuestions = shuffled.slice(0, Math.min(sessionConfig.count, shuffled.length));
    currentIdx = 0;
    scores = [];
    sessionStart = Date.now();
    sessionActive = true;
    showScreen('active');
    renderQuestion();
  }

  function renderQuestion() {
    const q = sessionQuestions[currentIdx];
    if (!q) { endSession(); return; }

    hintsUsed = 0;
    currentHintIdx = 0;

    // Progress bar
    const pct = (currentIdx / sessionQuestions.length) * 100;
    const progressBar = document.getElementById('q-progress-bar');
    if (progressBar) progressBar.style.width = pct + '%';
    const currentEl = document.getElementById('q-current');
    if (currentEl) currentEl.textContent = currentIdx + 1;
    const totalEl = document.getElementById('q-total');
    if (totalEl) totalEl.textContent = sessionQuestions.length;

    // Category badge
    const catBadge = document.getElementById('q-category-badge');
    if (catBadge) {
      const catMap = { theory: ['理论问答', 'cat-theory'], coding: ['编程题', 'cat-coding'], 'system-design': ['系统设计', 'cat-system-design'] };
      const [label, cls] = catMap[q.category] || ['未知', ''];
      catBadge.className = `category-badge ${cls}`;
      catBadge.textContent = label;
    }

    // Difficulty badge
    const diffBadge = document.getElementById('q-difficulty-badge');
    if (diffBadge) {
      const diffMap = { junior: ['初级', 'diff-junior'], mid: ['中级', 'diff-mid'], senior: ['高级', 'diff-senior'] };
      const [label, cls] = diffMap[q.difficulty] || ['未知', ''];
      diffBadge.className = `difficulty-badge ${cls}`;
      diffBadge.textContent = label;
    }

    // Topic label
    const topicEl = document.getElementById('q-topic-label');
    if (topicEl) {
      const allTopics = THEORY_CATEGORIES.flatMap(c => c.topics);
      const topic = allTopics.find(t => t.id === q.topic);
      topicEl.textContent = topic ? `${topic.icon} ${topic.title}` : '';
    }

    // Question text
    const qText = document.getElementById('q-text');
    if (qText) qText.textContent = q.question;

    // Code template
    const codeBlock = document.getElementById('q-code-template');
    const codeContent = document.getElementById('q-code-content');
    if (codeBlock && codeContent) {
      if (q.codeTemplate) {
        codeContent.textContent = q.codeTemplate;
        codeBlock.classList.remove('hidden');
        if (typeof Prism !== 'undefined') Prism.highlightElement(codeContent);
      } else {
        codeBlock.classList.add('hidden');
      }
    }

    // Reset hint
    const hintText = document.getElementById('hint-text');
    if (hintText) { hintText.classList.add('hidden'); hintText.textContent = ''; }
    const hintBtn = document.getElementById('hint-btn');
    if (hintBtn) { hintBtn.disabled = false; hintBtn.textContent = '💡 提示'; }

    // Hide answer reveal
    const answerReveal = document.getElementById('answer-reveal');
    if (answerReveal) answerReveal.classList.add('hidden');

    // Wire up buttons
    const doneBtn = document.getElementById('done-btn');
    if (doneBtn) {
      doneBtn.replaceWith(doneBtn.cloneNode(true));
      document.getElementById('done-btn')?.addEventListener('click', revealAnswer);
    }
    if (hintBtn) {
      hintBtn.replaceWith(hintBtn.cloneNode(true));
      document.getElementById('hint-btn')?.addEventListener('click', showHint);
    }

    // Start timer
    startTimer(q.timeLimit);
  }

  function showHint() {
    const q = sessionQuestions[currentIdx];
    if (!q || !q.hints || currentHintIdx >= q.hints.length) {
      document.getElementById('hint-btn').disabled = true;
      return;
    }
    const hintText = document.getElementById('hint-text');
    if (hintText) {
      hintText.classList.remove('hidden');
      hintText.textContent = `提示 ${currentHintIdx + 1}：${q.hints[currentHintIdx]}`;
    }
    currentHintIdx++;
    hintsUsed++;
    if (currentHintIdx >= q.hints.length) {
      document.getElementById('hint-btn').disabled = true;
      document.getElementById('hint-btn').textContent = '💡 已用完提示';
    }
  }

  function revealAnswer() {
    stopTimer();
    const q = sessionQuestions[currentIdx];

    const answerReveal = document.getElementById('answer-reveal');
    if (answerReveal) answerReveal.classList.remove('hidden');

    const qAnswer = document.getElementById('q-answer');
    if (qAnswer) qAnswer.textContent = q.modelAnswer;

    // Render rubric
    renderRubric(q);

    // Wire next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
      nextBtn.replaceWith(nextBtn.cloneNode(true));
      const newNextBtn = document.getElementById('next-btn');
      if (currentIdx < sessionQuestions.length - 1) {
        newNextBtn.textContent = '下一题 →';
        newNextBtn.addEventListener('click', () => {
          const score = collectRubricScore();
          scores.push({ questionId: q.id, score, topic: q.topic });
          currentIdx++;
          renderQuestion();
        });
      } else {
        newNextBtn.textContent = '查看结果 →';
        newNextBtn.addEventListener('click', () => {
          const score = collectRubricScore();
          scores.push({ questionId: q.id, score, topic: q.topic });
          endSession();
        });
      }
    }
  }

  function renderRubric(q) {
    const rubricList = document.getElementById('rubric-list');
    if (!rubricList) return;

    rubricList.innerHTML = q.rubric.map((item, i) => `
      <div class="rubric-item" data-idx="${i}">
        <div class="rubric-check"></div>
        <span class="flex-1">${item.point}</span>
        <span class="rubric-weight">+${item.weight}分</span>
      </div>
    `).join('');

    rubricList.querySelectorAll('.rubric-item').forEach(item => {
      item.addEventListener('click', () => {
        item.classList.toggle('checked');
        const checked = rubricList.querySelectorAll('.rubric-item.checked');
        const totalEarned = Array.from(checked).reduce((s, el) => {
          const idx = parseInt(el.dataset.idx);
          return s + q.rubric[idx].weight;
        }, 0);
        const totalPossible = q.rubric.reduce((s, r) => s + r.weight, 0);
        const scoreDisplay = document.getElementById('q-score-display');
        if (scoreDisplay) scoreDisplay.textContent = `${totalEarned} / ${totalPossible}`;
      });
    });

    // Initial score
    const totalPossible = q.rubric.reduce((s, r) => s + r.weight, 0);
    const scoreDisplay = document.getElementById('q-score-display');
    if (scoreDisplay) scoreDisplay.textContent = `0 / ${totalPossible}`;
  }

  function collectRubricScore() {
    const q = sessionQuestions[currentIdx];
    const rubricList = document.getElementById('rubric-list');
    if (!rubricList) return 0;

    const checked = rubricList.querySelectorAll('.rubric-item.checked');
    const earned = Array.from(checked).reduce((s, el) => {
      const idx = parseInt(el.dataset.idx);
      return s + q.rubric[idx].weight;
    }, 0);
    const possible = q.rubric.reduce((s, r) => s + r.weight, 0);
    const hintPenalty = hintsUsed * 1;
    const raw = possible === 0 ? 0 : Math.round((earned / possible) * 100);
    return Math.max(0, raw - hintPenalty * 5);
  }

  // ======================== TIMER ========================
  function startTimer(seconds) {
    stopTimer();
    timer.total = seconds;
    timer.remaining = seconds;
    updateTimerDisplay();

    timer.interval = setInterval(() => {
      timer.remaining--;
      updateTimerDisplay();
      if (timer.remaining <= 0) {
        stopTimer();
        revealAnswer();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timer.interval) { clearInterval(timer.interval); timer.interval = null; }
  }

  function updateTimerDisplay() {
    const display = document.getElementById('timer-display');
    const ring = document.getElementById('timer-ring');
    if (!display || !ring) return;

    display.textContent = timer.remaining > 0 ? timer.remaining + 's' : '0s';
    const pct = timer.total > 0 ? timer.remaining / timer.total : 0;
    const circumference = 100;
    ring.style.strokeDashoffset = circumference * (1 - pct);

    ring.className = 'timer-ring';
    if (pct < 0.2) ring.classList.add('danger');
    else if (pct < 0.4) ring.classList.add('warning');
  }

  // ======================== RESULTS ========================
  function endSession() {
    stopTimer();
    sessionActive = false;
    showScreen('results');

    const totalScore = scores.length === 0 ? 0 : Math.round(scores.reduce((s, r) => s + r.score, 0) / scores.length);
    const elapsed = Math.round((Date.now() - sessionStart) / 1000);
    const minutes = Math.floor(elapsed / 60);

    const band = getBand(totalScore);
    document.getElementById('results-emoji').textContent = band.emoji;
    document.getElementById('results-band').textContent = band.label;
    document.getElementById('res-score').textContent = totalScore + '%';
    document.getElementById('res-questions').textContent = scores.length;
    document.getElementById('res-time').textContent = minutes + 'm';

    Progress.addInterviewHistory({
      date: Date.now(),
      category: sessionConfig.category,
      difficulty: sessionConfig.difficulty,
      count: scores.length,
      score: totalScore
    });

    renderResultsCharts();
  }

  function getBand(score) {
    if (score >= 85) return { label: '优秀 — 很好！你已基本掌握这个领域', emoji: '🏆' };
    if (score >= 70) return { label: '良好 — 掌握主要概念，有提升空间', emoji: '👍' };
    if (score >= 50) return { label: '一般 — 建议回顾相关理论知识', emoji: '📚' };
    return { label: '需要加强 — 系统复习后再来挑战', emoji: '💪' };
  }

  function renderResultsCharts() {
    // Bar chart: per-question scores
    const barCanvas = document.getElementById('results-bar-chart');
    if (barCanvas) {
      if (window._barChart) { window._barChart.destroy(); }
      window._barChart = new Chart(barCanvas, {
        type: 'bar',
        data: {
          labels: scores.map((_, i) => `Q${i+1}`),
          datasets: [{
            label: '得分',
            data: scores.map(s => s.score),
            backgroundColor: scores.map(s =>
              s.score >= 80 ? 'rgba(16,185,129,0.7)' :
              s.score >= 60 ? 'rgba(245,158,11,0.7)' :
              'rgba(239,68,68,0.7)'
            ),
            borderRadius: 6
          }]
        },
        options: {
          responsive: true, animation: { duration: 600 },
          plugins: { legend: { display: false } },
          scales: {
            y: { min: 0, max: 100, ticks: { color: '#64748b', callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.04)' } },
            x: { ticks: { color: '#64748b' }, grid: { display: false } }
          }
        }
      });
    }

    // Radar chart: by topic area
    const radarCanvas = document.getElementById('results-radar-chart');
    if (radarCanvas) {
      if (window._radarChart) { window._radarChart.destroy(); }
      const catScores = {};
      scores.forEach(s => {
        const allTopics = THEORY_CATEGORIES.flatMap(c => c.topics);
        const topic = allTopics.find(t => t.id === s.topic);
        const catId = topic ? THEORY_CATEGORIES.find(c => c.topics.includes(topic))?.title || '其他' : '其他';
        if (!catScores[catId]) catScores[catId] = [];
        catScores[catId].push(s.score);
      });
      const catLabels = Object.keys(catScores);
      const catData = catLabels.map(k => Math.round(catScores[k].reduce((a, b) => a + b, 0) / catScores[k].length));

      if (catLabels.length >= 3) {
        window._radarChart = new Chart(radarCanvas, {
          type: 'radar',
          data: {
            labels: catLabels,
            datasets: [{
              label: '得分',
              data: catData,
              borderColor: '#7c3aed',
              backgroundColor: 'rgba(124,58,237,0.2)',
              pointBackgroundColor: '#7c3aed'
            }]
          },
          options: {
            responsive: true, animation: { duration: 600 },
            plugins: { legend: { display: false } },
            scales: {
              r: {
                min: 0, max: 100,
                ticks: { color: '#64748b', stepSize: 25 },
                grid: { color: 'rgba(255,255,255,0.06)' },
                pointLabels: { color: '#94a3b8', font: { size: 10 } }
              }
            }
          }
        });
      } else {
        // Fallback: simple bar for fewer than 3 categories
        window._radarChart = new Chart(radarCanvas, {
          type: 'bar',
          data: {
            labels: catLabels,
            datasets: [{ label: '得分', data: catData, backgroundColor: 'rgba(124,58,237,0.6)', borderRadius: 6 }]
          },
          options: {
            responsive: true, animation: { duration: 600 },
            plugins: { legend: { display: false } },
            scales: {
              y: { min: 0, max: 100, ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } },
              x: { ticks: { color: '#64748b' }, grid: { display: false } }
            }
          }
        });
      }
    }
  }

  function goToWeakArea() {
    if (scores.length === 0) return;
    const weakest = scores.reduce((a, b) => a.score < b.score ? a : b);
    const allTopics = THEORY_CATEGORIES.flatMap(c => c.topics);
    const weakTopic = allTopics.find(t => t.id === weakest.topic);
    if (!weakTopic) return;
    const cat = THEORY_CATEGORIES.find(c => c.topics.includes(weakTopic));
    if (cat) {
      Router.navigate('theory');
      TheoryUI.setCategory(cat.id);
    }
  }

  // ======================== SCREEN MANAGEMENT ========================
  function showScreen(name) {
    const setup = document.getElementById('interview-setup');
    const active = document.getElementById('interview-active');
    const results = document.getElementById('interview-results');
    if (setup) setup.classList.toggle('hidden', name !== 'setup');
    if (active) active.classList.toggle('hidden', name !== 'active');
    if (results) results.classList.toggle('hidden', name !== 'results');

    if (name === 'setup') {
      stopTimer();
      renderHistory();
    }
  }

  return { init: initSetup };
})();

// Init interview when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  InterviewEngine.init();
});
