import { useEffect, useState } from "react";
import AppPromoBanner from "../components/Home/AppPromoBanner";
import Features from "../components/Home/Features";
import Hero from "../components/Home/Hero";
import HomeCategories from "../components/Home/HomeCategories";
import Newsletter from "../components/Home/Newsletter";
import PopularProducts from "../components/Home/PopularProduct";
import Loading from "../components/Loading";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {loading ? (
        <Loading />
      ) : (
        <>
          <Hero />
          <Features />
          <HomeCategories />
          <PopularProducts />
          <AppPromoBanner />
          <Newsletter />
        </>
      )}
    </div>
  );
};

export default Home;
