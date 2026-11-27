# Seeded, step-controllable replay for the fire simulation

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 4a5ff98d-6bfc-5129-a2be-a776abb6726a
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/neungkl/fire-simulation/tree/52b75e8685694a9cb320be7d827ba2b1b546002f

## 题面

I've been using this fire sim to demo for my graphics class, but every restart gives a different show and I can't reproduce anything. Two things would fix it for me.

First, a Seed box in the GUI (default 1). Every random choice the sim makes — flame size, spawn offset, particle directions, whatever — should come from a generator seeded with that number, so the same seed always replays the same fire. The restart button should re-seed it too.

Second, a Paused checkbox and a Step button. While paused the fire should freeze and nothing should advance on its own. Each Step should push exactly 1000/60 ms through the same update path the animation loop uses, so TimeScale still applies.

Also give me window.log_stat() so I can check from the console: it should return { seed, aliveCount, flames } where flames is up to the first three flames in spawn order as {x,y,z} world positions rounded to 3 decimals.

Please keep the look, the GUI colours, the orbit camera and the restart button working like they do now. You can edit the TypeScript and rebuild, or patch the bundle directly — as long as index.html runs it.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a Seed box in the GUI (default 1)",
    "action": "Load index.html, open the dat.GUI panel, and read the initial value of the Seed widget; also confirm a Paused checkbox and a Step button are present in the panel.",
    "expected": "A numeric Seed control exists with initial value 1, alongside a Paused checkbox and a Step button.",
    "observation": "ui_state",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T02",
    "requirement_quote": "it should return { seed, aliveCount, flames }",
    "action": "Let the simulation run for about 2 seconds, then call window.log_stat() from the page console and inspect the returned value.",
    "expected": "Returns an object with a numeric seed, a numeric aliveCount, and flames as an array of at most 3 entries, each carrying numeric x, y and z rounded to 3 decimals.",
    "observation": "runtime",
    "tolerance": "exact key names; numeric values within 0.001",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "While paused the fire should freeze and nothing should advance on its own.",
    "action": "Tick the Paused checkbox, call window.log_stat(), wait 1000 ms of wall time, then call window.log_stat() again and compare the two snapshots.",
    "expected": "The two snapshots are identical: same aliveCount and same flame positions to 3 decimals, showing the simulation did not advance while paused.",
    "observation": "animation",
    "tolerance": "exact equality of rounded values",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "so the same seed always replays the same fire",
    "action": "Set Seed to 7, press restart, tick Paused, press Step 60 times and record window.log_stat(); reload the page, repeat the identical sequence, and compare the two snapshots.",
    "expected": "Both runs report the same aliveCount and the same flame positions to 3 decimals, and those flames differ from the snapshot taken immediately after restart, confirming stepping actually advanced the simulation.",
    "observation": "animation",
    "tolerance": "positions within 0.001",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Every random choice the sim makes",
    "action": "Run the T04 sequence once with Seed 7 and once with Seed 8, then compare the post-step snapshots.",
    "expected": "The two seeds yield different flame positions (at least one axis differs by more than 0.01) while aliveCount stays in a comparable range, showing randomness is routed through the seeded generator.",
    "observation": "animation",
    "tolerance": "difference greater than 0.01 on at least one axis",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
