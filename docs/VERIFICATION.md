# MVP verification
## Local
Node 22.12+; npm install; npm run build; npm run dev.
Use a synthetic image and a short synthetic video, then export portrait and landscape MP4. Verify actual container/codec, duration, dimensions and decoded frames using ffprobe/ffmpeg. Test cancellation and unsupported browsers. Do not treat file extension or MIME as proof.
## Acceptance
- TypeScript and Vite build pass.
- Output decodes, expected dimensions (720x1280 or 1280x720), approximately 15 seconds, no frozen showcase or blank frames.
- Compare rendered frames with preview; verify text and transitions visually.
- Test mobile Chrome and Safari separately; unsupported export must report a clear error.
## Current blocker
The current execution environment cannot resolve github.com, so checkout and full build could not be run here. Connector reads/writes work. No actual MP4 verification yet.

## 2026-12-06: isolated engine verification
GitHub/npm DNS still unavailable in execution environment. Reconstructed the five current engine TypeScript modules from connector reads (no functional changes), compiled with local tsc --strict --skipLibCheck --target ES2022 --module commonjs, and bundled into a standalone HTML test UI (conversation artifact, not the React application). Chromium 144 headless via Playwright executed the UI. Browser supported video/mp4;codecs=avc1.42001f. Synthetic image portrait export: H.264 MP4, 720x1280, 14.998167 s, approximately 30 fps, 0.93 MB. Synthetic image + 3-second H.264 video landscape export: H.264 MP4, 1280x720, 15.028167 s, approximately 30 fps, 2.21 MB. Both files decoded fully using FFmpeg; each produced one non-monotonic DTS warning in null muxer. Preview cancellation passed. Actual standalone HTML was injected via Playwright set_content because managed Chromium blocks file:// navigation; direct local-file opening on user devices not tested. Full React/Vite build, Safari/mobile, frame-by-frame visual quality, timestamp issue and upload compatibility remain unverified. No deployment. The engine tests are positive evidence, not complete MVP acceptance.

## 2026-12-06 v0.2 highlight experiment
Standalone HTML tested via Chromium Playwright set_content on synthetic 35-second 640x360 H.264/AAC input (10s static, 15s moving pattern, 10s static). Selected 10.5–25.5 seconds; output H.264/Opus MP4, 640x360, video duration 15.132367s, audio duration 15.067062s. FFmpeg decoded output with two non-monotonic DTS warnings. AAC recording unsupported in test browser; Opus fallback may not be accepted by social platforms. No real-game quality, short/static fallback, local file launch, mobile or full React build verification yet. No deployment. Experiment source recorded separately from old MVP.
