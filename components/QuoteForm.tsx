"use client";

import { useState, type FormEvent } from "react";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    productType: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-xl shadow-xl p-8 text-center border border-gray-100">
        <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[#2f3241] mb-2">
          Thank you, {formData.name || "there"}!
        </h3>
        <p className="text-sm text-[#6c7080] mb-6">
          Your quote request for{" "}
          <span className="font-semibold text-[#2f3241]">
            {formData.productType || "custom manufacturing"}
          </span>{" "}
          has been captured. Connect this form to your email/API handler inside{" "}
          <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
            components/QuoteForm.tsx
          </code>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", productType: "" });
          }}
          className="px-6 py-2.5 bg-[#f58634] hover:bg-[#ce792f] text-white text-sm font-semibold rounded-md transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-xl p-5 sm:p-8 border border-gray-100 space-y-4"
    >
      <h3 className="text-xl font-bold text-[#2f3241] mb-1">
        Request a Custom Quote
      </h3>
      <p className="text-xs sm:text-sm text-[#6c7080] mb-4">
        Fill out the form below and our team will get back to you shortly.
      </p>

      <div>
        <label
          htmlFor="quote-name"
          className="block text-xs font-bold text-[#2f3241] uppercase tracking-wide mb-1.5"
        >
          Name <span className="text-[#f58634]">*</span>
        </label>
        <input
          id="quote-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Your full name"
          className="w-full px-4 py-3 sm:py-2.5 rounded-md border border-gray-200 text-base sm:text-sm text-[#2f3241] focus:outline-none focus:ring-2 focus:ring-[#f58634]/40 focus:border-[#f58634]"
        />
      </div>

      <div>
        <label
          htmlFor="quote-email"
          className="block text-xs font-bold text-[#2f3241] uppercase tracking-wide mb-1.5"
        >
          Email <span className="text-[#f58634]">*</span>
        </label>
        <input
          id="quote-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="you@company.com"
          className="w-full px-4 py-3 sm:py-2.5 rounded-md border border-gray-200 text-base sm:text-sm text-[#2f3241] focus:outline-none focus:ring-2 focus:ring-[#f58634]/40 focus:border-[#f58634]"
        />
      </div>

      <div>
        <label
          htmlFor="quote-phone"
          className="block text-xs font-bold text-[#2f3241] uppercase tracking-wide mb-1.5"
        >
          Phone number <span className="text-[#f58634]">*</span>
        </label>
        <input
          id="quote-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+91 XXXXX XXXXX"
          className="w-full px-4 py-3 sm:py-2.5 rounded-md border border-gray-200 text-base sm:text-sm text-[#2f3241] focus:outline-none focus:ring-2 focus:ring-[#f58634]/40 focus:border-[#f58634]"
        />
      </div>

      <div>
        <label
          htmlFor="quote-product"
          className="block text-xs font-bold text-[#2f3241] uppercase tracking-wide mb-1.5"
        >
          Type of product <span className="text-[#f58634]">*</span>
        </label>
        <input
          id="quote-product"
          name="productType"
          type="text"
          required
          value={formData.productType}
          onChange={(e) =>
            setFormData({ ...formData, productType: e.target.value })
          }
          placeholder="e.g., Tablets, Capsules, Protein Powder, Gummies"
          className="w-full px-4 py-3 sm:py-2.5 rounded-md border border-gray-200 text-base sm:text-sm text-[#2f3241] focus:outline-none focus:ring-2 focus:ring-[#f58634]/40 focus:border-[#f58634]"
        />
      </div>

      <button
        type="submit"
        className="w-full min-h-[48px] sm:min-h-0 py-3.5 sm:py-3 bg-[#f58634] hover:bg-[#ce792f] text-white font-bold text-sm uppercase tracking-wider rounded-md transition-colors cursor-pointer shadow-sm"
      >
        Submit
      </button>
    </form>
  );
}
