export default function Footer() {
  return (
    <footer className="footer p-10 bg-base-200 text-base-content mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
      <aside>
        <span className="text-2xl font-bold">NextMart</span>
        <p>
          A simple product management app.
          <br />
          Built with Next.js & NextAuth.
        </p>
      </aside>
      <nav>
        <h6 className="footer-title">Links</h6>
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
        <h6 className="footer-title">About</h6>
        <div className="flex gap-2 flex-col mt-5">
        <a
          href="https://nextjs.org"
          target="_blank"
          className="link link-hover"
        >
          Next.js
        </a>
        <a
          href="https://next-auth.js.org"
          target="_blank"
          className="link link-hover"
        >
          NextAuth
        </a>
        <a
          href="https://daisyui.com"
          target="_blank"
          className="link link-hover"
        >
          DaisyUI
        </a>
        </div>
      </nav>
    </footer>
  );
}
