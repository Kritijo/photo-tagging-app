# Photo Tagging App

A small React + Vite project for tagging photos and a simple game view. This README covers how to install, run, and debug the app locally.

## Features

- Client-side routing with React Router
- Small photo assets under `src/assets`
- `Home` and `Game` components
- Scroll-to-top helper when navigating

## Quick start

Requirements:

- Node.js 16+ (or compatible LTS)
- npm or yarn

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser (Vite's default). If the port differs, check the terminal output.

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Project structure

- `src/` - main source files
	- `App.jsx` - top-level app with an `Outlet` for nested routes
	- `routes.jsx` - route definitions (Home, Game)
	- `components/` - `Home.jsx`, `Game.jsx`
	- `utils/ScrollToTop.jsx` - scroll helper
	- `assets/` - image files

## Known gotcha (routing)

If you find the app loads a blank page with no console errors, check `src/routes.jsx`. The example project references `ErrorPage` in the route config:

```js
errorElement: <ErrorPage />
```

If `ErrorPage` isn't imported or defined the router may have trouble resolving the route tree at runtime. Fix options:

1. Import or create an `ErrorPage` component and export it. Example:

```jsx
function ErrorPage() {
	return <div>Something went wrong</div>;
}
export default ErrorPage;
```

2. Remove the `errorElement` field from the route config until you add a proper component.

I noticed `ErrorPage` was commented out in `src/routes.jsx`. If you'd like, I can add a minimal `ErrorPage` component for you now.

## Troubleshooting

- If nothing renders and the browser console shows no error, verify the router is mounted in `src/main.jsx` and that `createRoot` targets the correct DOM node (id `root`) in `index.html`.
- Ensure the `index.html` has a `<div id="root"></div>` placeholder.
- If you changed the port or host in Vite config, check the terminal for the dev server URL.

## Next steps

- Add a friendly `ErrorPage` component (I can add it). 
- Add tests and TypeScript if you want stronger safety.

## License

MIT