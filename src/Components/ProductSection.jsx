"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

// Sample data: replace with your real products, prices and images
const products = [
  { id: 1, name: "Jute Tote Bag", category: "Bags", price: 650, oldPrice: 800, image: "/products/tote.jpg" },
  { id: 2, name: "Jute Sling Bag", category: "Bags", price: 550, image: "/products/sling.jpg" },
  { id: 3, name: "Braided Table Mat Set", category: "Home Decor", price: 480, oldPrice: 560, image: "/products/mat.jpg" },
  { id: 4, name: "Hanging Plant Holder", category: "Home Decor", price: 350, image: "/products/planter.jpg" },
  { id: 5, name: "Storage Basket", category: "Storage", price: 720, image: "/products/basket.jpg" },
  { id: 6, name: "Desk Organizer", category: "Storage", price: 420, image: "/products/organizer.jpg" },
  { id: 7, name: "Jute Wall Hanging", category: "Home Decor", price: 900, oldPrice: 1100, image: "/products/wall.jpg" },
  { id: 8, name: "Jute Coin Purse", category: "Bags", price: 220, image: "/products/purse.jpg" },
  { id: 9, name: "Jute Laptop Sleeve", category: "Bags", price: 780, image: "/products/sleeve.jpg" },
  { id: 10, name: "Jute Coaster Set", category: "Home Decor", price: 250, image: "/products/coaster.jpg" },
  { id: 11, name: "Jute Laundry Basket", category: "Storage", price: 850, oldPrice: 1000, image: "/products/laundry.jpg" },
  { id: 12, name: "Jute Pen Holder", category: "Storage", price: 180, image: "/products/pen.jpg" },
  { id: 13, name: "Jute Shopping Bag", category: "Bags", price: 420, image: "/products/product-13.jpg" },
  { id: 14, name: "Jute Lunch Bag", category: "Bags", price: 480, image: "/products/product-14.jpg" },
  { id: 15, name: "Jute Backpack", category: "Bags", price: 1200, image: "/products/product-15.jpg" },
  { id: 16, name: "Jute Clutch", category: "Bags", price: 390, image: "/products/product-16.jpg" },
  { id: 17, name: "Jute Lamp Shade", category: "Home Decor", price: 950, image: "/products/product-17.jpg" },
  { id: 18, name: "Jute Floor Rug", category: "Home Decor", price: 1500, image: "/products/product-18.jpg" },
  { id: 19, name: "Jute Cushion Cover", category: "Home Decor", price: 450, image: "/products/product-19.jpg" },
  { id: 20, name: "Jute Photo Frame", category: "Home Decor", price: 320, image: "/products/product-20.jpg" },
  { id: 21, name: "Jute Fruit Basket", category: "Storage", price: 520, image: "/products/product-21.jpg" },
  { id: 22, name: "Jute Tissue Box", category: "Storage", price: 300, image: "/products/product-22.jpg" },
  { id: 23, name: "Jute File Holder", category: "Storage", price: 350, image: "/products/product-23.jpg" },
  { id: 24, name: "Jute Bottle Carrier", category: "Storage", price: 280, image: "/products/product-24.jpg" },
];

const categories = ["All", ...new Set(products.map((p) => p.category))];

const ROWS_PER_PAGE = 3;

// Must match the grid-cols classes below (2, 3, 4 and 6 columns)
function getColumns() {
  if (window.matchMedia("(min-width: 1280px)").matches) return 6;
  if (window.matchMedia("(min-width: 1024px)").matches) return 4;
  if (window.matchMedia("(min-width: 768px)").matches) return 3;
  return 2;
}

function subscribe(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function ProductCard({ product, added, onAdd }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { name, category, price, oldPrice, image } = product;
  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EFE6D6]">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-[#6B5432]">
            {name}
          </div>
        ) : (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        )}
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-[#2F4A35] px-2 py-1 text-xs font-semibold text-white">
            {discount}% off
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <p className="text-xs text-gray-500">{category}</p>
        <h3 className="mt-1 text-sm font-semibold text-gray-900 sm:text-base">{name}</h3>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-base font-bold text-[#2F4A35] sm:text-lg">৳{price}</span>
          {oldPrice && <span className="text-sm text-gray-400 line-through">৳{oldPrice}</span>}
        </p>
        <button
          type="button"
          onClick={() => onAdd(product.id)}
          className={`mt-3 w-full rounded-lg border border-[#2F4A35] py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A5A] ${
            added ? "bg-[#2F4A35] text-white" : "text-[#2F4A35] hover:bg-[#2F4A35] hover:text-white"
          }`}
        >
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export default function ProductSection() {
  const [active, setActive] = useState("All");
  const [cart, setCart] = useState([]);
  const [rows, setRows] = useState(ROWS_PER_PAGE);
  const columns = useSyncExternalStore(subscribe, getColumns, () => 6);
  const limit = rows * columns;

  const visible = active === "All" ? products : products.filter((p) => p.category === active);
  const addToCart = (id) => setCart((items) => (items.includes(id) ? items : [...items, id]));

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-[#C49A5A]/40 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Our handmade collection</h2>
            <p className="mt-2 max-w-md text-gray-600">
              Eco-friendly jute products, crafted by hand with love.
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => {
                  setActive(category);
                  setRows(ROWS_PER_PAGE);
                }}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === category
                    ? "bg-[#2F4A35] text-white"
                    : "bg-[#EFE6D6] text-[#4A3A22] hover:bg-[#E4D6BC]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {visible.slice(0, limit).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              added={cart.includes(product.id)}
              onAdd={addToCart}
            />
          ))}
        </div>

        {limit < visible.length && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setRows((n) => n + ROWS_PER_PAGE)}
              className="rounded-full bg-[#2F4A35] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#24392A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A5A]"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}