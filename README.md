# Where's the Pokemon? (A Photo Tagging App)

A fast, interactive web app where users identify characters hidden inside detailed images. Built with React and Firebase for a smooth, real-time experience.

## Features

- Click-to-find gameplay with character markers and sprites
- Timer and leaderboard integration (Firebase)
- Responsive layout and polished UI with Tailwind CSS
- Smooth scrolling to sections and hash navigation
- Multiple Puzzles Support
- Confetti and completion dialog on puzzle finish

## Tech stack

- React + Vite
- Firebase Firestore
- React Router
- Tailwind CSS
- Custom Hooks & Services architecture

## Getting started

### Prerequisites

- Node.js v16+ and npm (or pnpm/yarn)
- Firebase project + Firestore configured

### Install

```bash
cd photo-tagging-app
npm install
```

### Development

```bash
npm run dev
```

## Project Structure

```txt
src/
├── components/
├── firebase/
│   ├── leaderboardService.js
│   ├── puzzlesService.js
│   └── firebaseConfig.js
├── utils/
├── App.jsx
├── main.jsx
└── routes.jsx
```

## Credits

This project uses artwork for educational purposes only.

- Puzzle Images: Collected from Pinterest — original artists unknown. If you are the creator of any image used in this project and would like it removed or credited properly, please reach out.

## License

MIT
