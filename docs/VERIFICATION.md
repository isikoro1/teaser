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
