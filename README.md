<p align="center">
  <img src="docs/icon.png" alt="CourseRadar" width="120" />
</p>

# CourseRadar
Read more about it [here](https://github.com/eyezackk/courseradar)!

A Chrome extension that tells you what you're getting into before you sign up for a course. There's a small landing page in `docs/` too (open `docs/index.html`, or switch on GitHub Pages for the `/docs` folder).

Open a course page on uio.no or ntnu.no and it gives you a quick summary, the prerequisites, how hard the course actually is (based on real grade stats), what past students thought of it, and a chat that can estimate what grade you'd get.

![demo](docs/demo.gif)

## What it does

**Badges on the course page.** A difficulty badge (and a prerequisites badge, if there are any) show up right next to the course title. Hover for average grade and pass rate.

![badges](docs/screenshots/badges-hover.png)

**Analysis.** Plain-English summary, required vs. recommended prerequisites, key topics. Handy when the course page is in Norwegian and half of it is boilerplate.

<img src="docs/screenshots/analysis.png" width="320">

**Grades.** Grade distribution per semester, pass rate over time, average grade. The difficulty rating is calculated from the last three semesters.

<img src="docs/screenshots/grades.png" width="320">

**Reviews.** Student evaluations, translated to English.

<img src="docs/screenshots/reviews.png" width="320">

**Predict.** Chat with it about your background and it'll tell you what grade is realistic, using the actual grade stats for that course.

<img src="docs/screenshots/predict.png" width="320">

**Dependency chain.** If a course has required prerequisites, you can open the full chain of what you need to have taken first.

![prereq tree](docs/screenshots/prereq-tree.png)

## Running it

There are two parts: a small backend (it talks to the LLM) and the extension itself.

You need Node 20.6 or newer, and an API key from [Anthropic](https://console.anthropic.com/) and/or [OpenRouter](https://openrouter.ai/).

### Backend

```sh
cd backend
npm install
cp .env.example .env   # then put your key(s) in .env
npm start
```

It runs on `http://localhost:3100`. Check `http://localhost:3100/health` to see which providers it picked up.

If you set both keys, Anthropic is used first and OpenRouter is the fallback if a call fails. Set `LLM_PROVIDER=openrouter` if you want it the other way around. Models can be changed with `ANTHROPIC_MODEL` and `OPENROUTER_MODEL`.

### Extension

1. Go to `chrome://extensions` and turn on Developer mode
2. Click "Load unpacked" and pick the `extension/` folder
3. Open a course page, for example `https://www.uio.no/studier/emner/matnat/ifi/IN5290/`

The backend has to be running or you'll just get errors in the popup. If you change the port, update it in `extension/src/shared/constants.js` and in `host_permissions` in `extension/manifest.json`.

## How it works

```
course page ──► content script ──► background worker ──► backend (localhost:3100) ──► Claude
                  (badges)                                   │
                                                             └──► karakterweb.no (grades + reviews)
```

The popup talks to the background worker, and the worker talks to the backend. The extension is plain JS modules, no build step, and every file is under 300 lines.

```
extension/src/
  shared/        pure logic used everywhere: grade maths, course URL detection, translations, DOM helper
  background/    service worker: handlers/ (one per action) and services/ (tab + page helpers)
  content/       scripts that run on course pages (page text extraction, title badges)
  popup/         the popup UI
    components/    reusable bits: card, navbar, state views, difficulty pills, score ring...
    pages/         one folder per tab: analysis, grades, reviews, predict
    services/      messaging to the worker, grades cache, opening the dependency page
  prereq-tree/   the dependency chain page
  styles/        tokens, base, components/ and pages/ (the popup), plus the tree page's own css

backend/src/
  routes/        thin express routes
  services/      llm/ (anthropic, openrouter, fallback), grades/ (scraper), courses/ (page fetching, prerequisite tree)
  prompts/       the prompts, kept out of the code that sends them
  middleware/    cors lockdown and error handling
```

The backend only accepts requests from the extension (CORS is locked to `chrome-extension://`) and only listens on 127.0.0.1, so random websites can't burn through your API credits.

## Tests

```sh
cd backend && npm test
cd extension && npm test
```

They cover the pure bits: grade maths, difficulty rating, course URL detection, the dependency graph layout, and the scraper's parsing. The UI itself isn't tested automatically.
