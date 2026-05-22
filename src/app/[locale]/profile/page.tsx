
import { getTranslations, setRequestLocale } from "next-intl/server";
import ProfilePageContent from "./components/ProfilePageContent";

export default async function ProfilePage({
  params,
}: {
  params: { locale: "en" | "fa" };
}) {
  setRequestLocale(params.locale);
  await getTranslations("profile");

  return <ProfilePageContent />;
}
