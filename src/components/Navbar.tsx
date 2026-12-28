import { useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import type { Language, RoutePage } from '../types';
import { t, UI_TEXT } from '../data/translations';

interface NavbarProps {
  route: RoutePage;
  lang: Language;
  bookmarkCount: number;
  onNavigate: (page: RoutePage) => void;
  onToggleLang: (lang: Language) => void;
}

export function Navbar({
  route,
  lang,
  bookmarkCount,
  onNavigate,
  onToggleLang,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; target: RoutePage; active: boolean }[] = [
    { label: t(UI_TEXT.nav.home, lang), target: { view: 'home' }, active: route.view === 'home' },
    {
      label: t(UI_TEXT.nav.subjects, lang),
      target: { view: 'subjects' },
      active: route.view === 'subjects' || route.view === 'subject',
    },
    { label: t(UI_TEXT.nav.iq, lang), target: { view: 'iq' }, active: route.view === 'iq' },
    { label: t(UI_TEXT.nav.mock, lang), target: { view: 'mock' }, active: route.view === 'mock' },
    {
      label: t(UI_TEXT.nav.previous, lang),
      target: { view: 'previous' },
      active: route.view === 'previous',
    },
  ];

  const handleNav = (page: RoutePage) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Brand Logo & Wordmark */}
        <button
          onClick={() => handleNav({ view: 'home' })}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap focus-visible:rounded-md"
          aria-label="LokSewa Prep Home"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="#102A43" />
            <path d="M7 22L13.5 11L18.5 18.5L21 14.5L25 22H7Z" fill="#2563EB" />
            <path d="M13.5 11L16.5 15.5L14 17L11.5 14.5L13.5 11Z" fill="#FFFFFF" />
            <circle cx="23.5" cy="9.5" r="2.5" fill="#14B8A6" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-[#102A43] whitespace-nowrap">
            LokSewa Prep
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.target)}
              className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                item.active
                  ? 'text-[#2563EB]'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute right-0 -bottom-[19px] left-0 h-0.5 bg-[#2563EB]" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                lang === 'en'
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-slate-500 hover:text-[#102A43]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onToggleLang('ne')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                lang === 'ne'
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-slate-500 hover:text-[#102A43]'
              }`}
            >
              नेपाली
            </button>
          </div>

          {/* Saved Questions / Revision */}
          <button
            onClick={() => handleNav({ view: 'revision', tab: 'bookmarks' })}
            className="relative flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0"
            title={t(UI_TEXT.nav.saved, lang)}
            aria-label={t(UI_TEXT.nav.saved, lang)}
          >
            <Bookmark className="h-4 w-4 text-[#102A43]" strokeWidth={1.8} />
            {bookmarkCount > 0 && (
              <span className="text-xs font-semibold tabular-nums text-[#2563EB]">
                {bookmarkCount}
              </span>
            )}
          </button>

          {/* Start Practice CTA */}
          <button
            onClick={() => handleNav({ view: 'iq' })}
            className="h-9 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            {t(UI_TEXT.nav.startPractice, lang)}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => onToggleLang(lang === 'en' ? 'ne' : 'en')}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#102A43] md:hidden whitespace-nowrap"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'नेपाली' : 'EN'}
          </button>
          <button
            onClick={() => handleNav({ view: 'revision', tab: 'bookmarks' })}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#102A43] md:hidden"
            aria-label={t(UI_TEXT.nav.saved, lang)}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#102A43]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.target)}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium transition-colors ${
                  item.active
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav({ view: 'bank' })}
              className="rounded-lg px-3 py-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              {t(UI_TEXT.nav.questionBank, lang)}
            </button>
            <button
              onClick={() => handleNav({ view: 'revision', tab: 'bookmarks' })}
              className="rounded-lg px-3 py-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              {t(UI_TEXT.nav.saved, lang)} ({bookmarkCount})
            </button>
            <div className="pt-3">
              <button
                onClick={() => handleNav({ view: 'iq' })}
                className="w-full rounded-lg bg-[#2563EB] py-3 text-center text-base font-semibold text-white hover:bg-[#1D4ED8]"
              >
                {t(UI_TEXT.nav.startPractice, lang)}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
