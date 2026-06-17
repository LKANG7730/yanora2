import { getLocale } from "next-intl/server";
import { AestheticSolutionsPage } from "@/components/solutions/AestheticSolutionsPage";
import { Footer } from "@/components/home/Footer";

export default async function SolutionsPage() {
  const locale = await getLocale();

  return (
    <>
      <AestheticSolutionsPage locale={locale} />
      <Footer />
    </>
  );
}
