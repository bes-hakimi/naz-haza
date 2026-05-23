"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import Input from "@/src/components/ui/Input";
import Textarea from "@/src/components/ui/Textarea";
import Button from "@/src/components/ui/Button";

const ContactForm = () => {
  const t = useTranslations("Contact");

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-black dark:border dark:border-gray-700 p-3 md:p-6 rounded-xl md:rounded-2xl shadow-md space-y-4"
    >
      {/* Input */}
      <Input
        name="name"
        placeholder={t("name")}
        onChange={handleChange}
      />

      <Input
        name="email"
        placeholder={t("email")}
        onChange={handleChange}
      />

      {/* Textarea */}
      <Textarea
        name="message"
        rows={5}
        placeholder={t("message")}
        onChange={handleChange}
      />

      {/* Button (from your existing UI system) */}
      <Button
        type="submit"
        variant="primary"
        className="w-full"
      >
        {t("send")}
      </Button>
    </form>
  );
};

export default ContactForm;