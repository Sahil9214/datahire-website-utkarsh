"use client";

import React, { useState } from "react";

export default function SupportForm() {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ firstName: "", lastName: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <div className="w-full max-w-[1096px] bg-white border border-[#251B18]/10 shadow-[0px_12px_24px_rgba(0,0,0,0.0313726)] rounded-2xl p-6 md:p-12 lg:p-[50px] flex flex-col gap-10">
      {submitted ? (
        <div className="text-center py-10 flex flex-col items-center gap-4 w-full max-w-[996px] mx-auto">
          <div className="w-12 h-12 rounded-full bg-brand-yellow/20 flex items-center justify-center text-brand-yellow text-2xl font-bold">
            ✓
          </div>
          <h3 className="font-plus-jakarta font-medium text-2xl text-[#251B18]">
            Message Sent Successfully
          </h3>
          <p className="font-plus-jakarta font-normal text-sm sm:text-base text-[#251B18]/70 max-w-[400px]">
            Thank you for reaching out to DataHire Support. Our team will review your inquiry and get back to you within 24 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2.5 bg-brand-cream border border-[#251B18]/10 text-[#251B18] font-plus-jakarta font-medium text-sm rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full max-w-[996px] flex flex-col gap-6 mx-auto">
          {/* First Name & Last Name row */}
          <div className="flex flex-col md:flex-row gap-6 w-full">
            {/* First Name */}
            <div className="flex-1 flex flex-col gap-2.5">
              <label htmlFor="firstName" className="flex items-center gap-0.5 font-plus-jakarta font-semibold text-sm text-[#251B18]">
                First Name <span className="text-[#F2B11C]">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                required
                value={formState.firstName}
                onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                placeholder="Ethan"
                className="w-full h-12 px-4 py-3 bg-white border border-[#251B18]/10 rounded-lg font-plus-jakarta text-base text-[#251B18] placeholder:text-[#251B18]/40 focus:outline-none focus:border-[#F2B11C] transition-all"
              />
            </div>
            
            {/* Last Name */}
            <div className="flex-1 flex flex-col gap-2.5">
              <label htmlFor="lastName" className="flex items-center gap-0.5 font-plus-jakarta font-semibold text-sm text-[#251B18]">
                Last Name <span className="text-[#F2B11C]">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                required
                value={formState.lastName}
                onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                placeholder="Parker"
                className="w-full h-12 px-4 py-3 bg-white border border-[#251B18]/10 rounded-lg font-plus-jakarta text-base text-[#251B18] placeholder:text-[#251B18]/40 focus:outline-none focus:border-[#F2B11C] transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2.5 w-full">
            <label htmlFor="email" className="flex items-center gap-0.5 font-plus-jakarta font-semibold text-sm text-[#251B18]">
              Email <span className="text-[#F2B11C]">*</span>
            </label>
            <input
              type="email"
              id="email"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="your_info@gmail.com"
              className="w-full h-12 px-4 py-3 bg-white border border-[#251B18]/10 rounded-lg font-plus-jakarta text-base text-[#251B18] placeholder:text-[#251B18]/40 focus:outline-none focus:border-[#F2B11C] transition-all"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2.5 w-full">
            <label htmlFor="message" className="flex items-center gap-0.5 font-plus-jakarta font-semibold text-sm text-[#251B18]">
              Message <span className="text-[#F2B11C]">*</span>
            </label>
            <textarea
              id="message"
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write message"
              className="w-full h-[180px] p-4 bg-white border border-[#251B18]/10 rounded-lg font-plus-jakarta text-base text-[#251B18] placeholder:text-[#251B18]/40 focus:outline-none focus:border-[#F2B11C] transition-all resize-none"
            />
          </div>

          {/* Send Message Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-[60px] bg-[#F2B11C] disabled:bg-[#F2B11C]/60 text-[#251B18] font-plus-jakarta font-semibold text-lg rounded-[10px] shadow-[0px_4px_8px_rgba(0,0,0,0.101961)] flex items-center justify-center hover:bg-[#F2B11C]/90 active:scale-[0.99] transition-all cursor-pointer"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-[#251B18]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
