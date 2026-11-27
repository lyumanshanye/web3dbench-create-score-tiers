# Bloch Sphere Gate-Sequence Playback

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: d118de08-948a-5907-8c62-8d7b21c7cf7e
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/Teddy55Codes/BlochSphere/tree/731a7ce2f33cd7f7ae8de2f732348195e15673cc

## 题面

I'd like a small Bloch-sphere playground for teaching qubits. Picture a unit sphere with +Y up, the three great circles, the six labelled poles (|0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, |−i⟩), and a red arrow for the qubit state that starts pointing straight up at |0⟩.

Instead of clicking gates one at a time, I want to type a short ordered list of gates into a text box — names like H, T, X, Y, Z, S and Y^¼ — and have it play that list back as a smooth animation, with the arrow gliding from state to state instead of snapping. Use the standard gate matrices, so H on |0⟩ should swing the arrow over to +X and a following T should carry it up towards +Y. I should be able to pause, step one gate at a time, and reset back to the beginning of the list.

Show the live α, β, θ and φ readout as it moves, and expose a window.log_state() hook that returns the current Bloch vector as [x, y, z] — I'll call it right if each component is within 0.02 of the exact value. Everything local, no network calls, and the same gate list must always land on the same final state.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a red arrow for the qubit state that starts pointing straight up at |0⟩",
    "action": "Load the page, wait for the first rendered frame, and call window.log_state().",
    "expected": "Returns [0, 1, 0] within tolerance, and the red state arrow is aligned with the +Y pole labelled |0⟩.",
    "observation": "transforms",
    "tolerance": "±0.02 per component",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "so H on |0⟩ should swing the arrow over to +X",
    "action": "Type H into the gate-list text box, press play, wait for playback to finish, then call window.log_state(); also sample the arrow direction across several frames during playback.",
    "expected": "Returns [1, 0, 0] within tolerance, and the arrow direction changes across multiple intermediate orientations rather than in a single jump.",
    "observation": "animation",
    "tolerance": "±0.02 per component; smoothness judged qualitatively from observed intermediate orientations",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "a following T should carry it up towards +Y",
    "action": "Set the gate list to H then T, play to completion, and call window.log_state().",
    "expected": "Returns approximately [0.7071, 0.7071, 0]: x and y both near 0.7071 and z near 0.",
    "observation": "animation",
    "tolerance": "±0.02 per component",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "I should be able to pause, step one gate at a time, and reset back to the beginning of the list",
    "action": "With the list H, T: press play, press pause mid-animation and sample log_state() twice 0.5 s apart; then press reset, press step once, and sample log_state().",
    "expected": "The two paused samples are identical; one step from the reset state yields [1, 0, 0]; reset alone returns [0, 1, 0].",
    "observation": "ui_state",
    "tolerance": "paused samples identical to 1e-9; step and reset ±0.02 per component",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Everything local, no network calls, and the same gate list must always land on the same final state",
    "action": "Record network requests during load and playback, then play the list H, T twice from reset and compare the two final log_state() results.",
    "expected": "No requests to external origins after the initial local page load, and both replays end at the same Bloch vector.",
    "observation": "runtime",
    "tolerance": "final vectors identical to 1e-9",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
