# Roman Couch TV starter

Files:
- `index.html` — TV launcher. Open in Microsoft Edge on Xbox Series S.
- `remote.html` — iPhone remote/settings page.
- `worker.js` — Cloudflare Worker command relay.

## Setup
1. Create a GitHub repo named `roman-couch-tv`.
2. Upload `index.html` and `remote.html` to the repo root; enable GitHub Pages from Settings → Pages → Deploy from branch → main/root.
3. Create a Cloudflare Worker and paste `worker.js`.
4. Add a KV namespace named `TV_REMOTE`; bind it to the Worker as `TV_REMOTE`.
5. Add Worker secret `REMOTE_KEY` with a long random value. Deploy.
6. Open the GitHub Pages `index.html` on Xbox Edge. Open `remote.html` on iPhone. On remote, enter Worker URL and same secret, then Save & Connect.

## Notes / limitations
- This is a starter prototype, not a native Xbox app. Edge may limit popups, background polling, and keyboard/controller behavior.
- The phone commands require a reachable deployed Worker + KV binding.
- Real weather uses Open-Meteo and defaults to New Castle, Delaware. Edit coordinates on phone remote.
- Streaming-service tiles open their websites; sign-in and playback depend on each service's browser support.
- Photo URL must be a publicly reachable image URL. Browser can't access private iPhone Photos directly; use a hosted image link.
- For security, use a unique long secret and do not publish it in the GitHub repo. This simple prototype uses it only in the phone remote and Worker.
- Settings message handling is a prototype; weather/location and backdrop controls may require refresh or later code wiring.
