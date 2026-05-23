"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AuthPasswordField from "./AuthPasswordField";

interface Props {
  t: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    confirmPasswordPlaceholder: string;
    button: string;
    footerText: string;
    footerLink: string;
  };
}

const SimpleSignupForm = ({ t }: Props) => {
  const locale = useLocale();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 md:space-y-5">
      <Input
        label={t.name}
        value={form.name}
        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
        placeholder={t.namePlaceholder}
        className="rounded-2xl border-0 bg-white p-4 ring-1 ring-gray-300 focus:ring-2 focus:ring-primary-500"
      />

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

      <AuthPasswordField
        label={t.confirmPassword}
        value={form.confirmPassword}
        placeholder={t.confirmPasswordPlaceholder}
        onChange={(value) =>
          setForm((prev) => ({ ...prev, confirmPassword: value }))
        }
      />

      <Button type="submit" fullWidth size="lg" variant="secondary" loading={loading}>
        {t.button}
      </Button>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        {t.footerText}{" "}
        <Link
          href={`/${locale}/login`}
          className="font-semibold text-primary-600 hover:text-primary-700"
        >
          {t.footerLink}
        </Link>
      </p>
    </form>
  );
};

export default SimpleSignupForm;
