import Footer from "../components/Footer";
import Hero from "../components/hero";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="hero bg-base-200 py-16">
        <Hero />
      </section>

      {/* Product Highlights */}
      <section className="py-16 px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow">
        {[
          {
            title: "Fast",
            desc: "Optimized with Next.js App Router & API routes.",
          },
          { title: "Secure", desc: "Authentication powered by NextAuth.js." },
          {
            title: "Simple",
            desc: "Minimal, clean UI with Tailwind & DaisyUI.",
          },
        ].map((item) => (
          <div key={item.title} className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
