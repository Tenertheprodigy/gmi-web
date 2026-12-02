"use client";
import Image from "next/image";
import Link from "next/link";
import { Search, X, Leaf } from "lucide-react";
import { useState } from "react";
import { categories, type Product } from "@/config/products";
import { Reveal } from "./motion";
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link
        href={`/products/${product.slug}`}
        className="product-image"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw"
        />
        {!product.confirmed && (
          <span className="example-tag">Proposed category</span>
        )}
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.description}</p>
        <Link className="text-link" href={`/contact?product=${product.slug}`}>
          Enquire about this product
        </Link>
      </div>
    </article>
  );
}
export function Catalogue({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All products");
  const filtered = products.filter(
    (p) =>
      (category === "All products" || p.category === category) &&
      `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="catalogue-toolbar">
        <label className="search-field">
          <Search size={20} />
          <span className="sr-only">Search products</span>
          <input
            type="search"
            placeholder="Search agricultural products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              <X size={18} />
            </button>
          )}
        </label>
        <span className="result-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </span>
      </div>
      <div
        className="category-filters"
        role="group"
        aria-label="Filter by product category"
      >
        {["All products", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
          >
            {c}
          </button>
        ))}
      </div>
      {products.some((p) => !p.confirmed) && (
        <p className="review-notice">
          Preview catalogue: these are proposed examples awaiting company
          confirmation. They do not indicate stock, availability or export
          capacity.
        </p>
      )}
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <Reveal key={p.slug}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Leaf size={38} />
          <h2>
            {products.length
              ? "No matching products"
              : "Tell us what you’re looking for."}
          </h2>
          <p>
            {products.length
              ? "Try another search or select a different category."
              : "Our confirmed product catalogue is being prepared. Share your procurement requirements to begin a conversation; availability is confirmed individually."}
          </p>
          {products.length ? (
            <button
              className="button button-green"
              onClick={() => {
                setSearch("");
                setCategory("All products");
              }}
            >
              Clear filters
            </button>
          ) : (
            <Link className="button button-green" href="/contact">
              Discuss Your Requirements
            </Link>
          )}
        </div>
      )}
    </>
  );
}
