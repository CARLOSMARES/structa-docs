"use client";

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
];

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800 rounded-lg transition-colors border border-zinc-800 hover:border-emerald-500/30"
        onClick={() => {
          const currentIndex = languages.findIndex(l => l.code === locale);
          const nextLocale = languages[(currentIndex + 1) % languages.length];
          switchLocale(nextLocale.code);
        }}
      >
        <Globe className="w-4 h-4" />
        <span className="font-medium">{languages.find(l => l.code === locale)?.label}</span>
      </button>
    </div>
  );
}
