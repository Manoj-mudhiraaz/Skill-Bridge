# SkillBridge – Practical Learning Through Voice

SkillBridge is a voice-first learning prototype for students who need practice applying classroom knowledge to real-world situations.

## Core demo flow
1. Choose a speaking language (English India, Telugu, or Hindi).
2. Start a fresher job interview practice session.
3. Listen to each question using text-to-speech.
4. Answer using the microphone (speech recognition) or type as a fallback.
5. Receive automated practice feedback, a score, and a sample stronger answer.
6. Complete all three questions and see a session score.

## Run locally
You can open `index.html` in Chrome or Edge. Microphone speech recognition works best when served from localhost or HTTPS.

## Run with Docker
Make sure Docker Desktop is running, then from this project folder run:

```bash
docker build -t skillbridge .
docker run --rm -p 8080:80 skillbridge
```

Open http://localhost:8080

## Browser support
Use a recent version of Google Chrome or Microsoft Edge and allow microphone access. Speech recognition availability can vary by browser and device. If voice recognition is unavailable, the answer text box remains available as a fallback. Speech playback uses the browser's built-in speech synthesis.

## Privacy and limitations
- This prototype does not send or store answers on a server.
- Speech recognition is provided by the browser and may rely on browser/vendor services.
- Feedback scoring is a simple demonstration heuristic, not an AI hiring assessment.
- This is an educational practice tool, not a guarantee of job readiness.

## Project structure
- `index.html` – app structure
- `style.css` – responsive interface
- `app.js` – voice interaction and feedback logic
- `Dockerfile` – one-command container setup
