import { getTranslations } from "next-intl/server";
import AuthCard from "../components/AuthCard";
import SignupForm from "../components/SignupForm";

export default async function SignupPage({
  params,
}: {
  params: Promise<{ locale: "en" | "fa" }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "auth.signup",
  });

  return (
    <div className="md:mt-5">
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
            confirmPasswordPlaceholder: t(
              "form.confirmPasswordPlaceholder"
            ),
            button: t("form.button"),
            footerText: t("form.footerText"),
            footerLink: t("form.footerLink"),
          }}
        />
      </AuthCard>
    </div>
  );
}