import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import SubmitClient from './SubmitClient';
import { generateAlternates } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'submit' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: generateAlternates('/submit', locale),
  };
}

export default function SubmitPage() {
  return <SubmitClient />;
}
