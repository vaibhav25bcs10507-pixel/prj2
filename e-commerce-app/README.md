# E-Commerce Product Explorer & Cart Management App

A complete, responsive e-commerce frontend application built with React, Vite, and Tailwind CSS. The application simulates the core shopping experience of an online store, allowing users to browse products, manage a cart, and complete a checkout flow.

## 🚀 Features

- **Product Exploration**: Browse products in a responsive grid layout.
- **Search & Filtering**: Real-time debounced search, category filters, price range filters, and sorting (price, rating).
- **Product Details**: View comprehensive product details, image galleries, and related products.
- **Wishlist Management**: Save and manage favorite products.
- **Shopping Cart**: Add/remove items, adjust quantities, and view a dynamic order summary.
- **Checkout Flow**: Robust form validation for shipping and payment details using `react-hook-form` and `yup`.
- **Responsive UI**: Beautiful, mobile-first design leveraging Tailwind CSS and Framer Motion.

## 🛠️ Tech Stack

- **Framework**: React 18 (bootstrapped with Vite)
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM
- **State Management**: React Context API & Custom Hooks
- **API Client**: Axios (integrated with the [Fake Store API](https://fakestoreapi.com/))
- **Form Handling & Validation**: React Hook Form + Yup
- **UI Components & Icons**: React Icons, Swiper, Framer Motion, React Toastify

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the application directory:
   ```bash
   cd e-commerce-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

### Building for Production

To create a production-ready build, run:
```bash
npm run build
```
The optimized files will be generated in the `dist/` directory.

## 📂 Project Structure

```text
src/
├── components/    # Reusable UI elements (Navbar, ProductCard, Filters, etc.)
├── context/       # React Context providers (CartContext, WishlistContext)
├── hooks/         # Custom hooks (useProducts, useCart, useDebounce, etc.)
├── pages/         # Route components (Home, Products, Cart, Checkout, etc.)
├── services/      # API communication logic (axios configuration)
├── utils/         # Helper functions (e.g., price formatting)
├── App.jsx        # Main routing setup
└── main.jsx       # Application entry point
```
