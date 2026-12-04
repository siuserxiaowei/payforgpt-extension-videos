# PayForGPT Browser Extension Promo Videos (Remotion 1080p Studio)

Programmatic **1920×1080 @ 30fps (H.264 + AAC)** promo trailers for the 3 PayForGPT Chrome & Microsoft Edge extensions, with neural Mandarin voiceover (`zh-CN-YunxiNeural`), royalty-free ambient pad BGM, spring-physics UI motion, animated cursor interactions, and frame-locked PingFang SC subtitles.

## Videos & Target Repositories

| Composition ID | Output MP4 | Target Extension Repo | Web Tool URL |
| --- | --- | --- | --- |
| `PowMonitorPromo` | `out/pow-monitor-promo-1080p.mp4` | `siuserxiaowei/payforgpt-env-pow-checker` | <https://payforgpt.com/tools/env-check> |
| `CleanCopyPromo` | `out/clean-copy-promo-1080p.mp4` | `siuserxiaowei/payforgpt-ai-clean-copy` | <https://payforgpt.com/tools/chatgpt-markdown> |
| `SubReimbursePromo` | `out/sub-reimburse-promo-1080p.mp4` | `siuserxiaowei/payforgpt-ai-sub-reimburse` | <https://payforgpt.com/tools/ai-plan-selector> |

## Reproduce Locally

```bash
npm install
python3 -m venv .venv && .venv/bin/pip install "edge-tts>=7.0.0"
npm run audio
npm run render:all
```

## Ready-to-Paste YouTube Titles & Descriptions (For Chrome Web Store Promo Video Field)

> Chrome Web Store's **「宣传视频 / Promotional video」** field accepts a **YouTube URL** (`https://www.youtube.com/watch?v=...`). Upload each MP4 to YouTube as **Public** or **Unlisted (不公开列出)** and paste the resulting `watch?v=` URL into the Chrome Web Store dashboard.

### 1. ChatGPT 环境与实时降智自检 — PayForGPT
- **YouTube Title**: `ChatGPT 环境与实时降智自检插件 — 右下角 PoW 绿黄红状态灯 & 出口检测 (Chrome / Edge)`
- **YouTube Description**:
  ```text
  纯浏览器本地运行、零 Cookie 读取的 ChatGPT 环境与实时 PoW 降智自检扩展（支持简/繁/EN 三语）。
  - 在线 6 维环境自检：https://payforgpt.com/tools/env-check
  - 完整 5 题降智探针：https://payforgpt.com/tools/jiangzhi-check
  - 开源仓库：https://github.com/siuserxiaowei/payforgpt-env-pow-checker
  ```

### 2. AI 干净复制 — 一键复制到 Word 与公众号
- **YouTube Title**: `AI 干净复制插件 — ChatGPT / DeepSeek / Claude / Gemini 一键粘贴到 Word 与微信公众号`
- **YouTube Description**:
  ```text
  纯本地零上传！一键去除 AI 回答中的 ** 星号、<think> 思考块与联网引用角标，严密保护代码块与 LaTeX 数学公式，直接粘贴到 Word / WPS / 微信公众号。
  - 在线完整版：https://payforgpt.com/tools/chatgpt-markdown
  - 开源仓库：https://github.com/siuserxiaowei/payforgpt-ai-clean-copy
  ```

### 3. AI 订阅成本与国内报销助手 — PayForGPT
- **YouTube Title**: `AI 订阅成本与国内报销助手 — ChatGPT / Claude / Gemini 回本计算 & 6% 专票 OA 说明单生成`
- **YouTube Description**:
  ```text
  纯本地零上传！30 秒测算 OpenAI / Claude / Gemini 包月与 API 回本临界点，内置国内数电普票 0 加点与 6% 增值税专票抵扣实算，一键生成钉钉/飞书/泛微 OA 报销说明单。
  - 在线选型与回本计算：https://payforgpt.com/tools/ai-plan-selector
  - 企业批量采购（6% 专票）：https://payforgpt.com/qiye-caigou
  - 开源仓库：https://github.com/siuserxiaowei/payforgpt-ai-sub-reimburse
  ```
