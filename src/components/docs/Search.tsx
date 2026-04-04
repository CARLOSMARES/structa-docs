"use client";

import { useState, useEffect, useRef } from "react";
import { Search as SearchIcon, X, Command } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SearchResult {
  title: string;
  href: string;
  description: string;
  category: string;
}

const searchIndex: SearchResult[] = [
  { title: "Introduction", href: "/docs", description: "Overview of Structa framework", category: "Getting Started" },
  { title: "Installation", href: "/docs/first-steps/installation", description: "How to install Structa", category: "Getting Started" },
  { title: "Quick Start", href: "/docs/first-steps/quick-start", description: "Build your first API", category: "Getting Started" },
  { title: "Controllers", href: "/docs/controllers", description: "Handle HTTP requests", category: "Core Concepts" },
  { title: "Services", href: "/docs/services", description: "Business logic layer", category: "Core Concepts" },
  { title: "Modules", href: "/docs/modules", description: "Organize your application", category: "Core Concepts" },
  { title: "Guards", href: "/docs/guards", description: "Protect routes with authentication", category: "Security" },
  { title: "Middleware", href: "/docs/middleware", description: "Request/response transformation", category: "Core Concepts" },
  { title: "Dependency Injection", href: "/docs/di-container", description: "Built-in DI container", category: "Core Concepts" },
  { title: "Deployment", href: "/docs/deployment", description: "Deploy to various platforms", category: "Guides" },
  { title: "CLI Reference", href: "/docs/cli", description: "Structa CLI commands", category: "CLI" },
];

export function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === "") {
      setResults(searchIndex);
    } else {
      const filtered = searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSelect = (href: string) => {
    router.push(href);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <SearchIcon className="w-4 h-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-xs bg-white rounded border">
          <Command className="w-3 h-3" />/ 
        </kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="relative w-full max-w-xl mx-4 bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 border-b">
              <SearchIcon className="w-5 h-5 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search documentation..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 py-4 text-lg outline-none placeholder:text-gray-400"
              />
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <div className="p-8 text-center text-gray-500">No results found</div>
              ) : (
                <div className="py-2">
                  {results.map((result) => (
                    <button
                      key={result.href}
                      onClick={() => handleSelect(result.href)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-xs font-medium bg-emerald-100 text-emerald-700 rounded">
                          {result.category}
                        </span>
                      </div>
                      <div className="mt-1 font-medium text-gray-900">{result.title}</div>
                      <div className="mt-0.5 text-sm text-gray-500">{result.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
