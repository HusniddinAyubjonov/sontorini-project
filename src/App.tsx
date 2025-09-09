import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/home/Home";
import ActiveRelaxing from "./pages/active-relaxing/ActiveRelaxing";
import NumberPage from "./pages/number/NumberPage";
import News from "./pages/news/News";
import Contacts from "./pages/contacts/Contacts";
import Gallery from "./pages/gallery/Gallery";
import Reviews from "./pages/reviews/Reviews";
import Booking from "./pages/booking/Booking";
import NotFoundPage from "./pages/404page/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/number" element={<NumberPage />}></Route>
        <Route path="/relax" element={<ActiveRelaxing />}></Route>
        <Route path="/news" element={<News />}></Route>
        <Route path="/booking" element={<Booking />}></Route>
        <Route path="/contacts" element={<Contacts />}></Route>
        <Route path="/gallery" element={<Gallery />}></Route>
        <Route path="/reviews" element={<Reviews />}></Route>
        <Route path="*" element={<NotFoundPage />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
