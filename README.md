# React Projects

A collection of React practice projects, each built to learn a specific set of React concepts (state, components, props, etc.).

## Projects

| # | Project | Concepts | Source |
|---|---------|----------|--------|
| 1 | [Flash Cards](./Flash-Cards) | Components, state, props, derived state | [roadmap.sh](https://roadmap.sh/projects/flash-cards) |
| 2 | [Quiz App](./Quiz-App) | Components, state, props, event handling, conditional rendering, list rendering | [roadmap.sh](https://roadmap.sh/projects/quiz-app) |
| 3 | [Weather App](./Weather-App) | useEffect, data fetching, AbortController, debouncing, useRef, lifting state up, Geolocation API, environment variables | [roadmap.sh](https://roadmap.sh/projects/weather-app) |

## Tech Stack

- **React** (with Vite)
- JavaScript
- Tailwind CSS
- Lucide React
- [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api) (Weather App)

## Running a project

Each project is self-contained. To run one:

```bash
cd <project-folder>
npm install
npm run dev
```

> **Weather App** needs a free Visual Crossing API key. Create `Weather-App/.env` with:
>
> ```
> VITE_VISUAL_CROSSING_API_KEY=your_key_here
> ```
