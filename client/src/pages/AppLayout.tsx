import { Outlet } from "react-router-dom";
import Banner from "../components/Banner";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSidebar";
import FavoritesSidebar from "../components/FavoritesSidebar";

const AppLayout = () => {
  return (
    <>
      <Banner />
      <Navbar />
      <main
        className="min-h-screen"
        style={{ backgroundColor: "var(--color-app-cream)" }}
      >
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
      <FavoritesSidebar />
    </>
  );
};

export default AppLayout;
