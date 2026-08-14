import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

import Home from "./pages/Home";
import ArticeDetails from "./pages/ArticeDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/article/:id" element={<ArticeDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;