"use client";

import { Mail, MessageCircle, Users } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

type ContactFormDict = Dictionary["contactPage"]["form"];

interface ContactFormProps {
  lang: Locale;
  dict: ContactFormDict;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClasses =
  "mt-1.5 w-full rounded border border-border-subtle bg-bg-subtle/60 px-3.5 py-2.5 font-sans text-sm text-navy-deep placeholder:text-gray-400 transition-colors focus:border-crimson-primary focus:bg-white focus:outline-2 focus:outline-crimson-primary/20";

export default function ContactForm({ lang, dict }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [confidential, setConfidential] = useState(true);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setConfidential(true);
    setErrorMessage("");
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !subject || !trimmedMessage) {
      setErrorMessage(dict.validation.required);
      setStatus("error");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage(dict.validation.invalidEmail);
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        const response = await fetch(
          "https://api.emailjs.com/api/v1.0/email/send",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: serviceId,
              template_id: templateId,
              user_id: publicKey,
              template_params: {
                from_name: trimmedName,
                phone: phone.trim() || "N/A",
                reply_to: trimmedEmail,
                subject,
                message: trimmedMessage,
                confidential: confidential ? "Yes" : "No",
              },
            }),
          }
        );

        if (!response.ok) {
          throw new Error("EmailJS request failed");
        }
      } else {
        // Fallback simulado mientras se configuran las credenciales de EmailJS
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setStatus("success");
    } catch {
      setErrorMessage(dict.error.message);
      setStatus("error");
    }
  };

  return (
    <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-sm md:p-10">
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div
          aria-hidden="true"
          className="mb-4 flex items-center -space-x-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-warm/30 bg-[#FEF9EE] text-gold-hover ring-2 ring-white">
            <Users className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-warm/35 bg-gold-warm/15 text-gold-warm ring-2 ring-white">
            <Mail className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-deep bg-navy-deep text-gold-warm ring-2 ring-white">
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>

        <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
          {dict.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy-deep md:text-3xl">
          {dict.title}
        </h2>
        <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600 md:text-base">
          {dict.subtitle}
        </p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-8 rounded-lg border border-gold-warm/40 bg-[#FEF9EE] p-6 text-center"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-warm/20 text-gold-hover">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h3 className="mt-4 font-heading text-xl font-bold text-navy-deep">
            {dict.success.title}
          </h3>
          <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600">
            {dict.success.message}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-6 inline-flex items-center justify-center rounded bg-crimson-primary px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            {dict.success.sendAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="contact-fullname"
              className="block font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-navy-deep"
            >
              {dict.fields.fullNameLabel}
            </label>
            <input
              id="contact-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={dict.fields.fullNamePlaceholder}
              className={inputBaseClasses}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="block font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-navy-deep"
              >
                {dict.fields.phoneLabel}
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={dict.fields.phonePlaceholder}
                className={inputBaseClasses}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-navy-deep"
              >
                {dict.fields.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.fields.emailPlaceholder}
                className={inputBaseClasses}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-navy-deep"
            >
              {dict.fields.subjectLabel}
            </label>
            <select
              id="contact-subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputBaseClasses}
            >
              <option value="">{dict.fields.subjectPlaceholder}</option>
              {dict.fields.subjects.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-navy-deep"
            >
              {dict.fields.messageLabel}
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={dict.fields.messagePlaceholder}
              className={inputBaseClasses}
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="contact-confidential"
              type="checkbox"
              checked={confidential}
              onChange={(e) => setConfidential(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-border-subtle accent-crimson-primary"
            />
            <label
              htmlFor="contact-confidential"
              className="font-sans text-xs leading-relaxed text-gray-600"
            >
              {dict.fields.confidentialLabel}
            </label>
          </div>

          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="rounded border border-crimson-primary/30 bg-crimson-primary/10 px-4 py-3 font-sans text-xs font-semibold text-crimson-primary"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center rounded bg-crimson-primary px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            {status === "submitting" ? dict.submitting : dict.submit}
          </button>

          <p className="text-center font-sans text-xs leading-relaxed text-gray-500">
            {dict.privacyNote}{" "}
            <Link
              href={`/${lang}/privacidad`}
              className="font-semibold text-crimson-primary underline underline-offset-2 transition-colors hover:text-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
            >
              {dict.privacyLinkLabel}
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
