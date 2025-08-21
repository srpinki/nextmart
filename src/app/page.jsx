
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";


export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="hero bg-base-200 py-16">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Welcome to NextMart</h1>
            <p className="py-6">
              Find, view, and manage products with ease.
              Built using Next.js 15, NextAuth, Prisma & DaisyUI.
            </p>
            <a href="/products" className="btn btn-primary">Explore Products</a>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-16 px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow">
        {[
          { title: "Fast", desc: "Optimized with Next.js App Router & API routes." },
          { title: "Secure", desc: "Authentication powered by NextAuth.js." },
          { title: "Simple", desc: "Minimal, clean UI with Tailwind & DaisyUI." },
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
