import { getTranslations } from "next-intl/server";
import AuthCard from "../components/AuthCard";
import LoginForm from "../components/LoginForm";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: "en" | "fa" }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "auth.login",
  });

  return (
    <AuthCard
      eyebrow={t("eyebrow")}
      title={t("heroTitle")}
      description={t("heroDescription")}
    >
      <LoginForm
        t={{
          email: t("form.email"),
          password: t("form.password"),
          emailPlaceholder: t("form.emailPlaceholder"),
          passwordPlaceholder: t("form.passwordPlaceholder"),
          button: t("form.button"),
          footerText: t("form.footerText"),
          footerLink: t("form.footerLink"),
          googleButton:t("form.googleButton")
        }}
      />
    </AuthCard>
  );
}