# 开发指南

## 项目是什么

整个游戏是一个单文件网页 `index.html`（HTML + CSS + JS，Canvas 2D 绘制），运行在 Claude Artifact 里。联机靠 Artifact 提供的运行时能力，不需要自己的服务器：

| 能力 | 用途 |
|---|---|
| `user` | 取得当前账号 id |
| `db` | 共享数据库，保存农田、金币、账本、信件、相册等 |
| `room` | 实时在线状态（位置、在玩什么），只做 presence |
| `downloads` | 导出账本 CSV |

## 目录

```
index.html        游戏本体
tests/            Playwright 测试 + 本地 Claude 运行时模拟
docs/             文档（玩法指南、游戏图鉴、路线图、本文）
docs/img/         文档截图
CHANGELOG.md      更新记录
```

## index.html 结构

脚本从上到下大致是：

1. **数据**：`CR` 作物、`SH` 商店、`SD` 每家店的绘制和动画、`IT` 家具、`ACT` 互动。
2. **状态**：`S` 共享状态（金币、田、家），`LK` 我的角色，`MY*` 我自己的计数（任务、成就、周统计）。
3. **世界渲染**：`bg` 离屏画布预渲染整张地图；`frame()` 每帧画人物、动画、天空、小地图。
4. **输入**：`cv.onpointer*` 处理点击走路、拖动、双指缩放、小地图拖动。
5. **界面**：`ov()` 弹窗；`hub()` 手机；`ledger() letters() qa() ann() album() weekly() guide()` 等各个应用。
6. **小游戏引擎**：`GAMES` 注册表、`gmStart / gmLoop / gmFinish`、`scn()` 动画场景。
7. **联机**：`enter()` 订阅 `couples/{房间码}`，`onSnap()` 解析，`sendEv / handleEv` 收发互动请求。

### 数据模型（Firestore 风格）

- 文档 `couples/{code}`：每个玩家的字段带后缀 `_{uid}`，避免互相覆盖：`cn_`（金币增量）、`sw_`（亲密值）、`xp_`、`q_`、`dq_`（每日任务）、`ac_`（成就、最高分）、`wk_`（周统计）、`st_`（打卡）、`jb_`（打工）、`ev_`（互动事件信箱）。共用字段：`p0..p11`（田）、`deco`、`inv`、`wall`、`floor`、`players`、`anniv`、`an`、`wl`、`pet`。
- 子集合：`ledger`、`letters`、`qa`、`album`。
- 账号级：`data/users/{uid}/me` 记住自己所在的房间。
- 注意：**快照是冻结对象**，改之前先 `JSON.parse(JSON.stringify(...))` 深拷贝。

## 怎么加一个单人小游戏

1. 在 `index.html` 的小游戏区域注册：

```js
GAMES.mygame = {
  n: "游戏名", e: "🎮", again: 1, st: [20, 60],   // st = 2 星、3 星所需分数
  init(G) {},                                      // G.w G.h 是画布大小
  tap(G, x, y) {},  move(G, x, y) {},  up(G) {},   // 点击 / 拖动 / 抬手（可选）
  step(G, dt) { if (G.t < 0) return; /* G.t<0 是倒数 */ },
  draw(c, w, h, t, G) { /* 画面；用 ghud(c,G,"左","右") 画顶部信息 */ },
  fin(G) { return { title: "🎮 结束", lines: ["得分 " + G.score], coins: G.score, sweet: 0, xp: 2 }; }
};
```

2. 在 `ADD` 对象里把它挂到某个商店：`wheel:[D("游戏名","🎮","mygame","一句话玩法")]`。
3. 结束时调用 `gmFinish(G)`；用 `G.score` 记分，`fxp(G,x,y,色)` 放粒子，`snd("coin")` 提示音。
4. 画 emoji 前不要用带透明度的 `fillStyle`（引擎已兜底，但自己设成不透明更稳）。
5. 避免用这些名字作为 `G` 的自定义字段：`last t w h score pops par ended rnd def id duo`。

## 测试

```bash
npm i playwright && npx playwright install chromium
node tests/smoke-games.js     # 启动全部小游戏，检查页面报错
node tests/flow-logic.js      # 种田 / 打工 / 互动请求
node tests/flow-touch.js      # 真实触摸点田地、点门
node tests/screenshots-ui.js  # 各界面截图
```

`tests/mock-claude-runtime.js` 在内存里模拟 `claude.use("user"|"db"|"room"|"downloads")`。

## 提交规范

提交信息**用英文**，格式 `type(scope): summary`，祈使句、小写开头、不加句号。

| type | 用于 |
|---|---|
| `feat` | 新功能 |
| `fix` | 修复问题 |
| `style` | 只改画面和样式 |
| `refactor` | 重构，不改行为 |
| `docs` | 文档 |
| `test` | 测试 |
| `chore` | 其他杂项 |

例：`feat(album): add shared photo album`、`fix(games): prevent HUD pills from overlapping`。

## 每次更新的流程

1. 改 `index.html`，跑上面的测试。
2. 看一眼真实画面（`tests/screenshots-ui.js` 或手机）。
3. 更新 `CHANGELOG.md`（中文，写给玩家看）。
4. `git commit`（英文信息）并推送。
5. 发布到 Artifact（同一个链接，版本号 +1）。

## 已知限制

- 账本、信件、相册**没有端到端加密**。
- 相册照片压缩成 JPEG 存在数据库文档里，只加载最近 30 张。
- 天气是随机的，不是真实天气。
- 需要登录 Claude 才能打开，没法直接发给不用 Claude 的朋友（需要自己的托管，见 [路线图](ROADMAP.md)）。


## 部署与 Firebase

- 线上版本：GitHub Pages（仓库 Settings → Pages → Branch `main` / root）。每次 `git push origin main` 后约 1 分钟，所有人刷新即得到最新版。
- 运行环境检测：`index.html` 顶部的适配层只在 `github.io / web.app / firebaseapp.com / localhost` 且没有 `window.claude` 时启用；在 Claude 里打开时仍用 Claude 的存储。
- 适配层把 `claude.use("user"|"db"|"room"|"downloads")` 映射到：Google 登录（Firebase Auth）、Firestore、Realtime Database（在线状态，路径 `rooms/{code}/{uid}`）、浏览器下载。
- Firestore 规则：`couples/**` 登录用户可读写（房间码即钥匙）；`data/users/{uid}/**` 仅本人。Realtime Database 规则：`rooms/{code}` 登录可读，`rooms/{code}/{uid}` 仅本人可写。
- Firebase 的 Web 配置（apiKey 等）是公开信息，不是密钥；安全靠上面的规则和授权域名。
- 测试：`NODE_PATH=$(npm root -g) node tests/firebase-shim.js`（用桩模拟 Firebase）。
