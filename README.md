# 茉温 Mowen

给情侣的手机端经营小游戏：一起种田、装修小家、逛商店、玩小游戏、记账、写信。
单文件网页应用（`index.html`），运行在 Claude Artifact 上，使用 `db` / `room` / `user` / `downloads` 能力实现双人同步。

线上版本：https://claude.ai/artifact/24Y9dPvfcNG3rCyKsyxQeY （需登录 Claude）

## 目录
| 路径 | 说明 |
|---|---|
| `index.html` | 游戏本体（HTML + CSS + JS，Canvas 2D） |
| `tests/` | 浏览器自动化测试（Playwright）与本地 Claude 运行时模拟 |
| `docs/` | 设计与路线说明 |
| `CHANGELOG.md` | 每次更新记录 |

## 本地测试
```bash
npm i playwright
node tests/smoke-games.js     # 逐个启动全部小游戏并检查报错
node tests/flow-logic.js      # 种田/收菜/打工/互动请求
node tests/flow-touch.js      # 真实触摸：点田地、点门进屋
node tests/screenshots-ui.js  # 各界面截图（输出到 /tmp）
```
`tests/mock-claude-runtime.js` 在内存里模拟 `claude.use("user"|"db"|"room"|"downloads")`，无需联网。

## 更新流程（每次改动）
1. 修改 `index.html`，跑上面的测试。
2. 发布到 Artifact。
3. 在 `CHANGELOG.md` 记一条，然后提交并推送。提交信息一律用英文，格式 `type(scope): summary`（祈使句、小写开头、不加句号），type 为 `feat` / `fix` / `style` / `refactor` / `docs` / `test` / `chore`。
   例：`fix(games): prevent HUD pills from overlapping on narrow screens`

## 已知限制
- 账本和信件在当前版本不是端到端加密的。
- 天气为随机生成，不是真实天气。
