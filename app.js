// Tab switching (shared across all tab groups)
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;
    const parent = btn.closest('.theory-tabs, .demo-tabs, .interview-tabs');
    if (!parent) return;
    parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const panelId = 'tab-' + tabId;
    const contentArea = parent.querySelector('.tab-content');
    contentArea.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(panelId);
    if (target) target.classList.add('active');
  });
});

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const code = document.getElementById(targetId);
    if (!code) return;
    navigator.clipboard.writeText(code.innerText).then(() => {
      btn.textContent = '✓ 已复制';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = '复制'; btn.classList.remove('copied'); }, 2000);
    });
  });
});

// Interview Q&A data
const qaData = {
  ml: [
    {
      q: '解释偏差-方差权衡，以及如何在实践中诊断和解决？',
      diff: 'mid',
      a: '<p><strong>核心公式：</strong>泛化误差 = Bias² + Variance + 不可约噪声</p><p><strong>高偏差（欠拟合）诊断：</strong>训练误差和验证误差都很高，且两者相近。<br>解决方案：增加模型复杂度（更深的网络、更多特征）、减少正则化强度、添加新特征。</p><p><strong>高方差（过拟合）诊断：</strong>训练误差低但验证误差显著更高，两者差距大。<br>解决方案：增加训练数据、添加正则化（L2/Dropout）、简化模型、数据增强。</p><p><strong>实践工具：</strong>学习曲线（learning curve）是最直观的诊断工具——绘制训练集大小 vs 训练/验证误差曲线，观察两条曲线的间距和收敛情况。</p>'
    },
    {
      q: '随机森林和 XGBoost 的区别是什么？各自适用什么场景？',
      diff: 'mid',
      a: '<p><strong>随机森林（Bagging）：</strong></p><ul><li>并行训练多棵独立决策树，每棵树使用随机特征子集</li><li>最终预测取平均（回归）或多数投票（分类）</li><li>降低方差，对噪声和异常値鲁棒</li><li>适合：特征数量多、高维稀疏数据、需要并行训练</li></ul><p><strong>XGBoost（Boosting）：</strong></p><ul><li>串行训练，每棵树拟合上一轮的残差（伪残差）</li><li>使用二阶梯度信息 + 正则化项，收敛更快更准确</li><li>降低偏差，最终性能通常优于随机森林</li><li>适合：结构化/表格数据竞赛、特征间有序依赖关系</li></ul><p><strong>结论：</strong>结构化数据首选 XGBoost/LightGBM；需要解释性或训练速度优先时用随机森林；深度学习擅长非结构化数据（图像、文本）。</p>'
    },
    {
      q: 'L1 和 L2 正则化的区别？为什么 L1 能产生稀疏解？',
      diff: 'easy',
      a: '<p><strong>L2 正则化（岚回归）：</strong>在损失函数添加 λ∑w²，梯度为 2λw，权重均匀衰减趋向于 0 但不等于 0。约束域为圆形球体，解通常在球面上，不在坐标轴上，不产生稀疏解。</p><p><strong>L1 正则化（Lasso）：</strong>添加 λ∑|w|，次梯度为 ±λ（符号函数），对小权重惩罚力度相对大。约束域为菱形（钓石形），最优解倾向于落在顶点（即某些坐标轴上），使对应权重精确为 0，产生稀疏模型。</p><p><strong>实用选择：</strong>特征选择用 L1；防过拟合且不想舍弃特征用 L2；两者结合用 ElasticNet。神经网络一般用 L2（权重衰减）配合 Dropout。</p>'
    },
    {
      q: '如何处理类别不均衡问题？列举至少 4 种方法。',
      diff: 'mid',
      a: '<p>类别不均衡（如正负样本比 1:100）会导致模型偏向多数类，准确率虚高。</p><ul><li><strong>重采样：</strong>过采样少数类（SMOTE 合成新样本）或欠采样多数类（随机删除）</li><li><strong>类别权重：</strong>在损失函数中给少数类更大权重，sklearn 的 <code>class_weight=balanced</code></li><li><strong>阈值调整：</strong>降低分类阈值（如 0.5→0.3），在 PR 曲线上选最优阈值</li><li><strong>评估指标：</strong>放弃 Accuracy，使用 F1-Score、AUC-ROC、PR-AUC 评估</li><li><strong>集成方法：</strong>BalancedRandomForest、EasyEnsemble 等专门处理不均衡的集成模型</li><li><strong>数据增强：</strong>对少数类进行数据增强（图像旋转/翻转，文本回译等）</li></ul>'
    },
    {
      q: '什么是梯度消失和梯度爆炸？如何解决？',
      diff: 'mid',
      a: '<p><strong>梯度消失：</strong>深层网络中梯度反向传播时，每层乘以小于 1 的导数（如 Sigmoid 最大导数 0.25），指数级减小，导致浅层参数几乎不更新。</p><p><strong>梯度爆炸：</strong>相反，梯度指数级增大，参数更新过大导致 NaN 或震荡。</p><p><strong>解决方案：</strong></p><ul><li><strong>激活函数：</strong>用 ReLU/GELU 替代 Sigmoid/Tanh（ReLU 正区间导数为 1）</li><li><strong>残差连接（ResNet）：</strong>跨层直接连接，梯度可以直接流到浅层</li><li><strong>批归一化：</strong>稳定每层输出分布，缓解梯度问题</li><li><strong>梯度裁剪：</strong>设置梯度范数上限（解决爆炸），PyTorch 中 <code>clip_grad_norm_</code></li><li><strong>权重初始化：</strong>Xavier/He 初始化保持各层输出方差一致</li></ul>'
    }
  ],
  dl: [
    {
      q: 'Transformer 的 Self-Attention 为什么要除以 √d_k？',
      diff: 'mid',
      a: '<p>当 d_k（Key 的维度）较大时，Q·K 点积的値会随维度增大而增大（方差为 d_k），导致 softmax 的输入値绝对値过大，softmax 梯度趋向于 0（饰和区），训练困难。</p><p>除以 √d_k 后，点积的方差被归一化为 1，softmax 在合理范围内工作，梯度流动正常。</p><p>数学直觉：若 Q、K 各分量独立且方差为 1，则 Q·K 的方差为 d_k，标准差为 √d_k，除以 √d_k 后方差重新变为 1。</p>'
    },
    {
      q: 'BatchNorm 和 LayerNorm 的区别？为什么 Transformer 用 LayerNorm？',
      diff: 'mid',
      a: '<p><strong>BatchNorm：</strong>在 batch 维度计算均値和方差，对同一特征维度跨样本归一化。依赖 batch size，batch 小时统计不稳定；推理时需要维护 running mean/var；不适合 RNN（序列长度可变）和小 batch 场景。</p><p><strong>LayerNorm：</strong>在特征维度计算均値和方差，每个样本独立归一化。不依赖 batch size，对变长序列友好，推理和训练行为一致。</p><p><strong>Transformer 选 LayerNorm 的原因：</strong>NLP 中 batch 内序列长度不一致；注意力机制本身处理的是序列内部的关系；LN 在 pre-norm（归一化放在残差之前）配置下训练更稳定，是现代 LLM 的标配。</p>'
    },
    {
      q: '解释 LSTM 如何解决 RNN 的梯度消失问题？',
      diff: 'mid',
      a: '<p><strong>RNN 的问题：</strong>隐藏状态 h_t = tanh(Wh_{t-1} + Ux_t)，梯度反向传播时需连乘权重矩阵 W 和 tanh 的导数（最大 1），长序列时梯度指数衰减。</p><p><strong>LSTM 的核心设计：Cell State（记忆单元）</strong></p><ul><li><strong>遗忘门 f_t：</strong>σ(W_f·[h_{t-1}, x_t])，决定保留多少历史记忆</li><li><strong>输入门 i_t：</strong>决定写入多少新信息</li><li><strong>输出门 o_t：</strong>决定从记忆中读取多少</li><li><strong>Cell 更新：</strong>C_t = f_t ⊙ C_{t-1} + i_t ⊙ tanh(...)，加法操作让梯度可以直接流回早期时刻（类似残差连接），不会指数衰减</li></ul><p>本质：用加法而非乘法更新长程记忆，为梯度提供了“高速公路”。</p>'
    },
    {
      q: 'ResNet 残差连接的本质作用是什么？',
      diff: 'easy',
      a: '<p><strong>核心思想：</strong>F(x) + x，网络学习残差（增量）而非直接映射。</p><p><strong>三个作用：</strong></p><ul><li><strong>缓解梯度消失：</strong>恒等映射的梯度为 1，即使 F(x) 的梯度消失，总梯度至少为 1，使深层网络可训练</li><li><strong>解决退化问题：</strong>即使某层什么都学不到，令 F(x)=0 等价于恒等映射，不会比浅层网络更差</li><li><strong>特征复用：</strong>早期层的特征通过跳跃连接直接到达后层，结合不同层次的特征</li></ul><p><strong>影响：</strong>ResNet 让训练 1000+ 层的网络成为可能，残差思想后来演化为 DenseNet、Highway Networks，以及 Transformer 中的残差连接。</p>'
    }
  ],
  llm: [
    {
      q: '解释 RLHF 的完整流程，以及 PPO 在其中的作用。',
      diff: 'hard',
      a: '<p><strong>RLHF（人类反馈强化学习）三阶段：</strong></p><ul><li><strong>Stage 1 - SFT（监督微调）：</strong>在高质量人工标注数据上微调预训练 LLM，得到初始对话模型</li><li><strong>Stage 2 - 奖励模型训练：</strong>收集人类对多个模型输出的偏好排序，训练奖励模型 R(x,y) 预测人类偏好分数</li><li><strong>Stage 3 - RL 优化：</strong>用 PPO 算法最大化奖励模型分数，同时加 KL 散度惩罚防止偏离 SFT 模型太远</li></ul><p><strong>PPO 的作用：</strong>Proximal Policy Optimization 通过裁剪概率比（clip）限制每步策略更新的幅度，比标准策略梯度更稳定。目标函数：L = E[min(r_t·A_t, clip(r_t, 1-ε, 1+ε)·A_t)]</p><p><strong>KL 约束：</strong>Loss -= β·KL(π_RL || π_SFT)，防止 reward hacking（模型找到高分但无意义的输出）。</p>'
    },
    {
      q: 'RAG 和 Fine-tuning 如何选择？各自的优缺点？',
      diff: 'mid',
      a: '<p><strong>RAG（检索增强生成）：</strong></p><ul><li>优点：知识可实时更新、可源源引用、不改变模型参数、成本低</li><li>缺点：依赖检索质量、推理延迟高、长上下文处理能力有限</li><li>适合：知识库频繁更新、需要引用来源、开放域问答</li></ul><p><strong>Fine-tuning：</strong></p><ul><li>优点：特定风格/格式学习效果好、推理快、可学习隐式知识</li><li>缺点：知识难以实时更新、可能遗忘原有能力、成本高</li><li>适合：特定领域语言风格、格式输出、任务特化</li></ul><p><strong>最佳实践：</strong>先 RAG 快速验证，效果不足再考虑 Fine-tuning；两者可结合——微调提升格式/风格，RAG 补充实时知识。</p>'
    },
    {
      q: 'KV Cache 是什么？为什么对 LLM 推理至关重要？',
      diff: 'mid',
      a: '<p>在 Transformer 自回归生成时，每生成一个新 token 都需要对所有历史 token 计算 Key 和 Value（用于注意力计算）。</p><p><strong>KV Cache 的作用：</strong>缓存历史 token 的 K、V 矩阵，生成新 token 时直接复用，只计算新 token 的 Q，将注意力计算从 O(n²) 降至 O(n)（每步）。</p><ul><li>推理速度提升数十倍，是 LLM 高效服务的基础</li><li>显存占用 = 2 × n_layers × n_heads × d_head × seq_len × batch_size × 精度字节数</li><li>长上下文（如 128K）的 KV Cache 可达数十 GB，是主要显存瓶颈</li></ul><p><strong>优化：</strong>Multi-Query Attention（MQA）、Grouped Query Attention（GQA，LLaMA3使用）通过共享 K/V 头减少 KV Cache 体积。</p>'
    },
    {
      q: 'Transformer 的位置编码有哪些方式？各自的优缺点？',
      diff: 'mid',
      a: '<p><strong>绝对位置编码（原始 Transformer）：</strong>sin/cos 函数编码固定位置，与 token 嵌入相加。简单高效，但难以外推训练长度以外的序列。</p><p><strong>可学习位置嵌入（BERT/GPT）：</strong>每个位置一个可训练向量。效果好，但严格受限于训练时最大序列长度。</p><p><strong>相对位置编码（T5/ALiBi）：</strong>编码 token 间的相对距离而非绝对位置。ALiBi 通过在注意力分数上减去与距离成比例的偏置实现，外推性好。</p><p><strong>RoPE（旋转位置编码，LLaMA 系列）：</strong>将位置信息嵌入到 Q、K 的旋转变换中，使内积自然包含相对位置信息。外推性强，支持上下文长度扩展，是当前主流方案。</p>'
    }
  ],
  system: [
    {
      q: '设计一个大规模推荐系统（如抖音推荐），说明 ML 架构。',
      diff: 'hard',
      a: '<p><strong>整体架构（召回 → 粗排 → 精排 → 重排）：</strong></p><ul><li><strong>召回：</strong>从亿级内容库中快速筛出数千候选。多路召回：协同过滤 + 向量检索（FAISS）+ 实时热点 + 关注列表</li><li><strong>粗排：</strong>轻量级模型对数千候选打分，筛至数百</li><li><strong>精排：</strong>重量级模型精细打分，多目标联合优化</li><li><strong>重排：</strong>多样性控制、实时业务干预、上下文感知排列</li></ul><p><strong>工程关键点：</strong>特征存储（Redis 实时特征 + Hive 离线特征）、模型服务、A/B 测试平台、实时训练。</p>'
    },
    {
      q: '模型上线后效果下降，如何排查和解决？',
      diff: 'mid',
      a: '<p><strong>系统性排查步骤：</strong></p><ul><li><strong>1. 确认是否真的下降：</strong>检查监控指标是否正常，排除统计噪声和日志问题</li><li><strong>2. 特征漂移：</strong>对比线上特征分布 vs 训练时分布，PSI 指标检测变化</li><li><strong>3. 标签漂移：</strong>业务定义变更或真实标签分布改变</li><li><strong>4. 系统问题：</strong>特征计算 bug、模型版本不一致、上游数据延迟/缺失</li><li><strong>5. 概念漂移：</strong>输入-输出关系本身变化</li></ul><p><strong>解决方案：</strong>增量在线学习、定期全量重训练、监控告警自动触发重训练、回滚到历史版本。</p>'
    }
  ],
  code: [
    {
      q: '实现 K-Means 聚类算法（不用 sklearn）',
      diff: 'mid',
      a: '<p>考察点：EM 迭代逻辑、向量化操作、收敛判断。</p><pre style="background:#0b1120;padding:16px;border-radius:8px;overflow-x:auto;font-size:0.82rem;line-height:1.7;border:1px solid rgba(99,140,255,0.15)"><code>import numpy as np\n\ndef kmeans(X, k, max_iter=100, tol=1e-4):\n    idx = np.random.choice(len(X), k, replace=False)\n    centroids = X[idx].copy()\n    for _ in range(max_iter):\n        dists = np.linalg.norm(X[:, None] - centroids[None], axis=2)\n        labels = np.argmin(dists, axis=1)\n        new_centroids = np.array([\n            X[labels == i].mean(axis=0) if (labels == i).sum() > 0\n            else centroids[i]\n            for i in range(k)\n        ])\n        if np.linalg.norm(new_centroids - centroids) < tol:\n            break\n        centroids = new_centroids\n    return labels, centroids</code></pre>'
    },
    {
      q: '实现计算 Softmax 的数値稳定版本',
      diff: 'easy',
      a: '<p>直接计算 exp(x) 会因数値过大溢出。稳定技巧：先减去最大値，数学上等价但避免溢出。</p><pre style="background:#0b1120;padding:16px;border-radius:8px;overflow-x:auto;font-size:0.82rem;line-height:1.7;border:1px solid rgba(99,140,255,0.15)"><code>import numpy as np\n\ndef softmax(x):\n    x = x - np.max(x, axis=-1, keepdims=True)\n    e_x = np.exp(x)\n    return e_x / e_x.sum(axis=-1, keepdims=True)\n\nx = np.array([1.0, 2.0, 3.0])\nprint(softmax(x))  # [0.09, 0.245, 0.665]</code></pre>'
    },
    {
      q: '实现 Top-K 采样（LLM 生成中的解码策略）',
      diff: 'mid',
      a: '<p>Top-K 采样是 LLM 生成文本的核心解码策略，只从概率最高的 K 个 token 中采样。</p><pre style="background:#0b1120;padding:16px;border-radius:8px;overflow-x:auto;font-size:0.82rem;line-height:1.7;border:1px solid rgba(99,140,255,0.15)"><code>import torch\nimport torch.nn.functional as F\n\ndef top_k_sampling(logits, k=50, temperature=1.0):\n    logits = logits / temperature\n    top_k_logits, top_k_indices = torch.topk(logits, k)\n    filtered = torch.full_like(logits, float(\'-inf\'))\n    filtered.scatter_(0, top_k_indices, top_k_logits)\n    probs = F.softmax(filtered, dim=-1)\n    return torch.multinomial(probs, num_samples=1).item()</code></pre>'
    }
  ]
};

function renderQA(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map((item, i) => `
    <div class="qa-item" id="${containerId}-${i}">
      <div class="qa-q" onclick="toggleQA('${containerId}-${i}')">
        <span class="qa-q-text">${item.q}</span>
        <div class="qa-q-meta">
          <span class="qa-difficulty diff-${item.diff === 'easy' ? 'easy' : item.diff === 'hard' ? 'hard' : 'mid'}">${item.diff === 'easy' ? '简单' : item.diff === 'hard' ? '困难' : '中等'}</span>
          <span class="qa-toggle">+</span>
        </div>
      </div>
      <div class="qa-a">${item.a}</div>
    </div>
  `).join('');
}

function toggleQA(id) {
  document.getElementById(id).classList.toggle('open');
}

renderQA('qa-ml', qaData.ml);
renderQA('qa-dl', qaData.dl);
renderQA('qa-llm', qaData.llm);
renderQA('qa-system', qaData.system);
renderQA('qa-code', qaData.code);

window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  nav.style.background = window.scrollY > 40 ? 'rgba(10,14,26,0.98)' : 'rgba(10,14,26,0.85)';
});

const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + e.target.id ? 'var(--primary)' : '';
      });
    }
  });
}, { threshold: 0.3 });
sections.forEach(s => observer.observe(s));
