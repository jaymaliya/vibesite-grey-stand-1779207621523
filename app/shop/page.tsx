"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "1",
    name: "Signature Two-Tiered Cake",
    price: 128,
    description: "A masterwork in matcha. Two tiers of ceremonial-grade sponge, layered with silken ganache and crowned with a flawless mirror glaze.",
    tags: ["Signature", "Rich"],
    type: "Cakes",
    intensity: "Rich",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "Signature Two-Tiered Cake",
  },
  {
    id: "2",
    name: "Forest Mist Layer Cake",
    price: 96,
    description: "Delicate layers of light and dark matcha sponge, separated by a gossamer cream. A study in contrast and balance.",
    tags: ["Balanced"],
    type: "Cakes",
    intensity: "Balanced",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "Forest Mist Layer Cake",
  },
  {
    id: "3",
    name: "Celadon Petit Fours",
    price: 42,
    description: "Bite-sized confections glazed in pale celadon matcha. A gentle introduction to the world of ceremonial pastry.",
    tags: ["Mild", "New"],
    type: "Pastries",
    intensity: "Mild",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "Celadon Petit Fours",
  },
  {
    id: "4",
    name: "Jade Éclair Collection",
    price: 58,
    description: "French choux pastry meets Japanese precision. Filled with a rich matcha custard, finished with a verdant glaze.",
    tags: ["Rich"],
    type: "Pastries",
    intensity: "Rich",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "Jade Éclair Collection",
  },
  {
    id: "5",
    name: "The Ceremony Set",
    price: 175,
    description: "A curated gift set for the connoisseur. Includes a selection of our finest cakes and pastries, presented in signature atelier packaging.",
    tags: ["Set", "Gift"],
    type: "Sets",
    intensity: "Balanced",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "The Ceremony Set",
  },
  {
    id: "6",
    name: "Spring Mochi Pastry",
    price: 36,
    description: "Soft mochi wrapped around a delicate matcha cream filling. Light, yielding, and utterly refined.",
    tags: ["Mild", "Seasonal"],
    type: "Pastries",
    intensity: "Mild",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdRNieEeJa8laMHEYBan08kMw5vMmIFzFz3eCG2fr6Ky3jVKiHjaM4bcwKZ_cjAz64tTmqj9r8sSu3IwZ7CRnaZpKvn3lE8Dk6dL7mm1acpq8MvS6xLzK8CWT6RCPQytHpUL9xzOjiAN0azP3UZD0h2o_64iDQl2gtKwyjx5KdWkZGf2d9mpZ1ThVwsQTJWT1lUL88uakeoWrpy7Y4iXKMrMsLu7tAkNNyNTe2EiI0Gsz8jtUVQcON4bv2FYY6eBR0IUgD4EFs9j39",
    alt: "Spring Mochi Pastry",
  },
];

export default function ShopPage() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();
  const [activeType, setActiveType] = useState("All");
  const [activeIntensity, setActiveIntensity] = useState("All");
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  const typeFilters = ["All", "Cakes", "Pastries", "Sets"];
  const intensityFilters = ["All", "Mild", "Balanced", "Rich"];

  const filteredProducts = products.filter((p) => {
    const typeMatch = activeType === "All" || p.type === activeType;
    const intensityMatch = activeIntensity === "All" || p.intensity === activeIntensity;
    return typeMatch && intensityMatch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
          font-family: 'Material Symbols Outlined';
        }

        .page-enter {
          animation: pageEnter 0.5s ease forwards;
        }

        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .grid-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .grid-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .card-hover {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .card-hover:hover {
          box-shadow: 0px 8px 32px rgba(0,0,0,0.08);
          transform: translateY(-2px);
        }

        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-lift:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(23, 57, 1, 0.25);
        }

        .btn-lift:active {
          transform: translateY(0);
        }

        .img-zoom {
          transition: transform 0.7s ease;
        }

        .img-zoom:hover {
          transform: scale(1.05);
        }

        * {
          font-family: 'Inter', sans-serif;
        }

        h1, h2, h3, .font-headline {
          font-family: 'Playfair Display', serif;
        }
      `}</style>

      <div
        className="page-enter"
        style={{
          backgroundColor: "#fcf9f8",
          color: "#1c1b1b",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            backgroundColor: "#fcf9f8",
            borderBottom: "1px solid #c3c9b9",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "16px 48px",
            }}
            className="px-4 md:px-[48px]"
          >
            {/* Brand Logo */}
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "32px",
                lineHeight: "40px",
                fontWeight: 600,
                color: "#173901",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "-0.01em",
              }}
            >
              Matcha Atelier
            </button>

            {/* Desktop Nav */}
            <nav style={{ display: "flex", gap: "32px" }} className="hidden md:flex">
              <button
                onClick={() => router.push("/shop")}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#173901",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid #173901",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "color 0.3s",
                  letterSpacing: "0.05em",
                }}
              >
                Shop
              </button>
              <button
                onClick={() => router.push("/")}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#43493d",
                  background: "none",
                  border: "none",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "color 0.3s",
                  letterSpacing: "0.05em",
                }}
                onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#173901")}
                onMouseOut={(e) => ((e.target as HTMLElement).style.color = "#43493d")}
              >
                Our Story
              </button>
              <button
                onClick={() => router.push("/")}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#43493d",
                  background: "none",
                  border: "none",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "color 0.3s",
                  letterSpacing: "0.05em",
                }}
                onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#173901")}
                onMouseOut={(e) => ((e.target as HTMLElement).style.color = "#43493d")}
              >
                Account
              </button>
            </nav>

            {/* Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button
                onClick={() => router.push("/checkout")}
                style={{
                  position: "relative",
                  color: "#173901",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "40px",
                  width: "40px",
                  opacity: 0.8,
                  transition: "opacity 0.2s",
                }}
                onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.8")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>
                  shopping_bag
                </span>
                {totalItems > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "4px",
                      right: "4px",
                      backgroundColor: "#456730",
                      color: "#fff",
                      borderRadius: "50%",
                      width: "16px",
                      height: "16px",
                      fontSize: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 600,
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  color: "#173901",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "40px",
                  width: "40px",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div
              style={{
                backgroundColor: "#fcf9f8",
                borderTop: "1px solid #c3c9b9",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <button
                onClick={() => { router.push("/shop"); setMobileMenuOpen(false); }}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 700, color: "#173901", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
              >
                Shop
              </button>
              <button
                onClick={() => { router.push("/"); setMobileMenuOpen(false); }}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 600, color: "#43493d", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
              >
                Our Story
              </button>
              <button
                onClick={() => { router.push("/"); setMobileMenuOpen(false); }}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 600, color: "#43493d", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
              >
                Account
              </button>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main style={{ flexGrow: 1, width: "100%" }}>
          {/* Header Section */}
          <section
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "80px 48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
            className="px-4 md:px-[48px] py-[80px]"
          >
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 5vw, 48px)",
                lineHeight: "clamp(44px, 6vw, 56px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#173901",
                marginBottom: "16px",
              }}
            >
              The Collection
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "18px",
                lineHeight: "28px",
                fontWeight: 400,
                color: "#43493d",
                maxWidth: "42rem",
              }}
            >
              A curated selection of artisanal delicacies, where the ancient precision of Japanese tea ceremonies meets
              the delicate artistry of French patisserie. Discover your perfect shade of green.
            </p>
          </section>

          {/* Filters Section */}
          <section
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              marginBottom: "64px",
            }}
            className="px-4 md:px-[48px]"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                padding: "16px 0",
                borderBottom: "1px solid #c3c9b9",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              {/* Type Filter */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#73796c",
                  }}
                >
                  Type
                </span>
                {typeFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveType(filter)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      padding: "8px 16px",
                      borderRadius: "0.125rem",
                      border: "none",
                      cursor: "pointer",
                      transition: "background-color 0.2s, color 0.2s",
                      backgroundColor: activeType === filter ? "#c5efa9" : "transparent",
                      color: activeType === filter ? "#173901" : "#43493d",
                    }}
                    onMouseOver={(e) => {
                      if (activeType !== filter) {
                        (e.currentTarget as HTMLElement).style.color = "#173901";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeType !== filter) {
                        (e.currentTarget as HTMLElement).style.color = "#43493d";
                      }
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Intensity Filter */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#73796c",
                  }}
                >
                  Intensity
                </span>
                {intensityFilters.filter(f => f !== "All").map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveIntensity(activeIntensity === filter ? "All" : filter)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      padding: "8px 16px",
                      borderRadius: "0.125rem",
                      cursor: "pointer",
                      transition: "border-color 0.2s, background-color 0.2s, color 0.2s",
                      backgroundColor: activeIntensity === filter ? "#173901" : "transparent",
                      color: activeIntensity === filter ? "#ffffff" : "#1c1b1b",
                      border: activeIntensity === filter ? "1px solid #173901" : "1px solid #c3c9b9",
                    }}
                    onMouseOver={(e) => {
                      if (activeIntensity !== filter) {
                        (e.currentTarget as HTMLElement).style.borderColor = "#173901";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeIntensity !== filter) {
                        (e.currentTarget as HTMLElement).style.borderColor = "#c3c9b9";
                      }
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Product Grid */}
          <section
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              paddingBottom: "80px",
            }}
            className="px-4 md:px-[48px]"
          >
            <div
              ref={gridRef}
              className={`grid-reveal ${gridVisible ? "visible" : ""}`}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(1, 1fr)",
                gap: "24px",
              }}
            >
              <style>{`
                @media (min-width: 640px) {
                  .product-grid { grid-template-columns: repeat(2, 1fr) !important; }
                }
                @media (min-width: 768px) {
                  .product-grid { grid-template-columns: repeat(3, 1fr) !important; }
                }
              `}</style>

              <div
                className="product-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(1, 1fr)",
                  gap: "24px",
                  width: "100%",
                }}
              >
                {filteredProducts.length === 0 ? (
                  <div
                    style={{
                      gridColumn: "1 / -1",
                      textAlign: "center",
                      padding: "80px 24px",
                      color: "#43493d",
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: "48px", marginBottom: "16px", display: "block", color: "#73796c" }}>
                      search_off
                    </span>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 600, color: "#173901", marginBottom: "8px" }}>
                      No products found
                    </p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "#43493d" }}>
                      Try adjusting your filters.
                    </p>
                  </div>
                ) : (
                  filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      added={!!addedIds[product.id]}
                      onAdd={() => handleAddToCart(product)}
                      onView={() => router.push("/product")}
                      visible={gridVisible}
                    />
                  ))
                )}
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer
          style={{
            borderTop: "1px solid #c3c9b9",
            padding: "32px 48px",
            backgroundColor: "#fcf9f8",
            textAlign: "center",
          }}
          className="px-4 md:px-[48px]"
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#73796c",
            }}
          >
            © 2024 Matcha Atelier. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  );
}

function ProductCard({
  product,
  index,
  added,
  onAdd,
  onView,
  visible,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    description: string;
    tags: string[];
    image: string;
    alt: string;
  };
  index: number;
  added: boolean;
  onAdd: () => void;
  onView: () => void;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="card-hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        border: "1px solid #c3c9b9",
        backgroundColor: "#fcf9f8",
        padding: "8px",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 80}ms`,
        transitionDuration: "0.5s",
        cursor: "pointer",
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/5",
          overflow: "hidden",
          backgroundColor: "#f6f3f2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={product.image}
          alt={product.alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.7s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />

        {/* Tags */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            display: "flex",
            gap: "8px",
          }}
        >
          {product.tags.map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: "rgba(45, 80, 22, 0.2)",
                color: "#c4efa3",
                padding: "4px 8px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                backdropFilter: "blur(4px)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Quick View Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(252, 249, 248, 0.4)",
            backdropFilter: "blur(2px)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={onView}
            className="btn-lift"
            style={{
              backgroundColor: "#2d5016",
              color: "#ffffff",
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              padding: "12px 32px",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#173901")}
            onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#2d5016")}
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          padding: "0 8px 8px",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px",
            lineHeight: "32px",
            fontWeight: 600,
            color: "#173901",
          }}
        >
          {product.name}
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "16px",
            lineHeight: "24px",
            fontWeight: 400,
            color: "#43493d",
            marginTop: "4px",
          }}
        >
          {product.description}
        </p>

        {/* Price & Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "12px",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "24px",
              fontWeight: 600,
              color: "#173901",
            }}
          >
            ${product.price}
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={onView}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "10px 16px",
                border: "1px solid #c3c9b9",
                backgroundColor: "transparent",
                color: "#43493d",
                cursor: "pointer",
                borderRadius: "0.125rem",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#173901";
                (e.currentTarget as HTMLElement).style.color = "#173901";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#c3c9b9";
                (e.currentTarget as HTMLElement).style.color = "#43493d";
              }}
            >
              Details
            </button>
            <button
              onClick={onAdd}
              className="btn-lift"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "10px 16px",
                border: "none",
                backgroundColor: added ? "#456730" : "#173901",
                color: "#ffffff",
                cursor: "pointer",
                borderRadius: "0.125rem",
                transition: "background-color 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}