import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BoimelaShowcase } from './components/BoimelaShowcase';
import { BookDetailModal } from './components/BookDetailModal';
import { BookstoreSection } from './components/BookstoreSection';
import { CartCheckoutDrawer, type CartEntry } from './components/CartCheckoutDrawer';
import { FooterSection } from './components/FooterSection';
import { HeaderBar } from './components/HeaderBar';
import { HeroSlider } from './components/HeroSlider';
import { MagazineSection } from './components/MagazineSection';
import { MonthlyMagazinesSection } from './components/MonthlyMagazinesSection';
import { SpotlightHero } from './components/SpotlightHero';
import {
  type BookCategory,
  BOOKS_CATALOG,
  type BookItem,
  formatBdt,
  type Language,
  MONTHLY_MAGAZINES,
  PUBLISHER_INFO,
} from './data/catalog';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>('all');
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);
  const [selectedMagYear, setSelectedMagYear] = useState<string>('all');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const spotlightBook =
    BOOKS_CATALOG.find((b) => b.isSpotlight) || BOOKS_CATALOG[0];
  const boimelaBooks = BOOKS_CATALOG.filter((b) => b.boimela2027);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToBookstore = () => {
    const el = document.getElementById('bookstore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetHome = () => {
    setSelectedCategory('all');
    setSelectedAuthorId(null);
  };

  const handleSelectCategoryFromMenu = (cat: BookCategory) => {
    setSelectedAuthorId(null);
    setSelectedCategory(cat);
    scrollToBookstore();
  };

  const handleSelectAuthorFromMenu = (authorId: string) => {
    setSelectedCategory('all');
    setSelectedAuthorId(authorId);
    scrollToBookstore();
  };

  const handleSelectMagazineYear = (year: string) => {
    setSelectedMagYear(year);
    const el = document.getElementById('monthly-magazines');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (
    book: BookItem,
    format: 'pdf' | 'print',
    openDrawer = false
  ) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (entry) => entry.book.id === book.id && entry.format === format
      );
      if (existing) {
        return prev.map((entry) =>
          entry.book.id === book.id && entry.format === format
            ? { ...entry, quantity: Math.min(20, entry.quantity + 1) }
            : entry
        );
      }
      return [...prev, { book, format, quantity: 1 }];
    });

    if (openDrawer) {
      setCartOpen(true);
    } else {
      const title = lang === 'bn' ? book.titleBn : book.titleEn;
      const fmt =
        format === 'pdf'
          ? lang === 'bn'
            ? 'PDF (৳২০)'
            : 'PDF ($2.00)'
          : lang === 'bn'
            ? `মুদ্রিত বই (${formatBdt(book.printPriceBdt, 'bn')})`
            : `Print (${formatBdt(book.printPriceBdt, 'en')})`;
      setToastMsg(
        lang === 'bn'
          ? `“${title}” (${fmt}) ব্যাগে যোগ হয়েছে`
          : `Added "${title}" (${fmt}) to your bag`
      );
    }
  };

  const handleUpdateQty = (
    bookId: string,
    format: 'pdf' | 'print',
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.book.id === bookId && entry.format === format
            ? { ...entry, quantity: Math.min(20, entry.quantity + delta) }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (bookId: string, format: 'pdf' | 'print') => {
    setCartItems((prev) =>
      prev.filter(
        (entry) => !(entry.book.id === bookId && entry.format === format)
      )
    );
  };

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col overflow-x-clip bg-zinc-950 text-zinc-950 bg-cover bg-center md:bg-fixed"
      style={{
        backgroundImage: `url('${PUBLISHER_INFO.bookshelfBgPath}')`,
      }}
    >
      <HeaderBar
        lang={lang}
        onChangeLang={setLang}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        books={BOOKS_CATALOG}
        magazines={MONTHLY_MAGAZINES}
        onResetHome={handleResetHome}
        onSelectCategory={handleSelectCategoryFromMenu}
        onSelectAuthor={handleSelectAuthorFromMenu}
        onSelectMagazineYear={handleSelectMagazineYear}
        onReadDetails={setSelectedBook}
        onAddToCart={handleAddToCart}
      />

      <main className="flex-1">
        {/* Section 1: Mobile-Friendly Hero Image Slider (3 Event Photos) */}
        <HeroSlider lang={lang} />

        {/* Section 2: মেয়েটির কোন দোষ ছিল না (Artwork + Title, NO article) */}
        <SpotlightHero
          lang={lang}
          spotlightBook={spotlightBook}
          onAddToCart={(book, fmt) => handleAddToCart(book, fmt, true)}
        />

        {/* Section 3: Boimela 2027 Large Showcase (Images 1, 2, 3, 4, 5) */}
        <BoimelaShowcase
          lang={lang}
          books={boimelaBooks}
          onReadDetails={setSelectedBook}
          onBuyNow={(book, fmt) => handleAddToCart(book, fmt, true)}
        />

        {/* Section 4: E-Commerce Bookstore — গল্পকার প্রকাশিত বই */}
        <BookstoreSection
          lang={lang}
          books={BOOKS_CATALOG}
          category={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedAuthorId={selectedAuthorId}
          onClearAuthor={() => setSelectedAuthorId(null)}
          onReadDetails={setSelectedBook}
          onAddToCart={handleAddToCart}
        />

        {/* Section 5: Golpokar Monthly Magazine & Community Showcase */}
        <MagazineSection lang={lang} />

        {/* Section 6: গল্পকার মাসিক পত্রিকাসমূহ (42 Issues · ৳60 each · 4 cards per row) */}
        <MonthlyMagazinesSection
          lang={lang}
          magazines={MONTHLY_MAGAZINES}
          selectedYear={selectedMagYear}
          onYearChange={setSelectedMagYear}
          onReadDetails={setSelectedBook}
          onAddToCart={handleAddToCart}
        />

        {/* Section 7: About Golpokar (আমাদের সম্পর্কে) */}
        <AboutSection
          lang={lang}
          onExploreBooks={() => handleSelectCategoryFromMenu('all')}
        />
      </main>

      <FooterSection lang={lang} onChangeLang={setLang} />

      <BookDetailModal
        book={selectedBook}
        lang={lang}
        onClose={() => setSelectedBook(null)}
        onAddToCart={handleAddToCart}
      />

      <CartCheckoutDrawer
        open={cartOpen}
        lang={lang}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Non-intrusive Cart Feedback Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 bg-zinc-950 text-white px-4 py-3 rounded-xl border border-amber-400/50 shadow-xl flex items-center justify-between gap-3 text-xs sm:text-sm"
        >
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="font-semibold text-amber-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'bn' ? 'ব্যাগ দেখুন' : 'View Bag'}
          </button>
        </div>
      )}
    </div>
  );
}
