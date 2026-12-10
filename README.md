# 茉温 Mowen

> 🌐 在线游玩：https://wxuennn.github.io/Mowen-APP/ （用 Google 账号登录，小家会自动保存）


给情侣的手机端经营小游戏：一起种田、装修小家、逛游乐园、玩 37 个小游戏、记账、写信、存照片。
水彩风格，竖屏手机，两个人各用一部手机实时同步。

<p>
<img src="docs/img/map.jpg" width="190"> <img src="docs/img/anniversary.jpg" width="190"> <img src="docs/img/home.jpg" width="190">
</p>
<p>
<img src="docs/img/game-scratch.jpg" width="140"> <img src="docs/img/game-bubble.jpg" width="140"> <img src="docs/img/game-hop.jpg" width="140"> <img src="docs/img/game-fishing.jpg" width="140"> <img src="docs/img/weekly.jpg" width="140">
</p>

线上版本：<https://claude.ai/artifact/24Y9dPvfcNG3rCyKsyxQeY>（需登录 Claude）

## 文档

| 文档 | 内容 |
|---|---|
| [玩法指南](docs/HOW-TO-PLAY.md) | 怎么开始、怎么种田、怎么和 TA 一起玩 |
| [游戏图鉴](docs/GAMES.md) | 全部小游戏、打工和商店清单 |
| [开发指南](docs/DEVELOPMENT.md) | 代码结构、数据模型、怎么加游戏、提交规范 |
| [路线图](docs/ROADMAP.md) | 正式版计划（端到端加密、独立托管） |
| [更新记录](CHANGELOG.md) | 每个版本改了什么 |

## 功能一览

- 🌱 **种田**：11 种作物，浇水、升级解锁、离线也继续生长
- 🏠 **小家**：现代简约暖木风，家具摆放，墙纸地板
- 🎡 **游乐园和商店**：27 家店，打工赚钱、消费、抽奖
- 🎮 **37 个小游戏**：单人 + 双人，最高分、星级、对方实时可见
- 💞 **情侣互动**：抱抱亲亲（需对方同意）、想你、表情、对方位置和状态
- 📱 **我们的手机**：记账本、信箱（时间胶囊）、每日一问、纪念日倒数、相册、每周回顾、心愿清单
- 🐾 **宠物**、**天空和天气**、**小地图**、**画面大小可调**

## 本地测试

```bash
npm i playwright && npx playwright install chromium
node tests/smoke-games.js
```

详见 [开发指南](docs/DEVELOPMENT.md)。

## 提交规范

提交信息用英文，格式 `type(scope): summary`，例如 `fix(games): prevent HUD pills from overlapping`。每次更新同时更新 [CHANGELOG](CHANGELOG.md)。

## 已知限制

账本、信件、相册暂未端到端加密；天气为随机生成。

## 发布新版本时
每次更新请同时把 `index.html` 里的 `APPV` 和 `version.json` 的 `v` 改成同一个更大的数字。还没更新的用户会看到「有新版本，请更新」的提醒。
