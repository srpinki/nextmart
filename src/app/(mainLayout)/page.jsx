import FeaturedProducts from "../components/FeaturedProducts ";
import Footer from "../components/Footer";
import Hero from "../components/hero";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="hero bg-base-200 py-12">
        <Hero />
      </section>

      {/*Featured Product */}
      <FeaturedProducts />

      <Footer />
    </div>
  );
}
