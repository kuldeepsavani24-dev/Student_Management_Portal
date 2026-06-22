
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="container">
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/students" element={<Students />} />

          <Route
            path="/students/:id"
            element={<StudentDetails />}
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />

        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;
