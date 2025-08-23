# 🛍️ NextMart - Next.js E-Commerce Store 

A modern and feature-rich e-commerce web application built with **Next.js 15 (App Router)**, **NextAuth.js** for authentication, and **MongoDB** as the database.  
The app includes public product pages and a protected dashboard where authenticated users can manage products.

---

## 🚀 Features

### Public Pages
- 🏠 Landing page with **Navbar**, **Hero section**, **Featured products**, and **Footer**.
- 🛒 Products list page (`/products`) to browse all available products.
- 📄 Product details page (`/products/[id]`) for full product information.
- 🔍 Responsive product cards with hover effects, smooth zoom-in, and **"View Details"** button.
- No login required to explore products.

### Authentication
- 🔑 **NextAuth.js** integration for login via **Google OAuth** or **email/password credentials**.
- After login, users are redirected to `/dashboard`.
- Logout option available in Navbar.
- Authentication-protected routes — only logged-in users can access the dashboard.

### Dashboard (Protected)
- ➕ Add new products (`/dashboard/add-product`) with name, description, price, brand, size, and color.
- ✏️ Update or ❌ Delete products (`/dashboard/manage-products`).
- 📊 Sidebar-based **Dashboard UI** with navigation.
- 📱 Fully responsive with mobile sidebar toggle.

### Extra Enhancements
- 🌗 **Light/Dark mode toggle**.
- ✅ Toasts for success/error messages.
- ⏳ Loading states during API calls.
- Clean **DaisyUI + TailwindCSS** components for styling.

---

## 🛠 Technologies Used
- **Next.js 15 (App Router)**
- **NextAuth.js** (Google & Credentials Authentication)
- **MongoDB with Mongoose** (Database)
- **React** (Frontend logic)
- **Tailwind CSS + DaisyUI** (Styling)
- **React Icons** (UI icons)
- **Vercel** (Deployment)

---

## 📁 Folder Structure

```bash
app/
├─ (mainlayout)/
│  ├─ layout.js           # Layout with Navbar & Footer
│  ├─ page.js             # Landing page
│  ├─ products/
│  │  ├─ page.js          # Products list
│  │  └─ [id]/page.js     # Product details
│  
│
├─ (authlayout)/
│  ├─ layout.js           # Home page layout 
││ ├─ login/
│  │  ├─ page.js          # login page


├─ (dashboard)/
│  ├─ layout.js           # Dashboard layout with sidebar
│  ├─ page.js             # Dashboard home
│  ├─ add-product/page.js # Add product form
│  
│
├─ api/
│  ├─ auth/[...nextauth]/route.js  # NextAuth config
│  └─ products/
│     ├─ route.js         # GET all, POST new product
│
components/
├─ Navbar.js
├─ Footer.js
├─ ThemeToggle.js
├─ ProductCard.js

lib/
└─ mongodb.js             # MongoDB connection


| Route                        | Description            | Auth      |
| ---------------------------- | ---------------------- | --------- |
| `/`                          | Landing page           | Public    |
| `/products`                  | Product list           | Public    |
| `/products/[id]`             | Product details        | Public    |
| `/login`                     | Login/Register page    | Public    |
| `/dashboard`                 | Dashboard home         | Protected |
| `/dashboard/add-product`     | Add new product        | Protected |
| `/dashboard/manage-products` | Update/Delete products | Protected |


📌 Notes

Only authenticated users can access /dashboard/* routes. Others are redirected to /login.

MongoDB is the primary database.

Login, Error and 404 pages do not display Navbar/Footer for a cleaner experience.

Product cards have hover animations for eye-catching UI.


🌐 Live Demo

🔗 Deployed on Vercel

