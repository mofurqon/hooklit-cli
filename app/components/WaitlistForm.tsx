"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setState("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error(await res.text());
      setState("success");
    } catch {
      setState("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  }

  if (state === "success") {
    return (
      <p className="text-accent font-medium text-center">
        You&apos;re on the list. We&apos;ll reach out soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-label="Email address"
          disabled={state === "loading"}
          className="flex-1 bg-surface border border-surface-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-accent text-sm disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="bg-accent hover:bg-accent-dim text-white font-medium rounded-lg px-5 py-2.5 text-sm transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {state === "loading" ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Submitting…
            </>
          ) : (
            "Get early access"
          )}
        </button>
      </div>
      {errorMsg && <p className="mt-2 text-red-400 text-sm">{errorMsg}</p>}
    </form>
  );
}
