"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");
  const year = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Our Story", href: "/our-story" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');

        .footer-root {
          background-color: #173901;
          color: #fcf9f8;
          width: 100%;
          font-family: 'Inter', sans-serif;
        }
        .footer-top {
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 16px 48px 16px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
        }
        @media (min-width: 768px) {
          .footer-top {
            padding: 64px 48px 48px 48px;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 64px;
          }
        }
        @media (min-width: 1024px) {
          .footer-top {
            grid-template-columns: 2.5fr 1fr 1.5fr;
          }
        }
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          line-height: 36px;
          font-weight: 600;
          color: #c5efa9;
          letter-spacing: -0.01em;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          transition: color 0.2s ease;
        }
        .footer-logo:hover {
          color: #a8d38a;
        }
        .footer-tagline {
          font-size: 16px;
          line-height: 24px;
          color: #aad28f;
          font-weight: 400;
          font-style: italic;
          font-family: 'Playfair Display', serif;
          margin-bottom: 4px;
        }
        .footer-description {
          font-size: 14px;
          line-height: 22px;
          color: rgba(252, 249, 248, 0.75);
          font-weight: 400;
          max-width: 320px;
        }
        .footer-social {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 0.75rem;
          background-color: rgba(197, 239, 169, 0.12);
          border: 1px solid rgba(197, 239, 169, 0.25);
          cursor: pointer;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
          text-decoration: none;
          color: #c5efa9;
        }
        .social-btn:hover {
          background-color: rgba(197, 239, 169, 0.22);
          border-color: rgba(197, 239, 169, 0.5);
          transform: translateY(-2px);
        }
        .footer-col-title {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          line-height: 16px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #c5efa9;
          margin-bottom: 8px;
        }
        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-link {
          font-size: 14px;
          line-height: 20px;
          color: rgba(252, 249, 248, 0.78);
          font-weight: 400;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
          transition: color 0.2s ease;
          font-family: 'Inter', sans-serif;
        }
        .footer-link:hover {
          color: #c5efa9;
        }
        .footer-newsletter-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .newsletter-description {
          font-size: 14px;
          line-height: 21px;
          color: rgba(252, 249, 248, 0.78);
        }
        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .newsletter-input-row {
          display: flex;
          gap: 0;
          border-radius: 0.5rem;
          overflow: hidden;
          border: 1.5px solid rgba(197, 239, 169, 0.3);
          transition: border-color 0.2s ease;
        }
        .newsletter-input-row:focus-within {
          border-color: #c5efa9;
        }
        .newsletter-input {
          flex: 1;
          background-color: rgba(255,255,255,0.07);
          border: none;
          outline: none;
          padding: 10px 14px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          color: #fcf9f8;
          min-width: 0;
        }
        .newsletter-input::placeholder {
          color: rgba(252, 249, 248, 0.45);
        }
        .newsletter-btn {
          background-color: #c5efa9;
          color: #173901;
          border: none;
          padding: 10px 18px;
          font-size: 13px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: background-color 0.2s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .newsletter-btn:hover {
          background-color: #a8d38a;
        }
        .newsletter-error {
          font-size: 12px;
          color: #ffdad6;
          font-family: 'Inter', sans-serif;
        }
        .newsletter-success {
          font-size: 13px;
          color: #c5efa9;
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .footer-divider {
          border: none;
          border-top: 1px solid rgba(197, 239, 169, 0.15);
          margin: 0;
        }
        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: center;
          text-align: center;
        }
        @media (min-width: 768px) {
          .footer-bottom {
            padding: 20px 48px;
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }
        .footer-copyright {
          font-size: 13px;
          color: rgba(252, 249, 248, 0.5);
          font-family: 'Inter', sans-serif;
        }
        .footer-legal-links {
          display: flex;
          gap: 20px;
        }
        .footer-legal-link {
          font-size: 12px;
          color: rgba(252, 249, 248, 0.45);
          font-family: 'Inter', sans-serif;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: color 0.2s ease;
          letter-spacing: 0.02em;
        }
        .footer-legal-link:hover {
          color: rgba(252, 249, 248, 0.8);
        }
        .footer-grey-stand-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: rgba(197, 239, 169, 0.55);
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-top: 2px;
        }
        .grey-stand-dot {
          width: 6px;
          height: 6px;
          background-color: #c5efa9;
          border-radius: 50%;
          opacity: 0.55;
          display: inline-block;
        }
      `}</style>

      <footer className="footer-root" role="contentinfo">
        <div className="footer-top">
          {/* Brand column */}
          <div className="footer-brand-col">
            <button
              className="footer-logo"
              onClick={() => router.push("/")}
              aria-label="Go to homepage"
            >
              Matcha Atelier
            </button>
            <p className="footer-tagline">"Crafted with ceremony. Savoured with presence."</p>
            <p className="footer-description">
              Artisanal matcha cakes and confections inspired by Japanese tea ceremony
              and modern French pâtisserie. Every piece is made to order, by hand, with love.
            </p>

            {/* Social icons */}
            <div className="footer-social" role="list" aria-label="Social media links">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Follow us on Instagram"
                role="listitem"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Follow us on Twitter"
                role="listitem"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Contact us on WhatsApp"
                role="listitem"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>

            <span className="footer-grey-stand-badge">
              <span className="grey-stand-dot" aria-hidden="true" />
              grey stand.
            </span>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    className="footer-link"
                    onClick={() => router.push(link.href)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter-col">
            <h3 className="footer-col-title">Stay in the know</h3>
            <p className="newsletter-description">
              New flavours, seasonal releases, and tea ceremony inspiration — delivered gently to your inbox.
            </p>
            {subscribed ? (
              <div className="newsletter-success">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Thank you for subscribing!
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                <div className="newsletter-input-row">
                  <input
                    className="newsletter-input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    aria-label="Email address for newsletter"
                    autoComplete="email"
                  />
                  <button type="submit" className="newsletter-btn">
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <span className="newsletter-error" role="alert">
                    {emailError}
                  </span>
                )}
              </form>
            )}
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} Matcha Atelier · grey stand. All rights reserved.
          </p>
          <nav className="footer-legal-links" aria-label="Legal links">
            <button className="footer-legal-link" onClick={() => router.push("/privacy")}>
              Privacy Policy
            </button>
            <button className="footer-legal-link" onClick={() => router.push("/terms")}>
              Terms of Service
            </button>
            <button className="footer-legal-link" onClick={() => router.push("/shipping")}>
              Shipping
            </button>
          </nav>
        </div>
      </footer>
    </>
  );
}