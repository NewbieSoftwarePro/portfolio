"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Script from "next/script";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaReady, setRecaptchaReady] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const handleRecaptchaLoad = useCallback(() => {
    window.grecaptcha.ready(() => setRecaptchaReady(true));
  }, []);

  useEffect(() => {
    // In case the script already loaded before this effect ran
    if (window.grecaptcha) handleRecaptchaLoad();
  }, [handleRecaptchaLoad]);

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);

    if (!recaptchaReady) {
      setServerError("Still loading security check — please try again in a moment.");
      return;
    }

    setIsSubmitting(true);

    try {
      const recaptchaToken = await window.grecaptcha.execute(SITE_KEY, {
        action: "login",
      });

      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, recaptchaToken }),
      });

      const result = await res.json();

      if (!res.ok) {
        setServerError(result.error ?? "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Login error:", error);
      setServerError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`}
        onLoad={handleRecaptchaLoad}
        strategy="afterInteractive"
      />

      <div className="min-h-screen flex items-center justify-center bg-[#0F172A] px-4">
        <div className="w-full max-w-sm bg-[#1E293B] rounded-2xl border border-[#334155] p-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC] mb-1 text-center">
            Admin Login
          </h1>
          <p className="text-sm text-[#94A3B8] text-center mb-8">
            Sign in to manage portfolio contact queries
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2.5 rounded-lg border border-[#334155] bg-[#0F172A] text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              {errors.email && (
                <p className="text-xs text-red-400 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <input
                {...register("password")}
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2.5 rounded-lg border border-[#334155] bg-[#0F172A] text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              {errors.password && (
                <p className="text-xs text-red-400 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {serverError && (
              <p className="text-sm text-red-400 text-center bg-red-400/10 rounded-lg py-2 px-3">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>

            <p className="text-[11px] text-[#64748B] text-center pt-1">
              This site is protected by reCAPTCHA.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}