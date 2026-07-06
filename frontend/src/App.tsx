import { BrowserRouter, Route, Routes } from "react-router-dom";
import useCurrentUser from "./hooks/useCurrentUser";
import Home from "./pages/Home";

function App() {
  useCurrentUser();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
