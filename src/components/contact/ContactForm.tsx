"use client";

import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

/**
 * Formulaire de contact relié à Formspree (aucun backend à maintenir).
 * - L'identifiant du formulaire se configure dans `.env.local` :
 *   NEXT_PUBLIC_FORMSPREE_ID=xxxxxxxx
 * - Anti-spam : champ piège invisible (_gotcha) + filtrage de Formspree.
 * - Le message de succès n'apparaît que si Formspree confirme la réception.
 */
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "error";

const empty: Fields = { name: "", email: "", subject: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Indiquez votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Indiquez une adresse email valide.";
  if (f.subject.trim().length < 3) e.subject = "Indiquez l'objet de votre message.";
  if (f.message.trim().length < 10) e.message = "Votre message doit contenir au moins 10 caractères.";
  return e;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [trap, setTrap] = useState("");

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (trap) return; // robot détecté : on ignore silencieusement
    if (!FORM_ID) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // Les noms des champs servent d'intitulés dans l'email reçu, dans cet ordre.
        body: JSON.stringify({
          Nom: fields.name.trim(),
          email: fields.email.trim(), // champ reconnu par Formspree : « Répondre » écrit à l'expéditeur
          Objet: fields.subject.trim(),
          Message: fields.message.trim(),
          Page: "Formulaire de contact du portfolio",
          _subject: `Portfolio · ${fields.subject.trim()} — ${fields.name.trim()}`,
          _replyto: fields.email.trim(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setFields(empty);
    } catch {
      setStatus("error");
    }
  }

  const input =
    "mt-1.5 block w-full rounded-[10px] border bg-card px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/25";

  if (status === "success") {
    return (
      <div role="status" className="rounded-[18px] border border-line-blue bg-pale p-8 text-center">
        <p className="text-xl font-extrabold text-heading">Message envoyé, merci !</p>
        <p className="mt-2 text-body">Je vous répondrai dès que possible à l&apos;adresse indiquée.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-5 font-bold text-brand hover:text-heading dark:text-sky">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const field = (key: keyof Fields, label: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`contact-${key}`} className="text-sm font-bold text-heading">
        {label}
      </label>
      <input
        id={`contact-${key}`}
        name={key}
        type={type}
        autoComplete={autoComplete}
        value={fields[key]}
        onChange={update(key)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
        className={`${input} ${errors[key] ? "border-red-500" : "border-line"}`}
      />
      {errors[key] && (
        <p id={`contact-${key}-error`} className="mt-1.5 text-sm font-semibold text-red-600 dark:text-red-400">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-[18px] border border-line bg-card p-6 shadow-[0_10px_28px_rgba(20,43,74,.06)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Nom", "text", "name")}
        {field("email", "Adresse email", "email", "email")}
      </div>
      {field("subject", "Objet")}
      <div>
        <label htmlFor="contact-message" className="text-sm font-bold text-heading">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={fields.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${input} resize-y ${errors.message ? "border-red-500" : "border-line"}`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-sm font-semibold text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {/* Champ piège pour les robots : invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-gotcha">Ne pas remplir</label>
        <input id="contact-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-[10px] border border-red-300 bg-red-50 px-4 py-3 text-[15px] font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
          Le message n&apos;a pas pu être envoyé. Écrivez-moi directement à{" "}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-6 font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,.3)] transition-colors hover:bg-[#1d4fd8] disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 aria-hidden="true" className="size-[18px] animate-spin" /> Envoi en cours…
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="size-[18px]" /> Envoyer
          </>
        )}
      </button>
    </form>
  );
}
