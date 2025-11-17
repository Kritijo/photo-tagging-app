import App from "./App";
import Home from "./components/Home";
import Game from "./components/Game";
import ErrorPage from "./ErrorPage";
import LeaderBoard from "./components/Leaderboard";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, path: "/", element: <Home /> },
      { path: "/game/:puzzleId", element: <Game /> },
      { path: "/game/:id/:title/leaderboard", element: <LeaderBoard /> },
    ],
  },
];

export default routes;
