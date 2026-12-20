import {
  ChevronDown,
  ChevronRight,
  Download,
  Home,
  Menu,
  Search,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AUTHORS_DIRECTORY,
  BOOK_CATEGORIES,
  type BookCategory,
  type BookItem,
  formatBdt,
  type Language,
  PUBLISHER_INFO,
  toBnDigits,
} from '../data/catalog';
import { DualLogo } from './DualLogo';

interface HeaderBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  books: BookItem[];
  magazines: BookItem[];
  onResetHome: () => void;
  onSelectCategory: (cat: BookCategory) => void;
  onSelectAuthor: (authorId: string) => void;
  onSelectMagazineYear: (year: string) => void;
  onReadDetails: (book: BookItem) => void;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print', openDrawer?: boolean) => void;
}

type DesktopDropdown = 'authors' | 'books' | 'magazine' | null;

const MAGAZINE_YEARS = [
  { id: 'all', labelBn: 'সব সংখ্যা', labelEn: 'All' },
  { id: '2018', labelBn: '২০১৮', labelEn: '2018' },
  { id: '2017', labelBn: '২০১৭', labelEn: '2017' },
  { id: '2016', labelBn: '২০১৬', labelEn: '2016' },
  { id: '2015', labelBn: '২০১৫', labelEn: '2015' },
] as const;

export function HeaderBar({
  lang,
  onChangeLang,
  cartCount,
  onOpenCart,
  books,
  magazines,
  onResetHome,
  onSelectCategory,
  onSelectAuthor,
  onSelectMagazineYear,
  onReadDetails,
  onAddToCart,
}: HeaderBarProps) {
  const isBn = lang === 'bn';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<'authors' | 'books' | 'magazine' | null>(null);
  const [mobileAuthorId, setMobileAuthorId] = useState<string | null>(null);
  const [mobileCatId, setMobileCatId] = useState<Exclude<BookCategory, 'all'> | null>(null);
  const [mobileMonthlyOpen, setMobileMonthlyOpen] = useState(false);
  const [submenuMagYear, setSubmenuMagYear] = useState<string>('all');

  const [openDropdown, setOpenDropdown] = useState<DesktopDropdown>(null);
  const [hoveredAuthorId, setHoveredAuthorId] = useState<string>(AUTHORS_DIRECTORY[0].id);
  const [hoveredCatId, setHoveredCatId] = useState<Exclude<BookCategory, 'all'>>(
    BOOK_CATEGORIES[0].id
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredSubmenuMagazines = useMemo(
    () =>
      submenuMagYear === 'all'
        ? magazines
        : magazines.filter((m) => m.year === submenuMagYear),
    [magazines, submenuMagYear]
  );

  const orderableBooks = useMemo(() => books.filter((b) => !b.isSpotlight), [books]);

  const booksByAuthor = useMemo(() => {
    const map = new Map<string, BookItem[]>();
    for (const author of AUTHORS_DIRECTORY) {
      map.set(
        author.id,
        orderableBooks.filter((b) => b.authorIds?.includes(author.id))
      );
    }
    return map;
  }, [orderableBooks]);

  const booksByCategory = useMemo(() => {
    const map = new Map<Exclude<BookCategory, 'all'>, BookItem[]>();
    for (const cat of BOOK_CATEGORIES) {
      map.set(
        cat.id,
        orderableBooks.filter((b) => b.category === cat.id)
      );
    }
    return map;
  }, [orderableBooks]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedSearch) {
      return { authors: [], books: [], magazines: [] };
    }
    const matchesText = (...fields: (string | undefined)[]) =>
      fields.some((f) => f && f.toLowerCase().includes(normalizedSearch));

    const matchedAuthors = AUTHORS_DIRECTORY.filter((a) =>
      matchesText(a.nameBn, a.nameEn, a.roleBn, a.roleEn)
    ).slice(0, 6);

    const matchedBooks = orderableBooks.filter((b) =>
      matchesText(
        b.titleBn,
        b.titleEn,
        b.authorBn,
        b.authorEn,
        b.genreBn,
        b.genreEn,
        b.year,
        b.excerptBn,
        b.excerptEn,
        b.descriptionBn,
        b.descriptionEn
      )
    );

    const matchedMagazines = magazines
      .filter((m) =>
        matchesText(
          m.titleBn,
          m.titleEn,
          m.year,
          toBnDigits(m.year),
          m.genreBn,
          m.genreEn,
          m.descriptionBn,
          m.descriptionEn
        )
      )
      .slice(0, 12);

    return {
      authors: matchedAuthors,
      books: matchedBooks,
      magazines: matchedMagazines,
    };
  }, [normalizedSearch, orderableBooks, magazines]);

  const totalSearchMatches =
    searchResults.authors.length +
    searchResults.books.length +
    searchResults.magazines.length;

  const openSearch = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  const activeHoveredAuthor =
    AUTHORS_DIRECTORY.find((a) => a.id === hoveredAuthorId) || AUTHORS_DIRECTORY[0];
  const activeAuthorBooks = booksByAuthor.get(activeHoveredAuthor.id) || [];

  const activeHoveredCategory =
    BOOK_CATEGORIES.find((c) => c.id === hoveredCatId) || BOOK_CATEGORIES[0];
  const activeCategoryBooks = booksByCategory.get(activeHoveredCategory.id) || [];

  const scrollToSection = (sectionId: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHomeClick = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onResetHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthorPick = (authorId: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onSelectAuthor(authorId);
  };

  const handleCategoryPick = (catId: BookCategory) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onSelectCategory(catId);
  };

  const handleMonthlyMagazinePick = (year: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onSelectMagazineYear(year);
  };

  return (
    <>
      {/* Top utility strip: Full Clear Address + Small Facebook Icon Link + Language Toggle */}
      <div className="bg-gradient-to-r from-[#7f1016] via-[#a3141c] to-[#114b56] text-amber-50 border-b border-amber-300/25">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 min-h-9 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] sm:text-xs">
          <div className="font-medium leading-snug text-white">
            {isBn ? PUBLISHER_INFO.addressBn : PUBLISHER_INFO.address}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Small Facebook Icon Link */}
            <a
              href={PUBLISHER_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Golpokar Facebook Page"
              title="Facebook — Golpokar"
              className="w-6 h-6 rounded-full bg-[#1877F2] hover:bg-[#1666d1] text-white flex items-center justify-center transition-colors shrink-0 shadow-xs"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 fill-current"
                aria-hidden="true"
              >
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
              </svg>
            </a>

            {/* Bilingual Language Switcher */}
            <div
              className="flex items-center gap-1 bg-black/25 p-0.5 rounded-md border border-white/20 shrink-0"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isBn
                    ? 'bg-amber-300 text-zinc-950'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !isBn
                    ? 'bg-amber-300 text-zinc-950'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky header with 5 requested menus & interactive mega-submenus */}
      <header
        ref={navContainerRef}
        onMouseLeave={() => setOpenDropdown(null)}
        className="sticky top-0 z-40 bg-[#fffdf7]/96 backdrop-blur-md border-b border-amber-200/80 shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3 xl:gap-6">
          {/* Zone 1: Side-by-side Bengali PNG + Crimson English GOLPOKAR Logo */}
          <button
            type="button"
            onClick={handleHomeClick}
            title="golpokar.org"
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c81922]"
          >
            <DualLogo size="sm" />
          </button>

          {/* Zone 2: 5 Desktop Menus with Interactive Submenus */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-semibold text-zinc-800"
            aria-label="Primary"
          >
            {/* Menu 1: হোমপেইজ -> https://www.golpokar.org */}
            <a
              href="https://www.golpokar.org"
              onMouseEnter={() => setOpenDropdown(null)}
              className="inline-flex items-center hover:text-[#c81922] transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[#c81922]"
            >
              {isBn ? 'হোমপেইজ' : 'Home'}
            </a>

            {/* Menu 2: লেখক সমূহ (Authors Submenu + Orderable Books) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('authors')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'authors'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'authors' ? null : 'authors'))
                }
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 cursor-pointer ${
                  openDropdown === 'authors'
                    ? 'text-[#c81922] border-[#c81922]'
                    : 'border-transparent hover:text-[#c81922] hover:border-[#c81922]'
                }`}
              >
                <span>{isBn ? 'লেখক সমূহ' : 'Authors'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openDropdown === 'authors' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Menu 3: গল্পকার প্রকাশিত বই (5 Categories Submenu + Category Books) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('books')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'books'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'books' ? null : 'books'))
                }
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 cursor-pointer ${
                  openDropdown === 'books'
                    ? 'text-[#c81922] border-[#c81922]'
                    : 'border-transparent hover:text-[#c81922] hover:border-[#c81922]'
                }`}
              >
                <span>{isBn ? 'গল্পকার প্রকাশিত বই' : 'Published Books'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openDropdown === 'books' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Menu 4: গল্পকার পত্রিকা */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('magazine')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'magazine'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'magazine' ? null : 'magazine'))
                }
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 cursor-pointer ${
                  openDropdown === 'magazine'
                    ? 'text-[#c81922] border-[#c81922]'
                    : 'border-transparent hover:text-[#c81922] hover:border-[#c81922]'
                }`}
              >
                <span>{isBn ? 'গল্পকার পত্রিকা' : 'Magazine'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openDropdown === 'magazine' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Menu 5: আমাদের সম্পর্কে */}
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              onMouseEnter={() => setOpenDropdown(null)}
              className="hover:text-[#c81922] transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[#c81922] cursor-pointer"
            >
              {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
            </button>
          </nav>

          {/* Zone 3: Search button + Bag button + mobile/tablet menu toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label={isBn ? 'বই, লেখক বা পত্রিকা খুঁজুন' : 'Search books, authors, or magazines'}
              title={isBn ? 'খুঁজুন' : 'Search'}
              className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 lg:px-2.5 xl:px-3 text-xs sm:text-sm font-semibold text-zinc-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <Search className="w-4 h-4 text-[#c81922] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline lg:hidden xl:inline">
                {isBn ? 'খুঁজুন' : 'Search'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#c81922] to-[#9f1219] hover:from-[#a8141c] hover:to-[#820d13] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>{isBn ? 'ব্যাগ' : 'Bag'}</span>
              <span className="tabular-nums font-mono text-[11px] sm:text-xs bg-amber-300 text-zinc-950 font-bold px-1.5 py-0.5 rounded">
                {isBn ? toBnDigits(cartCount) : cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-amber-300 bg-amber-50 text-zinc-900 hover:bg-amber-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Dropdown Panel for Menu 2 (লেখক সমূহ) */}
        {openDropdown === 'authors' && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#fffdf8] border-b-2 border-[#c81922]/70 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6 max-h-[76vh]">
              {/* Left: All Authors List */}
              <div className="col-span-5 border-r border-amber-200 pr-5 flex flex-col max-h-[65vh]">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-amber-200/80">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c81922]">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isBn
                        ? `সকল লেখক ও অনুবাদক (${toBnDigits(AUTHORS_DIRECTORY.length)})`
                        : `All Authors & Translators (${AUTHORS_DIRECTORY.length})`}
                    </span>
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {isBn ? 'লেখকের নামের ওপর মাউস রাখুন বা ক্লিক করুন' : 'Hover or click an author'}
                  </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                  {AUTHORS_DIRECTORY.map((author) => {
                    const count = (booksByAuthor.get(author.id) || []).length;
                    const isActive = activeHoveredAuthor.id === author.id;
                    return (
                      <button
                        key={author.id}
                        type="button"
                        onMouseEnter={() => setHoveredAuthorId(author.id)}
                        onFocus={() => setHoveredAuthorId(author.id)}
                        onClick={() => handleAuthorPick(author.id)}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#c81922] text-white shadow-xs'
                            : 'bg-amber-50/70 text-zinc-800 hover:bg-amber-100'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">
                            {isBn ? author.nameBn : author.nameEn}
                          </p>
                          <p
                            className={`text-[10px] truncate ${
                              isActive ? 'text-amber-100' : 'text-zinc-500'
                            }`}
                          >
                            {isBn ? author.roleBn : author.roleEn}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 tabular-nums ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-zinc-700 border border-amber-200'
                          }`}
                        >
                          {isBn ? toBnDigits(count) : count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Books by Hovered/Focused Author (Directly Orderable) */}
              <div className="col-span-7 flex flex-col justify-between max-h-[65vh] overflow-y-auto pl-1">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-amber-200/80">
                    <div>
                      <p className="text-[11px] font-semibold text-[#0d4652]">
                        {isBn ? activeHoveredAuthor.roleBn : activeHoveredAuthor.roleEn}
                      </p>
                      <h3 className="text-lg font-bold text-zinc-950">
                        {isBn
                          ? `${activeHoveredAuthor.nameBn}-এর বইসমূহ`
                          : `Books by ${activeHoveredAuthor.nameEn}`}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAuthorPick(activeHoveredAuthor.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#c81922] hover:underline cursor-pointer"
                    >
                      <span>{isBn ? 'বুকস্টোরে দেখুন' : 'View in Store'}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {activeAuthorBooks.map((book) => (
                      <div
                        key={book.id}
                        className="flex gap-3 p-3 rounded-xl border border-amber-200 bg-white hover:border-[#c81922]/60 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            onReadDetails(book);
                          }}
                          className="w-16 h-22 rounded-md bg-amber-50 border border-amber-200 overflow-hidden shrink-0 cursor-pointer"
                        >
                          <img
                            src={book.image}
                            alt={isBn ? book.titleBn : book.titleEn}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </button>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdown(null);
                                onReadDetails(book);
                              }}
                              className="text-left cursor-pointer hover:text-[#c81922]"
                            >
                              <h4 className="text-xs font-bold text-zinc-950 line-clamp-2 leading-snug">
                                {isBn ? book.titleBn : book.titleEn}
                              </h4>
                            </button>
                            <p className="mt-0.5 text-[11px] text-zinc-500">
                              {isBn ? book.genreBn : book.genreEn}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-xs font-bold font-mono text-zinc-950 tabular-nums">
                              {formatBdt(book.printPriceBdt, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdown(null);
                                onAddToCart(book, 'print', true);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded-md cursor-pointer whitespace-nowrap"
                            >
                              <ShoppingBag className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>{isBn ? 'অর্ডার নাও' : 'Order Now'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega-Dropdown Panel for Menu 3 (গল্পকার প্রকাশিত বই — Category Submenus & Books) */}
        {openDropdown === 'books' && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#fffdf8] border-b-2 border-[#c81922]/70 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6 max-h-[78vh]">
              {/* Left: 5 Categories Submenu */}
              <div className="col-span-4 border-r border-amber-200 pr-5 space-y-2">
                <p className="text-xs font-bold text-[#c81922] pb-2 border-b border-amber-200/80">
                  {isBn ? 'বইয়ের বিষয়ভিত্তিক বিভাগ' : 'Book Categories'}
                </p>

                <div className="space-y-1.5">
                  {BOOK_CATEGORIES.map((cat) => {
                    const count = (booksByCategory.get(cat.id) || []).length;
                    const isActive = activeHoveredCategory.id === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseEnter={() => setHoveredCatId(cat.id)}
                        onFocus={() => setHoveredCatId(cat.id)}
                        onClick={() => handleCategoryPick(cat.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#c81922] text-white shadow-xs'
                            : 'bg-amber-50/70 text-zinc-800 hover:bg-amber-100'
                        }`}
                      >
                        <span>{isBn ? cat.labelBn : cat.labelEn}</span>
                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded tabular-nums ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-zinc-700 border border-amber-200'
                          }`}
                        >
                          {isBn ? toBnDigits(count) : count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleCategoryPick('all')}
                  className="w-full mt-2 px-3.5 py-2.5 rounded-lg text-xs font-bold text-[#0d4652] bg-teal-50 hover:bg-teal-100 border border-teal-200 flex items-center justify-between cursor-pointer"
                >
                  <span>
                    {isBn
                      ? `সকল প্রকাশিত বই (${toBnDigits(orderableBooks.length)}টি)`
                      : `All Published Books (${orderableBooks.length})`}
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Right: All Books in the Hovered/Active Category */}
              <div className="col-span-8 max-h-[65vh] overflow-y-auto pl-1">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-amber-200/80">
                  <h3 className="text-lg font-bold text-zinc-950">
                    {isBn ? activeHoveredCategory.labelBn : activeHoveredCategory.labelEn}{' '}
                    <span className="text-sm font-normal text-zinc-500 tabular-nums">
                      ({isBn
                        ? `${toBnDigits(activeCategoryBooks.length)}টি বই`
                        : `${activeCategoryBooks.length} books`})
                    </span>
                  </h3>

                  <button
                    type="button"
                    onClick={() => handleCategoryPick(activeHoveredCategory.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#c81922] hover:underline cursor-pointer"
                  >
                    <span>{isBn ? 'এই বিভাগের সব দেখুন' : 'Show Full Category'}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                  {activeCategoryBooks.map((book) => (
                    <div
                      key={book.id}
                      className="flex gap-2.5 p-2.5 rounded-xl border border-amber-200 bg-white hover:border-[#c81922]/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onReadDetails(book);
                        }}
                        className="w-14 h-20 rounded bg-amber-50 border border-amber-200 overflow-hidden shrink-0 cursor-pointer"
                      >
                        <img
                          src={book.image}
                          alt={isBn ? book.titleBn : book.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              onReadDetails(book);
                            }}
                            className="text-left cursor-pointer hover:text-[#c81922]"
                          >
                            <h4 className="text-xs font-bold text-zinc-950 line-clamp-2 leading-snug">
                              {isBn ? book.titleBn : book.titleEn}
                            </h4>
                          </button>
                          <p className="mt-0.5 text-[11px] text-zinc-500 truncate">
                            {isBn ? book.authorBn : book.authorEn}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-1.5">
                          <span className="text-xs font-bold font-mono text-zinc-950 tabular-nums">
                            {formatBdt(book.printPriceBdt, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              onAddToCart(book, 'print', true);
                            }}
                            className="px-2 py-1 text-[10px] font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded cursor-pointer whitespace-nowrap"
                          >
                            {isBn ? 'অর্ডার নাও' : 'Order'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega-Dropdown Panel for Menu 4 (গল্পকার পত্রিকা -> মাসিক গল্পকার পত্রিকা) */}
        {openDropdown === 'magazine' && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#fffdf8] border-b-2 border-[#c81922]/70 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6 max-h-[78vh]">
              {/* Left: Submenu Bar Links & Year Filter */}
              <div className="col-span-4 border-r border-amber-200 pr-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#c81922] pb-2 border-b border-amber-200/80">
                    {isBn ? 'গল্পকার পত্রিকা সাবমেনু' : 'Golpokar Magazine Menu'}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleMonthlyMagazinePick(submenuMagYear)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-bold bg-[#c81922] text-white shadow-xs cursor-pointer"
                  >
                    <span>{isBn ? 'মাসিক গল্পকার পত্রিকা' : 'Monthly Golpokar Magazine'}</span>
                    <span className="text-xs font-mono bg-white/20 px-2 py-0.5 rounded tabular-nums">
                      {isBn ? `${toBnDigits(magazines.length)}টি · ৳৬০` : `${magazines.length} · ৳60`}
                    </span>
                  </button>

                  {/* Quick Year Filters for মাসিক গল্পকার পত্রিকা */}
                  <div className="flex flex-wrap gap-1.5 pt-1 pb-2">
                    {MAGAZINE_YEARS.map((yr) => (
                      <button
                        key={yr.id}
                        type="button"
                        onClick={() => setSubmenuMagYear(yr.id)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                          submenuMagYear === yr.id
                            ? 'bg-[#0d4652] text-white border-[#0d4652]'
                            : 'bg-amber-50 text-zinc-700 border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        {isBn ? yr.labelBn : yr.labelEn}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('magazine')}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-amber-100/80 hover:text-[#c81922] rounded-lg cursor-pointer"
                  >
                    {isBn ? 'চলতি সংখ্যা ও নির্বাচিত পাঠ (২০২৬)' : 'Featured Current Issue & Excerpts'}
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('literary-news')}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-amber-100/80 hover:text-[#c81922] rounded-lg cursor-pointer"
                  >
                    {isBn ? 'বিশ্বসাহিত্য ও নোবেল সংবাদ' : 'Arts & Literary News'}
                  </button>

                  <a
                    href="/api/magazine/download"
                    download="Golpokar_Monthly_Magazine_Issue_12_06.pdf"
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-center justify-between w-full px-3.5 py-2 text-xs font-semibold text-[#0d4652] hover:bg-teal-50 rounded-lg"
                  >
                    <span>{isBn ? 'পত্রিকা ডাউনলোড (ফ্রি PDF)' : 'Download Current Issue PDF'}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('about')}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-amber-100/80 hover:text-[#c81922] rounded-lg cursor-pointer"
                  >
                    {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleMonthlyMagazinePick(submenuMagYear)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-xs font-bold text-[#0d4652] bg-teal-50 hover:bg-teal-100 border border-teal-200 flex items-center justify-between cursor-pointer"
                >
                  <span>
                    {isBn
                      ? 'নিচে গল্পকার মাসিক পত্রিকাসমূহ দেখুন'
                      : 'View All Issues Section Below'}
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Right: Updated Monthly Magazine Covers (4 columns, ৳60 each) */}
              <div className="col-span-8 max-h-[65vh] overflow-y-auto pl-1">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-amber-200/80">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950">
                      {isBn
                        ? 'মাসিক গল্পকার পত্রিকা — সংগ্রাহক সংখ্যা'
                        : 'Monthly Golpokar Magazine Issues'}{' '}
                      <span className="text-sm font-semibold text-[#c81922] tabular-nums">
                        ({isBn ? 'প্রতিটি ৬০ টাকা' : '৳60 BDT each'})
                      </span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMonthlyMagazinePick(submenuMagYear)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#c81922] hover:underline cursor-pointer"
                  >
                    <span>{isBn ? 'সব ৪টি করে পাতায় দেখুন' : 'View Full 4-Col Grid'}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
                  {filteredSubmenuMagazines.map((mag) => (
                    <div
                      key={mag.id}
                      className="bg-white border border-amber-200 rounded-xl overflow-hidden flex flex-col hover:border-[#c81922]/70 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onReadDetails(mag);
                        }}
                        className="w-full aspect-[3/4] bg-amber-50 overflow-hidden cursor-pointer"
                      >
                        <img
                          src={mag.image}
                          alt={isBn ? mag.titleBn : mag.titleEn}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </button>

                      <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            onReadDetails(mag);
                          }}
                          className="text-left cursor-pointer hover:text-[#c81922]"
                        >
                          <h4 className="text-[11px] font-bold text-zinc-950 line-clamp-2 leading-snug">
                            {isBn ? mag.titleBn : mag.titleEn}
                          </h4>
                        </button>

                        <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-amber-100">
                          <span className="text-xs font-bold font-mono text-zinc-950 tabular-nums">
                            {formatBdt(mag.printPriceBdt, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              onAddToCart(mag, 'print', true);
                            }}
                            className="px-2 py-1 text-[10px] font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded cursor-pointer whitespace-nowrap"
                          >
                            {isBn ? 'অর্ডার নাও' : 'Order'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile & Tablet Accordion Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-amber-200 bg-[#fffdf7] px-4 py-3 space-y-1.5 max-h-[82vh] overflow-y-auto shadow-lg">
            {/* 1. হোমপেইজ -> https://www.golpokar.org */}
            <a
              href="https://www.golpokar.org"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center gap-2 py-3 px-3 text-sm font-bold text-zinc-900 hover:bg-amber-100/70 rounded-lg"
            >
              <Home className="w-4 h-4 text-[#c81922]" aria-hidden="true" />
              <span>{isBn ? 'হোমপেইজ' : 'Home'}</span>
            </a>

            {/* 2. লেখক সমূহ */}
            <div className="rounded-lg border border-amber-200/80 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'authors' ? null : 'authors'))
                }
                className="w-full flex items-center justify-between py-3 px-3 text-sm font-bold text-zinc-900 cursor-pointer"
              >
                <span>{isBn ? 'লেখক সমূহ' : 'Authors'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileExpanded === 'authors' ? 'rotate-180 text-[#c81922]' : ''
                  }`}
                />
              </button>

              {mobileExpanded === 'authors' && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-amber-100 pt-2">
                  {AUTHORS_DIRECTORY.map((author) => {
                    const authorBooks = booksByAuthor.get(author.id) || [];
                    const isOpen = mobileAuthorId === author.id;
                    return (
                      <div key={author.id} className="rounded-lg bg-amber-50/70 border border-amber-200/70">
                        <button
                          type="button"
                          onClick={() =>
                            setMobileAuthorId((prev) => (prev === author.id ? null : author.id))
                          }
                          className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-zinc-900 cursor-pointer"
                        >
                          <span>{isBn ? author.nameBn : author.nameEn}</span>
                          <span className="font-mono text-[11px] text-[#c81922]">
                            {isBn ? `${toBnDigits(authorBooks.length)}টি বই` : `${authorBooks.length}`}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-2.5 pb-2.5 space-y-2 border-t border-amber-200/70 pt-2">
                            {authorBooks.map((book) => (
                              <div
                                key={book.id}
                                className="flex items-center justify-between gap-2 bg-white p-2 rounded-md border border-amber-200"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onReadDetails(book);
                                  }}
                                  className="min-w-0 flex-1 text-left cursor-pointer"
                                >
                                  <p className="text-xs font-bold text-zinc-950 line-clamp-1 hover:text-[#c81922]">
                                    {isBn ? book.titleBn : book.titleEn}
                                  </p>
                                  <p className="text-[11px] font-mono text-zinc-600">
                                    {formatBdt(book.printPriceBdt, lang)}
                                  </p>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onAddToCart(book, 'print', true);
                                  }}
                                  className="px-2.5 py-1.5 text-[11px] font-semibold text-white bg-[#c81922] rounded cursor-pointer shrink-0"
                                >
                                  {isBn ? 'অর্ডার নাও' : 'Order'}
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleAuthorPick(author.id)}
                              className="w-full py-1.5 text-[11px] font-semibold text-[#0d4652] hover:underline text-center cursor-pointer"
                            >
                              {isBn ? 'বুকস্টোরে সব বই দেখুন →' : 'Filter in Bookstore →'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. গল্পকার প্রকাশিত বই */}
            <div className="rounded-lg border border-amber-200/80 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'books' ? null : 'books'))
                }
                className="w-full flex items-center justify-between py-3 px-3 text-sm font-bold text-zinc-900 cursor-pointer"
              >
                <span>{isBn ? 'গল্পকার প্রকাশিত বই' : 'Published Books'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileExpanded === 'books' ? 'rotate-180 text-[#c81922]' : ''
                  }`}
                />
              </button>

              {mobileExpanded === 'books' && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-amber-100 pt-2">
                  {BOOK_CATEGORIES.map((cat) => {
                    const catBooks = booksByCategory.get(cat.id) || [];
                    const isOpen = mobileCatId === cat.id;
                    return (
                      <div key={cat.id} className="rounded-lg bg-amber-50/70 border border-amber-200/70">
                        <button
                          type="button"
                          onClick={() =>
                            setMobileCatId((prev) => (prev === cat.id ? null : cat.id))
                          }
                          className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-zinc-900 cursor-pointer"
                        >
                          <span>{isBn ? cat.labelBn : cat.labelEn}</span>
                          <span className="font-mono text-[11px] text-[#c81922]">
                            {isBn ? `${toBnDigits(catBooks.length)}টি` : catBooks.length}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-2.5 pb-2.5 space-y-2 border-t border-amber-200/70 pt-2">
                            {catBooks.map((book) => (
                              <div
                                key={book.id}
                                className="flex items-center justify-between gap-2 bg-white p-2 rounded-md border border-amber-200"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onReadDetails(book);
                                  }}
                                  className="min-w-0 flex-1 text-left cursor-pointer"
                                >
                                  <p className="text-xs font-bold text-zinc-950 line-clamp-1 hover:text-[#c81922]">
                                    {isBn ? book.titleBn : book.titleEn}
                                  </p>
                                  <p className="text-[11px] font-mono text-zinc-600">
                                    {formatBdt(book.printPriceBdt, lang)}
                                  </p>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onAddToCart(book, 'print', true);
                                  }}
                                  className="px-2.5 py-1.5 text-[11px] font-semibold text-white bg-[#c81922] rounded cursor-pointer shrink-0"
                                >
                                  {isBn ? 'অর্ডার নাও' : 'Order'}
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleCategoryPick(cat.id)}
                              className="w-full py-1.5 text-[11px] font-semibold text-[#0d4652] hover:underline text-center cursor-pointer"
                            >
                              {isBn ? 'এই বিভাগে যান →' : 'Filter Category →'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. গল্পকার পত্রিকা */}
            <div className="rounded-lg border border-amber-200/80 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'magazine' ? null : 'magazine'))
                }
                className="w-full flex items-center justify-between py-3 px-3 text-sm font-bold text-zinc-900 cursor-pointer"
              >
                <span>{isBn ? 'গল্পকার পত্রিকা' : 'Magazine'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileExpanded === 'magazine' ? 'rotate-180 text-[#c81922]' : ''
                  }`}
                />
              </button>

              {mobileExpanded === 'magazine' && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-amber-100 pt-2">
                  <div className="rounded-lg bg-amber-50/70 border border-amber-200/70">
                    <button
                      type="button"
                      onClick={() => setMobileMonthlyOpen((v) => !v)}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-[#c81922] cursor-pointer"
                    >
                      <span>{isBn ? 'মাসিক গল্পকার পত্রিকা (৳৬০)' : 'Monthly Golpokar (৳60)'}</span>
                      <span className="font-mono text-[11px]">
                        {isBn ? `${toBnDigits(magazines.length)}টি` : magazines.length}
                      </span>
                    </button>

                    {mobileMonthlyOpen && (
                      <div className="px-2.5 pb-2.5 space-y-2 border-t border-amber-200/70 pt-2">
                        <div className="flex flex-wrap gap-1">
                          {MAGAZINE_YEARS.map((yr) => (
                            <button
                              key={yr.id}
                              type="button"
                              onClick={() => setSubmenuMagYear(yr.id)}
                              className={`px-2 py-1 text-[10px] font-semibold rounded border cursor-pointer ${
                                submenuMagYear === yr.id
                                  ? 'bg-[#c81922] text-white border-[#c81922]'
                                  : 'bg-white text-zinc-700 border-amber-200'
                              }`}
                            >
                              {isBn ? yr.labelBn : yr.labelEn}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-0.5">
                          {filteredSubmenuMagazines.map((mag) => (
                            <div
                              key={mag.id}
                              className="bg-white p-1.5 rounded border border-amber-200 flex flex-col justify-between gap-1.5"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  onReadDetails(mag);
                                }}
                                className="text-left cursor-pointer space-y-1"
                              >
                                <img
                                  src={mag.image}
                                  alt={isBn ? mag.titleBn : mag.titleEn}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="w-full aspect-[3/4] object-cover object-top rounded"
                                />
                                <p className="text-[10px] font-bold text-zinc-950 line-clamp-1">
                                  {isBn ? mag.titleBn : mag.titleEn}
                                </p>
                              </button>
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[11px] font-bold font-mono text-zinc-900">
                                  {formatBdt(mag.printPriceBdt, lang)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onAddToCart(mag, 'print', true);
                                  }}
                                  className="px-2 py-1 text-[10px] font-semibold text-white bg-[#c81922] rounded cursor-pointer"
                                >
                                  {isBn ? 'অর্ডার' : 'Order'}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleMonthlyMagazinePick(submenuMagYear)}
                          className="w-full py-1.5 text-[11px] font-semibold text-[#0d4652] hover:underline text-center cursor-pointer"
                        >
                          {isBn ? 'গল্পকার মাসিক পত্রিকাসমূহ দেখুন →' : 'View All Monthly Issues →'}
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('magazine')}
                    className="w-full text-left py-2 px-2.5 text-xs font-semibold text-zinc-800 hover:bg-amber-50 rounded cursor-pointer"
                  >
                    {isBn ? 'চলতি সংখ্যা ও পাঠ (২০২৬)' : 'Featured Current Issue'}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('literary-news')}
                    className="w-full text-left py-2 px-2.5 text-xs font-semibold text-zinc-800 hover:bg-amber-50 rounded cursor-pointer"
                  >
                    {isBn ? 'বিশ্বসাহিত্য ও নোবেল সংবাদ' : 'Literary News'}
                  </button>
                  <a
                    href="/api/magazine/download"
                    download="Golpokar_Monthly_Magazine_Issue_12_06.pdf"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full py-2 px-2.5 text-xs font-semibold text-[#0d4652] hover:bg-teal-50 rounded"
                  >
                    <span>{isBn ? 'পত্রিকা ডাউনলোড (ফ্রি PDF)' : 'Download Current Issue PDF'}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('about')}
                    className="w-full text-left py-2 px-2.5 text-xs font-semibold text-zinc-800 hover:bg-amber-50 rounded cursor-pointer"
                  >
                    {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
                  </button>
                </div>
              )}
            </div>

            {/* 5. আমাদের সম্পর্কে */}
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="w-full text-left py-3 px-3 text-sm font-bold text-zinc-900 hover:bg-amber-100/70 rounded-lg cursor-pointer"
            >
              {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
            </button>
          </div>
        )}
      </header>

      {/* Live Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-[2px] p-3 sm:p-6 pt-12 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? 'বই, লেখক ও পত্রিকা খুঁজুন' : 'Search books, authors, and magazines'}
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-2xl bg-[#fffdf8] border-2 border-amber-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-2.5 px-3.5 sm:px-4 py-3 border-b border-amber-200 bg-white">
              <Search className="w-5 h-5 text-[#c81922] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isBn
                    ? 'বইয়ের নাম, লেখক বা পত্রিকার সাল খুঁজুন...'
                    : 'Search books, authors, or magazine year...'
                }
                className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-zinc-950 placeholder:text-zinc-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="text-xs font-semibold text-zinc-500 hover:text-zinc-900 px-2 py-1 rounded cursor-pointer shrink-0"
                >
                  {isBn ? 'মুছুন' : 'Clear'}
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label={isBn ? 'সার্চ বন্ধ করুন' : 'Close search'}
                className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Area */}
            <div className="overflow-y-auto p-3.5 sm:p-5 space-y-5 flex-1">
              {!normalizedSearch ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-[#c81922] mb-2">
                      {isBn ? 'দ্রুত ক্যাটাগরি' : 'Quick Categories'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {BOOK_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            closeSearch();
                            handleCategoryPick(cat.id);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-zinc-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors cursor-pointer"
                        >
                          {isBn ? cat.labelBn : cat.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#0d4652] mb-2">
                      {isBn ? 'জনপ্রিয় লেখকবৃন্দ' : 'Popular Authors'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {AUTHORS_DIRECTORY.slice(0, 8).map((author) => (
                        <button
                          key={author.id}
                          type="button"
                          onClick={() => setSearchQuery(isBn ? author.nameBn : author.nameEn)}
                          className="px-3 py-1.5 text-xs font-medium text-zinc-700 bg-teal-50/70 hover:bg-teal-100/80 border border-teal-200 rounded-lg transition-colors cursor-pointer"
                        >
                          {isBn ? author.nameBn : author.nameEn}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : totalSearchMatches === 0 ? (
                <div className="py-10 text-center space-y-1.5">
                  <p className="text-sm font-bold text-zinc-800">
                    {isBn
                      ? `“${searchQuery}” দিয়ে কোনো ফলাফল পাওয়া যায়নি`
                      : `No results found for “${searchQuery}”`}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {isBn
                      ? 'অন্য কোনো বইয়ের নাম, লেখক অথবা সাল (যেমন: ২০১৮, কবিতা) লিখে চেষ্টা করুন।'
                      : 'Try another title, author name, or magazine year (e.g., 2018).'}
                  </p>
                </div>
              ) : (
                <>
                  {/* Matching Books */}
                  {searchResults.books.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#c81922]">
                        {isBn
                          ? `প্রকাশিত বই (${toBnDigits(searchResults.books.length)})`
                          : `Published Books (${searchResults.books.length})`}
                      </p>
                      <div className="space-y-2">
                        {searchResults.books.map((book) => (
                          <div
                            key={book.id}
                            className="flex items-center gap-3 p-2 rounded-xl bg-white border border-amber-200/80 hover:border-[#c81922] transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                closeSearch();
                                onReadDetails(book);
                              }}
                              className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                            >
                              <img
                                src={book.image}
                                alt={isBn ? book.titleBn : book.titleEn}
                                referrerPolicy="no-referrer"
                                className="w-11 h-14 object-cover rounded-md border border-zinc-200 shrink-0 bg-zinc-100"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-zinc-950 truncate">
                                  {isBn ? book.titleBn : book.titleEn}
                                </p>
                                <p className="text-xs text-zinc-600 truncate">
                                  {isBn ? book.authorBn : book.authorEn}
                                </p>
                                <p className="text-[11px] font-semibold text-[#c81922] tabular-nums mt-0.5">
                                  {isBn
                                    ? `মুদ্রিত ${formatBdt(book.printPriceBdt, 'bn')} · PDF ৳২০`
                                    : `Print ${formatBdt(book.printPriceBdt, 'en')} · PDF $2.00`}
                                </p>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                closeSearch();
                                onAddToCart(book, 'print', true);
                              }}
                              className="px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white bg-[#c81922] hover:bg-[#a3141c] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {isBn ? 'অর্ডার' : 'Order'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Authors */}
                  {searchResults.authors.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#0d4652]">
                        {isBn
                          ? `লেখক সমূহ (${toBnDigits(searchResults.authors.length)})`
                          : `Authors (${searchResults.authors.length})`}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {searchResults.authors.map((author) => (
                          <button
                            key={author.id}
                            type="button"
                            onClick={() => {
                              closeSearch();
                              handleAuthorPick(author.id);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0d4652] bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg cursor-pointer"
                          >
                            <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{isBn ? author.nameBn : author.nameEn}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Monthly Magazines */}
                  {searchResults.magazines.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#0d4652]">
                        {isBn
                          ? `মাসিক গল্পকার পত্রিকা (${toBnDigits(searchResults.magazines.length)})`
                          : `Monthly Magazines (${searchResults.magazines.length})`}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {searchResults.magazines.map((mag) => (
                          <button
                            key={mag.id}
                            type="button"
                            onClick={() => {
                              closeSearch();
                              onReadDetails(mag);
                            }}
                            className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-teal-200/80 hover:border-[#0d4652] text-left transition-colors cursor-pointer"
                          >
                            <img
                              src={mag.image}
                              alt={isBn ? mag.titleBn : mag.titleEn}
                              referrerPolicy="no-referrer"
                              className="w-10 h-13 object-cover rounded border border-zinc-200 shrink-0 bg-zinc-100"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-zinc-950 truncate">
                                {isBn ? mag.titleBn : mag.titleEn}
                              </p>
                              <p className="text-[11px] font-semibold text-[#0d4652] tabular-nums mt-0.5">
                                {isBn
                                  ? `মুদ্রিত ${formatBdt(mag.printPriceBdt, 'bn')} · PDF ৳২০`
                                  : `Print ${formatBdt(mag.printPriceBdt, 'en')} · PDF $2.00`}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
