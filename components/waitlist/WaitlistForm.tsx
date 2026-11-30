"use client";

import { useState, useId, FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { API_BASE_URL } from "@/lib/constants";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm({
  className = "",
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  // The form appears more than once per page, so ids must be unique.
  const inputId = useId();
  const errorId = useId();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      setStatus("error");
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/waitlists`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(
          typeof data?.message === "string"
            ? data.message
            : "Something went wrong. Please try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Couldn't connect. Check your internet and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-3 rounded-full border border-sage/40 bg-sage/10 px-5 py-3.5 ${
          align === "center" ? "mx-auto" : ""
        } ${className}`}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-ivory">
          <Check className="h-3.5 w-3.5" />
        </span>
        <p className="text-sm font-body text-espresso-soft">
          You&apos;re on the list. We&apos;ll keep you posted.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`w-full max-w-md ${align === "center" ? "mx-auto" : ""} ${className}`}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={inputId} className="sr-only">
            Email address
          </label>
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? errorId : undefined}
            className="w-full rounded-full border border-espresso/15 bg-white/70 px-5 py-3.5 text-base font-body text-espresso sm:text-sm placeholder:text-espresso-soft/50 outline-none transition-colors focus:border-espresso/50 focus:bg-white"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-espresso px-6 py-3.5 text-sm font-sans font-semibold tracking-wide2 text-ivory shadow-soft transition-all duration-300 ease-premium hover:scale-[1.015] hover:bg-espresso-soft hover:shadow-lift active:scale-[0.985] disabled:opacity-70 disabled:hover:scale-100"
        >
          {status === "loading" ? "Joining…" : "Notify Me"}
          {status !== "loading" && <ArrowRight className="h-3.5 w-3.5" />}
        </button>
      </div>
      {status === "error" && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs font-body text-[#9C4A3A]"
        >
          {error}
        </p>
      )}
    </form>
  );
}
