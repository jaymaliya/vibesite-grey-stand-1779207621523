"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    email: "",
    fname: "",
    lname: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = totalPrice > 500 ? 0 : 99;
  const orderTotal = totalPrice + shippingCost;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { id, value } = e.target;
    if (id === "phone") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }
    if (id === "zip") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 6) return;
    }
    setForm((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  }

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.fname.trim()) newErrors.fname = "First name is required";
    if (!form.lname.trim()) newErrors.lname = "Last name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (form.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.zip.trim()) newErrors.zip = "PIN Code is required";
    else if (form.zip.length !== 6) newErrors.zip = "PIN Code must be 6 digits";
    return newErrors;
  }

  async function handlePlaceOrder() {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: orderTotal }),
      });
      const order = await res.json();
      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "grey stand.",
        description: "Order Payment",
        order_id: order.id,
        handler: function () {
          clearCart();
          router.push("/");
        },
        prefill: {
          name: `${form.fname} ${form.lname}`,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#173901" },
      };
      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        clearCart();
        router.push("/");
      }
    } catch {
      setIsSubmitting(false);
    }
  }

  const inputClass = (field: string) =>
    `w-full bg-transparent border rounded px-[8px] py-[8px] font-[Inter] text-[16px] leading-[24px] text-[#1c1b1b] focus:outline-none transition-colors placeholder:text-[#73796c] ${
      errors[field]
        ? "border-[#ba1a1a]"
        : "border-[#c3c9b9] focus:border-[#173901]"
    }`;

  if (items.length === 0) {
    return (
      <div
        className="page-enter min-h-screen flex flex-col bg-[#fcf9f8]"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <header className="w-full py-[32px] flex justify-center items-center border-b border-[#e5e2e1]/50">
          <h1
            className="text-[32px] leading-[40px] font-[600] tracking-tight text-[#173901] cursor-pointer"
            style={{ fontFamily: "Playfair Display, serif" }}
            onClick={() => router.push("/")}
          >
            grey stand.
          </h1>
        </header>
        <main className="flex-grow flex flex-col items-center justify-center gap-[24px] px-[16px]">
          <div
            className="text-[32px] leading-[40px] font-[600] text-[#173901] text-center"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Your cart is empty
          </div>
          <p className="text-[16px] leading-[24px] text-[#43493d] text-center">
            Looks like you haven't added anything yet.
          </p>
          <button
            className="btn-lift bg-[#173901] text-white font-[Inter] text-[14px] leading-[20px] font-[600] tracking-[0.05em] uppercase px-[32px] py-[16px] rounded transition-all hover:bg-[#2d5016]"
            onClick={() => router.push("/shop")}
          >
            Start Shopping
          </button>
        </main>
      </div>
    );
  }

  return (
    <div
      className="page-enter min-h-screen flex flex-col bg-[#fcf9f8]"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <header className="w-full py-[32px] flex justify-center items-center border-b border-[#e5e2e1]/50">
        <h1
          className="text-[32px] leading-[40px] font-[600] tracking-tight text-[#173901] cursor-pointer"
          style={{ fontFamily: "Playfair Display, serif" }}
          onClick={() => router.push("/")}
        >
          grey stand.
        </h1>
      </header>

      <main className="flex-grow w-full max-w-[1200px] mx-auto px-[16px] md:px-[48px] py-[32px] md:py-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] lg:gap-[24px] items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-[16px]">
            {/* Contact Section */}
            <section className="flex flex-col gap-[8px]">
              <h2
                className="text-[24px] leading-[32px] font-[600] text-[#173901] mb-[8px]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Contact
              </h2>
              <div className="relative w-full">
                <label
                  className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className={inputClass("email")}
                  id="email"
                  placeholder="Enter your email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="relative w-full">
                <label
                  className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                  htmlFor="phone"
                >
                  Phone Number
                </label>
                <input
                  className={inputClass("phone")}
                  id="phone"
                  placeholder="10-digit mobile number"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </section>

            {/* Shipping Section */}
            <section className="flex flex-col gap-[8px] mt-[16px]">
              <h2
                className="text-[24px] leading-[32px] font-[600] text-[#173901] mb-[8px]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                <div className="relative w-full">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="fname"
                  >
                    First Name
                  </label>
                  <input
                    className={inputClass("fname")}
                    id="fname"
                    type="text"
                    value={form.fname}
                    onChange={handleChange}
                  />
                  {errors.fname && (
                    <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                      {errors.fname}
                    </p>
                  )}
                </div>
                <div className="relative w-full">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="lname"
                  >
                    Last Name
                  </label>
                  <input
                    className={inputClass("lname")}
                    id="lname"
                    type="text"
                    value={form.lname}
                    onChange={handleChange}
                  />
                  {errors.lname && (
                    <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                      {errors.lname}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative w-full">
                <label
                  className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                  htmlFor="address"
                >
                  Street Address
                </label>
                <input
                  className={inputClass("address")}
                  id="address"
                  type="text"
                  value={form.address}
                  onChange={handleChange}
                />
                {errors.address && (
                  <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-[16px]">
                <div className="relative w-full md:col-span-1">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="city"
                  >
                    City
                  </label>
                  <input
                    className={inputClass("city")}
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                  />
                  {errors.city && (
                    <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div className="relative w-full md:col-span-1">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="state"
                  >
                    State / Province
                  </label>
                  <input
                    className={inputClass("state")}
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={handleChange}
                  />
                  {errors.state && (
                    <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                      {errors.state}
                    </p>
                  )}
                </div>
                <div className="relative w-full col-span-2 md:col-span-1">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="zip"
                  >
                    PIN Code
                  </label>
                  <input
                    className={inputClass("zip")}
                    id="zip"
                    type="text"
                    value={form.zip}
                    onChange={handleChange}
                  />
                  {errors.zip && (
                    <p className="text-[#ba1a1a] text-[12px] mt-[4px]">
                      {errors.zip}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Payment Section */}
            <section className="flex flex-col gap-[8px] mt-[16px] relative">
              <h2
                className="text-[24px] leading-[32px] font-[600] text-[#173901] mb-[8px] flex items-center gap-[8px]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Secure Payment
                <span
                  className="material-symbols-outlined text-[#73796c]"
                  style={{ fontSize: "20px" }}
                >
                  lock
                </span>
              </h2>
              <div className="p-[16px] border border-[#c3c9b9] rounded flex flex-col gap-[16px] bg-white">
                <div className="relative w-full">
                  <label
                    className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                    htmlFor="card"
                  >
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      className="w-full bg-transparent border border-[#c3c9b9] rounded px-[8px] py-[8px] pl-10 font-[Inter] text-[16px] leading-[24px] text-[#1c1b1b] focus:outline-none focus:border-[#173901] transition-colors placeholder:text-[#73796c]"
                      id="card"
                      placeholder="0000 0000 0000 0000"
                      type="text"
                    />
                    <span className="material-symbols-outlined absolute left-[8px] top-1/2 -translate-y-1/2 text-[#c3c9b9]">
                      credit_card
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-[16px]">
                  <div className="relative w-full">
                    <label
                      className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                      htmlFor="exp"
                    >
                      Expiration (MM/YY)
                    </label>
                    <input
                      className="w-full bg-transparent border border-[#c3c9b9] rounded px-[8px] py-[8px] font-[Inter] text-[16px] leading-[24px] text-[#1c1b1b] focus:outline-none focus:border-[#173901] transition-colors placeholder:text-[#73796c]"
                      id="exp"
                      placeholder="MM / YY"
                      type="text"
                    />
                  </div>
                  <div className="relative w-full">
                    <label
                      className="font-[Inter] text-[12px] leading-[16px] font-[500] text-[#43493d] mb-[8px] block"
                      htmlFor="cvc"
                    >
                      Security Code
                    </label>
                    <input
                      className="w-full bg-transparent border border-[#c3c9b9] rounded px-[8px] py-[8px] font-[Inter] text-[16px] leading-[24px] text-[#1c1b1b] focus:outline-none focus:border-[#173901] transition-colors placeholder:text-[#73796c]"
                      id="cvc"
                      placeholder="CVC"
                      type="text"
                    />
                  </div>
                </div>
              </div>
              <p className="text-[12px] leading-[16px] text-[#43493d] mt-[4px]">
                Payment is processed securely via Razorpay. Your card details are never stored.
              </p>
            </section>

            {/* Place Order Button (mobile) */}
            <div className="lg:hidden mt-[16px]">
              <button
                className="btn-lift w-full bg-[#173901] text-white font-[Inter] text-[14px] leading-[20px] font-[600] tracking-[0.05em] uppercase px-[24px] py-[16px] rounded transition-all hover:bg-[#2d5016] disabled:opacity-60 disabled:cursor-not-allowed"
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Place Order / Pay Now"}
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-[32px]">
            <div className="bg-[#f6f3f2] rounded p-[32px] flex flex-col gap-[16px] border border-[#e5e2e1]/50">
              <h3
                className="text-[24px] leading-[32px] font-[600] text-[#173901] border-b border-[#c3c9b9]/30 pb-[8px]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Order Summary
              </h3>

              {/* Cart Items */}
              <div className="flex flex-col gap-[8px]">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-[16px] py-[8px] border-b border-[#c3c9b9]/20 last:border-0"
                  >
                    <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 border border-[#c3c9b9]/30 bg-white">
                      {item.image ? (
                        <img
                          className="w-full h-full object-cover"
                          src={item.image}
                          alt={item.name}
                        />
                      ) : (
                        <div className="w-full h-full bg-[#e5e2e1] flex items-center justify-center">
                          <span
                            className="material-symbols-outlined text-[#73796c]"
                            style={{ fontSize: "24px" }}
                          >
                            cake
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="font-[Inter] text-[14px] leading-[20px] font-[600] text-[#1c1b1b] truncate">
                        {item.name}
                      </p>
                      {item.color && (
                        <p className="font-[Inter] text-[12px] leading-[16px] text-[#43493d]">
                          {item.color}
                        </p>
                      )}
                      {item.size && (
                        <p className="font-[Inter] text-[12px] leading-[16px] text-[#43493d]">
                          Size: {item.size}
                        </p>
                      )}
                      <p className="font-[Inter] text-[12px] leading-[16px] text-[#43493d]">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="font-[Inter] text-[14px] leading-[20px] font-[600] text-[#173901]">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        className="text-[#73796c] hover:text-[#ba1a1a] transition-colors mt-[2px]"
                        onClick={() => removeItem(item.id)}
                        title="Remove item"
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: "16px" }}
                        >
                          close
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="flex flex-col gap-[8px] border-t border-[#c3c9b9]/30 pt-[16px]">
                <div className="flex justify-between items-center">
                  <span className="font-[Inter] text-[14px] leading-[20px] text-[#43493d]">
                    Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                  </span>
                  <span className="font-[Inter] text-[14px] leading-[20px] font-[600] text-[#1c1b1b]">
                    ₹{totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-[Inter] text-[14px] leading-[20px] text-[#43493d]">
                    Shipping
                  </span>
                  <span
                    className={`font-[Inter] text-[14px] leading-[20px] font-[600] ${
                      shippingCost === 0 ? "text-[#456730]" : "text-[#1c1b1b]"
                    }`}
                  >
                    {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="font-[Inter] text-[12px] leading-[16px] text-[#43493d]">
                    Free shipping on orders over ₹500
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center border-t border-[#c3c9b9]/30 pt-[16px]">
                <span
                  className="text-[18px] leading-[28px] font-[600] text-[#173901]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Total
                </span>
                <span
                  className="text-[18px] leading-[28px] font-[700] text-[#173901]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  ₹{orderTotal.toFixed(2)}
                </span>
              </div>

              {/* Place Order Button (desktop) */}
              <button
                className="btn-lift hidden lg:block w-full bg-[#173901] text-white font-[Inter] text-[14px] leading-[20px] font-[600] tracking-[0.05em] uppercase px-[24px] py-[16px] rounded transition-all hover:bg-[#2d5016] mt-[8px] disabled:opacity-60 disabled:cursor-not-allowed"
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Place Order / Pay Now"}
              </button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-[16px] pt-[8px]">
                <div className="flex items-center gap-[4px] text-[#43493d]">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "16px" }}
                  >
                    lock
                  </span>
                  <span className="font-[Inter] text-[12px] leading-[16px]">
                    Secure
                  </span>
                </div>
                <div className="flex items-center gap-[4px] text-[#43493d]">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "16px" }}
                  >
                    local_shipping
                  </span>
                  <span className="font-[Inter] text-[12px] leading-[16px]">
                    Fast Delivery
                  </span>
                </div>
                <div className="flex items-center gap-[4px] text-[#43493d]">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "16px" }}
                  >
                    verified
                  </span>
                  <span className="font-[Inter] text-[12px] leading-[16px]">
                    Trusted
                  </span>
                </div>
              </div>
            </div>

            {/* Continue Shopping */}
            <button
              className="w-full mt-[16px] text-center font-[Inter] text-[14px] leading-[20px] font-[500] text-[#43493d] hover:text-[#173901] transition-colors underline underline-offset-2"
              onClick={() => router.push("/shop")}
            >
              ← Continue Shopping
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-[32px] border-t border-[#e5e2e1]/50 mt-auto">
        <p className="text-center font-[Inter] text-[12px] leading-[16px] text-[#73796c]">
          © 2024 grey stand. All rights reserved.
        </p>
      </footer>

      <style>{`
        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .page-enter {
          animation: pageEnter 0.4s ease forwards;
        }
        .btn-lift {
          transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }
        .btn-lift:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(23, 57, 1, 0.25);
        }
        .btn-lift:active:not(:disabled) {
          transform: translateY(0);
          box-shadow: none;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background-color: #e5e2e1;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}