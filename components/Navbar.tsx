"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (prevTotalRef.current !== totalItems && totalItems > 0) {
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 350);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  const navLinks = [
    { label: "Shop", href: "/shop" },
    { label: "Our Story", href: "/our-story" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');

        .navbar-root {
          position: sticky;
          top: 0;
          z-index: 50;
          width: 100%;
          background-color: rgba(252, 249, 248, 0.92);
          border-bottom: 1px solid #c3c9b9;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: box-shadow 0.3s ease;
        }
        .navbar-root.scrolled {
          box-shadow: 0 2px 16px 0 rgba(23, 57, 1, 0.10);
        }
        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 16px 16px;
        }
        @media (min-width: 768px) {
          .navbar-inner {
            padding: 16px 48px;
          }
        }
        .nav-left {
          display: none;
          gap: 24px;
          align-items: center;
        }
        @media (min-width: 768px) {
          .nav-left {
            display: flex;
          }
        }
        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          line-height: 20px;
          letter-spacing: 0.05em;
          font-weight: 600;
          color: #43493d;
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s ease;
        }
        .nav-link:hover {
          color: #173901;
        }
        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          line-height: 40px;
          font-weight: 600;
          color: #173901;
          text-decoration: none;
          cursor: pointer;
          background: none;
          border: none;
          letter-spacing: -0.01em;
        }
        .nav-right {
          display: flex;
          gap: 24px;
          align-items: center;
        }
        .nav-account {
          display: none;
        }
        @media (min-width: 768px) {
          .nav-account {
            display: block;
          }
        }
        .cart-btn {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 0.75rem;
          color: #173901;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .cart-btn:hover {
          background-color: #f0edec;
        }
        .cart-icon {
          width: 24px;
          height: 24px;
        }
        .cart-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          min-width: 16px;
          height: 16px;
          background-color: #ba1a1a;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 600;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 3px;
          transform: scale(1);
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          pointer-events: none;
        }
        .cart-badge.pop {
          transform: scale(1.4);
        }
        .hamburger-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          cursor: pointer;
          color: #173901;
          font-size: 24px;
          padding: 8px;
          border-radius: 0.75rem;
          transition: background-color 0.2s ease;
        }
        .hamburger-btn:hover {
          background-color: #f0edec;
        }
        @media (min-width: 768px) {
          .hamburger-btn {
            display: none;
          }
        }
        .mobile-menu {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: #fcf9f8;
          border-bottom: 1px solid #c3c9b9;
        }
        .mobile-menu.open {
          max-height: 320px;
        }
        .mobile-menu-inner {
          display: flex;
          flex-direction: column;
          gap: 0;
          padding: 8px 16px 16px 16px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .mobile-nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          line-height: 20px;
          letter-spacing: 0.05em;
          font-weight: 600;
          color: #43493d;
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 12px 4px;
          text-align: left;
          border-bottom: 1px solid #e5e2e1;
          transition: color 0.2s ease;
          width: 100%;
        }
        .mobile-nav-link:hover {
          color: #173901;
        }
        .mobile-nav-link:last-child {
          border-bottom: none;
        }
        .mobile-view-cart {
          margin-top: 8px;
          background-color: #173901;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.05em;
          border: none;
          border-radius: 0.75rem;
          padding: 12px 16px;
          cursor: pointer;
          text-align: center;
          transition: background-color 0.2s ease;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .mobile-view-cart:hover {
          background-color: #2d5016;
        }
      `}</style>

      <header className={`navbar-root${scrolled ? " scrolled" : ""}`}>
        <div className="navbar-inner">
          {/* Left nav links (desktop) */}
          <nav className="nav-left" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className="nav-link"
                onClick={() => router.push(link.href)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Logo */}
          <button
            className="nav-logo"
            onClick={() => router.push("/")}
            aria-label="Go to homepage"
          >
            Matcha Atelier
          </button>

          {/* Right side */}
          <div className="nav-right">
            <button
              className="nav-link nav-account"
              onClick={() => router.push("/account")}
            >
              Account
            </button>

            {/* Cart button */}
            <button
              className="cart-btn"
              onClick={() => router.push("/checkout")}
              aria-label={`Cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            >
              <svg
                className="cart-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalItems > 0 && (
                <span
                  className={`cart-badge${badgePop ? " pop" : ""}`}
                  aria-live="polite"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger (mobile) */}
            <button
              className="hamburger-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`mobile-menu${mobileOpen ? " open" : ""}`}
          aria-hidden={!mobileOpen}
        >
          <div className="mobile-menu-inner">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className="mobile-nav-link"
                onClick={() => {
                  router.push(link.href);
                  setMobileOpen(false);
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              className="mobile-nav-link"
              onClick={() => {
                router.push("/account");
                setMobileOpen(false);
              }}
            >
              Account
            </button>
            <button
              className="mobile-view-cart"
              onClick={() => {
                router.push("/checkout");
                setMobileOpen(false);
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              View Cart
              {totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: "#ba1a1a",
                    color: "#fff",
                    borderRadius: "9999px",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "1px 6px",
                    marginLeft: "4px",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}