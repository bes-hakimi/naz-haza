"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { FcGoogle } from "react-icons/fc";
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
    or?: string;
    googleButton?: string;
  };
}

const SimpleLoginForm = ({ t }: Props) => {
  const locale = useLocale();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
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

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    // آدرس OAuth گوگل خود را اینجا قرار دهید
    // window.location.href = "https://your-api.com/auth/google";
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setGoogleLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* ایمیل */}
      <Input
        label={t.email}
        type="email"
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
        placeholder={t.emailPlaceholder}
        className="rounded-2xl border-0 bg-white p-4 ring-1 ring-gray-300 focus:ring-2 focus:ring-primary-500"
      />

      {/* رمز عبور */}
      <AuthPasswordField
        label={t.password}
        value={form.password}
        placeholder={t.passwordPlaceholder}
        onChange={(value) => setForm((prev) => ({ ...prev, password: value }))}
      />

      {/* دکمه ورود */}
      <Button type="submit" fullWidth size="lg" loading={loading}>
        {t.button}
      </Button>

      {/* خط جداکننده */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-gray-500">{t.or || "یا"}</span>
        </div>
      </div>

      {/* دکمه ورود با گوگل */}
      <Button
        type="button"
        variant="outline"
        fullWidth
        className="gap-4"
        size="lg"
        loading={googleLoading}
        onClick={handleGoogleLogin}
        leftIcon={<FcGoogle className="w-5 h-5" />}
      >
        {t.googleButton || "ورود با گوگل"}
      </Button>

      {/* لینک ثبت نام */}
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