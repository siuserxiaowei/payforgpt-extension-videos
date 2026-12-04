import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { PromoVideoSpec, VideoSceneData } from "./videoData";

const FONT_STACK =
  '"PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const HookVisual: React.FC<{ slug: "pow" | "clean" | "sub" }> = ({ slug }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const rightEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 110 },
  });
  const pulse = 0.92 + 0.08 * Math.sin(frame * 0.22);

  if (slug === "pow") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
        <div
          style={{
            transform: `translateY(${(1 - leftEnter) * 40}px) scale(${0.95 + 0.05 * leftEnter})`,
            opacity: leftEnter,
            background: "#FEF2F2",
            border: "2px solid #FCA5A5",
            borderRadius: 28,
            padding: "36px 40px",
            boxShadow: "0 24px 50px rgba(153, 27, 27, 0.10)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#DC2626",
                transform: `scale(${pulse})`,
                boxShadow: "0 0 0 8px rgba(220,38,38,0.2)",
              }}
            />
            <span style={{ fontSize: 24, fontWeight: 800, color: "#991B1B" }}>
              异常环境报警 · 降智高危
            </span>
          </div>
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 32,
              fontWeight: 800,
              color: "#7F1D1D",
              background: "#FFFFFF",
              padding: "16px 22px",
              borderRadius: 16,
              border: "1px solid #FECACA",
              marginBottom: 18,
            }}
          >
            difficulty: "000004" · loc=HK
          </div>
          <div style={{ fontSize: 22, color: "#7F1D1D", lineHeight: 1.6, fontWeight: 600 }}>
            • 出口落入限制地区，频繁触发人机验证
            <br />• 共享脏 IP 算力惩罚飙升，推理质量明显下滑
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${(1 - rightEnter) * 40}px) scale(${0.95 + 0.05 * rightEnter})`,
            opacity: rightEnter,
            background: "#ECFDF5",
            border: "2px solid #6EE7B7",
            borderRadius: 28,
            padding: "36px 40px",
            boxShadow: "0 24px 50px rgba(4, 120, 87, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#059669",
                boxShadow: "0 0 0 8px rgba(5,150,105,0.22)",
              }}
            />
            <span style={{ fontSize: 24, fontWeight: 800, color: "#065F46" }}>
              插件实时绿灯 · 洁净出口
            </span>
          </div>
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 32,
              fontWeight: 800,
              color: "#064E3B",
              background: "#FFFFFF",
              padding: "16px 22px",
              borderRadius: 16,
              border: "1px solid #A7F3D0",
              marginBottom: 18,
            }}
          >
            PoW: 0x01ffff · US / SJC
          </div>
          <div style={{ fontSize: 22, color: "#065F46", lineHeight: 1.6, fontWeight: 600 }}>
            • 右下角悬浮绿灯实时提示 5/5 宽松等级
            <br />• 零 Cookie 读取，一键导出高清 PNG 诊断卡
          </div>
        </div>
      </div>
    );
  }

  if (slug === "clean") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
        <div
          style={{
            transform: `translateY(${(1 - leftEnter) * 40}px)`,
            opacity: leftEnter,
            background: "#FFF1F2",
            border: "2px solid #FDA4AF",
            borderRadius: 28,
            padding: "34px 38px",
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 800, color: "#9F1239", marginBottom: 16 }}>
            ❌ 直接粘贴到 Word / 公众号：格式灾难
          </div>
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 21,
              lineHeight: 1.65,
              color: "#881337",
              background: "#FFFFFF",
              padding: "20px 22px",
              borderRadius: 16,
              border: "1px solid #FECDD3",
            }}
          >
            &lt;think&gt;先思考用户需求...&lt;/think&gt;
            <br />
            ### **一、核心结论**【4:0†source】
            <br />
            公式 \( E = mc^2 \) 与 $a*b*c$ 全乱码 [1]
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${(1 - rightEnter) * 40}px)`,
            opacity: rightEnter,
            background: "#ECFDF5",
            border: "2px solid #6EE7B7",
            borderRadius: 28,
            padding: "34px 38px",
            boxShadow: "0 24px 50px rgba(4, 120, 87, 0.14)",
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 800, color: "#065F46", marginBottom: 16 }}>
            ✅ ✨ 干净复制后：Word 与公众号一步到位
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.65,
              color: "#0F172A",
              background: "#FFFFFF",
              padding: "20px 24px",
              borderRadius: 16,
              border: "1px solid #A7F3D0",
            }}
          >
            <div style={{ fontWeight: 800, color: "#047857", marginBottom: 6 }}>
              一、核心结论
            </div>
            <div>
              自动剥离思考块与引用角标，完整保留{" "}
              <code
                style={{
                  background: "#F3F4F6",
                  padding: "2px 8px",
                  borderRadius: 6,
                  fontWeight: 700,
                }}
              >
                $a*b*c$
              </code>{" "}
              公式与 1px 清晰表格边框。
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
      <div
        style={{
          transform: `translateY(${(1 - leftEnter) * 40}px)`,
          opacity: leftEnter,
          background: "#FEF2F2",
          border: "2px solid #FCA5A5",
          borderRadius: 28,
          padding: "34px 38px",
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, color: "#991B1B", marginBottom: 16 }}>
          ❌ 常见踩坑：算不清账 + 财务退单
        </div>
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "20px 24px",
            border: "1px solid #FECACA",
            fontSize: 21,
            lineHeight: 1.7,
            color: "#7F1D1D",
            fontWeight: 600,
          }}
        >
          • 英文商业 PDF Receipt 无税号与监制章 → 退单
          <br />• 错开“办公用品”类目 → 审计不合规
          <br />• 港卡/台卡暗藏 1.95% 汇损 + 5% 营业税
        </div>
      </div>

      <div
        style={{
          transform: `translateY(${(1 - rightEnter) * 40}px)`,
          opacity: rightEnter,
          background: "#ECFDF5",
          border: "2px solid #6EE7B7",
          borderRadius: 28,
          padding: "34px 38px",
          boxShadow: "0 24px 50px rgba(4, 120, 87, 0.14)",
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, color: "#065F46", marginBottom: 16 }}>
          ✅ 算账与报销助手：30 秒闭环
        </div>
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "20px 24px",
            border: "1px solid #A7F3D0",
            fontSize: 21,
            lineHeight: 1.7,
            color: "#064E3B",
            fontWeight: 700,
          }}
        >
          • 实时测算 $20 / $100 / $200 vs API 回本点
          <br />• 1–4 席普票 0 加点 · 20x 满 5 席含 6% 专票
          <br />• 钉钉 / 飞书 / 泛微 OA 说明单一键复制
        </div>
      </div>
    </div>
  );
};

const ScreenshotShowcase: React.FC<{ image: string; durationInFrames: number }> = ({
  image,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 15, stiffness: 100 } });
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.035], {
    extrapolateRight: "clamp",
  });

  // Animated cursor gliding toward the extension popup CTA
  const cursorProgress = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 75 },
  });
  const cursorX = interpolate(cursorProgress, [0, 1], [1180, 980]);
  const cursorY = interpolate(cursorProgress, [0, 1], [540, 290]);
  const clickRipple =
    frame > 52 && frame < 76
      ? interpolate(frame, [52, 76], [0.2, 1.8], { extrapolateRight: "clamp" })
      : 0;
  const rippleOpacity =
    frame > 52 && frame < 76
      ? interpolate(frame, [52, 76], [0.75, 0], { extrapolateRight: "clamp" })
      : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 1100,
        height: 640,
        margin: "0 auto",
        borderRadius: 26,
        overflow: "hidden",
        boxShadow: "0 30px 70px rgba(15, 23, 42, 0.18), 0 8px 24px rgba(4, 120, 87, 0.12)",
        border: "2px solid rgba(4, 120, 87, 0.22)",
        transform: `translateY(${(1 - pop) * 36}px) scale(${0.94 + 0.06 * pop})`,
        opacity: pop,
        background: "#FFFFFF",
      }}
    >
      <Img
        src={staticFile(image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />

      {clickRipple > 0 && (
        <div
          style={{
            position: "absolute",
            left: cursorX - 28,
            top: cursorY - 28,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "4px solid #10B981",
            transform: `scale(${clickRipple})`,
            opacity: rippleOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          width: 34,
          height: 34,
          pointerEvents: "none",
          filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.28))",
        }}
      >
        <svg viewBox="0 0 24 24" width="34" height="34">
          <path
            d="M4 2L20 11.5L12.6 13.4L16.2 21L13.1 22.4L9.6 14.8L4 19.5V2Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
        </svg>
      </div>
    </div>
  );
};

const OutroCard: React.FC<{ spec: PromoVideoSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 105 } });

  return (
    <div
      style={{
        transform: `translateY(${(1 - enter) * 35}px) scale(${0.95 + 0.05 * enter})`,
        opacity: enter,
        width: 1260,
        margin: "0 auto",
        background: "linear-gradient(145deg, #064E3B 0%, #047857 55%, #059669 100%)",
        borderRadius: 34,
        padding: "52px 64px",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 32px 72px rgba(6, 78, 59, 0.30)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 800 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            width: "fit-content",
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.16)",
            border: "1px solid rgba(255,255,255,0.32)",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          🔒 零敏感权限 · 100% 浏览器本地运行 · 开源可审计
        </div>
        <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.2 }}>{spec.name}</div>
        <div style={{ fontSize: 24, opacity: 0.94, fontWeight: 600 }}>
          Chrome Web Store &amp; Microsoft Edge Add-ons 现已免费提供
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 6 }}>
          <div
            style={{
              background: "#FFFFFF",
              color: "#064E3B",
              padding: "13px 24px",
              borderRadius: 16,
              fontSize: 21,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            🌐 https://{spec.url}
          </div>
          <div
            style={{
              background: "rgba(15, 23, 42, 0.28)",
              border: "1px solid rgba(255,255,255,0.32)",
              color: "#FFFFFF",
              padding: "13px 22px",
              borderRadius: 16,
              fontSize: 20,
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            PayForGPT 工具矩阵
          </div>
        </div>
      </div>

      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: 48,
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 44px rgba(0,0,0,0.26)",
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile(spec.icon)}
          style={{ width: 164, height: 164, borderRadius: 34 }}
        />
      </div>
    </div>
  );
};

const SceneView: React.FC<{
  spec: PromoVideoSpec;
  scene: VideoSceneData;
  sceneIndex: number;
  totalScenes: number;
}> = ({ spec, scene, sceneIndex, totalScenes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const fadeOut = interpolate(
    frame,
    [scene.durationInFrames - 10, scene.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const activeCaption =
    scene.captions.find((c) => frame >= c.startFrame && frame <= c.endFrame) ||
    scene.captions[scene.captions.length - 1];

  const isHook = sceneIndex === 0;
  const isOutro = sceneIndex === totalScenes - 1;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        background:
          "radial-gradient(circle at 85% 15%, #D1FAE5 0%, #FAF8F4 48%, #F3EFE6 100%)",
        color: "#0F172A",
        padding: "46px 84px 118px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: fadeOut,
      }}
    >
      {/* Top Brand Bar + Header */}
      <div
        style={{
          transform: `translateY(${(1 - headerEnter) * -22}px)`,
          opacity: headerEnter,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "8px 18px",
              borderRadius: 999,
              background: "#ECFDF5",
              border: "1px solid #6EE7B7",
              color: "#065F46",
              fontSize: 19,
              fontWeight: 800,
            }}
          >
            <Img
              src={staticFile(spec.icon)}
              style={{ width: 28, height: 28, borderRadius: 7 }}
            />
            <span>{scene.kicker}</span>
          </div>
          <div
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: "#047857",
              background: "rgba(255,255,255,0.85)",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid #D1FAE5",
            }}
          >
            {spec.badge} · 0{sceneIndex + 1}/0{totalScenes}
          </div>
        </div>

        <h1
          style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
            color: "#0F172A",
            margin: 0,
          }}
        >
          {scene.headline}
        </h1>
        <p
          style={{
            fontSize: 23,
            color: "#4B5563",
            fontWeight: 600,
            marginTop: 8,
            marginBottom: 0,
          }}
        >
          {scene.subline}
        </p>
      </div>

      {/* Center Stage */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 18,
        }}
      >
        {isHook && <HookVisual slug={spec.slug} />}
        {!isHook && !isOutro && scene.image && (
          <ScreenshotShowcase
            image={scene.image}
            durationInFrames={scene.durationInFrames}
          />
        )}
        {isOutro && <OutroCard spec={spec} />}
      </div>

      {/* Fixed Bottom-Centered Subtitle Pill (PingFang SC, crystal-clear contrast) */}
      {activeCaption && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 36,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(15, 23, 42, 0.86)",
              color: "#FFFFFF",
              padding: "12px 32px",
              borderRadius: 16,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.02em",
              boxShadow: "0 10px 28px rgba(0, 0, 0, 0.22)",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            {activeCaption.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const PromoComposition: React.FC<{ spec: PromoVideoSpec }> = ({ spec }) => {
  const frame = useCurrentFrame();
  let cursor = 0;
  const starts = spec.scenes.map((s) => {
    const st = cursor;
    cursor += s.durationInFrames;
    return st;
  });

  const progressPct = Math.min(100, (frame / Math.max(1, spec.totalFrames)) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF8F4" }}>
      {/* Soft Royalty-Free Ambient Pad BGM */}
      <Audio src={staticFile("audio/ambient-bgm.mp3")} volume={0.14} />

      {spec.scenes.map((scene, idx) => (
        <Sequence
          key={scene.id}
          from={starts[idx]}
          durationInFrames={scene.durationInFrames}
        >
          <SceneView
            spec={spec}
            scene={scene}
            sceneIndex={idx}
            totalScenes={spec.scenes.length}
          />
          <Audio src={staticFile(scene.audioFile)} volume={1.0} />
        </Sequence>
      ))}

      {/* Subtle Top Emerald Timeline Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: "rgba(4, 120, 87, 0.12)",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: "linear-gradient(90deg, #047857, #10B981)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
