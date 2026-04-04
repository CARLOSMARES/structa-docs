"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Sidebar } from "@/components/docs/Sidebar";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations('navigation');
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href={`/${locale}`} className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-bold text-xl text-zinc-100 group-hover:text-emerald-400 transition-colors">Structa</span>
              </Link>
              <span className="text-sm text-zinc-500">{t('docs')}</span>
            </div>
            <nav className="flex items-center gap-4">
              <a
                href="https://github.com/CARLOSMARES/structa"
                target="_blank"
                className="text-zinc-400 hover:text-emerald-400 transition-colors"
              >
                {t('github')}
              </a>
              <a
                href="https://www.npmjs.com/package/@structa/cli"
                target="_blank"
                className="text-zinc-400 hover:text-emerald-400 transition-colors"
              >
                {t('npm')}
              </a>
              <LanguageSwitcher />
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-12">
          <Sidebar />
          <main className="flex-1 max-w-3xl">
            <article className="prose prose-invert prose-zinc max-w-none">
              {children}
            </article>
          </main>
        </div>
      </div>
    </div>
  );
}
