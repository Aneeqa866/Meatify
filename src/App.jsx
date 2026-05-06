import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";
import WhyPearl from "./pages/Whypearl";
import Aboutus from "./pages/Aboutus";
import Contactus from "./pages/Contactus";
import Navbar from "./components/Navbar";
import MobileNavbar from "./components/MobileNavbar";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={
          <>
            <Navbar />
            <MobileNavbar />
            <Home />
            <Products />
            <WhyPearl />
            <Aboutus />
            <Contactus />
          </>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;