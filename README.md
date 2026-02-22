# Admin Panel Demo

Demo admin panel for managing application state.
This project uses a fully mocked backend (RTK Query + fakeBaseQuery + localStorage).

## Features

- Announcement editor
- Application availability switch
- Light / dark theme switcher
- Mocked API layer (no real backend)

## Tech stack

- React + TypeScript
- Vite
- Redux Toolkit Query
- Ant Design
- Tailwind CSS

## How to run locally

```bash
npm install
npm run dev
```
**Open in browser** http://localhost:5173

## Project structure

- `shared` – common utilities, API layer, configuration  
- `features` – business features (e.g. announcement editor)  
- `widgets` – layout and UI composition  
- `pages` – route-level components  
