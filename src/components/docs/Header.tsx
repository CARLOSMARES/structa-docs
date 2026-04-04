"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Search } from "./Search";

const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const pathname = usePathname();

  const currentLang = languages.find((l) => pathname.startsWith(`/${l.code}`)) || languages[0];
  const otherLang = languages.find((l) => l.code !== currentLang.code);

  const getLocalizedPath = (langCode: string) => {
    const pathWithoutLocale = pathname.replace(/^\/(en|es)/, "");
    return `/${langCode}${pathWithoutLocale || ""}`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl text-gray-900">Structa</span>
            </Link>
            <nav className="hidden md:flex items-center gap-5">
              <Link
                href="/docs"
                className={`text-sm font-medium transition-colors ${
                  pathname.startsWith("/docs")
                    ? "text-emerald-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Documentation
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Search />

            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{currentLang.code.toUpperCase()}</span>
              </button>

              {isLangOpen && (
                <>
                  <div className="fixed inset-0" onClick={() => setIsLangOpen(false)} />
                  <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border py-1 z-50">
                    {languages.map((lang) => (
                      <Link
                        key={lang.code}
                        href={getLocalizedPath(lang.code)}
                        onClick={() => setIsLangOpen(false)}
                        className={`flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 ${
                          lang.code === currentLang.code ? "text-emerald-600 font-medium" : "text-gray-700"
                        }`}
                      >
                        {lang.label}
                        {lang.code === currentLang.code && (
                          <span className="ml-auto text-emerald-500">✓</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <a
              href="https://github.com/CARLOSMARES/structa"
              target="_blank"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              <Link
                href="/docs"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Documentation
              </Link>
              <a
                href="https://github.com/CARLOSMARES/structa"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                GitHub
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
