import { useEffect, useState } from "react";
import AdminPage from "./admin/AdminPage";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import StickyMobileCTA from "./components/StickyMobileCTA";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";
import KolamDivider from "./components/KolamDivider";

import Hero from "./sections/Hero";
import Legacy from "./sections/Legacy";
import Specials from "./sections/Specials";
import OrderOnline from "./sections/OrderOnline";
import WhyComeBack from "./sections/WhyComeBack";
import ShopExperience from "./sections/ShopExperience";
import Gallery from "./sections/Gallery";
import Reviews from "./sections/Reviews";
import Location from "./sections/Location";
import FinalCTA from "./sections/FinalCTA";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  if (hash.startsWith("#/admin")) return <AdminPage />;

  return (
    <div className="min-h-screen bg-page">
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Legacy />
        <Specials />
        <OrderOnline />
        <KolamDivider />
        <WhyComeBack />
        <ShopExperience />
        <KolamDivider />
        <Gallery />
        <Reviews />
        <Location />
        <FinalCTA />
      </main>

      <Footer />
      <StickyMobileCTA />
      <FloatingActions />
    </div>
  );
}
