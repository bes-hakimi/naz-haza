"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AuthPasswordField from "./AuthPasswordField";

interface Props {
  t: {
    email: string;
    password: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    button: string;
    footerText: string;
    footerLink: string;
  };
}

const SimpleLoginForm = ({ t }: Props) => {
  const locale = useLocale();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label={t.email}
        type="email"
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
        placeholder={t.emailPlaceholder}
        className="rounded-2xl border-0 bg-white p-4 ring-1 ring-gray-300 focus:ring-2 focus:ring-primary-500"
      />

      <AuthPasswordField
        label={t.password}
        value={form.password}
        placeholder={t.passwordPlaceholder}
        onChange={(value) => setForm((prev) => ({ ...prev, password: value }))}
      />

      <Button type="submit" fullWidth size="lg" loading={loading}>
        {t.button}
      </Button>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        {t.footerText}{" "}
        <Link
          href={`/${locale}/signup`}
          className="font-semibold text-primary-600 hover:text-primary-700"
        >
          {t.footerLink}
        </Link>
      </p>
    </form>
  );
};

export default SimpleLoginForm;
