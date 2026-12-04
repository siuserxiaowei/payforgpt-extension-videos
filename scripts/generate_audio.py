#!/usr/bin/env python3
"""Generate neural voiceover MP3s (edge_tts), ambient royalty-free BGM (ffmpeg), and src/videoData.ts."""
import asyncio
import json
import math
import subprocess
from pathlib import Path

import edge_tts

FPS = 30
VOICE = "zh-CN-YunxiNeural"
RATE = "+5%"
PITCH = "-1Hz"
TAIL_PADDING_SEC = 0.55

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
VIDEO_DATA_TS = ROOT / "src" / "videoData.ts"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"

VIDEOS = [
    {
        "id": "PowMonitorPromo",
        "slug": "pow",
        "name": "ChatGPT 环境与实时降智自检",
        "badge": "PayForGPT 开源浏览器扩展 · Chrome & Edge",
        "icon": "assets/pow-icon.png",
        "url": "payforgpt.com/tools/env-check",
        "accent": "#047857",
        "scenes": [
            {
                "id": "pow-01-hook",
                "kicker": "痛点排查 · 为什么 GPT 突然变笨？",
                "headline": "ChatGPT 回答敷衍、登录转圈、绑卡被拒？",
                "subline": "90% 源于高风险共享出口或 Sentinel PoW 算力难度飙升",
                "captions": [
                    "总觉得 ChatGPT 突然变笨、回答敷衍，",
                    "或者遇到登录转圈、港卡绑卡被拒？",
                    "其实往往是网络出口和 PoW 校验难度在报警。",
                ],
            },
            {
                "id": "pow-02-live",
                "kicker": "核心功能 01 · 页面右下角实时绿黄红灯",
                "headline": "右下角实时悬浮状态灯 + Cloudflare 出口核验",
                "subline": "自动感知 PoW 难度变化，一眼识别港澳限制区与时区冲突",
                "image": "assets/pow-s1.png",
                "captions": [
                    "装上 PayForGPT 环境与实时降智自检插件，",
                    "打开 ChatGPT 右下角自动亮起绿黄红状态灯，",
                    "一键看清出口地区、WARP 与时区一致性。",
                ],
            },
            {
                "id": "pow-03-card",
                "kicker": "核心功能 02 · 五档难度标尺与分享卡",
                "headline": "简 / 繁 / EN 三语切换 · 本地一键导出 PNG 诊断卡",
                "subline": "内置五档难度仪表盘，离线生成 960×540 高清检测卡随时晒图对比",
                "image": "assets/pow-s2.png",
                "captions": [
                    "支持简体、繁体与英文三语无缝切换，",
                    "五档直观解读 PoW 校验强度，",
                    "还能在本地一键导出高清 PNG 诊断分享卡。",
                ],
            },
            {
                "id": "pow-04-outro",
                "kicker": "隐私承诺 · 零敏感权限",
                "headline": "100% 纯浏览器本地运行 · 零 Cookie 与会话读取",
                "subline": "Chrome 与 Edge 应用商店免费安装 · payforgpt.com/tools/env-check",
                "captions": [
                    "百分百纯本地运行，绝不读取 Cookie、密码或对话内容。",
                    "立即在 Chrome 与 Edge 商店免费安装，",
                    "或访问 payforgpt.com 体验完整自检工具箱。",
                ],
            },
        ],
    },
    {
        "id": "CleanCopyPromo",
        "slug": "clean",
        "name": "AI 回答一键干净复制",
        "badge": "支持 ChatGPT · DeepSeek · Claude · Gemini",
        "icon": "assets/clean-icon.png",
        "url": "payforgpt.com/tools/chatgpt-markdown",
        "accent": "#047857",
        "scenes": [
            {
                "id": "clean-01-hook",
                "kicker": "办公高频痛点 · 告别格式灾难",
                "headline": "AI 回答粘进 Word 满屏 **星号** 与公式乱码？",
                "subline": "DeepSeek <think> 思考块、联网角标【4:0†source】手动删到崩溃",
                "captions": [
                    "从 ChatGPT、DeepSeek、Claude 或 Gemini 复制回答，",
                    "贴进 Word 和公众号总是满屏星号、井号、思考标签，",
                    "连数学公式里的乘号也会被误变成斜体。",
                ],
            },
            {
                "id": "clean-02-inpage",
                "kicker": "核心功能 01 · 网页内嵌一键干净复制",
                "headline": "每条回复旁内置「✨ 干净复制」· 四种格式秒切换",
                "subline": "Word 富文本 · 微信公众号内联排版 · Clean Markdown · 无星号纯文本",
                "image": "assets/clean-s1.png",
                "captions": [
                    "装上 PayForGPT AI 干净复制插件，",
                    "四大平台回复下方自动出现干净复制按钮，",
                    "一键粘贴到 Word、WPS 或微信公众号一步到位。",
                ],
            },
            {
                "id": "clean-03-sandbox",
                "kicker": "核心功能 02 · 公式代码块保护 + 离线清洗台",
                "headline": "智能剥离 <think> 与角标 · 严密保护代码块与 LaTeX 公式",
                "subline": "弹窗内置通用快速清洗台，连 Kimi、豆包、Grok 文本也能即时排版导出",
                "image": "assets/clean-s2.png",
                "captions": [
                    "自动剔除推理思考块与引用角标，精准保护代码块和 LaTeX 公式；",
                    "弹窗还内置离线快速清洗台，",
                    "任何 AI 生成的文稿都能实时预览并导出。",
                ],
            },
            {
                "id": "clean-04-outro",
                "kicker": "隐私承诺 · 零文本上传",
                "headline": "纯本地内存清洗 · 绝不上传任何文稿内容",
                "subline": "Chrome 与 Edge 应用商店免费安装 · payforgpt.com/tools/chatgpt-markdown",
                "captions": [
                    "所有清洗排版均在浏览器本地完成，零数据上传。",
                    "立即在 Chrome 与 Edge 商店免费安装，",
                    "或访问 payforgpt.com 在线体验。",
                ],
            },
        ],
    },
    {
        "id": "SubReimbursePromo",
        "slug": "sub",
        "name": "AI 订阅成本与国内报销助手",
        "badge": "工程师 · 高校课题组 · 企业采购必备",
        "icon": "assets/sub-icon.png",
        "url": "payforgpt.com/tools/ai-plan-selector",
        "accent": "#047857",
        "scenes": [
            {
                "id": "sub-01-hook",
                "kicker": "选型与财务痛点 · 算清每一分预算",
                "headline": "纠结包月还是调 API？海外英文收据又被财务退单？",
                "subline": "无税号英文 PDF Invoice 难入账 · 外币卡隐形汇损与拒付频发",
                "captions": [
                    "纠结开二十美元包月还是按量调用 API？",
                    "找公司报销 ChatGPT，",
                    "又因为海外英文收据没有国内税号被财务退单？",
                ],
            },
            {
                "id": "sub-02-calc",
                "kicker": "核心功能 01 · API vs 包月回本临界点计算器",
                "headline": "30 秒横评 OpenAI / Claude / Gemini 真实月度成本",
                "subline": "支持调节每日请求、上下文长度与缓存命中率，本地导出高清测算卡",
                "image": "assets/sub-s1.png",
                "captions": [
                    "用 PayForGPT 订阅成本与报销助手，",
                    "拉动滑块即可实时算出包月与 API 的回本临界点，",
                    "并支持一键导出高清成本对比分享卡。",
                ],
            },
            {
                "id": "sub-03-vat",
                "kicker": "核心功能 02 · 普票 / 6% 专票抵扣与 OA 附言生成",
                "headline": "6% 增值税进项抵扣实算 · 钉钉 / 飞书 / 泛微 OA 一键复制",
                "subline": "1–4 席普票 0 加点 · 20x 满 5 席含 6% 专票 · 附港澳台外币卡汇损核对",
                "image": "assets/sub-s2.png",
                "captions": [
                    "内置国内普票零加点与百分之六专票进项抵扣实算，",
                    "一键生成钉钉、飞书、泛微 OA 标准报销说明单，",
                    "公司抬头仅留内存，绝不写入存储或上传。",
                ],
            },
            {
                "id": "sub-04-outro",
                "kicker": "零侵入权限 · 企业合规采购",
                "headline": "零网页追踪权限 · 100% 离线财务级隐私保护",
                "subline": "Chrome 与 Edge 商店免费安装 · 企业 6% 专票详见 payforgpt.com/qiye-caigou",
                "captions": [
                    "零网页侵入权限，百分百离线安全计算。",
                    "立即在 Chrome 与 Edge 商店免费安装，",
                    "或访问 payforgpt.com 查看企业合规开票方案。",
                ],
            },
        ],
    },
]


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            FFPROBE,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def generate_bgm(out_path: Path):
    if out_path.exists() and out_path.stat().st_size > 10000:
        return
    # Warm, gentle Cmaj9 ambient pad (C3 + E3 + G3 + B3 + D4) with soft lowpass & slow tremolo
    filter_expr = (
        "aevalsrc='"
        "0.055*sin(2*PI*130.81*t)*(0.85+0.15*sin(2*PI*0.18*t))+"
        "0.042*sin(2*PI*164.81*t)*(0.85+0.15*sin(2*PI*0.23*t+1))+"
        "0.045*sin(2*PI*196.00*t)*(0.85+0.15*sin(2*PI*0.15*t+2))+"
        "0.030*sin(2*PI*246.94*t)*(0.85+0.15*sin(2*PI*0.21*t+3))+"
        "0.025*sin(2*PI*293.66*t)*(0.85+0.15*sin(2*PI*0.12*t+4))"
        "|0.055*sin(2*PI*130.81*t)*(0.85+0.15*sin(2*PI*0.19*t+0.5))+"
        "0.042*sin(2*PI*164.81*t)*(0.85+0.15*sin(2*PI*0.22*t+1.5))+"
        "0.045*sin(2*PI*196.00*t)*(0.85+0.15*sin(2*PI*0.16*t+2.5))+"
        "0.030*sin(2*PI*246.94*t)*(0.85+0.15*sin(2*PI*0.20*t+3.5))+"
        "0.025*sin(2*PI*293.66*t)*(0.85+0.15*sin(2*PI*0.13*t+4.5))"
        "':s=44100:d=75,"
        "lowpass=f=950,afade=t=in:st=0:d=1.5,afade=t=out:st=72:d=3"
    )
    subprocess.run(
        [
            FFMPEG,
            "-y",
            "-f",
            "lavfi",
            "-i",
            filter_expr,
            "-c:a",
            "libmp3lame",
            "-q:a",
            "4",
            str(out_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


async def synth_scene(scene: dict) -> dict:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    mp3_name = f"{scene['id']}.mp3"
    mp3_path = AUDIO_DIR / mp3_name
    full_text = "".join(scene["captions"])

    comm = edge_tts.Communicate(full_text, VOICE, rate=RATE, pitch=PITCH)
    await comm.save(str(mp3_path))

    audio_sec = probe_duration(mp3_path)
    total_sec = audio_sec + TAIL_PADDING_SEC
    duration_frames = max(90, math.ceil(total_sec * FPS))

    # Proportional character-weighted caption timing locked to audio_sec
    lines = scene["captions"]
    weights = [max(1, len(line)) for line in lines]
    weight_sum = sum(weights)
    timed_captions = []
    acc = 0.0
    for idx, (line, w) in enumerate(zip(lines, weights)):
        seg_sec = audio_sec * (w / weight_sum)
        start_f = math.floor(acc * FPS)
        acc += seg_sec
        end_f = duration_frames - 4 if idx == len(lines) - 1 else math.floor(acc * FPS)
        timed_captions.append(
            {
                "text": line,
                "startFrame": start_f,
                "endFrame": max(start_f + 12, end_f),
            }
        )

    print(f"  [{scene['id']}] audio={audio_sec:.2f}s -> scene={duration_frames/FPS:.2f}s ({duration_frames} frames)")
    return {
        "id": scene["id"],
        "kicker": scene["kicker"],
        "headline": scene["headline"],
        "subline": scene["subline"],
        "image": scene.get("image"),
        "audioFile": f"audio/{mp3_name}",
        "audioSec": round(audio_sec, 2),
        "durationInFrames": duration_frames,
        "captions": timed_captions,
    }


async def main():
    generate_bgm(AUDIO_DIR / "ambient-bgm.mp3")
    print("Generated ambient-bgm.mp3")

    out_videos = {}
    for vid in VIDEOS:
        print(f"=== Synthesizing {vid['id']} ===")
        built_scenes = []
        for sc in vid["scenes"]:
            built_scenes.append(await synth_scene(sc))
        total_frames = sum(s["durationInFrames"] for s in built_scenes)
        out_videos[vid["id"]] = {
            "id": vid["id"],
            "slug": vid["slug"],
            "name": vid["name"],
            "badge": vid["badge"],
            "icon": vid["icon"],
            "url": vid["url"],
            "accent": vid["accent"],
            "fps": FPS,
            "totalFrames": total_frames,
            "totalSeconds": round(total_frames / FPS, 2),
            "scenes": built_scenes,
        }
        print(f"  TOTAL {vid['id']}: {total_frames} frames ({total_frames/FPS:.2f}s)")

    ts_code = (
        "// Auto-generated by scripts/generate_audio.py — DO NOT EDIT MANUALLY\n"
        "export interface TimedCaption {\n"
        "  text: string;\n"
        "  startFrame: number;\n"
        "  endFrame: number;\n"
        "}\n\n"
        "export interface VideoSceneData {\n"
        "  id: string;\n"
        "  kicker: string;\n"
        "  headline: string;\n"
        "  subline: string;\n"
        "  image?: string | null;\n"
        "  audioFile: string;\n"
        "  audioSec: number;\n"
        "  durationInFrames: number;\n"
        "  captions: TimedCaption[];\n"
        "}\n\n"
        "export interface PromoVideoSpec {\n"
        "  id: string;\n"
        "  slug: 'pow' | 'clean' | 'sub';\n"
        "  name: string;\n"
        "  badge: string;\n"
        "  icon: string;\n"
        "  url: string;\n"
        "  accent: string;\n"
        "  fps: number;\n"
        "  totalFrames: number;\n"
        "  totalSeconds: number;\n"
        "  scenes: VideoSceneData[];\n"
        "}\n\n"
        f"export const VIDEO_SPECS: Record<string, PromoVideoSpec> = {json.dumps(out_videos, ensure_ascii=False, indent=2)};\n"
    )
    VIDEO_DATA_TS.write_text(ts_code, encoding="utf-8")
    print(f"Wrote {VIDEO_DATA_TS}")


if __name__ == "__main__":
    asyncio.run(main())
