"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(2, "Subject/phone is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inputClasses =
  "w-full px-4 py-2.5 rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8]";

export default function Contact() {
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSubmitState("success");
      reset();
      setTimeout(() => setSubmitState("idle"), 4000);
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      setSubmitState("error");
      setTimeout(() => setSubmitState("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-[#F8FAFC]">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F172A] mb-4">
        Contact
      </h2>
      <p className="text-center text-sm text-[#64748B] max-w-xl mx-auto mb-16">
        Interested in collaborating on AI projects or discussing opportunities?
        Let&apos;s connect.
      </p>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: contact info */}
        <div className="space-y-6">
          <a
            href="mailto:wajihaaslama@gmail.com"
            className="flex items-center gap-3 text-[#0F172A] hover:text-[#2563EB] transition-colors"
          >
            <span className="p-2 rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <Mail size={18} />
            </span>
            wajihaaslama@gmail.com
          </a>
          <a
            href="tel:+923174829875"
            className="flex items-center gap-3 text-[#0F172A] hover:text-[#2563EB] transition-colors"
          >
            <span className="p-2 rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <Phone size={18} />
            </span>
            +92 317 4829875
          </a>
          <a
            href="https://www.linkedin.com/in/wajihaaslam/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#0F172A] hover:text-[#2563EB] transition-colors"
          >
            <span className="p-2 rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <FaLinkedin size={18} />
            </span>
            linkedin.com/in/wajihaaslam
          </a>
          <a
            href="https://github.com/NewbieSoftwarePro"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#0F172A] hover:text-[#2563EB] transition-colors"
          >
            <span className="p-2 rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <FaGithub size={18} />
            </span>
            github.com/NewbieSoftwarePro
          </a>
        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4"
        >
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              className={inputClasses}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("email")}
              placeholder="Email"
              className={inputClasses}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("subject")}
              placeholder="Phone / Subject"
              className={inputClasses}
            />
            {errors.subject && (
              <p className="text-xs text-red-500 mt-1">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <textarea
              {...register("message")}
              placeholder="Message"
              rows={4}
              className={`${inputClasses} resize-none`}
            />
            {errors.message && (
              <p className="text-xs text-red-500 mt-1">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="w-full py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors disabled:opacity-60"
          >
            {submitState === "submitting" ? "Sending..." : "Send Message"}
          </button>

          {submitState === "success" && (
            <p className="text-sm text-[#10B981] text-center">
              Message sent successfully!
            </p>
          )}

          {submitState === "error" && (
            <p className="text-sm text-red-500 text-center">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}