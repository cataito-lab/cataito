'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft, Mail, Copy, Check } from 'lucide-react';
import { CATEGORIES } from '@/lib/categories';

const CONTACT_EMAIL = 'hello@cataito.com';

export default function SubmitClient() {
  const t = useTranslations('submit');
  const tCommon = useTranslations('common');
  const tCategories = useTranslations('categories');
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const subject = t('subjectValue');
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

  const copySubject = async () => {
    try {
      await navigator.clipboard.writeText(subject);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 剪贴板不可用时忽略，用户仍可手动复制 */
    }
  };

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        locale={locale}
      />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--primary)] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {tCommon('backToHome')}
        </Link>

        <div className="bg-[var(--card-bg)] rounded-2xl shadow-[var(--card-shadow)] p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-900/30 dark:to-cyan-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">{t('title')}</h1>
            <p className="text-[var(--muted)] mt-2">{t('description')}</p>
          </div>

          {/* 邮箱主入口 */}
          <div className="rounded-2xl border border-[var(--muted-border)] bg-[var(--muted-bg)] p-5">
            <p className="text-xs uppercase tracking-wide text-[var(--muted)] mb-2">{t('emailLabel')}</p>
            <a
              href={mailto}
              className="block text-lg font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition break-all"
            >
              {CONTACT_EMAIL}
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={mailto}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-medium rounded-full hover:opacity-90 transition shadow-sm"
              >
                <Mail className="w-4 h-4" />
                {t('button')}
              </a>
              <span className="text-sm text-[var(--muted)]">
                {t('subjectLabel')}：
                <span className="text-[var(--foreground)]">{subject}</span>
              </span>
              <button
                type="button"
                onClick={copySubject}
                className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--primary)] transition"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t('copied') : t('copySubject')}
              </button>
            </div>
          </div>

          <p className="text-sm text-[var(--muted)] mt-6 leading-relaxed">{t('note')}</p>

          <div className="grid gap-6 sm:grid-cols-2 mt-8">
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)] mb-3">{t('howTitle')}</h2>
              <ul className="space-y-2 text-sm text-[var(--muted)]">
                {(t.raw('items') as string[]).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)] mb-3">{t('responseTitle')}</h2>
              <ul className="space-y-2 text-sm text-[var(--muted)]">
                {(t.raw('responseItems') as string[]).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--muted-border)]">
            <h2 className="text-sm font-semibold text-[var(--foreground)] mb-3">{t('categoriesTitle')}</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-xs px-2.5 py-1 rounded-full border border-[var(--muted-border)] text-[var(--muted)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition"
                >
                  {tCategories(cat as never)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
