// src/app/[locale]/contact/components/ContactForm.tsx
"use client";

import { useState } from "react";
import Input from "@/src/components/ui/Input";
import Textarea from "@/src/components/ui/Textarea";
import Button from "@/src/components/ui/Button";

interface ContactFormProps {
  title: string;
  description: string;
  labels: {
    name: string;
    email: string;
    subject: string;
    message: string;
    button: string;
  };
  placeholders: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

const ContactForm = ({
  title,
  description,
  labels,
  placeholders,
}: ContactFormProps) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  return (
    <section className="rounded-lg md:rounded-xl p-4 ring-1 ring-black/5 dark:ring-gray-700 md:p-8">
      <h2 className="text-lg md:text-xl xl:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
        {title}
      </h2>

      <p className="md:mt-3 max-w-2xl text-xs md:text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
        {description}
      </p>

      <form className="mt-4 md:mt-8 grid gap-3 md:gap-5 md:grid-cols-2">
        <Input
          label={labels.name}
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          placeholder={placeholders.name}
        />

        <Input
          type="email"
          label={labels.email}
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          placeholder={placeholders.email}
        />

        <div className="md:col-span-2">
          <Input
            label={labels.subject}
            value={form.subject}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, subject: e.target.value }))
            }
            placeholder={placeholders.subject}
          />
        </div>

        <div className="md:col-span-2">
          <Textarea
            rows={6}
            label={labels.message}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder={placeholders.message}
          />
        </div>

        <div className="md:col-span-2">
          <Button type="submit" variant="primary" size="md">
            {labels.button}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default ContactForm;
