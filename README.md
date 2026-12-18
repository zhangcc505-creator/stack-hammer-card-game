# 叠个锤子 Stack Hammer — 叠叠牌堆

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/zhangcc505-creator/stack-hammer-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/zhangcc505-creator/stack-hammer-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

卡牌版俄罗斯方块：手牌不是打出去，而是往桌上「叠」出效果。

## 玩法

- 每回合抽 3 张牌，桌上有 3 个共用牌堆槽位，选一张叠到任意槽位顶部。
- 相同点数叠在一起合成升级：3+3→4，J+J→Q，K+K→**王**；合成可连锁。
- 王清掉整个槽位并给对手造成伤害。双方各 5 点血，先归零者输，无倒计时。
- 花色效果：♠ 清槽时额外伤害；♥ 清槽回血（等于叠的牌数量，上限 5 血）；♦ 产金币（刷新手牌 3 金币、买牌 2 金币）；♣ 抽牌并交换槽位打乱布局。
- A 是万能锤，可与任意点数合成。双方共用桌面，可以盖掉对方准备合成的牌。
- 12 位 AI 对手爬塔，越往后越会合成、越会盖你的牌。

## 操作

鼠标点手牌 → 点槽位；键盘 1-6 选牌、Q/W/E 放槽、Enter 结束回合、M 静音。

## 运行

直接用桌面 Chrome 打开 `game/index.html` 即可，零网络请求、单文件。

为 make.fun 卡牌游戏悬赏（best-card-game-20261218-0000）制作。MIT 许可证。
