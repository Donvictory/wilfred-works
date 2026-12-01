"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { budgetRanges, projectTypes } from "@/data/projects";
import { whatsappLink } from "@/lib/site";

type Fields = {
  name: string;
  type: string;
  location: string;
  budget: string;
  start: string;
  details: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", type: "", location: "", budget: "", start: "", details: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name so Wilfred knows who to reply to.";
  if (!f.type) e.type = "Choose the kind of work you need.";
  if (!f.location.trim()) e.location = "Enter the town or area where the site is.";
  if (f.details.trim().length < 15)
    e.details = "Add a sentence or two about the job, at least 15 characters.";
  return e;
}

function buildMessage(f: Fields) {
  const facts = [
    `Name: ${f.name.trim()}`,
    `Work: ${f.type}`,
    `Site location: ${f.location.trim()}`,
  ];
  if (f.budget) facts.push(`Budget: ${f.budget}`);
  if (f.start.trim()) facts.push(`Hoping to start: ${f.start.trim()}`);

  return ["Hi Wilfred, I'd like a quote.", facts.join("\n"), f.details.trim()].join("\n\n");
}

/**
 * Quote request without a server: the answers become a WhatsApp message
 * the visitor reviews and sends from their own phone.
 */
export function QuoteForm() {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(`${id}-${firstError}`)?.focus();
      return;
    }
    const link = whatsappLink(buildMessage(fields));
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  }

  const field = (key: keyof Fields) => ({
    id: `${id}-${key}`,
    name: key,
    value: fields[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    className:
      "mt-2 w-full border border-rule bg-paper px-4 py-3 text-lg text-ink placeholder:text-mortar/70 aria-[invalid]:border-error",
  });

  const error = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-2 text-base text-error">
        {errors[key]}
      </p>
    ) : null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sentLink ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="border-l-4 border-wax bg-paper p-6 md:p-8"
        >
          <p className="font-display text-4xl font-bold leading-none">WhatsApp is open</p>
          <p className="mt-4 max-w-prose">
            Your request is written out in a new WhatsApp chat. Press send there and Wilfred
            will reply to arrange a visit or a price.
          </p>
          <p className="mt-4 max-w-prose text-mortar">
            Nothing opened?{" "}
            <a href={sentLink} target="_blank" rel="noopener noreferrer" className="text-link text-ink">
              Open the chat
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setFields(empty);
              setSentLink(null);
            }}
            className="mt-6 text-base text-link"
          >
            Start another request
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid gap-6 md:grid-cols-2"
        >
          <div>
            <label htmlFor={`${id}-name`}>Your name</label>
            <input {...field("name")} type="text" autoComplete="name" onChange={(e) => update("name", e.target.value)} />
            {error("name")}
          </div>

          <div>
            <label htmlFor={`${id}-type`}>Kind of work</label>
            <select {...field("type")} onChange={(e) => update("type", e.target.value)}>
              <option value="">Choose one</option>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {error("type")}
          </div>

          <div>
            <label htmlFor={`${id}-location`}>Site location</label>
            <input
              {...field("location")}
              type="text"
              placeholder="For example, Lokoja, Kogi"
              onChange={(e) => update("location", e.target.value)}
            />
            {error("location")}
          </div>

          <div>
            <label htmlFor={`${id}-budget`}>
              Budget <span className="text-mortar">(optional)</span>
            </label>
            <select {...field("budget")} onChange={(e) => update("budget", e.target.value)}>
              <option value="">Choose a range</option>
              {budgetRanges.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor={`${id}-start`}>
              When would you like to start? <span className="text-mortar">(optional)</span>
            </label>
            <input
              {...field("start")}
              type="text"
              placeholder="For example, after the rainy season"
              onChange={(e) => update("start", e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor={`${id}-details`}>About the job</label>
            <textarea
              {...field("details")}
              rows={5}
              placeholder="What you want built or changed, the size of the plot or rooms, and anything already in place."
              onChange={(e) => update("details", e.target.value)}
            />
            {error("details")}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-2">
            <button type="submit" className="bg-wax px-6 py-3 text-lg font-medium text-ink hover:bg-wax-soft">
              Send request on WhatsApp
            </button>
            <p className="text-base text-mortar">
              Opens WhatsApp with your answers filled in. You can check them before sending.
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
