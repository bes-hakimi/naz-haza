import { getTranslations } from "next-intl/server";
import AuthCard from "../components/AuthCard";
import SignupForm from "../components/SignupForm";

const SignupPage = async () => {
  const t = await getTranslations("auth.signup");

  return (
    <AuthCard
      eyebrow={t("eyebrow")}
      title={t("heroTitle")}
      description={t("heroDescription")}
    >
      <SignupForm
        t={{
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
    </AuthCard>
  );
};

export default SignupPage;
