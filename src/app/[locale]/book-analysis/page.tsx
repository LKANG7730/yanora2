import { BookAnalysisFlow } from '@/components/booking/BookAnalysisFlow';

export default async function BookAnalysisPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <BookAnalysisFlow locale={locale} />;
}
