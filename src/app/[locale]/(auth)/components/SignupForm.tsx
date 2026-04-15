// src/app/[locale]/(auth)/components/SignupForm.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AuthHeader from "./AuthHeader";
import AuthPasswordField from "./AuthPasswordField";

interface SignupFormProps {
  t: {
    title: string;
    subtitle: string;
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

const SignupForm = ({ t }: SignupFormProps) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthHeader title={t.title} subtitle={t.subtitle} />

      <div className="space-y-5">
        <Input
          label={t.name}
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          placeholder={t.namePlaceholder}
          className="rounded-2xl border-0 bg-white p-4 ring-1 ring-gray-200 transition focus:ring-2 focus:ring-primary-500"
        />

        <Input
          label={t.email}
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          placeholder={t.emailPlaceholder}
          className="rounded-2xl border-0 bg-white p-4 ring-1 ring-gray-200 transition focus:ring-2 focus:ring-primary-500"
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
      </div>

      <Button type="submit" fullWidth size="lg" variant="secondary" loading={loading}>
        {t.button}
      </Button>

      <p className="text-center text-sm text-gray-500">
        {t.footerText}{" "}
        <Link href="/login" className="font-semibold text-primary-600 hover:text-primary-700">
          {t.footerLink}
        </Link>
      </p>
    </motion.form>
  );
};

export default SignupForm;
