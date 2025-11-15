import { Outlet } from "react-router-dom";
import ScrollToTop from "./utils/ScrollToTop.jsx";
import { PuzzleProvider } from "./context/PuzzleContext.jsx";

function App() {
  return (
    <>
      <PuzzleProvider>
        <ScrollToTop />
        <Outlet />
      </PuzzleProvider>
    </>
  );
}

export default App;
