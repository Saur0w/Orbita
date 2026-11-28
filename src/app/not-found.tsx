import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { getTranslations } from "next-intl/server";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <main className={styles.wrapper}>
      <p className={styles.code}>{t("code")}</p>
      <h1 className={styles.title}>{t("title")}</h1>
      <p className={styles.description}>{t("description")}</p>
      <div className={styles.actions}>
        <Link href="/" className={styles.primaryBtn}>
          {t("homeCta")}
        </Link>
        <Link href="/preorder" className={styles.secondaryBtn}>
          {t("preorderCta")}
        </Link>
      </div>
    </main>
  );
}
