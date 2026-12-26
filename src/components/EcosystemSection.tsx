import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { SITES } from '@/lib/sites';

/**
 * 首页正文生态入口：三站互链补强。
 * 数据来自 lib/sites.ts 单一数据源，文案复用 messages 的 sites 段，
 * 与 Header 下拉、Footer 生态列保持一致，新增子站自动出现。
 */
export default function EcosystemSection() {
  const tNav = useTranslations('nav');
  const tSites = useTranslations('sites');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <h2 className="text-xs font-semibold text-[var(--foreground)] mb-4 uppercase tracking-wider">
        {tNav('ecosystem')}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SITES.map((site) => {
          const Icon = site.icon;
          return (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener"
              className="group flex items-start gap-3 rounded-2xl border border-[var(--muted-border)] bg-[var(--card-bg)] p-5 hover:border-[var(--primary)] transition"
            >
              <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[var(--muted)] group-hover:text-[var(--primary)] transition" aria-hidden="true" />
              <span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--primary)] transition">
                  {tSites(`${site.id}.name` as any)}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                </span>
                <span className="block text-sm text-[var(--muted)] mt-1">
                  {tSites(`${site.id}.desc` as any)}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
