"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSpecular } from "@/hooks/useSpecular";
import { useApp } from "./Providers";
import { Section } from "./Section";
import { Icon } from "./icons";

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "loading" | "success";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Nama wajib diisi.";
  if (!v.email.trim()) errors.email = "Email wajib diisi.";
  else if (!emailPattern.test(v.email.trim())) errors.email = "Format email tidak valid.";
  if (v.message.trim().length < 10) errors.message = "Pesan minimal 10 karakter.";
  return errors;
}

const fields: { name: Field; label: string; type?: string; placeholder: string; rows?: number }[] = [
  { name: "name", label: "Nama", type: "text", placeholder: "Nama lengkap" },
  { name: "email", label: "Email", type: "email", placeholder: "nama@email.com" },
  { name: "message", label: "Pesan", placeholder: "Ceritakan kebutuhan Anda", rows: 4 },
];

export function Contact() {
  const { toast } = useApp();
  const spec = useSpecular();
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    setValues((v) => ({ ...v, [name]: e.target.value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      document.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(typeof result.detail === "string" ? result.detail : "Data gagal dikirim.");
      }
      setValues({ name: "", email: "", message: "" });
      setStatus("success");
      toast("Pesan berhasil dikirim!", "success");
      setTimeout(() => setStatus("idle"), 2400);
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("idle");
      toast(err instanceof Error ? err.message : "Gagal mengirim pesan.", "error");
    }
  };

  return (
    <Section id="kontak" title="Kontak" subtitle="Tertarik untuk berdiskusi? Hubungi saya.">
      <form className="contact-form glass" onSubmit={onSubmit} noValidate {...spec}>
        {fields.map((f) => {
          const error = errors[f.name];
          const common = {
            id: f.name,
            name: f.name,
            value: values[f.name],
            onChange,
            placeholder: " ",
            required: true,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${f.name}-error` : undefined,
            className: error ? "has-error" : undefined,
          } as const;
          return (
            <div className="field" key={f.name}>
              {f.rows ? (
                <textarea {...common} rows={f.rows} />
              ) : (
                <input {...common} type={f.type} autoComplete={f.name === "name" ? "name" : "email"} />
              )}
              <label htmlFor={f.name}>{f.label}</label>
              <span className="field-hint" aria-hidden="true">
                {f.placeholder}
              </span>
              <AnimatePresence>
                {error && (
                  <motion.span
                    id={`${f.name}-error`}
                    className="field-error"
                    role="alert"
                    initial={{ opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  >
                    {error}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <motion.button
          type="submit"
          className={`btn btn-primary btn-block submit is-${status}`}
          disabled={status === "loading"}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              className="submit-content"
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.22 }}
            >
              {status === "idle" && (
                <>
                  <Icon name="send" size={17} strokeWidth={2.1} />
                  Kirim pesan
                </>
              )}
              {status === "loading" && (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Mengirim...
                </>
              )}
              {status === "success" && (
                <>
                  <Icon name="check" size={18} strokeWidth={2.6} />
                  Terkirim
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </form>
    </Section>
  );
}
