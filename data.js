/* ============================================================
   data.js — All content for AI Roadmap
   ============================================================ */

// ======================== THEORY CATEGORIES ========================
const THEORY_CATEGORIES = [
  {
    id: 'math',
    icon: '∑',
    title: '数学基础',
    desc: '线性代数、微积分、概率论与统计学，AI 的数学地基',
    color: '#7c3aed',
    topics: [
      {
        id: 'math-linear-algebra',
        icon: '🔢',
        title: '线性代数',
        time: '45 分钟',
        difficulty: 'beginner',
        summary: '向量、矩阵运算是深度学习的核心语言。理解矩阵乘法、转置、逆矩阵、特征值分解是学习神经网络的必要前提。',
        concepts: ['向量与矩阵', '矩阵乘法', '转置与逆矩阵', '行列式', '特征值与特征向量', 'SVD 分解', '正交矩阵', '点积与余弦相似度'],
        resources: [
          { title: '3Blue1Brown — 线性代数的本质', url: 'https://www.bilibili.com/video/BV1ys411472E' },
          { title: 'MIT 18.06 线性代数（Gilbert Strang）', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
          { title: 'NumPy 线性代数速查表', url: 'https://numpy.org/doc/stable/reference/routines.linalg.html' }
        ]
      },
      {
        id: 'math-calculus',
        icon: '∫',
        title: '微积分与优化',
        time: '40 分钟',
        difficulty: 'beginner',
        summary: '梯度是神经网络训练的核心概念。链式法则支撑反向传播，偏导数指导参数更新方向。',
        concepts: ['导数与偏导数', '链式法则', '梯度与方向导数', '极值问题', '泰勒展开', '雅可比矩阵', 'Hessian 矩阵', '凸优化基础'],
        resources: [
          { title: 'Khan Academy 微积分', url: 'https://www.khanacademy.org/math/multivariable-calculus' },
          { title: 'The Matrix Calculus You Need For Deep Learning', url: 'https://arxiv.org/abs/1802.01528' }
        ]
      },
      {
        id: 'math-probability',
        icon: '🎲',
        title: '概率论与统计学',
        time: '50 分钟',
        difficulty: 'intermediate',
        summary: '机器学习本质上是用数据做概率推断。贝叶斯定理、最大似然估计、信息熵是模型设计的理论基础。',
        concepts: ['概率公理', '条件概率与贝叶斯定理', '常见概率分布', '期望与方差', '最大似然估计 MLE', '最大后验估计 MAP', '信息熵与 KL 散度', '假设检验'],
        resources: [
          { title: 'Think Stats（中文版）', url: 'https://greenteapress.com/wp/think-stats-2e/' },
          { title: 'Stanford CS229 概率论回顾', url: 'https://cs229.stanford.edu/section/cs229-prob.pdf' }
        ]
      },
      {
        id: 'math-info-theory',
        icon: '🔐',
        title: '信息论基础',
        time: '30 分钟',
        difficulty: 'intermediate',
        summary: '交叉熵损失函数、互信息、KL 散度都来自信息论。理解这些概念让你真正明白损失函数的物理含义。',
        concepts: ['香农熵', '联合熵与条件熵', '互信息', '交叉熵', 'KL 散度', 'JS 散度', 'Bits vs nats', '最小描述长度 MDL'],
        resources: [
          { title: 'Visual Information Theory（Chris Olah）', url: 'https://colah.github.io/posts/2015-09-Visual-Information/' }
        ]
      }
    ]
  },
  {
    id: 'classical-ml',
    icon: '🤖',
    title: '经典机器学习',
    desc: '从回归到集成方法，打好 ML 基础',
    color: '#3b82f6',
    topics: [
      {
        id: 'ml-supervised',
        icon: '📈',
        title: '监督学习',
        time: '60 分钟',
        difficulty: 'beginner',
        summary: '线性回归、逻辑回归、SVM、决策树是面试高频考点。重点掌握各算法的假设、损失函数、正则化策略。',
        concepts: ['线性回归与最小二乘', '逻辑回归与 Sigmoid', '决策树与信息增益', 'SVM 与核技巧', 'K-近邻 KNN', '朴素贝叶斯', '感知机', '损失函数汇总'],
        resources: [
          { title: 'Scikit-learn 官方文档', url: 'https://scikit-learn.org/stable/supervised_learning.html' },
          { title: 'Andrew Ng Machine Learning（Coursera）', url: 'https://www.coursera.org/learn/machine-learning' }
        ]
      },
      {
        id: 'ml-unsupervised',
        icon: '🔍',
        title: '无监督学习',
        time: '40 分钟',
        difficulty: 'intermediate',
        summary: '聚类、降维是数据探索和特征工程的利器。K-Means、PCA、t-SNE 在实际项目中频繁出现。',
        concepts: ['K-Means 聚类', 'DBSCAN', '层次聚类', 'PCA 主成分分析', 't-SNE 可视化', 'UMAP', '自编码器基础', 'GMM 高斯混合模型'],
        resources: [
          { title: 'Scikit-learn 无监督学习', url: 'https://scikit-learn.org/stable/unsupervised_learning.html' },
          { title: 'How to Use t-SNE Effectively', url: 'https://distill.pub/2016/misread-tsne/' }
        ]
      },
      {
        id: 'ml-ensemble',
        icon: '🌲',
        title: '集成学习',
        time: '45 分钟',
        difficulty: 'intermediate',
        summary: 'Boosting 和 Bagging 是竞赛利器。XGBoost、LightGBM 几乎是结构化数据的标配，必须深入掌握。',
        concepts: ['Bagging 与 Random Forest', 'Boosting 原理', 'AdaBoost', 'Gradient Boosting', 'XGBoost 详解', 'LightGBM', 'Stacking 与 Blending', 'Bias-Variance 分解'],
        resources: [
          { title: 'XGBoost 官方文档', url: 'https://xgboost.readthedocs.io/en/stable/' },
          { title: 'Explained: Gradient Boosting（StatQuest）', url: 'https://www.youtube.com/watch?v=3CC4N4z3GJc' }
        ]
      },
      {
        id: 'ml-model-selection',
        icon: '⚙️',
        title: '模型选择与评估',
        time: '35 分钟',
        difficulty: 'intermediate',
        summary: '交叉验证、超参数搜索、评估指标是将模型推上生产的关键。面试必问 ROC-AUC、Precision-Recall 的区别。',
        concepts: ['Train/Val/Test 划分', 'K-fold 交叉验证', '偏差-方差权衡', 'L1/L2 正则化', 'Grid Search vs Random Search', 'ROC-AUC', 'PR Curve', 'F1-Score 与混淆矩阵'],
        resources: [
          { title: 'Google ML Crash Course — 评估指标', url: 'https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc' }
        ]
      },
      {
        id: 'ml-feature-engineering',
        icon: '🔧',
        title: '特征工程',
        time: '40 分钟',
        difficulty: 'intermediate',
        summary: '数据和特征决定了机器学习的上限。好的特征工程往往比换模型更有效，是数据科学家的核心竞争力。',
        concepts: ['缺失值处理', '类别变量编码', '数值归一化/标准化', '特征选择方法', '交叉特征', '时间特征提取', '文本特征 TF-IDF', '特征重要性分析'],
        resources: [
          { title: 'Feature Engineering for Machine Learning（O\'Reilly）', url: 'https://www.oreilly.com/library/view/feature-engineering-for/9781491953235/' }
        ]
      }
    ]
  },
  {
    id: 'deep-learning',
    icon: '🧠',
    title: '深度学习',
    desc: '神经网络、CNN、Transformer，现代 AI 的核心',
    color: '#06b6d4',
    topics: [
      {
        id: 'dl-basics',
        icon: '🔗',
        title: '神经网络基础',
        time: '50 分钟',
        difficulty: 'beginner',
        summary: '感知机、激活函数、反向传播是深度学习的核心三要素。深刻理解梯度流动和权重更新机制是进阶的基础。',
        concepts: ['感知机模型', '多层感知机 MLP', '激活函数（ReLU/Sigmoid/Tanh/GELU）', '前向传播', '反向传播与链式法则', '梯度消失/爆炸', '权重初始化', 'Batch/Layer Normalization'],
        resources: [
          { title: 'Michael Nielsen — Neural Networks and Deep Learning', url: 'http://neuralnetworksanddeeplearning.com/' },
          { title: '动手学深度学习（李沐）', url: 'https://zh.d2l.ai/' }
        ]
      },
      {
        id: 'dl-cnn',
        icon: '👁️',
        title: '卷积神经网络 CNN',
        time: '55 分钟',
        difficulty: 'intermediate',
        summary: 'CNN 通过权值共享和局部连接大幅减少参数量，是图像理解的基础架构。ResNet 残差连接是现代 CNN 的标配。',
        concepts: ['卷积操作与感受野', '池化层', '经典架构：LeNet / AlexNet / VGG', 'BatchNorm 在 CNN 中的作用', 'ResNet 残差连接', 'Inception 模块', 'Depthwise Separable Conv', '迁移学习'],
        resources: [
          { title: 'CS231n：用于视觉识别的 CNN', url: 'http://cs231n.stanford.edu/' },
          { title: 'PyTorch CNN 教程', url: 'https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html' }
        ]
      },
      {
        id: 'dl-rnn',
        icon: '🔄',
        title: 'RNN / LSTM / GRU',
        time: '45 分钟',
        difficulty: 'intermediate',
        summary: '序列建模的经典架构。LSTM 通过门控机制解决梯度消失问题，是 Transformer 出现前的主流序列模型。',
        concepts: ['RNN 结构与时间展开', 'BPTT 反向传播', '梯度消失问题', 'LSTM 门控机制', 'GRU 简化版', '双向 RNN', 'Seq2Seq 架构', 'Attention 机制雏形'],
        resources: [
          { title: 'Understanding LSTM Networks（Colah Blog）', url: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/' }
        ]
      },
      {
        id: 'dl-transformer',
        icon: '⚡',
        title: 'Transformer 架构',
        time: '70 分钟',
        difficulty: 'advanced',
        summary: 'Self-Attention 彻底改变了 NLP 乃至整个深度学习领域。Transformer 是 GPT、BERT、ViT 的共同基础，必须深入掌握。',
        concepts: ['Self-Attention 机制', 'Multi-Head Attention', '位置编码', '编码器-解码器结构', 'Layer Normalization', 'Feed-Forward 子层', '因果注意力 Causal Mask', 'KV Cache 推理加速'],
        resources: [
          { title: 'Attention Is All You Need（原论文）', url: 'https://arxiv.org/abs/1706.03762' },
          { title: 'The Illustrated Transformer（Jay Alammar）', url: 'https://jalammar.github.io/illustrated-transformer/' },
          { title: 'Annotated Transformer（哈佛 NLP）', url: 'https://nlp.seas.harvard.edu/annotated-transformer/' }
        ]
      },
      {
        id: 'dl-training',
        icon: '🏋️',
        title: '训练技巧与优化',
        time: '45 分钟',
        difficulty: 'intermediate',
        summary: '选对优化器、学习率调度、正则化策略往往是模型能否收敛的关键。这些知识在实际工程中每天都会用到。',
        concepts: ['SGD / Momentum / Adam / AdamW', '学习率调度（Cosine / Warmup）', 'Dropout 正则化', 'Label Smoothing', 'Gradient Clipping', '混合精度训练 FP16', '梯度累积', '分布式训练基础'],
        resources: [
          { title: 'Andrej Karpathy — A Recipe for Training Neural Networks', url: 'https://karpathy.github.io/2019/04/25/recipe/' }
        ]
      }
    ]
  },
  {
    id: 'nlp',
    icon: '💬',
    title: '自然语言处理',
    desc: '从词嵌入到大语言模型的完整演进',
    color: '#10b981',
    topics: [
      {
        id: 'nlp-basics',
        icon: '📝',
        title: 'NLP 基础与文本预处理',
        time: '35 分钟',
        difficulty: 'beginner',
        summary: '文本数据的清洗和预处理是 NLP 任务的第一步。Tokenization 策略直接影响模型性能，BPE 是现代 LLM 的标配。',
        concepts: ['分词（Tokenization）', 'BPE / WordPiece / SentencePiece', '词干化与词形还原', '停用词', 'TF-IDF', '词袋模型 BoW', 'N-gram 模型', '文本正则化'],
        resources: [
          { title: 'NLTK 官方文档', url: 'https://www.nltk.org/' },
          { title: 'HuggingFace Tokenizers', url: 'https://huggingface.co/docs/tokenizers' }
        ]
      },
      {
        id: 'nlp-embeddings',
        icon: '🗺️',
        title: '词嵌入与语义表示',
        time: '40 分钟',
        difficulty: 'intermediate',
        summary: 'Word2Vec 证明了词向量可以捕捉语义关系。从静态词向量到上下文相关的 BERT 嵌入，是 NLP 的重要演进。',
        concepts: ['One-hot 编码缺陷', 'Word2Vec（CBOW / Skip-gram）', 'GloVe', 'FastText 子词嵌入', '负采样训练', '语义相似度计算', 'BERT Contextual Embedding', '句子嵌入 Sentence-BERT'],
        resources: [
          { title: 'Word2Vec 论文（Mikolov）', url: 'https://arxiv.org/abs/1301.3781' },
          { title: 'The Illustrated Word2Vec（Jay Alammar）', url: 'https://jalammar.github.io/illustrated-word2vec/' }
        ]
      },
      {
        id: 'nlp-bert-gpt',
        icon: '🤖',
        title: 'BERT 与 GPT 预训练模型',
        time: '60 分钟',
        difficulty: 'advanced',
        summary: 'BERT（双向编码器）和 GPT（自回归解码器）代表了两种不同的预训练范式，掌握二者异同是大模型面试必备。',
        concepts: ['BERT 预训练任务（MLM / NSP）', 'BERT Fine-tuning 范式', 'GPT 自回归语言模型', 'GPT-2 / GPT-3 规模律', 'Prompt Engineering', 'In-Context Learning', 'RLHF 原理', 'LoRA / PEFT 微调'],
        resources: [
          { title: 'BERT 论文', url: 'https://arxiv.org/abs/1810.04805' },
          { title: 'The Illustrated BERT（Jay Alammar）', url: 'https://jalammar.github.io/illustrated-bert/' },
          { title: 'HuggingFace Transformers 文档', url: 'https://huggingface.co/docs/transformers' }
        ]
      },
      {
        id: 'nlp-tasks',
        icon: '🎯',
        title: '常见 NLP 任务',
        time: '45 分钟',
        difficulty: 'intermediate',
        summary: '命名实体识别、情感分析、机器翻译、文本摘要是 NLP 的核心应用场景，每类任务有其特定的评估指标。',
        concepts: ['文本分类', '命名实体识别 NER', '情感分析', '机器翻译与 BLEU 分数', '文本摘要（抽取式/生成式）', '问答系统 QA', '信息抽取 IE', '对话系统设计'],
        resources: [
          { title: 'HuggingFace NLP Course', url: 'https://huggingface.co/learn/nlp-course' }
        ]
      }
    ]
  },
  {
    id: 'cv',
    icon: '📷',
    title: '计算机视觉',
    desc: '目标检测、语义分割到生成模型',
    color: '#f59e0b',
    topics: [
      {
        id: 'cv-detection',
        icon: '🎯',
        title: '目标检测',
        time: '55 分钟',
        difficulty: 'intermediate',
        summary: '从 R-CNN 到 YOLO，目标检测算法演进史是深度学习发展的缩影。掌握 Anchor、NMS、IoU 这些核心概念。',
        concepts: ['两阶段检测：R-CNN / Fast R-CNN / Faster R-CNN', 'Anchor Box 机制', 'RPN 区域候选网络', '单阶段检测：YOLO 系列', 'SSD', 'IoU 与 mAP 指标', 'NMS 非极大值抑制', 'DETR Transformer 检测'],
        resources: [
          { title: 'Dive Into Deep Learning — Object Detection', url: 'https://d2l.ai/chapter_computer-vision/object-detection-dataset.html' }
        ]
      },
      {
        id: 'cv-segmentation',
        icon: '✂️',
        title: '语义分割与实例分割',
        time: '45 分钟',
        difficulty: 'advanced',
        summary: 'FCN、U-Net、Mask R-CNN 分别代表语义分割和实例分割的经典方案，在医疗影像、自动驾驶中广泛应用。',
        concepts: ['语义分割 vs 实例分割 vs 全景分割', 'FCN 全卷积网络', 'U-Net 编解码结构', 'Skip Connection', 'Mask R-CNN', 'DeepLab 系列（空洞卷积）', 'SAM（Segment Anything）', '分割评估指标 mIoU'],
        resources: [
          { title: 'U-Net 原论文', url: 'https://arxiv.org/abs/1505.04597' }
        ]
      },
      {
        id: 'cv-generative',
        icon: '🎨',
        title: '生成模型',
        time: '60 分钟',
        difficulty: 'advanced',
        summary: 'GAN、VAE、Diffusion Model 代表三代生成模型。Diffusion Model 已成为图像生成的主流，Stable Diffusion 的原理需要掌握。',
        concepts: ['GAN 对抗训练原理', '判别器与生成器博弈', 'VAE 变分自编码器', '重参数化技巧', 'DDPM 扩散模型', 'Score Matching', 'CLIP 视觉-语言对齐', 'Stable Diffusion 架构'],
        resources: [
          { title: 'Lilian Weng — What are Diffusion Models?', url: 'https://lilianweng.github.io/posts/2021-07-11-diffusion-models/' }
        ]
      }
    ]
  },
  {
    id: 'mlops',
    icon: '⚙️',
    title: 'MLOps',
    desc: '将模型从实验室推向生产的工程能力',
    color: '#ef4444',
    topics: [
      {
        id: 'mlops-experiment',
        icon: '📊',
        title: '实验追踪与版本管理',
        time: '30 分钟',
        difficulty: 'intermediate',
        summary: 'MLflow、Weights & Biases 是实验追踪的主流工具。好的实验记录能让你在数百次训练后仍能复现最优结果。',
        concepts: ['实验追踪需求', 'MLflow Tracking', 'Weights & Biases（W&B）', '超参数记录', 'Artifact 版本管理', 'DVC 数据版本控制', 'Git for ML', '可重现性原则'],
        resources: [
          { title: 'MLflow 官方文档', url: 'https://mlflow.org/docs/latest/index.html' },
          { title: 'Weights & Biases Quickstart', url: 'https://docs.wandb.ai/quickstart' }
        ]
      },
      {
        id: 'mlops-serving',
        icon: '🚀',
        title: '模型服务与部署',
        time: '45 分钟',
        difficulty: 'intermediate',
        summary: '模型训练完只是开始。如何高效、稳定地将模型推上线是 ML 工程师的核心技能，延迟和吞吐量是关键指标。',
        concepts: ['REST API 服务（FastAPI / Flask）', 'gRPC 服务', 'ONNX 模型导出', 'TorchServe / TensorFlow Serving', '批量推理 vs 实时推理', 'Docker 容器化', 'Kubernetes 部署', 'GPU 推理优化'],
        resources: [
          { title: 'FastAPI 官方文档', url: 'https://fastapi.tiangolo.com/' },
          { title: 'BentoML — 模型服务框架', url: 'https://bentoml.com/' }
        ]
      },
      {
        id: 'mlops-monitoring',
        icon: '📡',
        title: '模型监控与持续学习',
        time: '35 分钟',
        difficulty: 'advanced',
        summary: '数据分布漂移会导致模型性能悄悄下降。建立完善的监控体系、触发再训练机制，是高可用 ML 系统的保障。',
        concepts: ['数据漂移 Data Drift', '概念漂移 Concept Drift', '特征分布监控', '模型性能监控', 'Evidently AI', 'A/B 测试框架', 'Shadow Deployment', 'Canary Release'],
        resources: [
          { title: 'Evidently AI — ML 监控框架', url: 'https://evidentlyai.com/' }
        ]
      },
      {
        id: 'mlops-pipeline',
        icon: '🔄',
        title: '数据管道与特征存储',
        time: '40 分钟',
        difficulty: 'advanced',
        summary: '特征存储解决训练-服务一致性问题，是大规模 ML 系统的基础设施。理解 Feast、Tecton 的设计理念很重要。',
        concepts: ['ETL 数据管道', 'Apache Airflow', 'Kubeflow Pipelines', 'Feature Store 概念', 'Feast 特征存储', '训练-服务偏差 Training-Serving Skew', 'Point-in-time 特征', 'ML 平台架构'],
        resources: [
          { title: 'Feast 官方文档', url: 'https://docs.feast.dev/' },
          { title: 'Chip Huyen — Designing Machine Learning Systems', url: 'https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/' }
        ]
      }
    ]
  }
];

// ======================== INTERVIEW QUESTIONS ========================
const INTERVIEW_QUESTIONS = [
  // ---- 理论题 ----
  {
    id: 'th-001', category: 'theory', difficulty: 'junior', topic: 'ml-supervised', timeLimit: 90,
    question: '解释偏差（Bias）和方差（Variance）的权衡，并举例说明如何识别模型是高偏差还是高方差。',
    hints: ['高偏差通常表现为训练集和验证集误差都很高', '高方差表现为训练集误差低但验证集误差高', '想想模型复杂度与这两者的关系'],
    modelAnswer: '偏差是模型对训练数据的平均预测与真实值的误差，反映模型的拟合能力；方差是模型对不同训练集的预测波动程度，反映泛化稳定性。\n\n高偏差（欠拟合）：训练误差和验证误差都高，相差不大 → 模型过于简单，解决方案：增加模型复杂度、添加特征、减少正则化。\n\n高方差（过拟合）：训练误差低但验证误差显著高于训练误差 → 模型对训练数据过度记忆，解决方案：增大训练集、减小模型复杂度、增加正则化（L1/L2/Dropout）。',
    rubric: [
      { point: '正确定义偏差（模型系统性误差）', weight: 2 },
      { point: '正确定义方差（对训练数据的敏感度）', weight: 2 },
      { point: '描述高偏差的表现（训练/验证误差均高）', weight: 2 },
      { point: '描述高方差的表现（训练低/验证高的 Gap）', weight: 2 },
      { point: '给出至少一种针对性解决方案', weight: 2 }
    ]
  },
  {
    id: 'th-002', category: 'theory', difficulty: 'junior', topic: 'ml-model-selection', timeLimit: 90,
    question: '什么是交叉验证？为什么要用 K-fold 而不直接划分一次训练/验证集？',
    hints: ['考虑单次划分可能带来的随机性问题', 'K-fold 如何充分利用所有数据'],
    modelAnswer: '交叉验证是一种模型评估技术，通过多次划分数据来获得对模型泛化能力的可靠估计。\n\nK-fold 流程：将数据均分为 K 份，每次用 K-1 份训练、1 份验证，重复 K 次，取平均性能。\n\n优势：① 减少方差——单次随机划分结果依赖于划分方式，K-fold 取平均更稳定；② 充分利用数据——所有样本都参与训练和验证；③ 更可靠地选超参数。\n\n常用 K=5 或 K=10，数据量小时用留一法（LOOCV）。',
    rubric: [
      { point: '解释交叉验证的基本含义', weight: 2 },
      { point: '描述 K-fold 的具体流程', weight: 3 },
      { point: '说明比单次划分更好的原因（减少方差/充分利用数据）', weight: 3 },
      { point: '提及常见 K 值选择', weight: 2 }
    ]
  },
  {
    id: 'th-003', category: 'theory', difficulty: 'mid', topic: 'dl-transformer', timeLimit: 120,
    question: '详细解释 Transformer 中的 Self-Attention 机制，包括 Q、K、V 的作用，以及为什么要除以 √d_k。',
    hints: ['Q 是查询，K 是键，V 是值', '类比搜索引擎的检索过程', '想想点积随维度增大的数值问题'],
    modelAnswer: 'Self-Attention 让序列中每个位置都能关注其他所有位置，动态计算上下文表示。\n\nQ（Query）：当前位置想"查询什么信息"；K（Key）：其他位置的"索引标签"；V（Value）：实际的内容信息。\n\n计算步骤：\n1. 计算注意力分数：score = Q · Kᵀ\n2. 缩放：score / √d_k\n3. Softmax 归一化得到注意力权重\n4. 加权求和 V：output = Attention(Q,K,V) = softmax(QKᵀ/√d_k)·V\n\n除以 √d_k 的原因：当 d_k 较大时，点积值域扩大，导致 softmax 进入梯度极小的饱和区，缩放保持方差稳定，训练更稳定。',
    rubric: [
      { point: '解释 Q/K/V 各自的语义角色', weight: 3 },
      { point: '描述注意力分数计算过程（点积→缩放→softmax→加权求和）', weight: 3 },
      { point: '解释除以 √d_k 的数学原因（稳定梯度/防 softmax 饱和）', weight: 3 },
      { point: '提到 Multi-Head Attention 的目的（捕捉多种关系）', weight: 1 }
    ]
  },
  {
    id: 'th-004', category: 'theory', difficulty: 'mid', topic: 'ml-ensemble', timeLimit: 120,
    question: '比较 Random Forest 和 XGBoost：它们的核心区别是什么？各自在什么场景下更有优势？',
    hints: ['一个是并行，一个是串行', '考虑过拟合风险和训练速度的差异'],
    modelAnswer: 'Random Forest 是 Bagging 方法：并行训练多棵独立的深决策树，每棵树使用随机特征子集，通过平均/投票减少方差。\n\nXGBoost 是 Gradient Boosting 方法：串行地训练浅树，每棵树拟合上一轮的残差，逐步降低偏差，同时通过正则化控制过拟合。\n\n差异对比：\n- 训练方式：RF 并行（更快）vs XGBoost 串行（慢但精度高）\n- 偏差-方差：RF 减方差 vs XGB 减偏差\n- 过拟合风险：RF 不易过拟合 vs XGB 需要调参控制\n- 数据规模：RF 对大数据集更友好；XGB 在中小数据集上常胜出\n- 工程实践：XGB 在结构化数据竞赛中几乎是默认首选',
    rubric: [
      { point: 'Bagging vs Boosting 核心区别（并行 vs 串行）', weight: 3 },
      { point: '正确说明各自主要目标（减方差 vs 减偏差）', weight: 3 },
      { point: '讨论过拟合风险和适用场景', weight: 2 },
      { point: '给出具体的场景建议', weight: 2 }
    ]
  },
  {
    id: 'th-005', category: 'theory', difficulty: 'mid', topic: 'dl-basics', timeLimit: 100,
    question: '梯度消失问题是什么？是什么导致的？有哪些解决方案？',
    hints: ['想想链式法则中多个小于1的数连乘的结果', 'ReLU 如何改变这一局面', '残差连接的梯度流动方式'],
    modelAnswer: '梯度消失：反向传播时，梯度从输出层向输入层传递，由于链式法则将多层激活函数的导数相乘，若导数均小于1，连乘后梯度指数级趋近于0，导致浅层权重几乎不更新。\n\n主要原因：① Sigmoid/Tanh 激活函数的导数最大值仅0.25/1，深层网络连乘后梯度极小；② 权重初始化不当导致激活值饱和。\n\n解决方案：\n1. ReLU 激活函数：正区间导数恒为1，不累积缩减\n2. 残差连接（ResNet）：梯度直接通过跳跃连接流向浅层\n3. Batch Normalization：稳定每层激活分布\n4. 合理的权重初始化（Xavier/He）\n5. LSTM/GRU 门控机制（针对 RNN）\n6. Gradient Clipping：防止梯度爆炸（互补方案）',
    rubric: [
      { point: '解释梯度消失的现象', weight: 2 },
      { point: '解释链式法则导致指数衰减的原因', weight: 2 },
      { point: '提出 ReLU 激活函数作为解决方案', weight: 2 },
      { point: '提出残差连接解决方案', weight: 2 },
      { point: '提出 BN 或权重初始化解决方案', weight: 2 }
    ]
  },
  {
    id: 'th-006', category: 'theory', difficulty: 'mid', topic: 'nlp-bert-gpt', timeLimit: 120,
    question: 'BERT 和 GPT 的架构有什么区别？在预训练任务和应用场景上各有什么特点？',
    hints: ['一个是编码器，一个是解码器', '双向 vs 单向注意力', '完形填空 vs 语言建模'],
    modelAnswer: 'BERT 使用 Transformer 编码器，双向注意力（每个 token 可看到全部上下文），预训练任务是 MLM（掩码语言模型，完形填空）和 NSP（下一句预测）。适合理解类任务：文本分类、NER、问答抽取。\n\nGPT 使用 Transformer 解码器，单向（因果）注意力（只能看到左侧上下文），预训练任务是标准语言建模（预测下一个 token）。适合生成类任务：文本生成、对话、代码补全。\n\n关键差异：BERT 是"完形填空"范式，适合 Fine-tuning 分类；GPT 是"自回归生成"范式，通过 In-Context Learning 和 Prompt 直接应用，GPT-3/4 规模下出现涌现能力。',
    rubric: [
      { point: '指出编码器 vs 解码器架构差异', weight: 2 },
      { point: '解释双向 vs 单向注意力', weight: 2 },
      { point: '说明各自的预训练任务', weight: 3 },
      { point: '说明各自更适合的应用场景', weight: 3 }
    ]
  },
  {
    id: 'th-007', category: 'theory', difficulty: 'senior', topic: 'dl-transformer', timeLimit: 150,
    question: '解释 Transformer 中 Multi-Head Attention 相比 Single-Head Attention 的优势，以及 KV Cache 在推理加速中的原理。',
    hints: ['多头捕捉不同类型的依赖关系', 'KV Cache 避免了什么重复计算', '自回归生成时每步只有一个新 token'],
    modelAnswer: 'Multi-Head Attention 优势：将注意力分成 h 个并行头，每个头在不同的子空间中学习不同类型的依赖关系（语法、语义、位置等），最后拼接投影。相比单头，在相同参数量下能捕捉更丰富的上下文信息，实验表明多头的性能显著优于单头。\n\nKV Cache：自回归推理时，生成第 t 个 token 需要对前 t-1 个 token 的 K、V 进行计算。KV Cache 将每层已计算的 K、V 矩阵缓存，新 token 只需计算自身的 Q，然后与缓存的 K、V 进行 Attention，避免了 O(t²) 的重复计算，使推理时间从 O(n²) 降为 O(n)。代价是显存消耗随上下文长度线性增长，长上下文时需要 PagedAttention 等内存管理技术。',
    rubric: [
      { point: '解释多头捕捉不同子空间/依赖类型', weight: 3 },
      { point: '说明多头 Attention 的计算流程（分头→各自 Attention→拼接投影）', weight: 2 },
      { point: '解释 KV Cache 缓存什么、避免什么重复计算', weight: 3 },
      { point: '指出 KV Cache 的代价（显存线性增长）', weight: 2 }
    ]
  },
  {
    id: 'th-008', category: 'theory', difficulty: 'junior', topic: 'ml-model-selection', timeLimit: 90,
    question: '解释 L1 和 L2 正则化的区别，为什么 L1 正则化倾向于产生稀疏解？',
    hints: ['从损失函数的几何角度考虑', '想象 L1 和 L2 约束区域的形状', '稀疏解意味着什么'],
    modelAnswer: 'L1 正则化（Lasso）在损失函数加上 λΣ|wᵢ|，惩罚权重的绝对值之和；L2 正则化（Ridge）加上 λΣwᵢ²，惩罚权重的平方和。\n\n产生稀疏解的原因：L1 约束区域是菱形（超立方体），有尖角。梯度下降时参数路径倾向于在角点处与损失等高线相切，而角点对应某些权重恰好为0的情况。L2 约束区域是球形，相切点很少在坐标轴上，参数趋向小但不为0。\n\n实际影响：L1 自动进行特征选择（权重置零相当于删除该特征），适合高维稀疏特征场景；L2 让所有特征权重均匀缩小，适合多特征共同贡献的场景。ElasticNet 结合两者优点。',
    rubric: [
      { point: '正确描述 L1 和 L2 的损失函数形式', weight: 2 },
      { point: '解释 L1 产生稀疏解（几何或梯度角度均可）', weight: 4 },
      { point: '说明 L1 的特征选择作用', weight: 2 },
      { point: '提到适用场景差异', weight: 2 }
    ]
  },
  {
    id: 'th-009', category: 'theory', difficulty: 'mid', topic: 'dl-training', timeLimit: 100,
    question: '比较 Adam 和 SGD 优化器，各自的优缺点是什么？什么情况下 SGD+Momentum 优于 Adam？',
    hints: ['Adam 有自适应学习率', '泛化性能的差异', '考虑大批量训练场景'],
    modelAnswer: 'Adam 自适应地调整每个参数的学习率，利用一阶矩（动量）和二阶矩（RMSProp）的估计，收敛快、对超参数不敏感，适合快速实验。缺点：在某些任务上泛化性能不如 SGD，可能不收敛到最优解，内存占用更高（需存储两个矩估计）。\n\nSGD+Momentum 收敛慢但最终泛化通常更好（特别是计算机视觉分类任务）。研究表明 Adam 找到的 sharp minimum 泛化差，而 SGD 找到的 flat minimum 泛化好。\n\n实践建议：\n- NLP/Transformer 训练：AdamW（Adam + 权重衰减修正）是标配\n- 计算机视觉 ResNet/ViT 训练：SGD+Momentum+Cosine Schedule 往往能达到更高精度\n- 快速迭代实验：Adam 优先',
    rubric: [
      { point: '解释 Adam 自适应学习率机制', weight: 2 },
      { point: '指出 Adam 收敛快的优势', weight: 1 },
      { point: '指出 SGD 泛化更好的原因（flat vs sharp minimum）', weight: 3 },
      { point: '给出适用场景建议', weight: 2 },
      { point: '提到 AdamW 修正', weight: 2 }
    ]
  },
  {
    id: 'th-010', category: 'theory', difficulty: 'senior', topic: 'nlp-bert-gpt', timeLimit: 150,
    question: '什么是 RLHF（Reinforcement Learning from Human Feedback）？解释其在 ChatGPT 等模型训练中的作用和主要步骤。',
    hints: ['RLHF 分为三个阶段', 'Reward Model 是干什么的', '为什么需要 PPO 而不直接用监督学习'],
    modelAnswer: 'RLHF 是一种将人类偏好融入语言模型训练的方法，使模型的输出更符合人类期望（helpful, harmless, honest）。\n\n三个主要阶段：\n1. 监督微调（SFT）：用高质量的对话数据对预训练 LLM 进行微调，让模型学会基本的对话格式。\n2. 奖励模型训练（RM）：收集同一 prompt 的多个输出，让人工标注员对输出质量排序，训练一个奖励模型来预测人类偏好分数。\n3. PPO 强化学习优化：以 RM 输出的奖励分数作为反馈信号，用 PPO（近端策略优化）算法更新 LLM 参数，同时添加 KL 散度惩罚防止策略偏离 SFT 模型过远。\n\n直接监督学习局限：人类偏好难以穷举所有情况，RM 可以泛化到新 prompt；强化学习能探索更优的输出策略。',
    rubric: [
      { point: '解释 RLHF 的整体目标', weight: 2 },
      { point: '描述 SFT 阶段', weight: 2 },
      { point: '描述 RM 训练阶段（人类排序→奖励模型）', weight: 3 },
      { point: '描述 PPO 阶段及 KL 散度惩罚的作用', weight: 3 }
    ]
  },
  {
    id: 'th-011', category: 'theory', difficulty: 'junior', topic: 'math-probability', timeLimit: 90,
    question: '解释最大似然估计（MLE）的基本思想，并用线性回归举例说明其与最小二乘法的关系。',
    hints: ['MLE 是找使数据概率最大的参数', '假设噪声服从高斯分布', '对数似然与 MSE 的关系'],
    modelAnswer: 'MLE 思想：在给定观测数据的条件下，找到一组参数 θ，使得这些数据在该模型下出现的概率（似然函数）最大。即 θ* = argmax P(data|θ)。\n\n与线性回归的关系：假设线性回归的噪声 ε ~ N(0, σ²)，则 y|x,θ ~ N(θᵀx, σ²)。对数似然为：log L = -n/2 log(2πσ²) - 1/(2σ²) Σ(yᵢ - θᵀxᵢ)²。最大化对数似然等价于最小化 Σ(yᵢ - θᵀxᵢ)²，即最小二乘法。\n\n结论：在高斯噪声假设下，MSE 损失等价于 MLE，这也解释了为什么回归问题中 MSE 是自然选择。',
    rubric: [
      { point: '解释 MLE 基本思想（最大化数据出现概率）', weight: 3 },
      { point: '建立高斯噪声假设下的似然函数', weight: 3 },
      { point: '推导出对数似然等价于 MSE', weight: 3 },
      { point: '给出正确结论', weight: 1 }
    ]
  },
  {
    id: 'th-012', category: 'theory', difficulty: 'senior', topic: 'cv-generative', timeLimit: 150,
    question: '解释扩散模型（Diffusion Model）的核心原理：前向过程和反向过程分别做了什么？',
    hints: ['前向过程是加噪声', '反向过程学习去噪', 'DDPM 的训练目标是什么'],
    modelAnswer: '扩散模型通过逐步加噪和逐步去噪两个过程来学习数据分布。\n\n前向过程（加噪）：给数据 x₀ 逐步添加高斯噪声，经过 T 步后 xₜ 接近纯高斯噪声 N(0, I)。每步的条件分布：q(xₜ|xₜ₋₁) = N(xₜ; √(1-βₜ)xₜ₋₁, βₜI)，可以推导出 xₜ 直接从 x₀ 采样的公式（不必逐步计算）。\n\n反向过程（去噪）：训练神经网络 εθ（通常是 U-Net），输入含噪图像 xₜ 和时间步 t，预测加入的噪声 ε。训练目标：最小化预测噪声与真实噪声的 MSE：L = ||ε - εθ(xₜ, t)||²\n\n生成时：从 xₜ ~ N(0, I) 出发，用训练好的网络逐步预测并去除噪声，T 步后得到真实分布的样本。Stable Diffusion 在 VAE 压缩的潜在空间中运行扩散过程，大幅降低计算成本。',
    rubric: [
      { point: '解释前向过程逐步加噪', weight: 2 },
      { point: '说明 T 步后收敛到高斯噪声', weight: 2 },
      { point: '解释反向过程用神经网络预测噪声', weight: 3 },
      { point: '描述训练目标（MSE 去噪）', weight: 2 },
      { point: '提到生成时的逐步采样过程', weight: 1 }
    ]
  },
  {
    id: 'th-013', category: 'theory', difficulty: 'mid', topic: 'mlops-serving', timeLimit: 100,
    question: '在生产环境中部署机器学习模型时，如何选择批量推理和实时推理？各自的优缺点是什么？',
    hints: ['时延要求是关键因素', '考虑吞吐量和成本的权衡'],
    modelAnswer: '批量推理（Batch Inference）：积累多个请求统一处理，适合对延迟不敏感的场景。优点：GPU 利用率高、成本低、吞吐量大；缺点：有等待延迟，不适合实时交互。典型场景：推荐系统离线打分、批量内容审核、定时报告生成。\n\n实时推理（Online Inference）：每次请求立即响应。优点：低延迟、用户体验好；缺点：GPU 利用率低（单请求难以充分利用 GPU 并行）、成本高、需要自动扩缩容。典型场景：搜索排序、对话 AI、实时风控。\n\n选择标准：① 延迟 SLA（<100ms → 实时）；② 请求频率（低频 → 批量更经济）；③ 业务场景（离线分析 → 批量）。混合策略：动态 batching（实时收集短时间窗口内的请求合批），兼顾延迟和吞吐。',
    rubric: [
      { point: '描述批量推理的特点和适用场景', weight: 3 },
      { point: '描述实时推理的特点和适用场景', weight: 3 },
      { point: '提出选择标准（延迟 SLA、成本、频率）', weight: 2 },
      { point: '提到动态 batching 等混合策略', weight: 2 }
    ]
  },
  {
    id: 'th-014', category: 'theory', difficulty: 'junior', topic: 'dl-cnn', timeLimit: 90,
    question: '解释 ResNet 残差连接的作用，为什么残差网络可以训练很深的网络（如 ResNet-152）？',
    hints: ['没有残差连接时深层网络会遇到什么问题', '梯度如何通过跳跃连接传播', '恒等映射的意义'],
    modelAnswer: 'ResNet 在每个残差块中引入跳跃连接：H(x) = F(x) + x，让网络学习残差 F(x) = H(x) - x 而非直接学目标 H(x)。\n\n解决的问题：\n1. 梯度消失：反向传播时梯度可以直接通过恒等连接流向浅层，不必经过多层非线性变换，避免指数衰减。\n2. 退化问题（Degradation）：深层网络即使没有过拟合，训练误差也可能高于浅层网络（优化困难）。残差连接的恒等映射使深层等价于浅层（F(x)≈0 即学到恒等映射），至少不会更差。\n\n结果：ResNet 让 100+ 层的网络稳定训练成为可能，在 ImageNet 上大幅超越之前的浅层网络，残差连接思想此后被广泛借鉴（DenseNet、Transformer）。',
    rubric: [
      { point: '描述残差连接的数学形式 H(x) = F(x) + x', weight: 2 },
      { point: '解释解决梯度消失的原理', weight: 3 },
      { point: '解释解决退化问题的原理（恒等映射下界）', weight: 3 },
      { point: '说明实际效果和影响', weight: 2 }
    ]
  },
  {
    id: 'th-015', category: 'theory', difficulty: 'mid', topic: 'mlops-monitoring', timeLimit: 100,
    question: '什么是数据漂移（Data Drift）和概念漂移（Concept Drift）？如何在生产环境中监控和应对？',
    hints: ['数据分布变化 vs 标签关系变化', '如何量化检测漂移', '触发再训练的策略'],
    modelAnswer: '数据漂移：输入数据的分布 P(X) 随时间变化，例如用户行为模式改变、新的数据来源接入。特征的统计量（均值、分位数、分布形状）发生变化。\n\n概念漂移：输入到输出的映射关系 P(Y|X) 变化，即使输入分布不变，正确标签也变了。例如：垃圾邮件的特征随时间演变，旧模型无法识别新型垃圾邮件。\n\n监控方法：\n- 数据漂移检测：PSI（Population Stability Index）、KS 检验、KL 散度监控特征分布\n- 模型性能监控：若有真实标签，直接监控 Accuracy/AUC 下降\n- 预测分布监控：输出分数分布变化可作为早期信号\n\n应对策略：\n- 自动触发再训练 Pipeline\n- Canary 部署：小流量测试新模型\n- 滑动窗口更新：持续用近期数据微调',
    rubric: [
      { point: '正确区分数据漂移（P(X) 变化）和概念漂移（P(Y|X) 变化）', weight: 3 },
      { point: '给出具体的漂移检测方法（PSI / KS 检验等）', weight: 3 },
      { point: '提出模型性能监控方案', weight: 2 },
      { point: '描述应对/再训练策略', weight: 2 }
    ]
  },

  // ---- 编程题 ----
  {
    id: 'code-001', category: 'coding', difficulty: 'junior', topic: 'ml-supervised', timeLimit: 180,
    question: '实现一个简单的线性回归，使用梯度下降优化参数（不使用 sklearn）。要求实现 fit() 和 predict() 方法。',
    codeTemplate: `import numpy as np

class LinearRegression:
    def __init__(self, lr=0.01, epochs=1000):
        self.lr = lr
        self.epochs = epochs
        self.w = None
        self.b = None

    def fit(self, X, y):
        # TODO: 初始化参数，执行梯度下降
        pass

    def predict(self, X):
        # TODO: 返回预测值
        pass

# 测试
np.random.seed(42)
X = np.random.randn(100, 1)
y = 2 * X.squeeze() + 1 + 0.1 * np.random.randn(100)
model = LinearRegression(lr=0.1, epochs=500)
model.fit(X, y)
print(f"w={model.w:.3f}, b={model.b:.3f}")  # 期望接近 w=2, b=1`,
    hints: ['梯度：∂L/∂w = -2/n * Xᵀ(y - ŷ)，∂L/∂b = -2/n * Σ(y - ŷ)', 'ŷ = Xw + b', '注意 X 的 shape 是 (n, 1)'],
    modelAnswer: `def fit(self, X, y):
    n = len(y)
    self.w = 0.0
    self.b = 0.0
    for _ in range(self.epochs):
        y_pred = X.squeeze() * self.w + self.b
        dw = -2/n * np.dot(X.squeeze(), (y - y_pred))
        db = -2/n * np.sum(y - y_pred)
        self.w -= self.lr * dw
        self.b -= self.lr * db

def predict(self, X):
    return X.squeeze() * self.w + self.b`,
    rubric: [
      { point: '正确初始化 w 和 b', weight: 1 },
      { point: '正确计算前向传播 y_pred = Xw + b', weight: 2 },
      { point: '正确推导并计算 w 的梯度', weight: 3 },
      { point: '正确推导并计算 b 的梯度', weight: 2 },
      { point: '正确更新参数', weight: 1 },
      { point: 'predict 方法正确实现', weight: 1 }
    ]
  },
  {
    id: 'code-002', category: 'coding', difficulty: 'mid', topic: 'ml-unsupervised', timeLimit: 200,
    question: '实现 K-Means 聚类算法（不使用 sklearn），包括随机初始化中心点、分配簇、更新中心点的完整流程。',
    codeTemplate: `import numpy as np

def kmeans(X, k, max_iter=100, random_state=42):
    """
    X: (n_samples, n_features)
    k: 聚类数
    返回: labels (n_samples,), centers (k, n_features)
    """
    np.random.seed(random_state)
    # TODO: 实现 K-Means
    pass

# 测试
from sklearn.datasets import make_blobs
X, y_true = make_blobs(n_samples=300, centers=3, random_state=42)
labels, centers = kmeans(X, k=3)
print(f"Cluster sizes: {np.bincount(labels)}")`,
    hints: ['随机选 k 个样本作为初始中心', '分配：每个样本归属欧氏距离最近的中心', '更新：新中心 = 该簇所有样本的均值', '迭代直到中心不再变化'],
    modelAnswer: `def kmeans(X, k, max_iter=100, random_state=42):
    np.random.seed(random_state)
    n = X.shape[0]
    # 随机初始化中心点
    idx = np.random.choice(n, k, replace=False)
    centers = X[idx].copy()
    labels = np.zeros(n, dtype=int)

    for _ in range(max_iter):
        # 分配步骤
        dists = np.linalg.norm(X[:, None] - centers[None, :], axis=2)
        new_labels = np.argmin(dists, axis=1)

        # 检查收敛
        if np.all(new_labels == labels):
            break
        labels = new_labels

        # 更新中心点
        for j in range(k):
            mask = labels == j
            if mask.sum() > 0:
                centers[j] = X[mask].mean(axis=0)

    return labels, centers`,
    rubric: [
      { point: '随机初始化 k 个中心点', weight: 2 },
      { point: '正确计算每个样本到各中心的距离', weight: 2 },
      { point: '正确分配样本到最近中心', weight: 2 },
      { point: '正确更新中心为均值', weight: 2 },
      { point: '实现收敛检测（标签不变则停止）', weight: 2 }
    ]
  },
  {
    id: 'code-003', category: 'coding', difficulty: 'mid', topic: 'dl-basics', timeLimit: 180,
    question: '用 NumPy 实现一个两层神经网络的前向传播和反向传播（sigmoid 激活），完成二分类任务。',
    codeTemplate: `import numpy as np

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

def sigmoid_deriv(x):
    s = sigmoid(x)
    return s * (1 - s)

class TwoLayerNN:
    def __init__(self, input_dim, hidden_dim, output_dim, lr=0.01):
        # He 初始化
        self.W1 = np.random.randn(input_dim, hidden_dim) * np.sqrt(2/input_dim)
        self.b1 = np.zeros((1, hidden_dim))
        self.W2 = np.random.randn(hidden_dim, output_dim) * np.sqrt(2/hidden_dim)
        self.b2 = np.zeros((1, output_dim))
        self.lr = lr

    def forward(self, X):
        # TODO: 返回预测值，并缓存中间变量
        pass

    def backward(self, X, y, y_pred):
        # TODO: 计算梯度并更新参数
        pass`,
    hints: ['前向：z1 = XW1 + b1, a1 = sigmoid(z1), z2 = a1W2 + b2, y_pred = sigmoid(z2)', 'BCE 损失梯度：dL/dy_pred = -(y/y_pred - (1-y)/(1-y_pred))', '链式法则逐层反传'],
    modelAnswer: `def forward(self, X):
    self.z1 = X @ self.W1 + self.b1
    self.a1 = sigmoid(self.z1)
    self.z2 = self.a1 @ self.W2 + self.b2
    y_pred = sigmoid(self.z2)
    return y_pred

def backward(self, X, y, y_pred):
    n = X.shape[0]
    dL_dy = -(y / (y_pred + 1e-8) - (1-y) / (1-y_pred + 1e-8))
    dL_dz2 = dL_dy * sigmoid_deriv(self.z2)
    dW2 = self.a1.T @ dL_dz2 / n
    db2 = dL_dz2.mean(axis=0, keepdims=True)
    dL_da1 = dL_dz2 @ self.W2.T
    dL_dz1 = dL_da1 * sigmoid_deriv(self.z1)
    dW1 = X.T @ dL_dz1 / n
    db1 = dL_dz1.mean(axis=0, keepdims=True)
    self.W2 -= self.lr * dW2
    self.b2 -= self.lr * db2
    self.W1 -= self.lr * dW1
    self.b1 -= self.lr * db1`,
    rubric: [
      { point: '前向传播两层计算正确', weight: 3 },
      { point: '输出层梯度推导正确', weight: 2 },
      { point: '隐藏层反传（链式法则）正确', weight: 3 },
      { point: '参数更新正确（梯度下降）', weight: 2 }
    ]
  },
  {
    id: 'code-004', category: 'coding', difficulty: 'mid', topic: 'ml-model-selection', timeLimit: 150,
    question: '实现计算混淆矩阵及 Precision、Recall、F1-Score 的函数（不使用 sklearn）。',
    codeTemplate: `import numpy as np

def confusion_matrix(y_true, y_pred):
    """返回 2x2 混淆矩阵 [[TN, FP], [FN, TP]]"""
    # TODO
    pass

def precision_recall_f1(y_true, y_pred):
    """返回 (precision, recall, f1) 字典"""
    # TODO
    pass

# 测试
y_true = np.array([1,0,1,1,0,1,0,0,1,1])
y_pred = np.array([1,0,1,0,0,1,1,0,1,1])
print(confusion_matrix(y_true, y_pred))
print(precision_recall_f1(y_true, y_pred))`,
    hints: ['TP: y_true=1 且 y_pred=1', 'Precision = TP / (TP + FP)', 'Recall = TP / (TP + FN)', 'F1 = 2 * P * R / (P + R)'],
    modelAnswer: `def confusion_matrix(y_true, y_pred):
    TP = np.sum((y_true == 1) & (y_pred == 1))
    TN = np.sum((y_true == 0) & (y_pred == 0))
    FP = np.sum((y_true == 0) & (y_pred == 1))
    FN = np.sum((y_true == 1) & (y_pred == 0))
    return np.array([[TN, FP], [FN, TP]])

def precision_recall_f1(y_true, y_pred):
    cm = confusion_matrix(y_true, y_pred)
    TN, FP, FN, TP = cm[0,0], cm[0,1], cm[1,0], cm[1,1]
    precision = TP / (TP + FP) if (TP + FP) > 0 else 0
    recall = TP / (TP + FN) if (TP + FN) > 0 else 0
    f1 = 2 * precision * recall / (precision + recall) if (precision + recall) > 0 else 0
    return {'precision': precision, 'recall': recall, 'f1': f1}`,
    rubric: [
      { point: '正确计算 TP/TN/FP/FN', weight: 3 },
      { point: '正确实现混淆矩阵', weight: 2 },
      { point: '正确计算 Precision 和 Recall', weight: 3 },
      { point: '正确计算 F1-Score', weight: 1 },
      { point: '处理除零边界情况', weight: 1 }
    ]
  },
  {
    id: 'code-005', category: 'coding', difficulty: 'senior', topic: 'dl-transformer', timeLimit: 240,
    question: '用 NumPy 实现 Scaled Dot-Product Attention 和 Multi-Head Attention 的前向传播。',
    codeTemplate: `import numpy as np

def scaled_dot_product_attention(Q, K, V, mask=None):
    """
    Q, K, V: (batch, seq_len, d_k)
    返回: (batch, seq_len, d_k)
    """
    # TODO
    pass

def multi_head_attention(X, W_Q, W_K, W_V, W_O, num_heads):
    """
    X: (batch, seq_len, d_model)
    W_Q/K/V: (d_model, d_model)  W_O: (d_model, d_model)
    """
    # TODO: 分头 → 各头 attention → 拼接 → 投影
    pass`,
    hints: ['Attention(Q,K,V) = softmax(QKᵀ/√d_k) · V', '先将 d_model 分成 num_heads 个 d_k=d_model//num_heads', '各头独立计算 attention，最后 concatenate'],
    modelAnswer: `def scaled_dot_product_attention(Q, K, V, mask=None):
    d_k = Q.shape[-1]
    scores = Q @ K.transpose(0, 2, 1) / np.sqrt(d_k)
    if mask is not None:
        scores = np.where(mask == 0, -1e9, scores)
    weights = np.exp(scores - scores.max(-1, keepdims=True))
    weights /= weights.sum(-1, keepdims=True)
    return weights @ V

def multi_head_attention(X, W_Q, W_K, W_V, W_O, num_heads):
    batch, seq_len, d_model = X.shape
    d_k = d_model // num_heads
    Q = X @ W_Q; K = X @ W_K; V = X @ W_V
    def split_heads(M):
        M = M.reshape(batch, seq_len, num_heads, d_k)
        return M.transpose(0, 2, 1, 3).reshape(batch * num_heads, seq_len, d_k)
    Q_h = split_heads(Q); K_h = split_heads(K); V_h = split_heads(V)
    attn_out = scaled_dot_product_attention(Q_h, K_h, V_h)
    attn_out = attn_out.reshape(batch, num_heads, seq_len, d_k)
    attn_out = attn_out.transpose(0, 2, 1, 3).reshape(batch, seq_len, d_model)
    return attn_out @ W_O`,
    rubric: [
      { point: '正确实现缩放点积：QKᵀ/√d_k', weight: 2 },
      { point: '正确实现数值稳定的 Softmax', weight: 2 },
      { point: '正确完成 Attention 加权求和', weight: 2 },
      { point: '正确分头（reshape + transpose）', weight: 2 },
      { point: '正确拼接多头结果并投影', weight: 2 }
    ]
  },
  {
    id: 'code-006', category: 'coding', difficulty: 'junior', topic: 'ml-feature-engineering', timeLimit: 150,
    question: '实现一个 StandardScaler（标准化）和 MinMaxScaler（归一化），包含 fit()、transform()、fit_transform() 方法。',
    codeTemplate: `import numpy as np

class StandardScaler:
    """Z-score 标准化: (x - mean) / std"""
    def fit(self, X): pass
    def transform(self, X): pass
    def fit_transform(self, X): return self.fit(X).transform(X)

class MinMaxScaler:
    """Min-Max 归一化: (x - min) / (max - min)"""
    def __init__(self, feature_range=(0, 1)):
        self.range = feature_range
    def fit(self, X): pass
    def transform(self, X): pass
    def fit_transform(self, X): return self.fit(X).transform(X)`,
    hints: ['在 fit 中保存统计量（mean/std 或 min/max）', '注意 std=0 的情况（防止除零）', 'transform 使用 fit 时保存的统计量'],
    modelAnswer: `class StandardScaler:
    def fit(self, X):
        self.mean_ = X.mean(axis=0)
        self.std_ = X.std(axis=0)
        self.std_[self.std_ == 0] = 1
        return self
    def transform(self, X):
        return (X - self.mean_) / self.std_
    def fit_transform(self, X):
        return self.fit(X).transform(X)

class MinMaxScaler:
    def __init__(self, feature_range=(0, 1)):
        self.range = feature_range
    def fit(self, X):
        self.min_ = X.min(axis=0)
        self.max_ = X.max(axis=0)
        return self
    def transform(self, X):
        X_std = (X - self.min_) / (self.max_ - self.min_ + 1e-8)
        return X_std * (self.range[1] - self.range[0]) + self.range[0]
    def fit_transform(self, X):
        return self.fit(X).transform(X)`,
    rubric: [
      { point: 'fit 正确计算并保存统计量', weight: 3 },
      { point: 'transform 使用保存的统计量（而非重新计算）', weight: 3 },
      { point: '处理 std=0 或 max=min 的边界情况', weight: 2 },
      { point: 'MinMaxScaler 支持自定义 feature_range', weight: 2 }
    ]
  },

  // ---- 系统设计题 ----
  {
    id: 'sys-001', category: 'system-design', difficulty: 'mid', topic: 'mlops-serving', timeLimit: 300,
    question: '设计一个大规模推荐系统（如电商商品推荐），要求支持每日数亿次请求，描述整体架构和关键组件。',
    hints: ['召回 → 排序两阶段架构', '如何实现实时个性化', '向量数据库的角色'],
    modelAnswer: '推荐系统通常采用召回-粗排-精排的多阶段架构：\n\n1. 召回层（Retrieval）：从全量商品（亿级）快速找出候选集（千级）。方法：协同过滤（User CF/Item CF）、向量召回（用户/商品 Embedding 存入 Faiss/Milvus，ANN 搜索）、规则召回（热门商品、新品）。\n\n2. 粗排（Pre-Ranking）：用轻量模型（如 DNN）对千级候选进行初步排序→百级。\n\n3. 精排（Ranking）：用复杂模型（如 DeepFM / DIN）对百级候选精细排序，特征包含用户行为序列、商品属性、上下文。\n\n4. 重排（Re-Ranking）：多样性保证、去重、业务规则注入。\n\n关键组件：Feature Store（实时/近实时特征）、A/B 测试框架、模型服务（TorchServe）、日志收集（训练样本）、定时再训练 Pipeline。\n\n延迟目标：整体链路 < 100ms，向量检索 < 10ms。',
    rubric: [
      { point: '描述多阶段架构（召回 → 排序）', weight: 3 },
      { point: '解释向量召回和向量数据库的作用', weight: 2 },
      { point: '区分粗排和精排的模型复杂度差异', weight: 2 },
      { point: '提到 Feature Store 解决训练-服务一致性', weight: 2 },
      { point: '讨论延迟目标和系统可扩展性', weight: 1 }
    ]
  },
  {
    id: 'sys-002', category: 'system-design', difficulty: 'senior', topic: 'mlops-pipeline', timeLimit: 300,
    question: '设计一个 ML 训练平台，支持多用户提交分布式训练任务，管理 GPU 资源，追踪实验结果。描述核心架构。',
    hints: ['Kubernetes 管理 GPU 资源', '任务调度策略', '实验数据存储和查询'],
    modelAnswer: '核心组件：\n\n1. 任务提交层：用户通过 Web UI / CLI / Python SDK 提交训练 Job，描述资源需求（GPU 数量/类型）、Docker 镜像、代码路径、超参数。\n\n2. 调度层：基于 Kubernetes + GPU Operator，使用优先级队列调度 Job，支持 Gang Scheduling（分布式训练要求全部 Pod 同时启动）。多租户资源配额管理。\n\n3. 分布式训练：支持 PyTorch DDP（DataParallel）/DeepSpeed/FSDP，通过环境变量注入 MASTER_ADDR、WORLD_SIZE 等分布式配置。\n\n4. 实验追踪：每个 Job 自动注入 MLflow/W&B SDK，记录超参数、Metrics、Artifacts 到中心化存储（对象存储 + 元数据数据库）。\n\n5. 监控：Prometheus + Grafana 监控 GPU 利用率、显存、网络带宽；训练曲线实时可视化。\n\n6. 存储：共享文件系统（NFS/JuiceFS）挂载数据集；模型 Checkpoint 存对象存储（S3）。',
    rubric: [
      { point: '描述用户提交接口设计', weight: 1 },
      { point: '描述 Kubernetes GPU 资源管理和调度', weight: 3 },
      { point: '解释分布式训练支持（DDP/DeepSpeed）', weight: 2 },
      { point: '描述实验追踪和元数据管理', weight: 2 },
      { point: '提到监控和存储方案', weight: 2 }
    ]
  },
  {
    id: 'sys-003', category: 'system-design', difficulty: 'mid', topic: 'nlp-bert-gpt', timeLimit: 300,
    question: '设计一个基于 LLM 的智能客服系统，支持多轮对话和知识库检索，描述 RAG 架构和关键技术选型。',
    hints: ['RAG = Retrieval-Augmented Generation', '如何建立知识库向量索引', '如何管理多轮对话上下文'],
    modelAnswer: 'RAG 智能客服架构：\n\n1. 知识库构建：将产品文档/FAQ 分块（chunk_size=512 token，overlap=50），用 Embedding 模型（如 text-embedding-3-small）向量化，存入向量数据库（Chroma/Pinecone/Weaviate）。\n\n2. 检索增强生成流程：用户问题 → Embedding → 向量相似度检索 top-k 相关文档片段 → 将检索结果 + 对话历史拼入 Prompt → LLM 生成回答。\n\n3. 多轮对话管理：维护 Session 级别的对话历史，滑动窗口保留最近 N 轮，超出上下文窗口时用摘要压缩。\n\n4. 意图识别：先判断是否为 FAQ 类（直接检索）、情绪投诉类（转人工）、操作指引类（生成步骤）。\n\n5. 工程考虑：流式输出（Streaming）提升体验；Guardrails 防注入/有害输出；日志收集用于持续微调；A/B 测试不同 Prompt 模板。\n\n模型选型：检索模型用双塔结构 BGE/E5；生成用 GPT-4/Claude 或内部 Fine-tuned 模型。',
    rubric: [
      { point: '描述知识库构建流程（分块→向量化→存储）', weight: 3 },
      { point: '描述 RAG 检索增强生成的完整流程', weight: 3 },
      { point: '解释多轮对话历史管理方案', weight: 2 },
      { point: '讨论工程可靠性（Guardrails / 流式输出）', weight: 2 }
    ]
  }
];

// ======================== DEMO CONFIGS ========================
const DEMO_CONFIGS = [
  {
    id: 'gradient-descent',
    icon: '⛰️',
    title: '梯度下降可视化',
    desc: '直观观察 SGD、Adam、RMSProp 在损失曲面上的下降轨迹，感受学习率对收敛的影响',
    tag: '优化算法'
  },
  {
    id: 'neural-network',
    icon: '🧠',
    title: '神经网络前向传播',
    desc: '可视化神经元激活值如何从输入层逐层传播，支持调节网络结构和激活函数',
    tag: '深度学习'
  },
  {
    id: 'kmeans',
    icon: '🔮',
    title: 'K-Means 聚类',
    desc: '实时观察 K-Means 聚类的迭代过程，理解质心更新和簇分配的动态变化',
    tag: '无监督学习'
  },
  {
    id: 'attention',
    icon: '👁️',
    title: 'Attention 热力图',
    desc: '输入句子，可视化 Self-Attention 的注意力权重分布，理解 Transformer 如何建立词间关联',
    tag: 'Transformer'
  }
];
