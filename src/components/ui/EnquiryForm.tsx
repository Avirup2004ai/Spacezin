"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

const PROJECT_TYPES = [
  "Residential Design",
  "Corporate Office Design",
  "Commercial Design",
  "Hospitality Design",
  "Retail & Showroom Design",
  "Turnkey Architecture & Execution",
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  area: string;
  requirements: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  email: "",
  projectType: "Corporate Office Design",
  location: "",
  area: "",
  requirements: "",
};

export function EnquiryForm({ dark = false }: { dark?: boolean }) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }
      setStatus("success");
      setReferenceId(data.referenceId || null);
      setMessage(
        data.message ||
          "Thank you. Your project enquiry has been received by the SPACEZIN studio."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setMessage("Network error while sending your enquiry. Please call or email us directly.");
    }
  };

  const labelClass = `block text-[11px] uppercase tracking-[0.18em] mb-2 ${
    dark ? "text-stone" : "text-ink-muted"
  }`;

  const inputClass = `w-full bg-transparent border-b py-3 text-sm focus:outline-none transition-colors ${
    dark
      ? "border-ivory/25 text-ivory placeholder:text-ivory/40 focus:border-ivory"
      : "border-charcoal/25 text-charcoal placeholder:text-charcoal/40 focus:border-charcoal"
  }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-7" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project Type *
          </label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer ${
              dark ? "[&>option]:bg-charcoal [&>option]:text-ivory" : "[&>option]:bg-ivory [&>option]:text-charcoal"
            }`}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="location" className={labelClass}>
            Project Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={form.location}
            onChange={handleChange}
            placeholder="City, State"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="area" className={labelClass}>
            Approximate Project Area
          </label>
          <input
            id="area"
            name="area"
            type="text"
            value={form.area}
            onChange={handleChange}
            placeholder="e.g. 2,500 sq. ft."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className={labelClass}>
          Project Requirements *
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          required
          value={form.requirements}
          onChange={handleChange}
          placeholder="Tell us about your space, scope of work, and timeline."
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className={`flex items-start gap-3 p-4 border text-sm ${
            dark
              ? "border-olive/50 bg-olive/15 text-ivory"
              : "border-olive/40 bg-olive/10 text-charcoal"
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-olive" />
          <div>
            <p className="font-medium">{message}</p>
            {referenceId && (
              <p className="text-xs opacity-75 mt-1">Reference ID: {referenceId}</p>
            )}
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 border border-red-400/50 bg-red-500/10 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
          <p>{message}</p>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 disabled:opacity-60 cursor-pointer ${
            dark
              ? "bg-ivory text-charcoal hover:bg-stone"
              : "bg-charcoal text-ivory hover:bg-olive"
          }`}
        >
          <span>{status === "submitting" ? "Sending..." : "Start a Conversation"}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
