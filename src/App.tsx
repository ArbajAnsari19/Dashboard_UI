import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lighting from "./components/Lighting";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Lighting /> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
