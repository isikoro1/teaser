# TEASER — Handover (2026-12-05)
Read README.md, AGENTS.md and docs/SPEC.md first. Prototype branch feat/browser-mvp.
## Product
High-quality promotional creatives for X, Google Play, YouTube trailers and Shorts, with minimal manual effort. Avoid conventional timeline editing. Target presets currently choose aspect ratio only; platform-specific compliance not yet verified. Google Play workflow needs verification (YouTube promo URL rather than direct MP4 upload).
## Implementation
React/TypeScript/Vite, local Canvas renderer shared by preview and MediaRecorder export. No backend or paid API. 15 seconds, 720p, nominal 30 fps, silent, six assets max (50 MB each), two provisional visual styles. Native MP4 only; unsupported browsers show an error. No WebM mislabeled as MP4.
## Verification
Source created; build, browser testing, actual MP4 playback and visual quality NOT verified. No deployment. Run npm install, npm run build, npm run dev using Node 22.12+; test image/video mixes, portrait/landscape, cancel, unsupported codec, mobile memory, output playback and actual duration/frame rate. Check browser background throttling, video synchronization, asset cleanup and long text legibility. Add lockfile and automated tests.
## Next priorities
1. Verify actual MP4 on desktop and mobile; evaluate WebCodecs/muxer or fallback if needed.
2. Upgrade typography, transitions, pacing, music and shot selection; compare against real promotional videos.
3. One-click generation, optional copy and platform-aware safe areas/length; verify official platform specs.
4. URL capture later, with SSRF safeguards and separate service if necessary.
No personal information, secrets, paid API, deployment or visibility changes without approval.

## 追加のユーザー要件
最終目標はアプリを渡すだけで録画から編集・出力まで完了すること。動画素材入力も維持。詳細と段階案は SPEC.md。Web URL自動撮影を先行候補とし、APK等は別途検討。自動撮影は未実装。

## 広告成果・選好学習の構想
動画と投稿文の生成、投稿URLの追跡、人間の比較評価と実際の広告成果による継続改善を将来構想として記録した。詳細は [LEARNING.md](LEARNING.md)。未実装であり、外部API・自動投稿・学習利用規約の確認が必要。

## Verification checklist
See [VERIFICATION.md](VERIFICATION.md). Runtime checkout blocked by DNS in current environment; full build and output remain unverified.

## 2026-12-06 verification update
The isolated existing engine compiled and generated two real H.264 MP4s in Chromium (portrait image, landscape mixed image/video); full decoding and preview cancellation passed. A non-monotonic DTS warning occurred in each decode. See VERIFICATION.md for exact results and limitations. A dependency-free HTML verification UI was created as a conversation artifact. The React application itself has not been built or tested; npm and GitHub direct DNS access still unavailable. No deployment. Next: reproducible repository test harness, lockfile/CI, timestamp integrity and device testing.

## 2026-12-06 v0.2 experiment
User rejected v0.1 as negative added value: smaller footage, meaningless copy, no benefit relative to direct posting. New isolated experiment: [highlight](../experiments/highlight/index.html). Select one video; sample frame differences; suggest a contiguous 15-second window when activity is concentrated, otherwise recommend original (also for <=18 seconds). No crop, overlay or forced resize; source audio via media element captureStream. Original and candidate shown side by side. This is an exploratory heuristic, not semantic editing or evidence of improved advertising quality. React MVP unchanged. See VERIFICATION.md.
