"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: "matcha-cake-001",
      name: "Signature Matcha Cake",
      price: 68.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXT1AVlhiwisbi99CqSCuW6gSfFYQOr1scf6OE9ToxRabuK18drjUcifXRrhLNr1CRdl2-OxVJyzSFFY_UPNLWsZ-wXLFcz2kNhW26JA-a6KycQ2KNKX0lgCgwtQ3P5kyprFlTA7vxLg_bSaS3fvzpfN1Ph0f2AOEc0rKy6vqq3kazWJJ0NoepOpFNzkUnKP-cw9Z1H8kL9S6k-gzL15o7rpsMosRM8o6VxMlHOhM_LcTadE4y8q5ziBrZy13XqtT6vLSt7_euckjh"
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .material-symbols-outlined {
          font-family: 'Material Symbols Outlined';
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          display: inline-block;
          line-height: 1;
          text-transform: none;
          letter-spacing: normal;
          word-wrap: normal;
          white-space: nowrap;
          direction: ltr;
        }

        .page-enter {
          animation: pageFadeIn 0.7s ease forwards;
        }

        @keyframes pageFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(23,57,1,0.15);
        }

        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card-hover:hover {
          transform: scale(1.025);
          box-shadow: 0 8px 32px rgba(23,57,1,0.10);
        }

        * {
          box-sizing: border-box;
        }

        ::selection {
          background-color: #c5efa9;
          color: #092100;
        }

        body {
          font-family: 'Inter', sans-serif;
          background-color: #fcf9f8;
          color: #1c1b1b;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>

      <div className="page-enter" style={{ backgroundColor: '#fcf9f8', color: '#1c1b1b', minHeight: '100vh' }}>

        {/* TopAppBar */}
        <header style={{ backgroundColor: '#fcf9f8', borderBottom: '1px solid #c3c9b9', position: 'sticky', top: 0, zIndex: 50, width: '100%' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            className="px-4 md:px-[48px]">
            <div className="hidden md:flex" style={{ gap: '24px', alignItems: 'center' }}>
              <button
                onClick={() => router.push('/shop')}
                style={{ color: '#43493d', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.3s' }}
                onMouseOver={e => (e.currentTarget.style.color = '#173901')}
                onMouseOut={e => (e.currentTarget.style.color = '#43493d')}
              >Shop</button>
              <button
                onClick={() => router.push('/')}
                style={{ color: '#43493d', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.3s' }}
                onMouseOver={e => (e.currentTarget.style.color = '#173901')}
                onMouseOut={e => (e.currentTarget.style.color = '#43493d')}
              >Our Story</button>
            </div>

            <button
              onClick={() => router.push('/')}
              style={{ fontFamily: 'Playfair Display', fontSize: '32px', lineHeight: '40px', fontWeight: 600, color: '#173901', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'none' }}
            >
              Matcha Atelier
            </button>

            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <button
                className="hidden md:block"
                style={{ color: '#43493d', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.3s' }}
                onMouseOver={e => (e.currentTarget.style.color = '#173901')}
                onMouseOut={e => (e.currentTarget.style.color = '#43493d')}
              >Account</button>
              <button
                onClick={() => setCartOpen(!cartOpen)}
                style={{ color: '#173901', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px', borderRadius: '50%', position: 'relative', transition: 'background 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.backgroundColor = '#f0edec')}
                onMouseOut={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                {totalItems > 0 && (
                  <span style={{ position: 'absolute', top: 2, right: 2, backgroundColor: '#2d5016', color: '#fff', fontSize: '10px', fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Cart Dropdown */}
          {cartOpen && (
            <div style={{ position: 'absolute', right: 48, top: '100%', width: 320, backgroundColor: '#fcf9f8', border: '1px solid #c3c9b9', borderRadius: 4, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', zIndex: 100, padding: 24 }}>
              <h3 style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 600, color: '#173901', marginBottom: 16 }}>Your Bag</h3>
              {items.length === 0 ? (
                <p style={{ color: '#43493d', fontSize: 14 }}>Your cart is empty.</p>
              ) : (
                <>
                  {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
                      {item.image && <img src={item.image} alt={item.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 2 }} />}
                      <div style={{ flex: 1 }}>
                        <p style={{ fontFamily: 'Inter', fontSize: 13, fontWeight: 600, color: '#1c1b1b' }}>{item.name}</p>
                        <p style={{ fontFamily: 'Inter', fontSize: 12, color: '#43493d' }}>Qty: {item.quantity} · ${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#ba1a1a', cursor: 'pointer', fontSize: 18 }}>×</button>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #c3c9b9', paddingTop: 12, marginTop: 12 }}>
                    <p style={{ fontFamily: 'Inter', fontSize: 14, fontWeight: 600, color: '#1c1b1b', marginBottom: 12 }}>Total: ${totalPrice.toFixed(2)}</p>
                    <button
                      onClick={() => { setCartOpen(false); router.push('/checkout'); }}
                      style={{ width: '100%', backgroundColor: '#2d5016', color: '#fff', padding: '10px', borderRadius: 2, fontFamily: 'Inter', fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer' }}
                    >
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </header>

        <main style={{ width: '100%' }}>

          {/* Hero Section */}
          <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 48px' }} className="px-4 md:px-[48px]">
            <div className="grid grid-cols-1 md:grid-cols-12" style={{ gap: '24px', alignItems: 'center' }}>

              <div className="md:col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '32px', zIndex: 10 }}>
                <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(36px, 5vw, 48px)', lineHeight: '1.15', fontWeight: 700, letterSpacing: '-0.02em', color: '#173901' }}>
                  Artisanal Matcha, Reimagined.
                </h1>
                <p style={{ fontFamily: 'Inter', fontSize: '18px', lineHeight: '28px', fontWeight: 400, color: '#43493d' }}>
                  Experience the perfect balance of earthy matcha and delicate sweetness. Crafted with meticulous precision, blending Japanese tea ceremony aesthetics with modern French patisserie.
                </p>
                <div>
                  <button
                    className="btn-lift"
                    onClick={() => router.push('/shop')}
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2d5016', color: '#ffffff', borderRadius: '2px', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', padding: '12px 24px', border: 'none', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}
                  >
                    Explore the Collection
                  </button>
                </div>
              </div>

              <div className="md:col-span-7" style={{ position: 'relative' }}>
                <div style={{ aspectRatio: '4/5', width: '100%', overflow: 'hidden', border: '1px solid #73796c', position: 'relative', backgroundColor: '#f0edec', borderRadius: '2px' }}>
                  <img
                    alt="Signature Matcha Cake"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXT1AVlhiwisbi99CqSCuW6gSfFYQOr1scf6OE9ToxRabuK18drjUcifXRrhLNr1CRdl2-OxVJyzSFFY_UPNLWsZ-wXLFcz2kNhW26JA-a6KycQ2KNKX0lgCgwtQ3P5kyprFlTA7vxLg_bSaS3fvzpfN1Ph0f2AOEc0rKy6vqq3kazWJJ0NoepOpFNzkUnKP-cw9Z1H8kL9S6k-gzL15o7rpsMosRM8o6VxMlHOhM_LcTadE4y8q5ziBrZy13XqtT6vLSt7_euckjh"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ position: 'absolute', bottom: '-32px', left: '-32px', width: '256px', height: '256px', backgroundColor: 'rgba(197,239,169,0.2)', borderRadius: '50%', filter: 'blur(48px)', zIndex: -1, pointerEvents: 'none' }}></div>
              </div>

            </div>
          </section>

          {/* Featured Section: The Craft */}
          <section className="reveal" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 48px' }} id="shop">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '80px', textAlign: 'center', maxWidth: '672px', margin: '0 auto 80px auto' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '32px', lineHeight: '40px', fontWeight: 600, color: '#173901' }}>The Craft</h2>
              <p style={{ fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#43493d' }}>
                We source only the finest ceremonial grade matcha directly from Uji, Japan. Every creation is an homage to natural ingredients and time-honored techniques, resulting in an unparalleled sensory experience.
              </p>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 48px' }} className="px-4 md:px-[48px]">
              <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '24px' }}>

                {/* Bento Item 1 */}
                <div
                  className="card-hover md:col-span-2"
                  style={{ position: 'relative', border: '1px solid #73796c', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: '384px', borderRadius: '2px', overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => router.push('/product')}
                >
                  <img
                    alt="Matcha Powder Preparation"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1oL9jhcQW32NV7QKytWUy78kLWUbRHiiX9-HDR6SGOAe2daPabAQJgGS6g__l130f4GYiql6HyGnhkAdsgGC0a9K0l8WIj7GI1U-lv1_8tbm3qqoxoqGfEDecN2qttt8R9WsqzutQUtOCFAo0pjGD2O0ey5C79TEFRtuHdP4j4mf0xEM8ELEWy8lpVgs12UQV9bLuln-rtujXfgcZZBMlaPoomaLEfZ9v6VYSsO1XUdRjkbO_-NFscChlqX3lKxoJN90AvnFMkG85"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, transition: 'transform 0.7s ease' }}
                    onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(252,249,248,0.9) 0%, transparent 100%)', zIndex: 10 }}></div>
                  <div style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '448px' }}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ backgroundColor: 'rgba(168,208,141,0.2)', color: '#2d5016', padding: '4px 8px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '12px', fontWeight: 500, lineHeight: '16px' }}>Ceremonial Grade</span>
                      <span style={{ backgroundColor: 'rgba(168,208,141,0.2)', color: '#2d5016', padding: '4px 8px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '12px', fontWeight: 500, lineHeight: '16px' }}>Uji, Japan</span>
                    </div>
                    <h3 style={{ fontFamily: 'Playfair Display', fontSize: '24px', lineHeight: '32px', fontWeight: 600, color: '#173901' }}>Pure Ingredients</h3>
                  </div>
                </div>

                {/* Bento Item 2 */}
                <div
                  className="card-hover"
                  style={{ position: 'relative', border: '1px solid #73796c', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: '300px', borderRadius: '2px', backgroundColor: '#f0edec', overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => router.push('/product')}
                  onMouseOver={e => {
                    const overlay = e.currentTarget.querySelector('.hover-overlay') as HTMLElement;
                    if (overlay) overlay.style.opacity = '1';
                  }}
                  onMouseOut={e => {
                    const overlay = e.currentTarget.querySelector('.hover-overlay') as HTMLElement;
                    if (overlay) overlay.style.opacity = '0';
                  }}
                >
                  <div className="hover-overlay" style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(252,249,248,0.5)', opacity: 0, transition: 'opacity 0.3s', zIndex: 10 }}></div>
                  <img
                    alt="Whisking Matcha"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyuEp-uRdQbC0ZZO7quQzZf7dDFL9OOmBk3EBseq1l_v_7ot8Go6nXlLF0-1WB_opIgLzpSMX02zWDQFQZzI_EDAg-tjZZxBgAZriZO4cWBwbheKOoK6vjRPSvEIkMezp78I98oukMauIjUtHcqkpWx5MwvvXCcfeCqLn5d0BMsv7zUhfZR8fzK99cgYxECKZVkQDbxVhpxhS3xIYflq-AJywJpbPKikkVKcmtwRAucRtANeuPpfnGws-W3uIRrPkzGFteNZmegzFa"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, zIndex: 0 }}
                  />
                  <div style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h3 style={{ fontFamily: 'Playfair Display', fontSize: '24px', lineHeight: '32px', fontWeight: 600, color: '#173901' }}>Traditional Technique</h3>
                    <p style={{ fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', fontWeight: 400, color: '#43493d' }}>Meticulously whisked to achieve the perfect texture and aroma.</p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="reveal" style={{ backgroundColor: '#f0edec', width: '100%', padding: '80px 48px', marginTop: '80px', borderTop: '1px solid rgba(195,201,185,0.3)', borderBottom: '1px solid rgba(195,201,185,0.3)' }}>
            <div style={{ maxWidth: '768px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'center' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '48px', color: '#2d5016', opacity: 0.4 }}>format_quote</span>
              <blockquote style={{ fontFamily: 'Playfair Display', fontSize: '32px', lineHeight: '40px', fontWeight: 600, color: '#173901', fontStyle: 'italic', lineHeight: '1.6' }}>
                "An absolute revelation. The matcha cake manages to be intensely flavorful yet incredibly light. It's not just dessert; it's a quiet moment of pure indulgence."
              </blockquote>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <p style={{ fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', color: '#1c1b1b' }}>— Amélie R.</p>
                <p style={{ fontFamily: 'Inter', fontSize: '12px', fontWeight: 500, color: '#43493d' }}>Paris, France</p>
              </div>
            </div>
          </section>

          {/* Product Showcase Section */}
          <section className="reveal" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 48px' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '32px', lineHeight: '40px', fontWeight: 600, color: '#173901', marginBottom: '16px' }}>Our Signature Creation</h2>
              <p style={{ fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', color: '#43493d', maxWidth: '480px', margin: '0 auto' }}>
                The two-tiered matcha cake — a masterpiece of light and dark green frosting, white oval decorations, and a distinguished grey stand.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '48px', alignItems: 'center' }}>
              <div className="card-hover" style={{ border: '1px solid #73796c', borderRadius: '2px', overflow: 'hidden', cursor: 'pointer' }} onClick={() => router.push('/product')}>
                <img
                  alt="Signature Matcha Cake - Full View"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXT1AVlhiwisbi99CqSCuW6gSfFYQOr1scf6OE9ToxRabuK18drjUcifXRrhLNr1CRdl2-OxVJyzSFFY_UPNLWsZ-wXLFcz2kNhW26JA-a6KycQ2KNKX0lgCgwtQ3P5kyprFlTA7vxLg_bSaS3fvzpfN1Ph0f2AOEc0rKy6vqq3kazWJJ0NoepOpFNzkUnKP-cw9Z1H8kL9S6k-gzL15o7rpsMosRM8o6VxMlHOhM_LcTadE4y8q5ziBrZy13XqtT6vLSt7_euckjh"
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <span style={{ backgroundColor: 'rgba(168,208,141,0.2)', color: '#2d5016', padding: '4px 10px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '12px', fontWeight: 500 }}>
                    Signature Collection
                  </span>
                </div>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: '28px', lineHeight: '36px', fontWeight: 600, color: '#173901' }}>
                  Two-Tiered Matcha Ceremonial Cake
                </h3>
                <p style={{ fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', color: '#43493d' }}>
                  A breathtaking two-tiered creation adorned with light and dark green matcha frosting, delicate white oval decorations, and presented on our signature grey ceramic stand. Each cake is made to order with ceremonial grade matcha from Uji.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['Ceremonial Grade Uji Matcha', 'Handcrafted white oval decorations', 'Signature grey ceramic stand included', 'Serves 8–12 guests', '72h advance order required'].map((feature, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#2d5016' }}>check_circle</span>
                      <span style={{ fontFamily: 'Inter', fontSize: '14px', color: '#43493d' }}>{feature}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  <p style={{ fontFamily: 'Playfair Display', fontSize: '28px', fontWeight: 700, color: '#173901' }}>$68.00</p>
                  <button
                    className="btn-lift"
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}
                    style={{ backgroundColor: '#2d5016', color: '#ffffff', padding: '12px 24px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', border: 'none', cursor: 'pointer' }}
                  >
                    {added ? 'Added!' : 'Add to Cart'}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(); router.push('/checkout'); }}
                    style={{ backgroundColor: 'transparent', color: '#173901', padding: '12px 24px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', border: '1px solid #173901', cursor: 'pointer', transition: 'background 0.2s' }}
                    onMouseOver={e => { e.currentTarget.style.backgroundColor = '#f0edec'; }}
                    onMouseOut={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Features / Why Matcha Atelier */}
          <section className="reveal" style={{ backgroundColor: '#f0edec', borderTop: '1px solid rgba(195,201,185,0.3)', borderBottom: '1px solid rgba(195,201,185,0.3)', padding: '80px 48px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '32px', lineHeight: '40px', fontWeight: 600, color: '#173901', textAlign: 'center', marginBottom: '48px' }}>
                Why Matcha Atelier
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '24px' }}>
                {[
                  { icon: 'eco', title: 'Sustainably Sourced', desc: 'Direct partnerships with Uji farmers who share our commitment to the land and tradition.' },
                  { icon: 'workspace_premium', title: 'Artisan Crafted', desc: 'Every cake is made by hand in small batches, ensuring unparalleled quality in every slice.' },
                  { icon: 'local_shipping', title: 'Careful Delivery', desc: 'Temperature-controlled packaging ensures your cake arrives in perfect condition, anywhere in the country.' },
                ].map((item, i) => (
                  <div key={i} className="card-hover" style={{ backgroundColor: '#fcf9f8', border: '1px solid #c3c9b9', borderRadius: '2px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '32px', color: '#2d5016' }}>{item.icon}</span>
                    <h3 style={{ fontFamily: 'Playfair Display', fontSize: '20px', fontWeight: 600, color: '#173901' }}>{item.title}</h3>
                    <p style={{ fontFamily: 'Inter', fontSize: '14px', lineHeight: '22px', color: '#43493d' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Banner */}
          <section className="reveal" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 48px', textAlign: 'center' }}>
            <div style={{ backgroundColor: '#2d5016', borderRadius: '2px', padding: '64px 48px', display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '36px', lineHeight: '44px', fontWeight: 700, color: '#ffffff' }}>
                Ready to Experience the Atelier?
              </h2>
              <p style={{ fontFamily: 'Inter', fontSize: '16px', lineHeight: '24px', color: '#c5efa9', maxWidth: '480px' }}>
                Place your order 72 hours in advance and let us craft something truly extraordinary for your occasion.
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  className="btn-lift"
                  onClick={() => router.push('/shop')}
                  style={{ backgroundColor: '#c4efa3', color: '#0a2100', padding: '14px 32px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', border: 'none', cursor: 'pointer' }}
                >
                  Shop the Collection
                </button>
                <button
                  onClick={() => router.push('/')}
                  style={{ backgroundColor: 'transparent', color: '#c4efa3', padding: '14px 32px', borderRadius: '2px', fontFamily: 'Inter', fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', border: '1px solid #c4efa3', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseOver={e => { e.currentTarget.style.backgroundColor = 'rgba(196,239,163,0.1)'; }}
                  onMouseOut={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  Learn More
                </button>
              </div>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer style={{ backgroundColor: '#173901', color: '#c4efa3', padding: '48px', marginTop: 0 }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div className="grid grid-cols-1 md:grid-cols-4" style={{ gap: '32px', marginBottom: '32px' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: '24px', fontWeight: 600, color: '#c4efa3', marginBottom: '12px' }}>Matcha Atelier</h3>
                <p style={{ fontFamily: 'Inter', fontSize: '14px', lineHeight: '22px', color: '#a8d38a', maxWidth: '320px' }}>
                  Artisanal matcha creations inspired by the Japanese tea ceremony and French patisserie tradition.
                </p>
              </div>
              <div>
                <h4 style={{ fontFamily: 'Inter', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: '#c4efa3', textTransform: 'uppercase', marginBottom: '12px' }}>Navigate</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[{ label: 'Shop', path: '/shop' }, { label: 'Our Story', path: '/' }, { label: 'Contact', path: '/' }].map((link) => (
                    <button key={link.label} onClick={() => router.push(link.path)} style={{ background: 'none', border: 'none', color: '#a8d38a', fontFamily: 'Inter', fontSize: '14px', cursor: 'pointer', textAlign: 'left', padding: 0, transition: 'color 0.2s' }}
                      onMouseOver={e => e.currentTarget.style.color = '#c4efa3'}
                      onMouseOut={e => e.currentTarget.style.color = '#a8d38a'}
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ fontFamily: 'Inter', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: '#c4efa3', textTransform: 'uppercase', marginBottom: '12px' }}>Legal</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map((item) => (
                    <button key={item} style={{ background: 'none', border: 'none', color: '#a8d38a', fontFamily: 'Inter', fontSize: '14px', cursor: 'pointer', textAlign: 'left', padding: 0 }}>{item}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(168,211,138,0.2)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <p style={{ fontFamily: 'Inter', fontSize: '12px', color: '#a8d38a' }}>© 2024 Matcha Atelier. All rights reserved.</p>
              <p style={{ fontFamily: 'Inter', fontSize: '12px', color: '#a8d38a' }}>Crafted with care · grey stand.</p>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}