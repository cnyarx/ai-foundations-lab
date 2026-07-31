# AI Foundations Lab

一个面向初中生和 AI 初学者的纯静态互动科普网站，通过生活化比喻、双语术语、图形和动画讲解现代 AI 应用开发中的 27 项基础能力。

![AI Foundations Lab 首页预览](docs/hero.webp)

## 功能

- 6 个主题章节、27 个基础能力
- 中英文术语对照
- 交互式算法演示
- 带权最短路径、约束满足、动态规划、贝叶斯推断、状态机等可视化实验
- 覆盖全部知识点的 27 题题库
- 每轮随机抽取 8 道不重复题目
- 即时反馈、最终得分和错题解析
- 桌面端与移动端响应式布局
- 支持 `prefers-reduced-motion`
- 无构建步骤、无外部 CDN、无运行时依赖

## 本地运行

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

打开：`http://127.0.0.1:8765/index.html`

也可以直接用浏览器打开 `index.html`。

## 页面

- `index.html`：首页和章节地图
- `decision.html`：判断与选择
- `structure.html`：结构化与匹配
- `solve.html`：搜索与求解
- `uncertainty.html`：不确定性处理
- `relations.html`：关系、数据与学习
- `reliability.html`：协作与可靠性
- `quiz.html`：随机知识测验

## 技术实现

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas 粒子背景
- SVG 算法图
- Chrome DevTools Protocol 自动验证

## 验证

检查 JavaScript 语法：

```bash
node --check app.js
node --check verify-browser.mjs
```

`verify-browser.mjs` 会连接本地 Chrome DevTools Protocol 实例，对页面加载、交互、桌面/移动端布局和题库覆盖进行验证。详细维护信息参见 `HANDOFF_AI_FOUNDATIONS_LAB.md`。
