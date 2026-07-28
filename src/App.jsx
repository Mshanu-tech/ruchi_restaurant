import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import MobileBottomNav from "./components/MobileBottomNav";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
const MenuPage = lazy(() => import("./pages/MenuPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const CateringPage = lazy(() => import("./pages/CateringPage"));

export default function App() {
  return (
    <div className="relative">
      <LoadingScreen />
      <Navbar />
      <ScrollToTop />

      <main>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/catering" element={<CateringPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <MobileBottomNav />
      <FloatingButtons />
    </div>
  );
}
