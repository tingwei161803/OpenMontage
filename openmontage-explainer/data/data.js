/* =========================================================================
   OpenMontage Explainer · data layer
   window.SITE_META     -> page title + subtitle (bilingual)
   window.SITE_SECTIONS -> ordered typed section-blocks (rendered by app.js)
   Pure data assignment. No logic. Every human-facing string is {en, zh}.
   ========================================================================= */

window.SITE_META = {
  title: { en: "OpenMontage", zh: "OpenMontage" },
  subtitle: {
    en: "Instruction-Driven AI Video Production",
    zh: "指令驅動的 AI 影片製作系統"
  }
};

window.SITE_SECTIONS = [

  /* ===================== 01 · HERO ===================== */
  {
    type: "hero",
    id: "overview",
    title: { en: "OpenMontage", zh: "OpenMontage" },
    subtitle: {
      en: "The first open-source, agentic video production system. Describe a video in plain language — the AI agent runs research, scripting, asset generation, editing and final composition. The intelligence lives in the instructions, not in the code.",
      zh: "第一個開源、由 AI agent 驅動的影片製作系統。用自然語言描述你想要的影片，agent 就會自動跑完調研、寫腳本、生成素材、剪輯與最終合成。它最特別的地方：智慧寫在「指令」裡，不在程式碼裡。"
    },
    stats: [
      { label: { en: "Pipelines", zh: "生產管線" }, value: 13 },
      { label: { en: "Tool Modules", zh: "工具模組" }, value: 120 },
      { label: { en: "Layer-3 Skills", zh: "底層技能" }, value: 78 },
      { label: { en: "Render Engines", zh: "合成引擎" }, value: 3 },
      { label: { en: "Pipeline Stages", zh: "管線階段" }, value: 7 }
    ]
  },

  /* ===================== 02 · WHAT IS IT ===================== */
  {
    type: "prose",
    id: "what",
    title: { en: "What OpenMontage Is", zh: "這是什麼" },
    subtitle: {
      en: "An instruction-driven (agent-first) video studio. Python is only tools + persistence; everything else lives in instructions the agent follows.",
      zh: "一套指令驅動（agent-first）的影片工作室。Python 只負責「工具」與「資料儲存」，其餘一切都寫在 agent 要遵循的指令裡。"
    },
    blocks: [
      {
        type: "p",
        text: {
          en: "OpenMontage turns an AI coding assistant into a full video production studio. Instead of hard-coding an orchestrator, OpenMontage hands the agent a set of instructions — pipeline manifests (YAML) and stage director skills (Markdown) — and lets the agent drive the whole process using tools.",
          zh: "OpenMontage 把一個 AI coding assistant 變成完整的影片製作工作室。它不寫死任何 orchestrator（編排器），而是把一整套指令——管線清單（YAML）與階段導演技能（Markdown）——交給 agent，讓 agent 用工具去驅動整個流程。"
        }
      },
      {
        type: "h3",
        text: { en: "The Core Loop", zh: "核心迴圈" }
      },
      {
        type: "p",
        text: {
          en: "Agent reads pipeline manifest (YAML) → reads stage director skill (MD) → uses tools (Python BaseTool) → self-reviews (meta skill) → checkpoints (Python utility) → presents to a human for approval.",
          zh: "Agent 讀管線清單（YAML）→ 讀階段導演技能（MD）→ 呼叫工具（Python BaseTool）→ 自我審查（meta 技能）→ 寫檢查點（Python 工具）→ 交給人類審批。"
        }
      },
      {
        type: "h3",
        text: { en: "Why This Matters", zh: "為什麼這很重要" }
      },
      {
        type: "ul",
        items: {
          en: [
            "No Python orchestrator, no Python reviewer, no Python handlers — the agent makes the creative and process decisions.",
            "Behaviour changes by editing instructions (skills + manifests), not by rewriting code.",
            "An agent that reads the director skills + Layer-3 knowledge produces dramatically better output than one calling tools with generic prompts.",
            "It can make real motion 'video video' from free stock + open archives — not just the usual 'animate a few stills' trick."
          ],
          zh: [
            "沒有 Python orchestrator、沒有 Python reviewer、沒有 Python handler——創意與流程決策全由 agent 做。",
            "要改變行為，是改「指令」（技能＋清單），而不是重寫程式碼。",
            "會讀導演技能＋第三層知識的 agent，產出遠勝於只用通用 prompt 呼叫工具的 agent。",
            "它能用免費素材庫＋開放典藏做出真正有動態的「video video」，不只是「動幾張靜圖」的把戲。"
          ]
        }
      }
    ]
  },

  /* ===================== 03 · THREE LAYERS ===================== */
  {
    type: "cards",
    id: "layers",
    title: { en: "Three Knowledge Layers", zh: "三層知識架構" },
    subtitle: {
      en: "Capability choice flows through three layers. Reading order: registry → Layer 2 → Layer 3 (mandatory before any generation tool).",
      zh: "能力的選用流經三個層次。閱讀順序：registry → 第二層 → 第三層（呼叫任何生成工具前，第三層為必讀）。"
    },
    items: [
      {
        slug: "layer-1",
        title: { en: "Layer 1 · Tools", zh: "第一層 · 工具" },
        summary: {
          en: "tools/tool_registry.py — what tools exist: runtime capabilities, status, cost, fallbacks.",
          zh: "tools/tool_registry.py —— 有哪些工具：執行期能力、狀態、成本、備援。"
        },
        tags: ["REGISTRY", "RUNTIME"],
        overview: {
          en: "The tool registry is the single source of truth for capability. Every production tool inherits from BaseTool and is discovered through the registry — never via ad-hoc imports. Each tool declares best_for, install_instructions, runtime (LOCAL / API / LOCAL_GPU / HYBRID), status, and an agent_skills[] field that bridges to its Layer-3 knowledge. The agent always queries the registry at runtime instead of trusting memory or stale docs.",
          zh: "工具 registry 是「能力」的唯一真實來源。每個生產工具都繼承 BaseTool，並透過 registry 被發現——絕不靠臨時 import。每個工具宣告 best_for、install_instructions、runtime（LOCAL / API / LOCAL_GPU / HYBRID）、status，以及一個 agent_skills[] 欄位，把它連結到第三層知識。Agent 永遠在執行期查詢 registry，而不是憑記憶或過時文件。"
        }
      },
      {
        slug: "layer-2",
        title: { en: "Layer 2 · Skills", zh: "第二層 · 技能" },
        summary: {
          en: "skills/ — how OpenMontage wants those tools used: project conventions, pipeline + stage logic.",
          zh: "skills/ —— OpenMontage 希望「怎麼用」這些工具：專案慣例、管線與階段邏輯。"
        },
        tags: ["CONVENTIONS", "PIPELINES"],
        overview: {
          en: "Layer 2 holds the project's own conventions: stage director skills (one per pipeline stage that teaches the agent HOW to produce that stage's artifact), meta skills (reviewer, checkpoint-protocol, onboarding, bespoke-composition), and core skills. Layer 2 tells the agent WHAT and WHEN; it is where OpenMontage's taste and quality bars live.",
          zh: "第二層存放專案自己的慣例：階段導演技能（每個管線階段一個，教 agent「如何」產出該階段的 artifact）、meta 技能（reviewer、checkpoint-protocol、onboarding、bespoke-composition）與核心技能。第二層告訴 agent「做什麼、何時做」；OpenMontage 的品味與品質標準就住在這裡。"
        }
      },
      {
        slug: "layer-3",
        title: { en: "Layer 3 · Vendor Knowledge", zh: "第三層 · 廠商知識" },
        summary: {
          en: ".agents/skills/ (78 skills) — how the technology itself works: provider-specific prompting, parameters, quality techniques.",
          zh: ".agents/skills/（78 個技能）—— 技術本身怎麼運作：廠商特定的 prompt 工程、參數、品質技巧。"
        },
        tags: ["VENDOR", "MANDATORY"],
        overview: {
          en: "Layer 3 is generic vendor/technology knowledge — raw API rules and prompt engineering for each provider (FLUX, Seedance, Kling, ElevenLabs, Remotion, GSAP, and dozens more). It is NOT optional: every generation tool's agent_skills field lists its Layer-3 skills, and the agent must read them before writing prompts. The difference between a generic prompt and a skill-informed prompt is the difference between 'usable' and 'cinematic'.",
          zh: "第三層是通用的廠商／技術知識——每個 provider（FLUX、Seedance、Kling、ElevenLabs、Remotion、GSAP 等數十個）的原始 API 規則與 prompt 工程。它「不是選配」：每個生成工具的 agent_skills 欄位都列出它的第三層技能，agent 必須在寫 prompt 前讀過。通用 prompt 與「讀過技能的」prompt 之間的差距，就是「堪用」與「電影級」的差距。"
        }
      }
    ]
  },

  /* ===================== 04 · PIPELINE STATE MACHINE ===================== */
  {
    type: "timeline",
    id: "pipeline",
    title: { en: "The Production Pipeline", zh: "生產管線狀態機" },
    subtitle: {
      en: "Rule Zero: every video request goes through a pipeline. Each stage produces ONE canonical artifact validated against a JSON schema — the contract for the next stage.",
      zh: "Rule Zero（第零守則）：每個影片請求都必須走管線。每個階段產出「一個」標準 artifact，並通過 JSON schema 驗證——這就是交給下一階段的合約。"
    },
    events: [
      {
        date: { en: "STAGE 01 — IDEA", zh: "階段 01 — 構想" },
        title: { en: "Idea → brief", zh: "構想 → brief" },
        body: {
          en: "Research and shape intent. Canonical artifact: brief. Quality bar: clear hook, target platform, duration, tone and user intent. Usually requires human approval.",
          zh: "調研並釐清意圖。標準 artifact：brief。品質標準：清楚的 hook、目標平台、時長、語氣與使用者意圖。通常需要人類審批。"
        }
      },
      {
        date: { en: "STAGE 02 — SCRIPT", zh: "階段 02 — 腳本" },
        title: { en: "Script → script", zh: "腳本 → script" },
        body: {
          en: "Write the narration/structure. Canonical artifact: script — structured sections, valid timing, coherent narration. Usually a creative checkpoint.",
          zh: "撰寫旁白／結構。標準 artifact：script——結構化段落、合理時間軸、連貫旁白。通常是創意檢查點。"
        }
      },
      {
        date: { en: "STAGE 03 — SCENE PLAN", zh: "階段 03 — 分鏡" },
        title: { en: "Scene Plan → scene_plan", zh: "分鏡規劃 → scene_plan" },
        body: {
          en: "Break the script into ordered scenes with timings and asset requirements. Canonical artifact: scene_plan. The last creative-approval stage.",
          zh: "把腳本拆成有序場景，含時間與素材需求。標準 artifact：scene_plan。最後一個創意審批階段。"
        }
      },
      {
        date: { en: "STAGE 04 — ASSETS", zh: "階段 04 — 素材" },
        title: { en: "Assets → asset_manifest", zh: "素材生成 → asset_manifest" },
        body: {
          en: "Generate/select images, video, narration, music. Canonical artifact: asset_manifest with provenance, paths, model/tool metadata, scene linkage. Technical stage — usually auto-proceeds.",
          zh: "生成／挑選圖像、影片、旁白、音樂。標準 artifact：asset_manifest，含出處、路徑、模型／工具中繼資料、場景對應。技術階段——通常自動進行。"
        }
      },
      {
        date: { en: "STAGE 05 — EDIT", zh: "階段 05 — 剪輯" },
        title: { en: "Edit → edit_decisions", zh: "剪輯 → edit_decisions" },
        body: {
          en: "Decide concrete cuts, overlays, subtitle and music choices, and lock the render_runtime. Canonical artifact: edit_decisions.",
          zh: "決定具體剪接、疊加層、字幕與音樂選擇，並鎖定 render_runtime。標準 artifact：edit_decisions。"
        }
      },
      {
        date: { en: "STAGE 06 — COMPOSE", zh: "階段 06 — 合成" },
        title: { en: "Compose → render_report", zh: "合成 → render_report" },
        body: {
          en: "Route to the locked engine (FFmpeg / Remotion / HyperFrames) and render. Canonical artifact: render_report with output paths, encoding profile, verification notes. Deliverable: renders/final.mp4.",
          zh: "路由到鎖定的引擎（FFmpeg / Remotion / HyperFrames）並渲染。標準 artifact：render_report，含輸出路徑、編碼設定、驗證註記。成品：renders/final.mp4。"
        }
      },
      {
        date: { en: "STAGE 07 — PUBLISH", zh: "階段 07 — 發布" },
        title: { en: "Publish → publish_log", zh: "發布 → publish_log" },
        body: {
          en: "Optional delivery/distribution. Canonical artifact: publish_log. Checkpoints live at pipelines/<project_id>/checkpoint_<stage>.json and may be completed / failed / awaiting_human / in_progress.",
          zh: "選配的交付／分發。標準 artifact：publish_log。檢查點存於 pipelines/<project_id>/checkpoint_<stage>.json，狀態可為 completed / failed / awaiting_human / in_progress。"
        }
      }
    ]
  },

  /* ===================== 05 · PIPELINES (13) ===================== */
  {
    type: "cards",
    id: "pipelines",
    title: { en: "13 Available Pipelines", zh: "13 條生產管線" },
    subtitle: {
      en: "Each pipeline is a declarative YAML manifest in pipeline_defs/ plus stage director skills. Click any card for detail. (production = audited; beta = works, expect rough edges.)",
      zh: "每條管線是 pipeline_defs/ 裡的一份宣告式 YAML 清單＋階段導演技能。點任一張卡看詳情。（production＝已稽核；beta＝可用但有粗糙處。）"
    },
    items: [
      {
        slug: "animated-explainer",
        title: { en: "animated-explainer", zh: "animated-explainer 動畫解說" },
        summary: { en: "Topic → fully AI-generated explainer.", zh: "主題 → 全 AI 生成的解說片。" },
        tags: ["PRODUCTION", "AI-GEN"],
        overview: {
          en: "The flagship pipeline: turn a topic into a fully generated explainer video — research, script, scene plan, generated images/clips, narration, music, captions and composition. Pairs well with the flat-motion-graphics / clean-professional playbooks and Remotion animated scenes.",
          zh: "旗艦管線：把一個主題變成全生成的解說影片——調研、腳本、分鏡、生成圖像／片段、旁白、音樂、字幕與合成。搭配 flat-motion-graphics／clean-professional playbook 與 Remotion 動畫場景效果最佳。"
        }
      },
      {
        slug: "cinematic",
        title: { en: "cinematic", zh: "cinematic 電影感" },
        summary: { en: "Trailer, teaser and mood-led edits.", zh: "預告片、teaser 與氛圍主導的剪輯。" },
        tags: ["PRODUCTION", "MOTION"],
        overview: {
          en: "Trailer / teaser / mood pieces built from generated motion clips. Motion is a hard requirement here — still-image fallback is forbidden. The README's 'SIGNAL FROM TOMORROW' sci-fi trailer (Veo clips + Remotion composition) was produced through this pipeline.",
          zh: "由生成動態片段組成的預告／teaser／氛圍作品。這裡「動態是硬性要求」——禁止退回靜圖。README 裡的「SIGNAL FROM TOMORROW」科幻預告（Veo 片段＋Remotion 合成）就是用這條管線做的。"
        }
      },
      {
        slug: "animation",
        title: { en: "animation", zh: "animation 動畫優先" },
        summary: { en: "Motion-graphics and animation-first videos.", zh: "動態圖形與動畫優先的影片。" },
        tags: ["PRODUCTION", "MOTION-GFX"],
        overview: {
          en: "Animation-first output — motion graphics, kinetic typography, animated scenes. Often expressed through HTML/CSS/GSAP via HyperFrames, or React scenes via Remotion, depending on the visual approach chosen at proposal.",
          zh: "動畫優先的產出——動態圖形、動態字體、動畫場景。依提案時選定的視覺路線，常用 HyperFrames 的 HTML/CSS/GSAP，或 Remotion 的 React 場景表現。"
        }
      },
      {
        slug: "character-animation",
        title: { en: "character-animation", zh: "character-animation 角色動畫" },
        summary: { en: "Local rigged cartoon characters and reusable acting.", zh: "本地裝配的卡通角色與可複用的角色演出。" },
        tags: ["BETA", "LOCAL"],
        overview: {
          en: "Local rigged character animation: character specs, SVG rig plans, pose libraries, action timelines, HyperFrames packages and QA reports — all produced by the local character_animation tools. Beta: works, but expect rough edges.",
          zh: "本地的裝配角色動畫：角色規格、SVG 骨架計畫、姿勢庫、動作時間軸、HyperFrames 套件與 QA 報告——全由本地 character_animation 工具產出。Beta：可用但有粗糙處。"
        }
      },
      {
        slug: "talking-head",
        title: { en: "talking-head", zh: "talking-head 真人講者" },
        summary: { en: "Footage-led speaker videos.", zh: "以實拍為主的講者影片。" },
        tags: ["BETA", "FOOTAGE"],
        overview: {
          en: "Footage-led speaker videos — the source is real recorded footage of a person speaking, cut and enhanced with support visuals, captions and music. Beta pipeline.",
          zh: "以實拍為主的講者影片——來源是真人說話的錄影，再剪接並用輔助視覺、字幕與音樂強化。Beta 管線。"
        }
      },
      {
        slug: "screen-demo",
        title: { en: "screen-demo", zh: "screen-demo 螢幕演示" },
        summary: { en: "Screen recordings and walkthroughs.", zh: "螢幕錄製與操作導覽。" },
        tags: ["PRODUCTION", "SCREEN"],
        overview: {
          en: "Screen recordings and product walkthroughs. For CLI/terminal/install flows, OpenMontage prefers a synthetic TerminalScene (deterministic, privacy-safe) over OS-level capture; real capture is used when the demo is a real app UI or needs unpredictable live behaviour.",
          zh: "螢幕錄製與產品操作導覽。對於 CLI／終端機／安裝流程，OpenMontage 偏好用合成的 TerminalScene（可重現、隱私安全）取代作業系統層級的螢幕擷取；只有當演示是真實 App UI 或需要不可預測的即時行為時才用真實擷取。"
        }
      },
      {
        slug: "clip-factory",
        title: { en: "clip-factory", zh: "clip-factory 切片工廠" },
        summary: { en: "Many short clips from one long source.", zh: "從一支長片批量切出多支短片。" },
        tags: ["BETA", "SHORT-FORM"],
        overview: {
          en: "Short-form batch extraction: take one long source and produce many clips — find highlight moments, cut, reframe, caption. Beta pipeline aimed at high-volume short-form output.",
          zh: "短影音批量擷取：拿一支長片，批量產出多支短片——找出亮點時刻、剪接、重構圖、加字幕。針對高產量短影音的 Beta 管線。"
        }
      },
      {
        slug: "podcast-repurpose",
        title: { en: "podcast-repurpose", zh: "podcast-repurpose 播客再製" },
        summary: { en: "Podcast highlights and derivatives.", zh: "播客精華與衍生內容。" },
        tags: ["BETA", "AUDIO"],
        overview: {
          en: "Repurpose a podcast into highlights and derivative pieces — transcribe, find quotable segments, add visuals and captions for social distribution. Beta pipeline.",
          zh: "把播客再製成精華與衍生作品——轉錄、找出可引用片段、加上視覺與字幕以利社群分發。Beta 管線。"
        }
      },
      {
        slug: "documentary-montage",
        title: { en: "documentary-montage", zh: "documentary-montage 紀錄蒙太奇" },
        summary: { en: "Documentary-style montage edits.", zh: "紀錄片式的蒙太奇剪輯。" },
        tags: ["FOOTAGE", "MONTAGE"],
        overview: {
          en: "Documentary-style montage: assemble footage and archival material into a narrative montage with narration and score. One of the footage-led pipelines defined in pipeline_defs/.",
          zh: "紀錄片式蒙太奇：把實拍與典藏素材組成有敘事的蒙太奇，配上旁白與配樂。pipeline_defs/ 裡定義的以實拍為主的管線之一。"
        }
      },
      {
        slug: "hybrid",
        title: { en: "hybrid", zh: "hybrid 混合" },
        summary: { en: "Source footage plus support visuals.", zh: "實拍素材＋輔助視覺。" },
        tags: ["PRODUCTION", "HYBRID"],
        overview: {
          en: "Source-plus-support hybrid: combine real source footage with generated or stock support visuals — the most flexible pipeline for mixing live material with AI assets. Production-grade.",
          zh: "來源＋輔助的混合：結合真實實拍與生成／庫存的輔助視覺——把實拍素材與 AI 素材混搭時最彈性的管線。Production 級。"
        }
      },
      {
        slug: "avatar-spokesperson",
        title: { en: "avatar-spokesperson", zh: "avatar-spokesperson 虛擬代言" },
        summary: { en: "Presenter-led avatar or lip-sync videos.", zh: "由虛擬主播主導的 avatar 或對嘴影片。" },
        tags: ["PRODUCTION", "AVATAR"],
        overview: {
          en: "Presenter-led avatar / lip-sync videos using avatar tools (talking head, lip sync). The agent confirms the avatar provider and announces it before any paid generation call. Production-grade.",
          zh: "用 avatar 工具（talking head、對嘴）製作由主播主導的 avatar／對嘴影片。Agent 會在任何付費生成呼叫前確認並宣告 avatar provider。Production 級。"
        }
      },
      {
        slug: "localization-dub",
        title: { en: "localization-dub", zh: "localization-dub 在地化配音" },
        summary: { en: "Subtitle, dub and translated variants.", zh: "字幕、配音與翻譯版本。" },
        tags: ["BETA", "L10N"],
        overview: {
          en: "Localization and dubbing: produce subtitle, dub and translated variants of an existing video — transcription, translation, TTS in the target language, and subtitle generation. Beta pipeline.",
          zh: "在地化與配音：為既有影片產出字幕、配音與翻譯版本——轉錄、翻譯、目標語言 TTS 與字幕生成。Beta 管線。"
        }
      },
      {
        slug: "framework-smoke",
        title: { en: "framework-smoke", zh: "framework-smoke 煙霧測試" },
        summary: { en: "Minimal 2-stage smoke test.", zh: "最小的 2 階段煙霧測試。" },
        tags: ["TEST", "HARNESS"],
        overview: {
          en: "A test harness: a minimal 2-stage pipeline used to validate that the framework wiring (manifests, checkpoints, registry, stage skills) works end-to-end. Not for real production.",
          zh: "測試載具：一條最小的 2 階段管線，用來驗證框架接線（清單、檢查點、registry、階段技能）能端到端跑通。不用於真正的生產。"
        }
      }
    ]
  },

  /* ===================== 06 · TOOL FAMILIES ===================== */
  {
    type: "cards",
    id: "tools",
    title: { en: "Tool System (120+ modules)", zh: "工具系統（120+ 模組）" },
    subtitle: {
      en: "All tools inherit from BaseTool and are discovered via the registry. Multi-provider capabilities route through selectors — add a provider and the selector picks it up automatically.",
      zh: "所有工具繼承 BaseTool，並透過 registry 被發現。多 provider 的能力經由 selector 路由——新增 provider，selector 會自動接上。"
    },
    items: [
      {
        slug: "fam-selectors",
        title: { en: "Selectors", zh: "選擇器 Selectors" },
        summary: { en: "tts_selector · image_selector · video_selector — capability-level routing.", zh: "tts_selector · image_selector · video_selector —— 能力層級的路由。" },
        tags: ["ROUTING", "AUTO-DISCOVER"],
        overview: {
          en: "Three selector tools abstract multi-provider capabilities and auto-discover providers from the registry. tts_selector → all capability=tts tools; image_selector → all image_generation tools; video_selector → all video_generation tools. They route by user preference > availability > discovery order, and adapt input schemas between providers transparently.",
          zh: "三個 selector 工具把多 provider 能力抽象化，並從 registry 自動發現 provider。tts_selector → 所有 capability=tts 的工具；image_selector → 所有 image_generation 工具；video_selector → 所有 video_generation 工具。它們依「使用者偏好 > 可用性 > 發現順序」路由，並在 provider 之間透明地轉換輸入 schema。"
        }
      },
      {
        slug: "fam-video-gen",
        title: { en: "Video Generation", zh: "影片生成" },
        summary: { en: "Cloud, local-GPU and stock video providers.", zh: "雲端、本地 GPU 與庫存影片 provider。" },
        tags: ["GENERATION", "MOTION"],
        overview: {
          en: "Video generation providers (cloud / local GPU / stock) routed via video_selector — e.g. Seedance (the premium default for cinematic, multi-shot, lip-sync), Kling, Veo, Hunyuan, LTX, CogVideo and more. Read the tool's Layer-3 skill (ai-video-gen / seedance-2-0 / ltx2) before prompting.",
          zh: "影片生成 provider（雲端／本地 GPU／庫存），經 video_selector 路由——例如 Seedance（電影感、多鏡頭、對嘴的高階預設）、Kling、Veo、Hunyuan、LTX、CogVideo 等。寫 prompt 前先讀工具的第三層技能（ai-video-gen / seedance-2-0 / ltx2）。"
        }
      },
      {
        slug: "fam-image-gen",
        title: { en: "Image Generation", zh: "圖像生成" },
        summary: { en: "FLUX, Imagen, DALL-E, Recraft and more.", zh: "FLUX、Imagen、DALL-E、Recraft 等。" },
        tags: ["GENERATION", "STILLS"],
        overview: {
          en: "Image generation providers routed via image_selector — FLUX, Google Imagen, DALL-E / gpt-image-1, Recraft and others, plus local-GPU and stock options. The 'Candyland' and 'Mori no Seishin' README pieces used 12 FLUX images each, brought to life through Remotion's animation engine.",
          zh: "圖像生成 provider，經 image_selector 路由——FLUX、Google Imagen、DALL-E／gpt-image-1、Recraft 等，外加本地 GPU 與庫存選項。README 的「Candyland」與「Mori no Seishin」各用 12 張 FLUX 圖，再透過 Remotion 的動畫引擎活起來。"
        }
      },
      {
        slug: "fam-tts",
        title: { en: "Text-to-Speech", zh: "文字轉語音" },
        summary: { en: "ElevenLabs, Google TTS, OpenAI, Piper.", zh: "ElevenLabs、Google TTS、OpenAI、Piper。" },
        tags: ["AUDIO", "NARRATION"],
        overview: {
          en: "TTS providers routed via tts_selector: ElevenLabs, Google TTS (Chirp3-HD), OpenAI (e.g. the 'ash' voice), and local Piper. Narration is a first-class asset — the README pieces used Chirp3-HD and OpenAI voices for sub-dollar narration.",
          zh: "TTS provider，經 tts_selector 路由：ElevenLabs、Google TTS（Chirp3-HD）、OpenAI（例如 'ash' 嗓音）與本地 Piper。旁白是一級素材——README 的作品用 Chirp3-HD 與 OpenAI 嗓音，成本不到一美元。"
        }
      },
      {
        slug: "fam-music",
        title: { en: "Music & Sound", zh: "音樂與音效" },
        summary: { en: "Music generation, sound effects, user library.", zh: "音樂生成、音效、使用者音樂庫。" },
        tags: ["AUDIO", "MUSIC"],
        overview: {
          en: "Music and sound-effect generation. The agent surfaces the music plan at proposal time: check the user's music_library/ folder first, then generation APIs, then royalty-free sources — never silently defer it to the asset stage where a failure becomes expensive.",
          zh: "音樂與音效生成。Agent 在提案時就攤開音樂計畫：先檢查使用者的 music_library/ 資料夾，再來是生成 API，再來是免版稅來源——絕不默默把它拖到素材階段，因為那時失敗代價很高。"
        }
      },
      {
        slug: "fam-analysis",
        title: { en: "Analysis", zh: "分析" },
        summary: { en: "Transcription, scene detection, frame sampling.", zh: "轉錄、場景偵測、影格取樣。" },
        tags: ["ANALYSIS", "REFERENCE"],
        overview: {
          en: "Analysis tools: transcription (incl. WhisperX word-level captions), scene detection and frame sampling. These power the Reference Video workflow — when a user says 'make a video like this', the agent runs grounded reference analysis before proposing differentiated concepts.",
          zh: "分析工具：轉錄（含 WhisperX 字級字幕）、場景偵測與影格取樣。它們驅動「參考影片」工作流——當使用者說「做一支像這樣的影片」，agent 會先做有根據的參考分析，再提出有區隔的概念。"
        }
      },
      {
        slug: "fam-post",
        title: { en: "Video Post & Audio", zh: "影片後製與音訊" },
        summary: { en: "Compose, stitch, trim, mix, enhance (FFmpeg, local).", zh: "合成、拼接、裁切、混音、強化（FFmpeg，本地）。" },
        tags: ["POST", "LOCAL"],
        overview: {
          en: "Composition, stitching, trimming (video_compose / video_stitch / video_trimmer) and audio mixing/enhancement — all FFmpeg-based and always available locally. video_compose is the runtime-aware orchestrator that routes to Remotion / HyperFrames / FFmpeg.",
          zh: "合成、拼接、裁切（video_compose / video_stitch / video_trimmer）與音訊混音／強化——全部以 FFmpeg 為基礎，本地永遠可用。video_compose 是「感知 runtime」的編排器，會路由到 Remotion / HyperFrames / FFmpeg。"
        }
      },
      {
        slug: "fam-avatar-enh",
        title: { en: "Avatar & Enhancement", zh: "Avatar 與強化" },
        summary: { en: "Talking head, lip sync, upscale, bg removal, color grade.", zh: "對嘴主播、放大、去背、調色。" },
        tags: ["AVATAR", "ENHANCE"],
        overview: {
          en: "Avatar tools (talking head, lip sync) and enhancement tools (upscale, background removal, face enhance, color grading). Plus a local character_animation family: character specs, SVG rigs, pose libraries, action timelines, previews and QA.",
          zh: "Avatar 工具（對嘴主播、lip sync）與強化工具（放大、去背、臉部強化、調色）。外加本地的 character_animation 家族：角色規格、SVG 骨架、姿勢庫、動作時間軸、預覽與 QA。"
        }
      }
    ]
  },

  /* ===================== 07 · RENDER RUNTIMES ===================== */
  {
    type: "cards",
    id: "runtimes",
    title: { en: "Three Composition Runtimes", zh: "三種合成引擎" },
    subtitle: {
      en: "video_compose has three parallel render engines. render_runtime is locked at proposal and carried through edit_decisions — silent runtime swaps are forbidden. When both Remotion and HyperFrames are available, the agent MUST present both before locking.",
      zh: "video_compose 有三個並行的渲染引擎。render_runtime 在提案時鎖定，並原樣帶過 edit_decisions——禁止默默替換引擎。當 Remotion 與 HyperFrames 都可用時，agent「必須」在鎖定前同時呈現兩者。"
    },
    items: [
      {
        slug: "rt-ffmpeg",
        title: { en: "FFmpeg", zh: "FFmpeg" },
        summary: { en: "Video-only cuts, concat, trim, subtitle burn. Always available.", zh: "純影片剪接、串接、裁切、燒字幕。永遠可用。" },
        tags: ["LOCAL", "ALWAYS-ON"],
        overview: {
          en: "Requires only the ffmpeg binary (always available). Used for video-only cuts, concat, trim and subtitle burn-in. It can apply Ken Burns motion to stills when Remotion isn't available and wasn't locked — but converting an approved motion deliverable to a still-led FFmpeg version is forbidden.",
          zh: "只需 ffmpeg 執行檔（永遠可用）。用於純影片剪接、串接、裁切與燒字幕。當 Remotion 不可用且未被鎖定時，它可對靜圖套 Ken Burns 運鏡——但把已核准的「動態」成品改成「靜圖為主」的 FFmpeg 版本是被禁止的。"
        }
      },
      {
        slug: "rt-remotion",
        title: { en: "Remotion", zh: "Remotion" },
        summary: { en: "React composition: stills → animated video, charts, captions, avatar.", zh: "React 合成：靜圖→動畫影片、圖表、字幕、avatar。" },
        tags: ["REACT", "NODE"],
        overview: {
          en: "React-based composition (Node.js + remotion-composer/ + node_modules). Turns still images into animated video with spring physics, text/stat cards, charts, callouts, comparisons, word-level caption burn and a TalkingHead avatar. Stock scene types: text_card, stat_card, callout, comparison, hero_title, terminal_scene, anime_scene, bar/line/pie charts, kpi_grid, progress_bar.",
          zh: "以 React 為基礎的合成（Node.js + remotion-composer/ + node_modules）。把靜圖變成帶彈簧物理的動畫影片、文字／數據卡、圖表、callout、比較圖、字級字幕燒錄與 TalkingHead avatar。內建場景類型：text_card、stat_card、callout、comparison、hero_title、terminal_scene、anime_scene、長條／折線／圓餅圖、kpi_grid、progress_bar。"
        }
      },
      {
        slug: "rt-hyperframes",
        title: { en: "HyperFrames", zh: "HyperFrames" },
        summary: { en: "HTML/CSS/GSAP: kinetic typography, promos, website-to-video, SVG rigs.", zh: "HTML/CSS/GSAP：動態字體、宣傳片、網站轉影片、SVG 骨架。" },
        tags: ["HTML/GSAP", "NODE22"],
        overview: {
          en: "HTML/CSS/GSAP composition (Node ≥ 22 + FFmpeg + npx hyperframes). Best for kinetic typography, product promos, launch reels, website-to-video and registry-block-driven scenes with SVG character rigs. The 'atelier' (bespoke) composition mode hand-authors a fresh visual language per piece — reuse engine knowledge, never creative components.",
          zh: "HTML/CSS/GSAP 合成（Node ≥ 22 + FFmpeg + npx hyperframes）。最適合動態字體、產品宣傳、發表 reel、網站轉影片，以及由 registry block 驅動、帶 SVG 角色骨架的場景。「atelier」（量身訂製）合成模式為每件作品手寫全新的視覺語言——複用引擎知識，絕不複用創意元件。"
        }
      }
    ]
  },

  /* ===================== 08 · COST (bars) ===================== */
  {
    type: "bars",
    id: "cost",
    title: { en: "Real Production Cost (USD)", zh: "真實產出成本（美元）" },
    subtitle: {
      en: "Every README showcase ships with its full cost. Sub-dollar finished videos are the norm — these are the actual figures published with each piece.",
      zh: "README 上每支示範作品都附完整成本。「不到一美元」的成品是常態——以下是每件作品公布的實際數字。"
    },
    series: [
      { label: { en: "Alexandria", zh: "亞歷山卓圖書館" }, value: 0.02 },
      { label: { en: "Candyland", zh: "糖果國午後" }, value: 0.15 },
      { label: { en: "Mori (forest)", zh: "森之精神" }, value: 0.15 },
      { label: { en: "VOID ad", zh: "VOID 廣告" }, value: 0.69 },
      { label: { en: "Last Banana", zh: "最後香蕉" }, value: 1.33 }
    ]
  },

  /* ===================== 09 · SHOWCASE (quotes) ===================== */
  {
    type: "quotes",
    id: "showcase",
    title: { en: "Produced Through OpenMontage", zh: "由 OpenMontage 產出" },
    subtitle: {
      en: "A few finished pieces from the README — each one reproducible, with the full prompt, pipeline, tools and cost published.",
      zh: "幾支來自 README 的成品——每一支都可重現，並公布完整 prompt、管線、工具與成本。"
    },
    quotes: [
      {
        text: {
          en: "The Library at Alexandria — a 70-second history elegy. Five hand-authored scenes, OpenAI 'ash' narration, a free Pixabay strings score. Built in atelier (bespoke) mode, every scene crafted from scratch.",
          zh: "亞歷山卓圖書館——70 秒的歷史輓歌。五個手寫場景、OpenAI 'ash' 旁白、免費 Pixabay 弦樂配樂。以 atelier（量身訂製）模式打造，每個場景從零雕琢。"
        },
        by: "Atelier · $0.02"
      },
      {
        text: {
          en: "VOID — Neural Interface — a product ad made with just ONE API key (OpenAI). 4 gpt-image-1 images, TTS narration, auto-sourced royalty-free music, word-level subtitles via WhisperX, Remotion data viz. Zero manual asset work.",
          zh: "VOID — Neural Interface——只用「一把」API key（OpenAI）做出的產品廣告。4 張 gpt-image-1 圖、TTS 旁白、自動取得的免版稅音樂、WhisperX 字級字幕、Remotion 資料視覺化。零手動素材工作。"
        },
        by: "animated-explainer · $0.69"
      },
      {
        text: {
          en: "THE LAST BANANA — a 60-second Pixar-style short about a lonely banana who befriends a kiwi. 6 Kling motion clips via fal.ai, Chirp3-HD narration, royalty-free piano, TikTok-style word-level captions, Remotion composition.",
          zh: "THE LAST BANANA——60 秒皮克斯風短片，講一根孤單香蕉與奇異果交朋友。透過 fal.ai 的 6 段 Kling 動態片、Chirp3-HD 旁白、免版稅鋼琴、TikTok 風字級字幕、Remotion 合成。"
        },
        by: "cinematic · $1.33"
      },
      {
        text: {
          en: "SIGNAL FROM TOMORROW — a cinematic sci-fi trailer fully produced through OpenMontage: concept, script, scene plan, Veo-generated motion clips, soundtrack and Remotion composition.",
          zh: "SIGNAL FROM TOMORROW——完全由 OpenMontage 產出的電影感科幻預告：概念、腳本、分鏡、Veo 生成的動態片段、配樂與 Remotion 合成。"
        },
        by: "cinematic · trailer"
      }
    ]
  },

  /* ===================== 10 · FAQ (accordion) ===================== */
  {
    type: "accordion",
    id: "faq",
    title: { en: "Key Concepts", zh: "關鍵概念" },
    subtitle: {
      en: "The ideas that make OpenMontage different from a generic 'AI video' wrapper.",
      zh: "讓 OpenMontage 不同於一般「AI 影片」外殼的幾個關鍵概念。"
    },
    qa: [
      {
        q: { en: "Why is the intelligence in the instructions, not the code?", zh: "為什麼智慧在指令裡，而不在程式碼裡？" },
        a: {
          en: "Because creative and process decisions change constantly, while tool capabilities are stable. By keeping orchestration, review and checkpoint policy in skills + manifests (not Python), behaviour evolves by editing instructions. Python stays a thin layer of tools + persistence that rarely needs to change.",
          zh: "因為創意與流程決策不斷在變，而工具能力相對穩定。把編排、審查與檢查點政策放在技能＋清單（而非 Python）裡，行為就能靠改指令來演進。Python 維持為「工具＋儲存」的薄層，很少需要改動。"
        }
      },
      {
        q: { en: "What is 'Rule Zero'?", zh: "什麼是「Rule Zero（第零守則）」？" },
        a: {
          en: "Every video production request MUST go through a pipeline — no ad-hoc scripts calling tools directly, no skipping straight to API calls. The agent identifies the pipeline, reads its manifest, runs preflight, then executes stage by stage, reading each stage's director skill first.",
          zh: "每個影片製作請求都「必須」走管線——不准寫臨時腳本直接呼叫工具，不准跳過管線直接打 API。Agent 先辨識管線、讀清單、跑 preflight，再逐階段執行，且每階段先讀它的導演技能。"
        }
      },
      {
        q: { en: "Templated vs. Atelier — what's the difference?", zh: "Templated（樣板）與 Atelier（訂製）差在哪？" },
        a: {
          en: "Templated assembles stock scene-types (text_card, stat_card, bar_chart…) into the Explainer/Cinematic compositions — fast, cheap, reliable, and the reason most videos look alike. Atelier hand-authors the composition from scratch: bespoke scenes, a one-off theme, motion written for this piece. The rule: reuse engine knowledge, never creative components. Default to atelier for hero work.",
          zh: "Templated 把內建場景類型（text_card、stat_card、bar_chart…）組進 Explainer/Cinematic 合成——快、便宜、可靠，也是多數影片長得很像的原因。Atelier 從零手寫合成：量身場景、一次性主題、為這支作品而寫的動態。原則是：複用引擎知識，絕不複用創意元件。重點作品預設用 atelier。"
        }
      },
      {
        q: { en: "What are canonical artifacts and checkpoints?", zh: "什麼是 canonical artifact 與 checkpoint？" },
        a: {
          en: "Each stage produces exactly one canonical artifact (brief, script, scene_plan, asset_manifest, edit_decisions, render_report, publish_log) validated against a JSON schema — the contract for the next stage. Checkpoints persist progress and can be completed, failed, awaiting_human or in_progress; completed/awaiting_human checkpoints must include the canonical artifact.",
          zh: "每個階段恰好產出一個 canonical artifact（brief、script、scene_plan、asset_manifest、edit_decisions、render_report、publish_log），並通過 JSON schema 驗證——這就是交給下一階段的合約。Checkpoint 保存進度，狀態可為 completed、failed、awaiting_human 或 in_progress；completed／awaiting_human 的 checkpoint 必須包含該 canonical artifact。"
        }
      },
      {
        q: { en: "Does the agent decide everything silently?", zh: "Agent 會默默自己決定一切嗎？" },
        a: {
          en: "No. The Decision Communication Contract requires announcing the exact tool, provider, model and reason before any paid generation, asking before major changes (provider/model/runtime swaps, dropping narration or music), escalating blockers explicitly, and never making unilateral substitutions when the approved path is blocked.",
          zh: "不會。「決策溝通合約」要求：任何付費生成前先宣告確切的工具、provider、模型與原因；重大改動前先詢問（換 provider／模型／runtime、拿掉旁白或音樂）；遇到阻塞要明確上報；當核准路徑被擋住時，絕不擅自替換。"
        }
      },
      {
        q: { en: "Which AI agents can drive it?", zh: "哪些 AI agent 可以驅動它？" },
        a: {
          en: "Any of them. The repo ships CLAUDE.md, CODEX.md, CURSOR.md, COPILOT.md, AGENTS.md and .windsurfrules — all pointing at the single source of truth (PROJECT_CONTEXT.md + AGENT_GUIDE.md) so Claude Code, Codex, Cursor, Copilot, Windsurf and others can all run the same system.",
          zh: "都可以。Repo 附了 CLAUDE.md、CODEX.md、CURSOR.md、COPILOT.md、AGENTS.md 與 .windsurfrules——全部指向同一個真實來源（PROJECT_CONTEXT.md ＋ AGENT_GUIDE.md），讓 Claude Code、Codex、Cursor、Copilot、Windsurf 等都能跑同一套系統。"
        }
      }
    ]
  },

  /* ===================== 11 · STRUCTURE (prose) ===================== */
  {
    type: "prose",
    id: "structure",
    title: { en: "Project Structure", zh: "專案結構" },
    subtitle: {
      en: "How the repo is laid out, and where the source of truth for each concern lives.",
      zh: "Repo 的配置方式，以及每件事的「真實來源」住在哪裡。"
    },
    blocks: [
      {
        type: "h3",
        text: { en: "Key Directories", zh: "關鍵目錄" }
      },
      {
        type: "ul",
        items: {
          en: [
            "pipeline_defs/ — declarative YAML pipeline manifests (the process).",
            "skills/ — Layer 2: stage director skills + meta skills + INDEX.md (the how).",
            ".agents/skills/ — Layer 3: 78 vendor/technology skills (the raw API knowledge).",
            "tools/ — BaseTool subclasses by capability: audio, video, avatar, character, analysis, enhancement, graphics, subtitle, capture, publishers.",
            "schemas/ — JSON schemas for artifacts, checkpoints, pipeline manifests, styles.",
            "styles/ — visual playbooks (clean-professional, flat-motion-graphics, minimalist-diagram, anime-ghibli).",
            "remotion-composer/ — React composition components; lib/ — checkpoint, config, pipeline loader, media profiles.",
            "projects/ — per-run workspace (gitignored): artifacts, assets, renders/final.mp4."
          ],
          zh: [
            "pipeline_defs/ —— 宣告式 YAML 管線清單（流程）。",
            "skills/ —— 第二層：階段導演技能＋meta 技能＋INDEX.md（如何做）。",
            ".agents/skills/ —— 第三層：78 個廠商／技術技能（原始 API 知識）。",
            "tools/ —— 依能力分類的 BaseTool 子類：audio、video、avatar、character、analysis、enhancement、graphics、subtitle、capture、publishers。",
            "schemas/ —— artifact、checkpoint、管線清單、風格的 JSON schema。",
            "styles/ —— 視覺 playbook（clean-professional、flat-motion-graphics、minimalist-diagram、anime-ghibli）。",
            "remotion-composer/ —— React 合成元件；lib/ —— checkpoint、config、管線載入器、媒體設定檔。",
            "projects/ —— 每次執行的工作區（gitignored）：artifacts、assets、renders/final.mp4。"
          ]
        }
      },
      {
        type: "h3",
        text: { en: "Source of Truth", zh: "真實來源" }
      },
      {
        type: "ul",
        items: {
          en: [
            "AGENT_GUIDE.md — the agent contract: tool inventory, pipeline selection, stage agents, protocols.",
            "PROJECT_CONTEXT.md — shared architecture and conventions (all platform agent files point here).",
            "tools/tool_registry.py — what tools exist, queried at runtime, never from memory.",
            "docs/ARCHITECTURE.md — the architecture deep-dive."
          ],
          zh: [
            "AGENT_GUIDE.md —— agent 合約：工具清單、管線選擇、階段 agent、各種協定。",
            "PROJECT_CONTEXT.md —— 共用架構與慣例（所有平台 agent 檔都指向這裡）。",
            "tools/tool_registry.py —— 有哪些工具，執行期查詢，絕不憑記憶。",
            "docs/ARCHITECTURE.md —— 架構深入解析。"
          ]
        }
      },
      {
        type: "p",
        text: {
          en: "License: AGPLv3. OpenMontage describes itself as the first open-source agentic video production system, and reached #1 'Repository of the Day' on GitHub Trending.",
          zh: "授權：AGPLv3。OpenMontage 自我定位為第一個開源的 agentic 影片製作系統，並曾登上 GitHub Trending「Repository of the Day」第一名。"
        }
      }
    ]
  },

  /* ===================== 12 · CTA ===================== */
  {
    type: "cta",
    id: "source",
    title: { en: "Read the Source", zh: "前往原始碼" },
    text: {
      en: "OpenMontage is open source (AGPLv3). Explore the pipelines, tools and skills — or point your AI coding assistant at AGENT_GUIDE.md and make a video.",
      zh: "OpenMontage 是開源專案（AGPLv3）。去看看那些管線、工具與技能——或把你的 AI coding assistant 指向 AGENT_GUIDE.md，做一支影片。"
    },
    link: {
      label: { en: "View on GitHub", zh: "在 GitHub 上查看" },
      url: "https://github.com/calesthio/OpenMontage"
    }
  }

];
