export default function Footer() {
  return (
    <div className="bg-[#020817]">
      <footer className="footer p-10 text-base-content mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 text-white w-full max-w-7xl mx-auto">
        <aside>
          <div className="flex justify-baseline items-center gap-2 text-primary text-2xl font-bold text-left mb-3">
            <a href="/">
              <span className="text-3xl">🛍️</span> NextMart
            </a>
          </div>
          <p>
            Your ultimate destination for premium products. We curate the best
            items to enhance your lifestyle and productivity.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Quick Links</h6>
          <div className="flex gap-2 flex-col mt-5">
            <a href="/" className="link link-hover">
              Home
            </a>
            <a href="/products" className="link link-hover">
              Products
            </a>
            <a href="/login" className="link link-hover">
              Login
            </a>
          </div>
        </nav>
        <nav>
          <h6 className="footer-title">Categories</h6>
          <div className="flex gap-2 flex-col mt-5">
            <a href="#" target="_blank" className="link link-hover">
              Electronics
            </a>
            <a href="#" target="_blank" className="link link-hover">
              Wearables
            </a>
            <a href="#" target="_blank" className="link link-hover">
              Gaming
            </a>
          </div>
        </nav>
      </footer>
    </div>
  );
}
