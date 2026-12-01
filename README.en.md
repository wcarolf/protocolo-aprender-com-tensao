# !PROTOCOLO A.C.T — !APRENDER COM TENSÃO! (Learn Under Tension)

**Created By Ana Caroliny** · *No more problems, I have the solution!*

🇧🇷 [Português](README.md) · 🇺🇸 English

> 🚧 **Work in progress.** Rules, timings, exercises and videos will keep changing as I use it. Expect rough edges. Suggestions are welcome in [Issues](https://github.com/wcarolf/protocolo-aprender-com-tensao/issues) (please don't include personal data).

▶️ **[Try it in your browser](https://wcarolf.github.io/protocolo-aprender-com-tensao/)** · no sign-up, no password (interface in Portuguese)

My personal study system: active practice in programming logic, Python, SQL, JSON, networking/APIs and AI Engineering. I solve under tension on desktop; on my phone I read, break down and write code in the gaps of my day. The app's interface is in Portuguese.

![Protocol on desktop and Code Workshop on mobile](docs/imagens/capa.png)

## The problem

I needed to practice Python, SQL and everything else required to grow. With answers one click away, it is easy to mistake **recognizing** a solution for **being able to build it**. I created Protocolo A.C.T so I try before I look anything up. It is my first vibe coding and web development project, built together with Claude.

The other half of the idea: I wanted to **study while working**, using the breaks. That is why the mobile side matters.

🎬 [Watch the demo](docs/demo.mp4) (uses sample answers)

## How it works

1. **Stages in each module:** Beginner → Intermediate → Advanced → **Everyday applications**, with problems that reveal neither level nor technique.
2. **Tension:** the screen turns from green to red, in fullscreen, with paste disabled and no timer. Each exercise states its planned thinking time.
3. **Explain and test:** after answering, I explain my approach and answer a scenario question ("what would change if the input were empty?").
4. **Mandatory rest:** each exercise has its own. The next one only unlocks when the countdown ends.
5. **"I'm stuck":** I record what I tried and my question, and move on without seeing the answer.
6. **Tension Notebook:** after each stage, what I sent, what was expected, why it did not pass and where to research, **without the solution**.
7. **Times:** shown only when the whole module is done, planned versus used.

| Under tension | Mandatory rest |
|---|---|
| ![Exercise](docs/imagens/exercicio.png) | ![Rest](docs/imagens/descanso.png) |
| **Tension Notebook** | **Study videos** |
| ![Notebook](docs/imagens/caderno-de-tensao.png) | ![Videos](docs/imagens/videos.png) |

## Content

68 exercises: 12 each for Logic, Python, SQL, JSON and Networking/APIs, plus 8 in a final AI Engineering phase. A **study videos tab** lists Brazilian Portuguese videos by subject on desktop and mobile. In the public version they play inside the app (official YouTube player); in my private version they open on YouTube. They belong to their authors.

## On mobile: read, break down, write

**Interpretation practice:** 24 problems in three levels, no editor, with a reading routine inspired by [UMPIRE](https://github.com/codepath/compsci_guides/wiki/UMPIRE-Interview-Strategy), [PRIMM](https://static.teachcomputing.org/pedagogy/QR11-PRIMM.pdf) and [How to Design Programs](https://htdp.org/2019-02-24/part_preface.html).

**Code Workshop:** 6 short mixed blocks, 24 activities: **break down** a piece of code, **predict** its output, and **write** Python functions and SQL queries by typing (paste is blocked), with a symbol key bar.

💡 Step-by-step **hint balloons** help you think without giving the answer. Drafts are saved, and **feedback appears only after you submit the block**: where the code structure went wrong (with the line), what to improve, and a reasoning checklist.

> The analyzer runs on your device. It **reads the code structure** but **does not run the program** or prove it is correct, and it can miss mistakes. My private version also has an optional AI review, instructed not to hand over the solution.

| Hint balloon | Typing on the phone | Feedback at the end |
|---|---|---|
| ![Hint](docs/imagens/oficina.png) | ![Editor](docs/imagens/oficina-editor.png) | ![Feedback](docs/imagens/oficina-retorno.png) |

## Timing

Thinking and rest times depend on level and exercise type and live in [`src/js/tempos.js`](src/js/tempos.js). Rest is mandatory; thinking time is a reference. They are starting values, **not scientifically proven** to be optimal. Alternating effort and rest is inspired by learning science.

## Tech and quality

- Vanilla HTML, CSS and JavaScript ES modules, no framework (Google Fonts only)
- Rules separated from screens, one file per responsibility
- [Written rules](REGRAS.md) (in Portuguese) and a Playwright end-to-end test
- Fullscreen API, PBKDF2 credential (Web Crypto), delegated events, double-click protection
- Responsive layout, reduced-motion support
- Content Security Policy, validated backup import and security checks
- Claude Artifacts runtime: private database, owner check, backup download and AI grading of open answers

## Two ways to run it

| | Public version (GitHub Pages) | Private version (Claude Artifact) |
|---|---|---|
| Who | anyone with the [link](https://wcarolf.github.io/protocolo-aprender-com-tensao/) | only me |
| Access | no sign-up, no password | owner account + password |
| Progress | stays in each visitor's browser | my private synced database |
| Open answers | self-assessment checklist | AI grading |
| Videos | play inside the app | YouTube links |

They are **separate**: nothing done in the public version reaches me, and it has no connection to my account, data or computer. See [SECURITY.md](SECURITY.md) (in Portuguese).

```bash
python -m http.server 8000        # run locally, then open http://localhost:8000
python tests/teste_fluxo.py       # protocol rules (takes a few minutes)
python tests/teste_publico.py     # public version
python tests/teste_oficina.py     # mobile Code Workshop
python tests/teste_seguranca.py   # security and privacy checks
```

## Known limitations

- Fullscreen and paste blocking discourage cheating but cannot prevent it.
- Answer keys are in the source code.
- The PIN is a screen lock. Data protection comes from the owner-only database rule.
- AI grading can be wrong, and the app does not execute the code you write.
- The Workshop analyzer uses simple checks: it can miss errors or flag unusual styles. Workshop drafts are not part of the JSON backup yet.
- Tests use a **simulated** database, grader and video player; they do not replace real use.
- The security checks are not a professional audit.

---

**Created By Ana Caroliny** · *No more problems, I have the solution!*

© 2026 Ana Caroliny. Using the app through the link is free. To copy or redistribute the code, please ask me.
