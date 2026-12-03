import { notFound } from "next/navigation";
import PageHero from "@/app/components/PageHero";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function SobreNosotrosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const { eyebrow, title, subtitle } = getDictionary(lang).pages.sobreNosotros;

  return <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />;
}
