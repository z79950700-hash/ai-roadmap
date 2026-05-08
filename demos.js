/* ============================================================
   demos.js — 4 Interactive Canvas Demos
   ============================================================ */

const DemoEngine = (() => {
  let activeDemo = null;
  let animFrame = null;

  function launch(demoId, canvas) {
    stop();
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    switch (demoId) {
      case 'gradient-descent': activeDemo = GradientDescentDemo(canvas, ctx, w, h); break;
      case 'neural-network':   activeDemo = NeuralNetDemo(canvas, ctx, w, h); break;
      case 'kmeans':           activeDemo = KMeansDemo(canvas, ctx, w, h); break;
      case 'attention':        activeDemo = AttentionDemo(canvas, ctx, w, h); break;
    }
    if (activeDemo) activeDemo.init();
  }

  function stop() {
    if (animFrame) { cancelAnimationFrame(animFrame); animFrame = null; }
    if (activeDemo && activeDemo.destroy) activeDemo.destroy();
    activeDemo = null;
    const chartContainer = document.getElementById('demo-chart-container');
    if (chartContainer) chartContainer.classList.add('hidden');
    if (window._demoChart) { window._demoChart.destroy(); window._demoChart = null; }
  }

  return { launch, stop, setAnimFrame: (id) => { animFrame = id; } };
})();

// ======================== UTILITIES ========================
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
function randRange(lo, hi) { return lo + Math.random() * (hi - lo); }

function makeCtrlSlider(containerId, label, min, max, value, step, onChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const id = 'ctrl-' + Math.random().toString(36).slice(2);
  const valId = id + '-val';
  const div = document.createElement('div');
  div.innerHTML = `
    <div class="ctrl-label"><span>${label}</span><span class="ctrl-value" id="${valId}">${value}</span></div>
    <input type="range" class="demo-slider" id="${id}" min="${min}" max="${max}" value="${value}" step="${step}">`;
  container.appendChild(div);
  const input = div.querySelector('input');
  input.addEventListener('input', () => {
    div.querySelector(`#${valId}`).textContent = input.value;
    onChange(parseFloat(input.value));
  });
  return input;
}

function makeCtrlSelect(containerId, label, options, value, onChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const id = 'ctrl-' + Math.random().toString(36).slice(2);
  const div = document.createElement('div');
  div.innerHTML = `
    <div class="ctrl-label" style="margin-bottom:4px"><span>${label}</span></div>
    <select class="demo-select" id="${id}">
      ${options.map(o => `<option value="${o.value}" ${o.value === value ? 'selected' : ''}>${o.label}</option>`).join('')}
    </select>`;
  container.appendChild(div);
  const sel = div.querySelector('select');
  sel.addEventListener('change', () => onChange(sel.value));
  return sel;
}

function makeCtrlBtn(containerId, label, cls, onClick) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const btn = document.createElement('button');
  btn.className = `demo-btn demo-btn-${cls} mr-2 mb-2`;
  btn.textContent = label;
  btn.addEventListener('click', onClick);
  container.appendChild(btn);
  return btn;
}

function setExplanation(html) {
  const el = document.getElementById('demo-explanation');
  if (el) el.innerHTML = `<div class="exp-title">原理说明</div>${html}`;
}

function setupChartArea() {
  const container = document.getElementById('demo-chart-container');
  if (container) container.classList.remove('hidden');
}

// ======================== DEMO 1: GRADIENT DESCENT ========================
function GradientDescentDemo(canvas, ctx, W, H) {
  let lr = 0.05;
  let algorithm = 'sgd';
  let running = false;
  let position = null;
  let history = [];
  let lossHistory = [];
  let chart = null;

  // Loss landscape: bowl with shifted minimum + local ridge
  function loss(x, y) {
    return 0.5 * (x - 0.3) * (x - 0.3) + 1.5 * (y + 0.2) * (y + 0.2) + 0.3 * Math.sin(3 * x) * Math.cos(3 * y);
  }
  function gradX(x, y) {
    return (x - 0.3) + 0.9 * Math.cos(3 * x) * Math.cos(3 * y);
  }
  function gradY(x, y) {
    return 3.0 * (y + 0.2) - 0.9 * Math.sin(3 * x) * Math.sin(3 * y);
  }

  // Coordinate mappings: data space [-2,2] to canvas
  function toCanvas(x, y) {
    return { cx: (x + 2) / 4 * W, cy: (2 - y) / 4 * H };
  }
  function fromCanvas(cx, cy) {
    return { x: cx / W * 4 - 2, y: 2 - cy / H * 4 };
  }

  // Pre-render contour map to offscreen canvas
  let contourCanvas = null;
  function buildContour() {
    contourCanvas = document.createElement('canvas');
    contourCanvas.width = W; contourCanvas.height = H;
    const c = contourCanvas.getContext('2d');
    const img = c.createImageData(W, H);
    for (let py = 0; py < H; py++) {
      for (let px = 0; px < W; px++) {
        const { x, y } = fromCanvas(px, py);
        const v = loss(x, y);
        const norm = Math.min(1, v / 3);
        const r = Math.round(lerp(20, 180, norm));
        const g = Math.round(lerp(60, 30, norm));
        const b = Math.round(lerp(120, 200, norm));
        const idx = (py * W + px) * 4;
        img.data[idx] = r; img.data[idx+1] = g; img.data[idx+2] = b; img.data[idx+3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    // Draw contour lines
    c.globalAlpha = 0.3;
    const levels = [0.1, 0.3, 0.6, 1.0, 1.5, 2.0, 2.5];
    levels.forEach(level => {
      c.beginPath();
      for (let px = 0; px < W; px++) {
        for (let py = 0; py < H; py++) {
          const { x, y } = fromCanvas(px, py);
          const v = loss(x, y);
          if (Math.abs(v - level) < 0.05) {
            c.rect(px, py, 1, 1);
          }
        }
      }
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.fill();
    });
  }

  // Adam state
  let m = {x:0, y:0}, v2 = {x:0, y:0}, t2 = 0;

  function step() {
    if (!position) return;
    const gx = gradX(position.x, position.y);
    const gy = gradY(position.x, position.y);
    let dx, dy;
    if (algorithm === 'sgd') {
      dx = lr * gx; dy = lr * gy;
    } else if (algorithm === 'sgd-momentum') {
      m.x = 0.9 * m.x + lr * gx;
      m.y = 0.9 * m.y + lr * gy;
      dx = m.x; dy = m.y;
    } else if (algorithm === 'adam') {
      t2++;
      const beta1 = 0.9, beta2 = 0.999, eps = 1e-8;
      m.x = beta1*m.x + (1-beta1)*gx; m.y = beta1*m.y + (1-beta1)*gy;
      v2.x = beta2*v2.x + (1-beta2)*gx*gx; v2.y = beta2*v2.y + (1-beta2)*gy*gy;
      const mhx = m.x/(1-Math.pow(beta1,t2)), mhy = m.y/(1-Math.pow(beta1,t2));
      const vhx = v2.x/(1-Math.pow(beta2,t2)), vhy = v2.y/(1-Math.pow(beta2,t2));
      dx = lr * mhx / (Math.sqrt(vhx) + eps);
      dy = lr * mhy / (Math.sqrt(vhy) + eps);
    } else { // rmsprop
      const decay = 0.9, eps = 1e-8;
      v2.x = decay*v2.x + (1-decay)*gx*gx; v2.y = decay*v2.y + (1-decay)*gy*gy;
      dx = lr * gx / (Math.sqrt(v2.x) + eps);
      dy = lr * gy / (Math.sqrt(v2.y) + eps);
    }
    position.x -= dx; position.y -= dy;
    position.x = clamp(position.x, -1.9, 1.9);
    position.y = clamp(position.y, -1.9, 1.9);
    history.push({ x: position.x, y: position.y });
    lossHistory.push(loss(position.x, position.y));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (contourCanvas) ctx.drawImage(contourCanvas, 0, 0);

    // Minimum marker
    const min = toCanvas(0.3, -0.2);
    ctx.save();
    ctx.shadowColor = '#10b981'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(min.cx, min.cy, 7, 0, Math.PI*2);
    ctx.fillStyle = '#10b981'; ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'white'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
    ctx.fillText('最优点', min.cx + 10, min.cy + 4);

    if (history.length < 2) {
      if (position) {
        const p = toCanvas(position.x, position.y);
        ctx.beginPath(); ctx.arc(p.cx, p.cy, 8, 0, Math.PI*2);
        ctx.fillStyle = '#a855f7'; ctx.fill();
      }
      return;
    }

    // Draw trail
    ctx.beginPath();
    const p0 = toCanvas(history[0].x, history[0].y);
    ctx.moveTo(p0.cx, p0.cy);
    history.forEach(pt => {
      const { cx, cy } = toCanvas(pt.x, pt.y);
      ctx.lineTo(cx, cy);
    });
    ctx.strokeStyle = 'rgba(168,85,247,0.7)'; ctx.lineWidth = 2; ctx.stroke();

    // Current point
    const last = toCanvas(position.x, position.y);
    ctx.save();
    ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(last.cx, last.cy, 7, 0, Math.PI*2);
    ctx.fillStyle = '#a855f7'; ctx.fill();
    ctx.restore();
  }

  function updateChart() {
    const canvas2 = document.getElementById('demo-chart');
    if (!canvas2) return;
    const data = lossHistory.slice(-100);
    if (window._demoChart) {
      window._demoChart.data.labels = data.map((_, i) => i);
      window._demoChart.data.datasets[0].data = data;
      window._demoChart.update('none');
    } else {
      window._demoChart = new Chart(canvas2, {
        type: 'line',
        data: {
          labels: data.map((_, i) => i),
          datasets: [{ label: '损失值', data, borderColor: '#7c3aed', backgroundColor: 'rgba(124,58,237,0.1)', borderWidth: 2, pointRadius: 0, fill: true, tension: 0.4 }]
        },
        options: {
          responsive: true, animation: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: '#64748b', maxTicksLimit: 6 }, grid: { color: 'rgba(255,255,255,0.04)' } },
            y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }
          }
        }
      });
    }
  }

  let stepInterval = null;
  function startAuto() {
    if (stepInterval) clearInterval(stepInterval);
    stepInterval = setInterval(() => {
      for (let i = 0; i < 3; i++) step();
      draw(); updateChart();
      if (loss(position.x, position.y) < 0.005) { clearInterval(stepInterval); stepInterval = null; }
    }, 40);
  }

  function reset() {
    if (stepInterval) { clearInterval(stepInterval); stepInterval = null; }
    position = null; history = []; lossHistory = [];
    m = {x:0, y:0}; v2 = {x:0, y:0}; t2 = 0;
    ctx.clearRect(0, 0, W, H);
    if (contourCanvas) ctx.drawImage(contourCanvas, 0, 0);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '13px Inter'; ctx.textAlign = 'center';
    ctx.fillText('点击画布设置起始点', W/2, H-16);
    if (window._demoChart) { window._demoChart.destroy(); window._demoChart = null; }
  }

  function init() {
    buildContour();
    const ctrls = document.getElementById('demo-controls');
    if (ctrls) ctrls.innerHTML = '';

    makeCtrlSelect('demo-controls', '优化算法', [
      { value: 'sgd', label: 'SGD' },
      { value: 'sgd-momentum', label: 'SGD + Momentum' },
      { value: 'adam', label: 'Adam' },
      { value: 'rmsprop', label: 'RMSProp' }
    ], 'sgd', val => { algorithm = val; reset(); });

    makeCtrlSlider('demo-controls', '学习率', 0.005, 0.3, 0.05, 0.005, val => { lr = val; });
    makeCtrlBtn('demo-controls', '▶ 自动运行', 'primary', () => { if (!position) return; startAuto(); });
    makeCtrlBtn('demo-controls', '→ 单步', 'secondary', () => { if (!position) return; step(); draw(); updateChart(); });
    makeCtrlBtn('demo-controls', '↺ 重置', 'secondary', reset);

    setExplanation(`
      <p>在损失曲面上点击设置<strong style="color:#a855f7">起始点</strong>，观察优化器如何找到最低点。</p>
      <p style="margin-top:8px">学习率过大会导致<strong>震荡</strong>甚至发散；过小则收敛缓慢。<strong>Adam</strong> 自适应调整每个参数的学习率，通常收敛最快。</p>
    `);

    setupChartArea();

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = (e.clientX - rect.left) * (canvas.width / rect.width / (window.devicePixelRatio || 1));
      const py = (e.clientY - rect.top) * (canvas.height / rect.height / (window.devicePixelRatio || 1));
      const coords = { x: px / W * 4 - 2, y: 2 - py / H * 4 };
      position = coords;
      history = [{ ...position }];
      lossHistory = [loss(position.x, position.y)];
      m = {x:0, y:0}; v2 = {x:0, y:0}; t2 = 0;
      if (stepInterval) { clearInterval(stepInterval); stepInterval = null; }
      draw(); updateChart();
    });

    reset();
  }

  function destroy() {
    if (stepInterval) { clearInterval(stepInterval); stepInterval = null; }
    canvas.replaceWith(canvas.cloneNode());
  }

  return { init, destroy };
}

// ======================== DEMO 2: NEURAL NETWORK ========================
function NeuralNetDemo(canvas, ctx, W, H) {
  let layers = [3, 4, 4, 2];
  let activation = 'relu';
  let inputs = [0.5, 0.8, 0.3];
  let animStep = -1;
  let animTimer = null;

  function actFn(x) {
    if (activation === 'relu') return Math.max(0, x);
    if (activation === 'sigmoid') return 1 / (1 + Math.exp(-x));
    return Math.tanh(x);
  }

  // Seeded pseudo-random for reproducible weights
  function seededRand(seed) {
    const x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
  }

  function buildWeights() {
    const weights = [];
    let seed = 42;
    for (let l = 0; l < layers.length - 1; l++) {
      const w = [];
      for (let i = 0; i < layers[l]; i++) {
        const row = [];
        for (let j = 0; j < layers[l+1]; j++) {
          row.push((seededRand(seed++) * 2 - 1) * 0.8);
        }
        w.push(row);
      }
      weights.push(w);
    }
    return weights;
  }

  function forward(weights) {
    const activations = [inputs.map(v => actFn(v))];
    for (let l = 0; l < weights.length; l++) {
      const prev = activations[l];
      const next = [];
      for (let j = 0; j < layers[l+1]; j++) {
        let sum = 0;
        for (let i = 0; i < layers[l]; i++) sum += prev[i] * weights[l][i][j];
        next.push(actFn(sum));
      }
      activations.push(next);
    }
    return activations;
  }

  function getNeuronPos(layerIdx, neuronIdx) {
    const numLayers = layers.length;
    const numNeurons = layers[layerIdx];
    const xStep = W / (numLayers + 1);
    const x = xStep * (layerIdx + 1);
    const yStep = H / (numNeurons + 1);
    const y = yStep * (neuronIdx + 1);
    return { x, y };
  }

  function activationColor(v) {
    const t = clamp(v, 0, 1);
    const r = Math.round(lerp(59, 168, t));
    const g = Math.round(lerp(130, 85, t));
    const b = Math.round(lerp(246, 247, t));
    return `rgb(${r},${g},${b})`;
  }

  function draw(activations, highlightLayer) {
    ctx.clearRect(0, 0, W, H);
    const weights = buildWeights();

    // Draw connections
    for (let l = 0; l < layers.length - 1; l++) {
      const isActive = highlightLayer > l;
      for (let i = 0; i < layers[l]; i++) {
        for (let j = 0; j < layers[l+1]; j++) {
          const from = getNeuronPos(l, i);
          const to = getNeuronPos(l+1, j);
          const w = weights[l][i][j];
          const alpha = isActive ? 0.5 : 0.1;
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.strokeStyle = w > 0
            ? `rgba(59,130,246,${alpha})`
            : `rgba(239,68,68,${alpha})`;
          ctx.lineWidth = Math.abs(w) * 2;
          ctx.stroke();
        }
      }
    }

    // Draw neurons
    for (let l = 0; l < layers.length; l++) {
      for (let n = 0; n < layers[l]; n++) {
        const { x, y } = getNeuronPos(l, n);
        const val = activations ? activations[l][n] : 0.3;
        const isHighlighted = highlightLayer >= l;

        ctx.save();
        if (isHighlighted) { ctx.shadowColor = activationColor(val); ctx.shadowBlur = 18; }
        ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI*2);
        ctx.fillStyle = isHighlighted ? activationColor(val) : '#1e293b';
        ctx.fill();
        ctx.strokeStyle = isHighlighted ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();

        // Value text
        if (isHighlighted && activations) {
          ctx.fillStyle = 'white'; ctx.font = '9px JetBrains Mono'; ctx.textAlign = 'center';
          ctx.fillText(val.toFixed(2), x, y + 3);
        }
      }
    }

    // Layer labels
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    const labels = ['输入层', ...Array(layers.length - 2).fill('隐藏层'), '输出层'];
    labels.forEach((label, i) => {
      const { x } = getNeuronPos(i, 0);
      ctx.fillText(label, x, H - 8);
    });
  }

  function animate() {
    const weights = buildWeights();
    const activations = forward(weights);
    let step = 0;

    function tick() {
      draw(activations, step);
      step++;
      if (step <= layers.length) {
        animTimer = setTimeout(tick, 300);
      }
    }
    tick();
  }

  function init() {
    const ctrls = document.getElementById('demo-controls');
    if (ctrls) ctrls.innerHTML = '';

    makeCtrlSlider('demo-controls', '隐藏层宽度', 2, 6, 4, 1, val => {
      layers = [layers[0], val, val, layers[layers.length - 1]];
      if (val < inputs.length) inputs = inputs.slice(0, val);
      redraw();
    });

    makeCtrlSlider('demo-controls', '输入值 1', 0, 1, 0.5, 0.01, val => { inputs[0] = val; redraw(); });
    makeCtrlSlider('demo-controls', '输入值 2', 0, 1, 0.8, 0.01, val => { inputs[1] = val; redraw(); });
    makeCtrlSlider('demo-controls', '输入值 3', 0, 1, 0.3, 0.01, val => { inputs[2] = val; redraw(); });

    makeCtrlSelect('demo-controls', '激活函数', [
      { value: 'relu', label: 'ReLU' },
      { value: 'sigmoid', label: 'Sigmoid' },
      { value: 'tanh', label: 'Tanh' }
    ], 'relu', val => { activation = val; redraw(); });

    makeCtrlBtn('demo-controls', '▶ 动画传播', 'primary', () => {
      if (animTimer) { clearTimeout(animTimer); animTimer = null; }
      animate();
    });

    setExplanation(`
      <p>每个神经元将上层激活值<strong style="color:#3b82f6">加权求和</strong>，通过激活函数变换后传递给下层。</p>
      <p style="margin-top:8px"><strong style="color:#a855f7">蓝→红</strong>的颜色代表激活值从低到高。<strong>ReLU</strong> 将负值置零，是现代网络最常用的激活函数。</p>
    `);

    redraw();
  }

  function redraw() {
    const weights = buildWeights();
    const activations = forward(weights);
    draw(activations, layers.length);
  }

  function destroy() {
    if (animTimer) { clearTimeout(animTimer); animTimer = null; }
    canvas.replaceWith(canvas.cloneNode());
  }

  return { init, destroy };
}

// ======================== DEMO 3: K-MEANS ========================
function KMeansDemo(canvas, ctx, W, H) {
  let k = 3;
  let points = [];
  let centroids = [];
  let labels = [];
  let colors = ['#7c3aed','#3b82f6','#10b981','#f59e0b','#ef4444','#ec4899','#06b6d4','#84cc16'];
  let running = false;
  let stepCount = 0;
  let autoTimer = null;
  let voronoiCanvas = null;

  function toCanvas(x, y) {
    return { cx: (x + 1) * W / 2, cy: (1 - y) * H / 2 };
  }
  function fromCanvas(cx, cy) {
    return { x: cx / W * 2 - 1, y: 1 - cy / H * 2 };
  }

  function generateBlobs() {
    points = [];
    for (let i = 0; i < k; i++) {
      const cx = randRange(-0.7, 0.7), cy = randRange(-0.7, 0.7);
      for (let j = 0; j < 40; j++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.25;
        points.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });
      }
    }
    randomCentroids();
    labels = new Array(points.length).fill(-1);
    stepCount = 0;
    voronoiCanvas = null;
    draw();
  }

  function generateMoon() {
    points = [];
    const n = 100;
    for (let i = 0; i < n; i++) {
      const t = Math.PI * i / n;
      points.push({ x: Math.cos(t) * 0.7, y: Math.sin(t) * 0.5 + (Math.random() - 0.5) * 0.1 });
    }
    for (let i = 0; i < n; i++) {
      const t = Math.PI * i / n;
      points.push({ x: 1 - Math.cos(t) * 0.7 - 0.7, y: -Math.sin(t) * 0.5 - 0.2 + (Math.random() - 0.5) * 0.1 });
    }
    randomCentroids();
    labels = new Array(points.length).fill(-1);
    stepCount = 0;
    voronoiCanvas = null;
    draw();
  }

  function randomCentroids() {
    const idxs = [];
    while (idxs.length < k) {
      const idx = Math.floor(Math.random() * points.length);
      if (!idxs.includes(idx)) idxs.push(idx);
    }
    centroids = idxs.map(i => ({ x: points[i].x, y: points[i].y }));
  }

  function assignLabels() {
    labels = points.map(p => {
      let bestDist = Infinity, bestK = 0;
      centroids.forEach((c, i) => {
        const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        if (d < bestDist) { bestDist = d; bestK = i; }
      });
      return bestK;
    });
  }

  function updateCentroids() {
    const newCentroids = centroids.map((_, i) => {
      const cluster = points.filter((_, j) => labels[j] === i);
      if (cluster.length === 0) return centroids[i];
      return {
        x: cluster.reduce((s, p) => s + p.x, 0) / cluster.length,
        y: cluster.reduce((s, p) => s + p.y, 0) / cluster.length
      };
    });
    const converged = newCentroids.every((c, i) =>
      Math.abs(c.x - centroids[i].x) < 0.001 && Math.abs(c.y - centroids[i].y) < 0.001
    );
    centroids = newCentroids;
    return converged;
  }

  function buildVoronoi() {
    voronoiCanvas = document.createElement('canvas');
    const scale = 6;
    voronoiCanvas.width = Math.ceil(W / scale);
    voronoiCanvas.height = Math.ceil(H / scale);
    const vc = voronoiCanvas.getContext('2d');
    const img = vc.createImageData(voronoiCanvas.width, voronoiCanvas.height);
    for (let py = 0; py < voronoiCanvas.height; py++) {
      for (let px = 0; px < voronoiCanvas.width; px++) {
        const { x, y } = fromCanvas(px * scale, py * scale);
        let bestDist = Infinity, bestK = 0;
        centroids.forEach((c, i) => {
          const d = (x - c.x) ** 2 + (y - c.y) ** 2;
          if (d < bestDist) { bestDist = d; bestK = i; }
        });
        const col = hexToRgb(colors[bestK % colors.length]);
        const idx = (py * voronoiCanvas.width + px) * 4;
        img.data[idx] = col[0]; img.data[idx+1] = col[1]; img.data[idx+2] = col[2]; img.data[idx+3] = 40;
      }
    }
    vc.putImageData(img, 0, 0);
  }

  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return [r, g, b];
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);

    if (voronoiCanvas) {
      ctx.save(); ctx.imageSmoothingEnabled = false;
      ctx.drawImage(voronoiCanvas, 0, 0, W, H); ctx.restore();
    }

    // Draw points
    points.forEach((p, i) => {
      const { cx, cy } = toCanvas(p.x, p.y);
      const col = labels[i] >= 0 ? colors[labels[i] % colors.length] : '#475569';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI*2);
      ctx.fillStyle = col; ctx.fill();
    });

    // Draw centroids
    centroids.forEach((c, i) => {
      const { cx, cy } = toCanvas(c.x, c.y);
      ctx.save(); ctx.shadowColor = colors[i % colors.length]; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI*2);
      ctx.fillStyle = colors[i % colors.length]; ctx.fill();
      ctx.strokeStyle = 'white'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      // Cross
      ctx.strokeStyle = 'white'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx-5, cy); ctx.lineTo(cx+5, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy-5); ctx.lineTo(cx, cy+5); ctx.stroke();
    });

    // Step counter
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '12px Inter'; ctx.textAlign = 'left';
    ctx.fillText(`迭代 ${stepCount}`, 12, 20);
    if (points.length === 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.textAlign = 'center'; ctx.font = '13px Inter';
      ctx.fillText('点击生成数据，或在画布上点击添加样本点', W/2, H/2);
    }
  }

  function kmeansStep() {
    if (points.length < k) return false;
    assignLabels();
    const converged = updateCentroids();
    buildVoronoi();
    stepCount++;
    draw();
    return converged;
  }

  function init() {
    const ctrls = document.getElementById('demo-controls');
    if (ctrls) ctrls.innerHTML = '';

    makeCtrlSlider('demo-controls', '聚类数 K', 2, 8, 3, 1, val => {
      k = val;
      if (points.length > 0) { randomCentroids(); labels = new Array(points.length).fill(-1); voronoiCanvas = null; draw(); }
    });

    makeCtrlBtn('demo-controls', '生成团状数据', 'primary', generateBlobs);
    makeCtrlBtn('demo-controls', '生成月牙数据', 'secondary', generateMoon);
    makeCtrlBtn('demo-controls', '→ 单步', 'secondary', () => { if (autoTimer) return; kmeansStep(); });
    makeCtrlBtn('demo-controls', '▶ 自动运行', 'primary', () => {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; return; }
      autoTimer = setInterval(() => {
        const converged = kmeansStep();
        if (converged) { clearInterval(autoTimer); autoTimer = null; }
      }, 400);
    });
    makeCtrlBtn('demo-controls', '↺ 重置', 'secondary', () => {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      points = []; labels = []; centroids = []; voronoiCanvas = null; stepCount = 0; draw();
    });

    setExplanation(`
      <p>K-Means 交替执行两步：<strong style="color:#3b82f6">分配</strong>（每个点归属最近质心）和<strong style="color:#10b981">更新</strong>（质心移到簇均值）。</p>
      <p style="margin-top:8px">对月牙形数据，K-Means 会失败——它假设簇是凸形的。这时应该用 DBSCAN。</p>
    `);

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = (e.clientX - rect.left) * canvas.width / rect.width / (window.devicePixelRatio || 1);
      const cy = (e.clientY - rect.top) * canvas.height / rect.height / (window.devicePixelRatio || 1);
      points.push(fromCanvas(cx, cy));
      labels.push(-1);
      if (centroids.length < k) randomCentroids();
      voronoiCanvas = null; draw();
    });

    draw();
  }

  function destroy() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    canvas.replaceWith(canvas.cloneNode());
  }

  return { init, destroy };
}

// ======================== DEMO 4: ATTENTION HEATMAP ========================
function AttentionDemo(canvas, ctx, W, H) {
  let tokens = [];
  let numHeads = 1;
  let temperature = 1.0;
  let selectedToken = -1;
  let attentionWeights = [];
  let inputEl = null;

  function tokenize(text) {
    return text.trim().split(/\s+/).filter(Boolean).slice(0, 12);
  }

  // Deterministic "attention" based on position and character codes
  function computeAttention(tokens, head) {
    const n = tokens.length;
    const scores = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => {
        const seed = (i * 17 + j * 31 + head * 53 + tokens[i].charCodeAt(0) + tokens[j].charCodeAt(0)) % 100;
        const dist = Math.abs(i - j);
        const base = (Math.sin(seed) * 0.5 + 0.5);
        const distPenalty = Math.exp(-dist * 0.3);
        return base * distPenalty + (i === j ? 0.4 : 0);
      })
    );
    // Softmax with temperature
    return scores.map(row => {
      const scaled = row.map(s => s / temperature);
      const maxVal = Math.max(...scaled);
      const exps = scaled.map(s => Math.exp(s - maxVal));
      const sum = exps.reduce((a, b) => a + b, 0);
      return exps.map(e => e / sum);
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);

    if (tokens.length === 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.font = '13px Inter'; ctx.textAlign = 'center';
      ctx.fillText('在下方输入一段英文句子（按 Enter）', W/2, H/2 - 10);
      ctx.fillText('例如: The cat sat on the mat', W/2, H/2 + 15);
      return;
    }

    const n = tokens.length;
    const weights = attentionWeights;

    // Cell layout: start after labels
    const margin = { top: 60, left: 80, right: 20, bottom: 20 };
    const cellSize = Math.min(
      (W - margin.left - margin.right) / n,
      (H - margin.top - margin.bottom) / n,
      48
    );
    const gridW = cellSize * n;
    const gridH = cellSize * n;
    const startX = margin.left + (W - margin.left - margin.right - gridW) / 2;
    const startY = margin.top;

    // Draw heatmap cells
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        let w;
        if (selectedToken >= 0) {
          w = weights[selectedToken] ? weights[selectedToken][j] : 0;
          if (i !== selectedToken) w = 0;
        } else {
          w = weights[i] ? weights[i][j] : 0;
        }
        const alpha = clamp(w, 0, 1);
        const x = startX + j * cellSize;
        const y = startY + i * cellSize;

        // Background
        const r = Math.round(lerp(26, 124, alpha));
        const g = Math.round(lerp(26, 58, alpha));
        const b = Math.round(lerp(46, 237, alpha));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(x, y, cellSize - 1, cellSize - 1);

        // Value text if cell is large enough
        if (cellSize >= 30) {
          ctx.fillStyle = alpha > 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)';
          ctx.font = `${Math.max(8, cellSize * 0.22)}px JetBrains Mono`;
          ctx.textAlign = 'center';
          ctx.fillText(w.toFixed(2), x + cellSize/2, y + cellSize/2 + 3);
        }
      }
    }

    // X-axis token labels (top)
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter'; ctx.textAlign = 'center';
    tokens.forEach((tok, j) => {
      const x = startX + j * cellSize + cellSize / 2;
      const truncated = tok.length > 6 ? tok.slice(0,5) + '…' : tok;
      ctx.fillText(truncated, x, startY - 8);
    });

    // Y-axis token labels (left)
    ctx.textAlign = 'right';
    tokens.forEach((tok, i) => {
      const y = startY + i * cellSize + cellSize / 2 + 4;
      const truncated = tok.length > 6 ? tok.slice(0,5) + '…' : tok;
      const isSelected = i === selectedToken;
      ctx.fillStyle = isSelected ? '#a855f7' : '#64748b';
      ctx.font = isSelected ? 'bold 11px Inter' : '11px Inter';
      ctx.fillText(truncated, startX - 8, y);
    });

    // Selected row highlight
    if (selectedToken >= 0) {
      ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2;
      ctx.strokeRect(startX - 1, startY + selectedToken * cellSize - 1, gridW + 2, cellSize + 1);
    }

    // Head label
    ctx.fillStyle = '#475569'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
    ctx.fillText(`Head ${document.querySelector('.demo-select') ? document.querySelector('.demo-select').value : 1}`, 12, 18);
  }

  function update() {
    attentionWeights = computeAttention(tokens, numHeads - 1);
    draw();
  }

  function init() {
    const ctrls = document.getElementById('demo-controls');
    if (ctrls) ctrls.innerHTML = '';

    // Text input
    const inputDiv = document.createElement('div');
    inputDiv.innerHTML = `
      <div class="ctrl-label" style="margin-bottom:6px"><span>输入句子（英文）</span></div>
      <div style="display:flex;gap:6px;margin-bottom:14px">
        <input id="attn-input" type="text" placeholder="The cat sat on the mat" value="The cat sat on the mat"
          style="flex:1;padding:7px 10px;background:#0f172a;color:#e2e8f0;border:1px solid #1e293b;border-radius:8px;font-size:13px;outline:none;min-width:0">
        <button id="attn-submit" class="demo-btn demo-btn-primary" style="white-space:nowrap">分析</button>
      </div>`;
    ctrls.appendChild(inputDiv);

    inputEl = document.getElementById('attn-input');
    document.getElementById('attn-submit')?.addEventListener('click', () => {
      tokens = tokenize(inputEl.value || 'The cat sat on the mat');
      selectedToken = -1;
      update();
    });
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        tokens = tokenize(inputEl.value);
        selectedToken = -1;
        update();
      }
    });

    makeCtrlSelect('demo-controls', '注意力头', [
      { value: '1', label: 'Head 1' },
      { value: '2', label: 'Head 2' },
      { value: '3', label: 'Head 3' },
      { value: '4', label: 'Head 4' }
    ], '1', val => { numHeads = parseInt(val); update(); });

    makeCtrlSlider('demo-controls', '温度（Temperature）', 0.1, 3.0, 1.0, 0.1, val => { temperature = val; update(); });

    setExplanation(`
      <p>点击左侧的 <strong style="color:#a855f7">词语标签</strong> 查看该词对其他词的注意力分布。颜色越深，注意力权重越高。</p>
      <p style="margin-top:8px"><strong>Temperature</strong> 越低，分布越尖锐（专注于少数词）；越高，分布越均匀。</p>
    `);

    // Initial render
    tokens = tokenize(inputEl.value || 'The cat sat on the mat');
    update();

    // Click to select token
    canvas.addEventListener('click', (e) => {
      if (tokens.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const cy = (e.clientY - rect.top) * canvas.height / rect.height / (window.devicePixelRatio || 1);
      const n = tokens.length;
      const margin = { top: 60, left: 80 };
      const cellSize = Math.min((W - 100) / n, (H - 80) / n, 48);
      const startY = margin.top;
      const row = Math.floor((cy - startY) / cellSize);
      if (row >= 0 && row < n) {
        selectedToken = selectedToken === row ? -1 : row;
        draw();
      }
    });
  }

  function destroy() {
    canvas.replaceWith(canvas.cloneNode());
  }

  return { init, destroy };
}
