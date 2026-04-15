// src/app/[locale]/(auth)/signup/page.tsx
import { getTranslations } from "next-intl/server";
import AuthShell from "../components/AuthShell";
import SignupForm from "../components/SignupForm";

const SignupPage = async () => {
  const t = await getTranslations("auth.signup");

  return (
    <AuthShell
      eyebrow={t("eyebrow")}
      title={t("heroTitle")}
      description={t("heroDescription")}
      sideBadge={t("sideBadge")}
      sideTitle={t("sideTitle")}
      sideDescription={t("sideDescription")}
    >
      <SignupForm
        t={{
          title: t("form.title"),
          subtitle: t("form.subtitle"),
          name: t("form.name"),
          email: t("form.email"),
          password: t("form.password"),
          confirmPassword: t("form.confirmPassword"),
          namePlaceholder: t("form.namePlaceholder"),
          emailPlaceholder: t("form.emailPlaceholder"),
          passwordPlaceholder: t("form.passwordPlaceholder"),
          confirmPasswordPlaceholder: t("form.confirmPasswordPlaceholder"),
          button: t("form.button"),
          footerText: t("form.footerText"),
          footerLink: t("form.footerLink"),
        }}
      />
    </AuthShell>
  );
};

export default SignupPage;
