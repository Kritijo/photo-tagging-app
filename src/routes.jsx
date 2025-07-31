import App from "./App";
import Home from "./components/Home";
import Game from "./components/Game";
import ErrorPage from "./ErrorPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, path: "/", element: <Home /> },
      { path: "/game/:puzzleId", element: <Game /> },
    ],
  },
];

export default routes;
