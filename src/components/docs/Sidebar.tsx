"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { docsNavigation, NavItem } from "@/lib/navigation";

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('sidebar');
  const isActive = pathname === `/${locale}${item.href}`;

  return (
    <div>
      <Link
        href={`/${locale}${item.href}`}
        className={`block py-1.5 text-sm transition-all ${
          isActive
            ? "text-emerald-400 font-semibold"
            : "text-zinc-400 hover:text-emerald-400"
        }`}
      >
        {t(item.key)}
      </Link>
      {item.children && (
        <div className="ml-4 mt-1 space-y-1 border-l border-zinc-800 pl-4">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={`/${locale}${child.href}`}
              className={`block py-1 text-sm transition-colors ${
                pathname === `/${locale}${child.href}`
                  ? "text-emerald-400 font-medium"
                  : "text-zinc-500 hover:text-emerald-400"
              }`}
            >
              {t(child.key)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const locale = useLocale();
  const t = useTranslations('sidebar');

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <nav className="sticky top-24 space-y-8">
        <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50">
          <h3 className="font-semibold text-zinc-200 mb-3 text-sm uppercase tracking-wide">
            {locale === 'es' ? 'Documentación' : 'Documentation'}
          </h3>
          <div className="space-y-1">
            {docsNavigation.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
}
