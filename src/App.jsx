import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Experimental from "./pages/Experimental";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Experimental />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;