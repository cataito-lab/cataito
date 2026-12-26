'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '@/lib/categories';
import { useTimeTrap, useTurnstile } from '@/lib/form-guard';

const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/hello@cataito.com';

export default function SubmitClient() {
  const t = useTranslations('submit');
  const tCommon = useTranslations('common');
  const tCategories = useTranslations('categories');
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    category: '',
    email: '',
  });
  const timeOk = useTimeTrap();
  const turnstile = useTurnstile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    // 防滥用：提交过快 = 机器人。静默丢弃，假装成功（不给修复线索）；
    // FormSubmit 侧另有 _honey 蜜罐服务端兜底（上方隐藏字段）
    if (!timeOk()) {
      setSubmitted(true);
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `🔔 New AI Resource Submission: ${formData.name}`,
          _template: 'table',
          'Resource Name': formData.name,
          'Website URL': formData.url,
          'Description': formData.description,
          'Category': formData.category,
          'Submitter Email': formData.email || 'Not provided',
          'Submitted From': window.location.href,
          'Locale': locale,
          // Turnstile token（未配置时无此字段）
          ...(turnstile.token ? { 'cf-turnstile-response': turnstile.token } : {}),
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(t('submitError'));
      }
    } catch {
      setError(t('submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        locale={locale}
      />
      <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
              <Send className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-2xl font-bold text-[var(--foreground)]">{t('title')}</h1>
            <p className="text-[var(--muted)] mt-2">{t('description')}</p>
          </div>

          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-[var(--foreground)] mb-2">{t('success')}</p>
              <p className="text-sm text-[var(--muted)] mb-6">{t('successDetail')}</p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
              >
                {tCommon('backToHome')}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot for spam */}
              <input type="text" name="_honey" style={{ display: 'none' }} />

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 rounded-xl text-sm text-red-700 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              {/* Tool Name */}
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                  {t('toolName')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[var(--muted-border)] rounded-xl text-sm text-[var(--foreground)] bg-[var(--muted-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
                  placeholder="e.g. ChatGPT"
                />
              </div>

              {/* URL */}
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                  {t('toolUrl')}
                </label>
                <input
                  type="url"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[var(--muted-border)] rounded-xl text-sm text-[var(--foreground)] bg-[var(--muted-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
                  placeholder="https://..."
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                  {t('toolDescription')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[var(--muted-border)] rounded-xl text-sm text-[var(--foreground)] bg-[var(--muted-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
                  placeholder={t('descriptionPlaceholder')}
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                  {t('toolCategory')}
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[var(--muted-border)] rounded-xl text-sm text-[var(--foreground)] bg-[var(--muted-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
                >
                  <option value="">{t('selectCategory')}</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{tCategories(cat)}</option>
                  ))}
                </select>
              </div>

              {/* Submitter Email (optional) */}
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                  {t('yourEmail')}
                  <span className="text-[var(--muted)] font-normal ml-1">({t('optional')})</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-[var(--muted-border)] rounded-xl text-sm text-[var(--foreground)] bg-[var(--muted-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition"
                  placeholder={t('emailPlaceholder')}
                />
              </div>

              {/* Submit */}
              {turnstile.widget && <div className="flex justify-center">{turnstile.widget}</div>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-medium rounded-xl hover:opacity-90 transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {submitting ? t('submitting') : t('submitBtn')}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
