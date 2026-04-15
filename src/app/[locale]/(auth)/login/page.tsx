// src/app/[locale]/(auth)/login/page.tsx
import { getTranslations } from "next-intl/server";
import AuthShell from "../components/AuthShell";
import LoginForm from "../components/LoginForm";

const LoginPage = async () => {
  const t = await getTranslations("auth.login");

  return (
    <AuthShell
      eyebrow={t("eyebrow")}
      title={t("heroTitle")}
      description={t("heroDescription")}
      sideBadge={t("sideBadge")}
      sideTitle={t("sideTitle")}
      sideDescription={t("sideDescription")}
    >
      <LoginForm
        t={{
          title: t("form.title"),
          subtitle: t("form.subtitle"),
          email: t("form.email"),
          password: t("form.password"),
          emailPlaceholder: t("form.emailPlaceholder"),
          passwordPlaceholder: t("form.passwordPlaceholder"),
          forgot: t("form.forgot"),
          button: t("form.button"),
          footerText: t("form.footerText"),
          footerLink: t("form.footerLink"),
        }}
      />
    </AuthShell>
  );
};

export default LoginPage;
