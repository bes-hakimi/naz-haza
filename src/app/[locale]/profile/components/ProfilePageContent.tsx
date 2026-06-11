
"use client";

import { useTranslations } from "next-intl";
import ProfileCard from "./ProfileCard";
import ProfileInfoList from "./ProfileInfoList";
import ProfileActions from "./ProfileActions";
import { mockProfile } from "@/src/data/profile";
import PageHero from "@/src/components/ui/PageHero";

const ProfilePageContent = () => {
  const t = useTranslations("profile");

  return (
    <main className="">
      <div className="w-full space-y-8">
        <PageHero
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <ProfileCard title={t("sections.personalInfo")}>
            <ProfileInfoList
              items={[
                { label: t("fields.name"), value: mockProfile.name },
                { label: t("fields.email"), value: mockProfile.email },
                { label: t("fields.phone"), value: mockProfile.phone },
                { label: t("fields.location"), value: mockProfile.location },
              ]}
            />
          </ProfileCard>

          <ProfileCard title={t("sections.accountOverview")}>
            <ProfileInfoList
              items={[
                { label: t("fields.joined"), value: mockProfile.joinedAt },
                { label: t("fields.orders"), value: mockProfile.ordersCount },
                {
                  label: t("fields.favorites"),
                  value: mockProfile.favoritesCount,
                },
              ]}
            />
          </ProfileCard>
        </div>

        <ProfileCard title={t("sections.actions")}>
          <ProfileActions />
        </ProfileCard>
      </div>
    </main>
  );
};

export default ProfilePageContent;
