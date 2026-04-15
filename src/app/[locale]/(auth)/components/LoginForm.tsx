// src/app/[locale]/(auth)/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AuthHeader from "./AuthHeader";
import AuthPasswordField from "./AuthPasswordField";

interface LoginFormProps {
  t: {
    title: string;
    subtitle: string;
    email: string;
    password: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    forgot: string;
    button: string;
    footerText: string;
    footerLink: string;
  };
}

const LoginForm = ({ t }: LoginFormProps) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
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
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          className="text-sm font-semibold text-primary-600 transition hover:text-primary-700"
        >
          {t.forgot}
        </button>
      </div>

      <Button type="submit" fullWidth size="lg" loading={loading}>
        {t.button}
      </Button>

      <p className="text-center text-sm text-gray-500">
        {t.footerText}{" "}
        <Link href="/signup" className="font-semibold text-primary-600 hover:text-primary-700">
          {t.footerLink}
        </Link>
      </p>
    </motion.form>
  );
};

export default LoginForm;
