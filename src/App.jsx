import { Outlet } from "react-router-dom";
import ScrollToTop from "./utils/ScrollToTop.jsx";

function App() {
  return (
    <>
        <ScrollToTop />
        <Outlet />
    </>
  );
}

export default App;
