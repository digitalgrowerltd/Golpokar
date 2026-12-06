export type Language = 'bn' | 'en';

export type BookCategory =
  | 'all'
  | 'fiction'
  | 'translation'
  | 'poetry'
  | 'essays'
  | 'research';

export interface AuthorProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  roleBn: string;
  roleEn: string;
}

export interface BookItem {
  id: string;
  titleBn: string;
  titleEn: string;
  authorBn: string;
  authorEn: string;
  authorIds?: string[];
  category: Exclude<BookCategory, 'all'>;
  genreBn: string;
  genreEn: string;
  year: string;
  pages: number;
  isbn: string;
  boimela2027: boolean;
  isNew: boolean;
  isSpotlight?: boolean;
  isMagazineIssue?: boolean;
  image: string;
  /** Aspect ratio hint: publisher posters (1-5) are full posters; cropped 3D covers show full cover */
  isPosterImage?: boolean;
  pdfPriceBdt: number;
  pdfPriceUsd: number;
  printPriceBdt: number;
  commissionNoteBn?: string;
  commissionNoteEn?: string;
  descriptionBn: string;
  descriptionEn: string;
  excerptBn: string;
  excerptEn: string;
}

export const BOOK_CATEGORIES: Array<{
  id: Exclude<BookCategory, 'all'>;
  labelBn: string;
  labelEn: string;
}> = [
  { id: 'fiction', labelBn: 'গল্প ও কথাসাহিত্য', labelEn: 'Fiction & Stories' },
  { id: 'translation', labelBn: 'অনুবাদ সাহিত্য', labelEn: 'Translated Literature' },
  { id: 'essays', labelBn: 'প্রবন্ধ ও ইতিহাস', labelEn: 'Essays & History' },
  { id: 'poetry', labelBn: 'কাব্যগ্রন্থ', labelEn: 'Poetry' },
  { id: 'research', labelBn: 'গবেষণা ও সংকলন', labelEn: 'Research & Reference' },
];

export const AUTHORS_DIRECTORY: AuthorProfile[] = [
  {
    id: 'muhammad-mohiuddin',
    nameBn: 'মুহাম্মদ মহিউদ্দিন',
    nameEn: 'Muhammad Mohiuddin',
    roleBn: 'কথাসাহিত্যিক',
    roleEn: 'Fiction Writer',
  },
  {
    id: 'haikel-hashmi',
    nameBn: 'হাইকেল হাশমী',
    nameEn: 'Haikel Hashmi',
    roleBn: 'অনুবাদক',
    roleEn: 'Translator',
  },
  {
    id: 'siddique-mahmudur-rahman',
    nameBn: 'সিদ্দিক মাহমুদুর রহমান',
    nameEn: 'Siddique Mahmudur Rahman',
    roleBn: 'লেখক ও ভাষান্তর',
    roleEn: 'Author & Translator',
  },
  {
    id: 'allen-edwardes',
    nameBn: 'এলেন এডওয়ার্ডস',
    nameEn: 'Allen Edwardes',
    roleBn: 'মূল লেখক',
    roleEn: 'Original Author',
  },
  {
    id: 'md-saiful-islam',
    nameBn: 'মোঃ সাইফুল ইসলাম',
    nameEn: 'Md. Saiful Islam',
    roleBn: 'ভাষান্তর',
    roleEn: 'Translator',
  },
  {
    id: 'rukhsana-kajol',
    nameBn: 'রুখসানা কাজল',
    nameEn: 'Rukhsana Kajol',
    roleBn: 'অনুবাদক',
    roleEn: 'Translator',
  },
  {
    id: 'rubaida-gulshan',
    nameBn: 'রুবাইদা গুলশান',
    nameEn: 'Rubaida Gulshan',
    roleBn: 'কথাসাহিত্যিক',
    roleEn: 'Fiction Writer',
  },
  {
    id: 'lutful-haider',
    nameBn: 'লুৎফুল হায়দার',
    nameEn: 'Lutful Haider',
    roleBn: 'অনুবাদক',
    roleEn: 'Translator',
  },
  {
    id: 'maleka-parvin',
    nameBn: 'মালেকা পারভীন',
    nameEn: 'Maleka Parvin',
    roleBn: 'গল্পকার',
    roleEn: 'Short Story Writer',
  },
  {
    id: 'jabed-amin',
    nameBn: 'জাবেদ আমিন',
    nameEn: 'Jabed Amin',
    roleBn: 'প্রাবন্ধিক ও অনুবাদক',
    roleEn: 'Essayist & Critic',
  },
  {
    id: 'zia-sayeed',
    nameBn: 'জিয়া সাঈদ',
    nameEn: 'Zia Sayeed',
    roleBn: 'কবি',
    roleEn: 'Poet',
  },
  {
    id: 'mahbub-kaderi',
    nameBn: 'মাহবুব কাদেরী',
    nameEn: 'Mahbub Kaderi',
    roleBn: 'প্রাবন্ধিক',
    roleEn: 'Essayist',
  },
  {
    id: 'asif-hasan-nabi',
    nameBn: 'আসিফ হাসান নবী',
    nameEn: 'Asif Hasan Nabi',
    roleBn: 'গবেষক ও লেখক',
    roleEn: 'Researcher & Author',
  },
  {
    id: 'morshedul-islam',
    nameBn: 'মোরশেদুল ইসলাম',
    nameEn: 'Morshedul Islam',
    roleBn: 'গল্পকার',
    roleEn: 'Short Story Writer',
  },
  {
    id: 'lutfor-rahman-mondol',
    nameBn: 'লুৎফর রহমান মন্ডল',
    nameEn: 'Lutfor Rahman Mondol',
    roleBn: 'গল্পকার',
    roleEn: 'Short Story Writer',
  },
];

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBnDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatBdt(amount: number, lang: Language): string {
  return lang === 'bn' ? `৳${toBnDigits(amount)}` : `৳${amount}`;
}

export const PUBLISHER_INFO = {
  nameEn: 'Golpokar',
  nameBn: 'গল্পকার',
  logoBnPath: '/assets/golpokar-logo-bn.png',
  bookshelfBgPath: '/assets/aistudio/703587720_1584309053697408_331769549216707043_n_f72e71a2.jpg',
  communityEventPhoto: '/assets/aistudio/3-13_787c84aa.jpg',
  address: '11/6 Free School Street, Katalbagan, Dhaka, Bangladesh, 1205',
  addressBn: '১১/৬ ফ্রি স্কুল স্ট্রিট, কাঁঠালবাগান, ঢাকা, বাংলাদেশ, ১২০৫',
  phone: '01711-880206',
  phoneRaw: '01711880206',
  facebookUrl: 'https://www.facebook.com/golpokarbangla',
  website: 'golpokar.org',
  yearFounded: '১২তম বর্ষ',
  spotlightBgImage: '/assets/aistudio/image_c28f3312.png',
  spotlightImage: '/assets/aistudio/image_ce31e685.png',
  magazineImage: '/assets/aistudio/881898605_1754212000040445_5874373104176187069_n_ea94341d.jpg',
} as const;

export const BOOKS_CATALOG: BookItem[] = [
  {
    id: 'meyetir-kono-dosh-chilo-na',
    titleBn: 'মেয়েটির কোন দোষ ছিল না',
    titleEn: 'The Girl Was Blameless (Meyetir Kono Dosh Chilo Na)',
    authorBn: 'গল্পকার বিশেষ নিবেদন',
    authorEn: 'Golpokar Special Literary Edition',
    category: 'fiction',
    genreBn: 'বিশেষ কথাসাহিত্য',
    genreEn: 'Featured Literary Fiction',
    year: '2027',
    pages: 164,
    isbn: '978-984-9927-00-1',
    boimela2027: false,
    isNew: true,
    isSpotlight: true,
    image: '/assets/aistudio/image_ce31e685.png',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn: 'গল্পকার প্রকাশনার বিশেষ চিত্রিত সংস্করণ — “মেয়েটির কোন দোষ ছিল না”।',
    descriptionEn: 'Golpokar Special Illustrated Edition — "Meyetir Kono Dosh Chilo Na".',
    excerptBn: 'বিশেষ চিত্রিত সংস্করণ (মুদ্রিত বই ৳১৫০ · পিডিএফ ৳৫০ / $1)',
    excerptEn: 'Special Illustrated Edition (Print ৳150 · PDF ৳50 / $1.00)',
  },
  // ── গল্পকার প্রকাশিত বই (Published Books with Extracted Covers & Exact Prices) ──
  {
    id: 'nirbachito-ekhane-bharay-manush',
    titleBn: 'নির্বাচিত গল্প: এখানে ভাড়ায় মানুষ পাওয়া যায়',
    titleEn: 'Selected Stories: Humans for Rent Here',
    authorBn: 'মুহাম্মদ মহিউদ্দিন',
    authorEn: 'Muhammad Mohiuddin',
    authorIds: ['muhammad-mohiuddin'],
    category: 'fiction',
    genreBn: 'নির্বাচিত গল্প',
    genreEn: 'Selected Short Stories',
    year: 'প্রকাশিত',
    pages: 192,
    isbn: '978-984-9927-11-7',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/nirbachito-ekhane-bharay-manush.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 350,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'মুহাম্মদ মহিউদ্দিনের নির্বাচিত গল্পসংকলন "এখানে ভাড়ায় মানুষ পাওয়া যায়"। আধুনিক মানুষের নিঃসঙ্গতা, শহরের বিচ্ছিন্নতা ও অস্তিত্বের সূক্ষ্ম ব্যঙ্গ-বিদ্রূপে গাঁথা শক্তিশালী গল্পসমূহ।',
    descriptionEn:
      'Selected short stories by Muhammad Mohiuddin exploring urban alienation, moral irony, and fragile human connections in contemporary Bangladesh.',
    excerptBn:
      '“এই শহরে ভাড়ায় সব পাওয়া যায়—ঘর, গাড়ি, এমনকি কিছুক্ষণের জন্য মনোযোগী শ্রোতাও; কেবল নিজের ছায়াটা ভাড়া দেওয়া যায় না।”',
    excerptEn:
      '"Everything in this city can be rented for an hour—rooms, rides, even an attentive listener—everything except one’s own shadow."',
  },
  {
    id: 'afghan-nari-lekhokder-nirbachito-golpo',
    titleBn: 'আফগান নারী লেখকদের নির্বাচিত গল্প',
    titleEn: 'Selected Stories by Afghan Women Writers',
    authorBn: 'অনুবাদ: রুখসানা কাজল',
    authorEn: 'Trans. Rukhsana Kajol',
    authorIds: ['rukhsana-kajol'],
    category: 'translation',
    genreBn: 'অনুবাদ গল্প',
    genreEn: 'Translated Fiction',
    year: 'প্রকাশিত',
    pages: 160,
    isbn: '978-984-9927-12-4',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/afghan-nari-lekhokder-nirbachito-golpo.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 280,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'রুখসানা কাজলের অনুবাদে আফগানিস্তানের নারী লেখকদের নির্বাচিত গল্প সংকলন। যুদ্ধ, প্রতিরোধ, স্মৃতি ও মুক্তির আকুতিতে ভরা মর্মস্পর্শী আখ্যানসমূহ।',
    descriptionEn:
      'Translated by Rukhsana Kajol, this anthology brings together brave, deeply moving stories by Afghan women writers chronicling memory, endurance, and freedom.',
    excerptBn:
      '“আগুনের ধোঁয়ার ভেতর দাঁড়িয়েও আমরা কাগজের কোণে লুকিয়ে রাখতাম আমাদের হারানো বাগানের নাম।”',
    excerptEn:
      '"Even standing amid smoke and ashes, we folded the names of our lost gardens into the margins of hidden notebooks."',
  },
  {
    id: 'the-rape-of-india',
    titleBn: '‘দি রেইপ অব ইন্ডিয়া’',
    titleEn: 'The Rape of India (Robert Clive & Conquest of Hindustan)',
    authorBn: 'এলেন এডওয়ার্ডস · ভাষান্তর: সিদ্দিক মাহমুদুর রহমান, মোঃ সাইফুল ইসলাম',
    authorEn: 'Allen Edwardes · Trans. Siddique Mahmudur Rahman & Md. Saiful Islam',
    authorIds: ['allen-edwardes', 'siddique-mahmudur-rahman', 'md-saiful-islam'],
    category: 'essays',
    genreBn: 'ইতিহাস ও জীবনী',
    genreEn: 'History & Biography',
    year: 'প্রকাশিত',
    pages: 416,
    isbn: '978-984-9927-13-1',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/the-rape-of-india.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 900,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'এ বায়োগ্রাফী অব রবার্ট ক্লাইভ অ্যান্ড এ সেক্সুয়াল হিস্ট্রি অব দি কনকুয়েস্ট অব হিন্দুস্তান। মূল লেখক এলেন এডওয়ার্ডস; ভাষান্তর: সিদ্দিক মাহমুদুর রহমান ও মোঃ সাইফুল ইসলাম।',
    descriptionEn:
      'Bengali translation of Allen Edwardes’ historical biography of Robert Clive and the British conquest of Hindustan, translated by Siddique Mahmudur Rahman and Md. Saiful Islam.',
    excerptBn:
      '“পলাশীর প্রান্তরের পর উপমহাদেশের রাজনৈতিক ও সামাজিক ইতিহাস কীভাবে ঔপনিবেশিক লুণ্ঠনের অলিখিত অধ্যায়ে প্রবেশ করেছিল, তার নির্মোহ দলিল।”',
    excerptEn:
      '"An unflinching historical account of how colonial conquest reshaped power, wealth, and society across the Indian subcontinent after Plassey."',
  },
  {
    id: 'bangladesher-urdu-chotogolpo',
    titleBn: 'বাংলাদেশের উর্দু ছোটগল্প',
    titleEn: 'Urdu Short Stories of Bangladesh',
    authorBn: 'অনুবাদ: হাইকেল হাশমী',
    authorEn: 'Trans. Haikel Hashmi',
    authorIds: ['haikel-hashmi'],
    category: 'translation',
    genreBn: 'অনুবাদ ছোটগল্প',
    genreEn: 'Translated Short Stories',
    year: 'প্রকাশিত',
    pages: 288,
    isbn: '978-984-9927-14-8',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/bangladesher-urdu-chotogolpo.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 550,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'হাইকেল হাশমীর অনুবাদে "বাংলাদেশের উর্দু ছোটগল্প"। এই ভূখণ্ডে রচিত উর্দু ভাষার গুরুত্বপূর্ণ ছোটগল্পগুলোর বাংলা ভাষায় প্রামাণ্য সংকলন।',
    descriptionEn:
      'Translated by Haikel Hashmi, a landmark Bengali anthology capturing the distinctive Urdu short fiction tradition rooted in Bangladesh.',
    excerptBn:
      '“পুরনো ঢাকার অলিগলি আর সময়ের দীর্ঘশ্বাস মিশে আছে এই গল্পগুলোর প্রতিটি পাতায়।”',
    excerptEn:
      '"The lanes of old Dhaka and decades of quiet history echo through every story in this anthology."',
  },
  {
    id: 'kalghum',
    titleBn: 'কালঘুম',
    titleEn: 'Kalghum (Dark Slumber)',
    authorBn: 'মুহাম্মদ মহিউদ্দিন',
    authorEn: 'Muhammad Mohiuddin',
    authorIds: ['muhammad-mohiuddin'],
    category: 'fiction',
    genreBn: 'গল্পগ্রন্থ',
    genreEn: 'Short Story Collection',
    year: 'প্রকাশিত',
    pages: 136,
    isbn: '978-984-9927-15-5',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/kalghum.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 250,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'মুহাম্মদ মহিউদ্দিনের বহুল প্রশংসিত গ্রন্থ "কালঘুম"। ঘুম, জাগরণ ও অবচেতনের টানাপোড়েনে মানবিক অস্তিত্বের গল্প।',
    descriptionEn:
      'Acclaimed fiction by Muhammad Mohiuddin probing the threshold between sleep, conscience, and nocturnal memory.',
    excerptBn:
      '“রাত যত গভীর হয়, মানুষের ভেতরের অদেখা শহরটি ততই স্পষ্ট আলোয় জেগে উঠতে শুরু করে।”',
    excerptEn:
      '"The deeper the night grows, the more vividly the unseen city inside the mind begins to stir."',
  },
  {
    id: 'jochnamoyee',
    titleBn: 'জোছনাময়ী',
    titleEn: 'Jochnamoyee (Moonlit One)',
    authorBn: 'রুবাইদা গুলশান',
    authorEn: 'Rubaida Gulshan',
    authorIds: ['rubaida-gulshan'],
    category: 'fiction',
    genreBn: 'কথাসাহিত্য',
    genreEn: 'Literary Fiction',
    year: 'প্রকাশিত',
    pages: 156,
    isbn: '978-984-9927-16-2',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/jochnamoyee.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 300,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'রুবাইদা গুলশানের সংবেদনশীল আখ্যান "জোছনাময়ী"। নারীর অন্তর্জগৎ, জানালায় জমা চাঁদের আলো ও মুক্তির আকাঙ্ক্ষার কাব্যিক গল্প।',
    descriptionEn:
      'A tender, lyrical novel by Rubaida Gulshan tracing solitude, resilience, and a woman’s quiet search for horizon beyond barred windows.',
    excerptBn:
      '“নীল শাড়ির আঁচলে জড়ানো সন্ধ্যায় শালিকের ডাকে মনে পড়ে—চাঁদের আলো কারও অনুমতি নিয়ে ঘরে ঢোকে না।”',
    excerptEn:
      '"At dusk, when a lone bird calls outside the sill, she remembers that moonlight never asks permission to enter a room."',
  },
  {
    id: 'bbc-national-award-short-stories',
    titleBn: 'বিবিসি ন্যাশনাল অ্যাওয়ার্ডপ্রাপ্ত ছোটগল্প',
    titleEn: 'BBC National Award Winner Short Stories',
    authorBn: 'অনুবাদ: লুৎফুল হায়দার',
    authorEn: 'Trans. Lutful Haider',
    authorIds: ['lutful-haider'],
    category: 'translation',
    genreBn: 'অনুবাদ ছোটগল্প',
    genreEn: 'Award-Winning Translations',
    year: 'প্রকাশিত',
    pages: 224,
    isbn: '978-984-9927-17-9',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/bbc-national-award-short-stories.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 400,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'লুৎফুল হায়দারের অনুবাদে বিবিসি ন্যাশনাল শর্ট স্টোরি অ্যাওয়ার্ড বিজয়ী বিশ্বমানের ছোটগল্পগুলোর বাংলা সংস্করণ।',
    descriptionEn:
      'BBC National Short Story Award-winning contemporary stories translated into evocative Bengali prose by Lutful Haider.',
    excerptBn:
      '“সমকালীন ব্রিটিশ ও বিশ্ব ছোটগল্পের শ্রেষ্ঠ নির্মাণগুলো বাংলা ভাষায় পাঠকের জন্য নতুন দিগন্ত উন্মোচন করে।”',
    excerptEn:
      '"Masterpieces of the BBC National Short Story Award brought into supple, vivid Bengali prose."',
  },
  {
    id: 'shonibarer-golpogulo',
    titleBn: 'শনিবারের গল্পগুলো',
    titleEn: 'Shonibarer Golpogulo (Saturday Stories)',
    authorBn: 'মালেকা পারভীন',
    authorEn: 'Maleka Parvin',
    authorIds: ['maleka-parvin'],
    category: 'fiction',
    genreBn: 'গল্পগ্রন্থ',
    genreEn: 'Short Story Collection',
    year: 'প্রকাশিত',
    pages: 184,
    isbn: '978-984-9927-18-6',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/shonibarer-golpogulo.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 350,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'মালেকা পারভীনের গল্পসংকলন "শনিবারের গল্পগুলো"। সম্পর্কের ভাঙন-গড়ন, সময়ের রঙ ও মানুষের অন্তর্গত টানাপোড়েনের একগুচ্ছ গল্প।',
    descriptionEn:
      'Maleka Parvin’s acclaimed collection "Shonibarer Golpogulo" weaves vivid portraits of everyday courage, memory, and domestic complexity.',
    excerptBn:
      '“প্রতিটি শনিবারের বিকেলে জমে থাকা কথার ভেতরই লুকিয়ে থাকে আমাদের না-বলা ইতিহাস।”',
    excerptEn:
      '"Inside the quiet pauses of every Saturday afternoon lies the unspoken history of ordinary lives."',
  },
  {
    id: 'bangladesh-postage-stamps-catalogue',
    titleBn: 'Bangladesh Postage Stamps Catalogue 1971-2023',
    titleEn: 'Bangladesh Postage Stamps Catalogue 1971-2023',
    authorBn: 'সিদ্দিক মাহমুদুর রহমান',
    authorEn: 'Siddique Mahmudur Rahman',
    authorIds: ['siddique-mahmudur-rahman'],
    category: 'research',
    genreBn: 'ডাকটিকিট ক্যাটালগ',
    genreEn: 'Philatelic Catalogue',
    year: 'প্রকাশিত',
    pages: 320,
    isbn: '978-984-9927-19-3',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/bangladesh-postage-stamps-catalogue.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 750,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'সিদ্দিক মাহমুদুর রহমান প্রণীত ১৯৭১ থেকে ২০২৩ সাল পর্যন্ত বাংলাদেশের সকল স্মারক ও নিয়মিত ডাকটিকিটের পূর্ণাঙ্গ সচিত্র ক্যাটালগ।',
    descriptionEn:
      'A comprehensive illustrated catalogue by Siddique Mahmudur Rahman documenting every postage stamp issued in Bangladesh from 1971 to 2023.',
    excerptBn:
      '“১৯৭১-এর মুক্তিযুদ্ধ থেকে ২০২৩ পর্যন্ত বাংলাদেশের ঐতিহ্য ও ইতিহাসের প্রামাণ্য ফিলাটেলিক দলিল।”',
    excerptEn:
      '"An authoritative philatelic chronicle of Bangladesh from the Liberation War of 1971 through 2023."',
  },
  {
    id: 'nishiddho-boi',
    titleBn: 'নিষিদ্ধ বই',
    titleEn: 'Nishiddho Boi (Banned Books · Vol. 1)',
    authorBn: 'জাবেদ আমিন',
    authorEn: 'Jabed Amin',
    authorIds: ['jabed-amin'],
    category: 'essays',
    genreBn: 'সাহিত্য ও প্রবন্ধ',
    genreEn: 'Literary History & Essays',
    year: 'প্রকাশিত',
    pages: 208,
    isbn: '978-984-9927-20-9',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/nishiddho-boi.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 350,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'জাবেদ আমিনের আলোচিত গ্রন্থ "নিষিদ্ধ বই" (খণ্ড ১)। বিশ্বসাহিত্যের কালজয়ী যে বইগুলো যুগে যুগে নিষেধাজ্ঞার মুখে পড়েছিল, তার নেপথ্য ইতিহাস ও বিশ্লেষণ।',
    descriptionEn:
      'Jabed Amin’s compelling study (Vol. 1) of world classics that faced censorship—from Orwell and Huxley to Flaubert and Walker—and why they endured.',
    excerptBn:
      '“যে বইগুলোকে একদিন শাসকেরা ভয় পেয়েছিল, সময়ই সেগুলোকে মানবজাতির শ্রেষ্ঠ সম্পদে পরিণত করেছে।”',
    excerptEn:
      '"The very books censors once feared most are the ones time elevated into humanity’s enduring conscience."',
  },
  {
    id: 'manto-shreshtho-golpo',
    titleBn: 'সা’দাত হাসান মান্টোর শ্রেষ্ঠগল্প',
    titleEn: 'Best Stories of Saadat Hasan Manto',
    authorBn: 'অনুবাদ: হাইকেল হাশমী',
    authorEn: 'Trans. Haikel Hashmi',
    authorIds: ['haikel-hashmi'],
    category: 'translation',
    genreBn: 'অনুবাদ শ্রেষ্ঠগল্প',
    genreEn: 'Translated Masterpieces',
    year: 'প্রকাশিত',
    pages: 216,
    isbn: '978-984-9927-21-6',
    boimela2027: false,
    isNew: false,
    image: '/assets/books/manto-shreshtho-golpo.jpg',
    isPosterImage: false,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 380,
    commissionNoteBn: '৩০% কমিশনে · বাতিঘর, বেঙ্গল বই ও রকমারি.কম',
    commissionNoteEn: '30% Commission · Baatighor, Bengal Boi & Rokomari',
    descriptionBn:
      'হাইকেল হাশমীর অনুবাদে উর্দু কথাসাহিত্যের অমর শিল্পী সা’দাত হাসান মান্টোর শ্রেষ্ঠগল্পসমূহের অনন্য সংকলন।',
    descriptionEn:
      'A curated volume of Saadat Hasan Manto’s finest short stories translated directly into incisive Bengali by Haikel Hashmi.',
    excerptBn:
      '“যুগ ও সমাজের মুখোশ ছিন্ন করে মান্টোর কলম মানুষের নগ্ন সত্যটুকুই নির্ভীকভাবে তুলে ধরে।”',
    excerptEn:
      '"Stripping away social hypocrisy, Manto’s pen confronts raw human truth with fearless compassion."',
  },
  // ── অমর একুশে বইমেলা ২০২৭ (Boimela 2027 Featured Releases — ৳150 default) ──
  {
    id: 'seisob-aloron',
    titleBn: 'সেইসব আলোড়ন',
    titleEn: 'Seisob Aloron (Those Stirrings)',
    authorBn: 'জিয়া সাঈদ',
    authorEn: 'Zia Sayeed',
    authorIds: ['zia-sayeed'],
    category: 'poetry',
    genreBn: 'কাব্যগ্রন্থ',
    genreEn: 'Poetry Collection',
    year: '2027',
    pages: 96,
    isbn: '978-984-9927-01-8',
    boimela2027: true,
    isNew: true,
    image: '/assets/aistudio/1_391853ce.jpg',
    isPosterImage: true,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn:
      'বইমেলা ২০২৭-এ গল্পকার প্রকাশনার নিবেদন জিয়া সাঈদের কাব্যগ্রন্থ "সেইসব আলোড়ন"। সময়, স্মৃতি, নগরের কোলাহল এবং অন্তর্গত অনুভবের তীব্র কাব্যিক উচ্চারণ সংকলিত হয়েছে এই গ্রন্থে।',
    descriptionEn:
      'Presented by Golpokar at Boimela 2027, Zia Sayeed’s poetry collection "Seisob Aloron" captures the tremors of memory, civic longing, and quiet inner awakenings in luminous Bengali verse.',
    excerptBn:
      '“শব্দেরা যখন ঘুম ভেঙে ওঠে শহরের শেষ ট্রেনের পর, / বুকের ভেতর জেগে থাকে এক অচেনা আলোড়ন— / যাকে আমরা দিনশেষে কবিতা বলে ডাকি।”',
    excerptEn:
      '"When words awaken long after the city’s final train departs, / a nameless stirring lingers inside the chest— / what at day’s end we dare to call poetry."',
  },
  {
    id: 'nitantoi-sohoj-sorol',
    titleBn: 'নিতান্তই সহজ সরল (কিছু কথা কিছু ভাবনা)',
    titleEn: 'Nitantoi Sohoj Sorol (Simple Words, Quiet Thoughts)',
    authorBn: 'মাহবুব কাদেরী',
    authorEn: 'Mahbub Kaderi',
    authorIds: ['mahbub-kaderi'],
    category: 'essays',
    genreBn: 'কথা ও ভাবনা',
    genreEn: 'Essays & Reflections',
    year: '2027',
    pages: 128,
    isbn: '978-984-9927-02-5',
    boimela2027: true,
    isNew: true,
    image: '/assets/aistudio/2_fa4ce5d2.jpg',
    isPosterImage: true,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn:
      'বইমেলা ২০২৭-এ গল্পকারের ১২তম বর্ষের বিশেষ প্রকাশনা মাহবুব কাদেরীর "নিতান্তই সহজ সরল (কিছু কথা কিছু ভাবনা)"। জীবনের আটপৌরে অভিজ্ঞতা, মানবিক সম্পর্ক ও সমকালীন সমাজ-ভাবনার প্রাঞ্জল গদ্য সংকলন।',
    descriptionEn:
      'Published for Golpokar’s 12th year at Boimela 2027, Mahbub Kaderi’s reflective prose volume offers lucid, humane meditations on everyday life, ethics, and changing times.',
    excerptBn:
      '“মানুষের বড় ভাবনাগুলো কখনো ভারী শব্দের আড়ালে থাকে না; বরং প্রতিদিনের ছোট ছোট কথোপকথনেই লুকিয়ে থাকে জীবনের সবচেয়ে গভীর সত্য।”',
    excerptEn:
      '"Humanity’s deepest truths rarely hide behind ornate vocabulary; they rest quietly inside the ordinary conversations we share every morning."',
  },
  {
    id: 'palliative-care-death-cafe',
    titleBn: 'প্যালিয়েটিভ কেয়ার, সহমর্মিতা ও ডেথ ক্যাফে',
    titleEn: 'Palliative Care, Empathy & Death Cafe',
    authorBn: 'আসিফ হাসান নবী',
    authorEn: 'Asif Hasan Nabi',
    authorIds: ['asif-hasan-nabi'],
    category: 'research',
    genreBn: 'গবেষণা গ্রন্থ',
    genreEn: 'Research Monograph',
    year: '2027',
    pages: 176,
    isbn: '978-984-9927-03-2',
    boimela2027: true,
    isNew: true,
    image: '/assets/aistudio/3_5a082d03.jpg',
    isPosterImage: true,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn:
      'আসিফ হাসান নবীর গভীর মানবিক গবেষণা গ্রন্থ "প্যালিয়েটিভ কেয়ার, সহমর্মিতা ও ডেথ ক্যাফে"। চিকিৎসা-বিজ্ঞান, প্রান্তিক জীবনের মর্যাদা, এবং শোক ও সহানুভূতির সামাজিক পরিসর নিয়ে বাংলা ভাষায় এক অনন্য অনুসন্ধান।',
    descriptionEn:
      'An essential Bengali research monograph by Asif Hasan Nabi examining palliative care, compassionate accompaniment, end-of-life dignity, and the global Death Cafe dialogue movement.',
    excerptBn:
      '“নিরাময় যেখানে থেমে যায়, পরিচর্যা ও সহমর্মিতার প্রকৃত যাত্রা সেখান থেকেই শুরু হয়। একজন মানুষের শেষ দিনগুলোতে মর্যাদা ও শ্রবণযোগ্য কণ্ঠ নিশ্চিত করাই মানবিক চিকিৎসাবিজ্ঞানের মূল কথা।”',
    excerptEn:
      '"Where cure reaches its boundary, genuine care and empathy begin. Preserving dignity and listening without fear defines compassionate medicine."',
  },
  {
    id: 'kichuta-golpo-bakita-jibon',
    titleBn: 'কিছুটা গল্প বাকিটা জীবন',
    titleEn: 'Kichuta Golpo Bakita Jibon (Partly Stories, Mostly Life)',
    authorBn: 'মোরশেদুল ইসলাম',
    authorEn: 'Morshedul Islam',
    authorIds: ['morshedul-islam'],
    category: 'fiction',
    genreBn: 'গল্পগ্রন্থ',
    genreEn: 'Short Story Collection',
    year: '2027',
    pages: 144,
    isbn: '978-984-9927-04-9',
    boimela2027: true,
    isNew: true,
    image: '/assets/aistudio/4_a3fd05f8.jpg',
    isPosterImage: true,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn:
      'বইমেলা ২০২৭-এ মোরশেদুল ইসলামের নতুন গল্পগ্রন্থ "কিছুটা গল্প বাকিটা জীবন"। মধ্যবিত্তের টানাপোড়েন, অলিখিত স্বপ্ন আর সম্পর্কের সূক্ষ্ম বাঁকগুলো জীবন্ত হয়ে উঠেছে প্রতিটি গল্পে।',
    descriptionEn:
      'A rich collection of contemporary short stories by Morshedul Islam for Boimela 2027, exploring the subtle intersections of memory, quiet resilience, and lived reality.',
    excerptBn:
      '“আমরা যাদের গল্প ভেবে পাতা উল্টে যাই, আসলে তার ভেতরেই কেউ না কেউ পুরো একটা জীবন কাটিয়ে দেয়।”',
    excerptEn:
      '"What we casually turn past as mere fiction often holds someone’s entire unspoken lifetime between two margins."',
  },
  {
    id: 'moron-panir-nao',
    titleBn: 'মরণ পানির নাও',
    titleEn: 'Moron Panir Nao (Boat on Mortal Waters)',
    authorBn: 'লুৎফর রহমান মন্ডল',
    authorEn: 'Lutfor Rahman Mondol',
    authorIds: ['lutfor-rahman-mondol'],
    category: 'fiction',
    genreBn: 'গল্পগ্রন্থ',
    genreEn: 'Short Story Collection',
    year: '2027',
    pages: 152,
    isbn: '978-984-9927-05-6',
    boimela2027: true,
    isNew: true,
    image: '/assets/aistudio/5_53a2e475.jpg',
    isPosterImage: true,
    pdfPriceBdt: 50,
    pdfPriceUsd: 1,
    printPriceBdt: 150,
    descriptionBn:
      'বইমেলা ২০২৭-এ গল্পকার প্রকাশনার অন্যতম প্রধান আকর্ষণ লুৎফর রহমান মন্ডলের গল্পগ্রন্থ "মরণ পানির নাও"। বাংলার নদী, প্রান্তিক মানুষের সংগ্রাম ও অস্তিত্বের গভীর টানাপোড়েনের শক্তিশালী আখ্যান।',
    descriptionEn:
      'Lutfor Rahman Mondol’s evocative Boimela 2027 short story collection "Moron Panir Nao" navigates riverine Bengal, human endurance, and poignant encounters with fate.',
    excerptBn:
      '“উত্তাল স্রোতের মাঝখানে দাঁড় বাওয়া মাঝি জানে—ঢেউয়ের চেয়েও বড় সাহস মানুষের ভেতরের বিশ্বাস।”',
    excerptEn:
      '"Out in the swirling midstream current, the boatman knows a truth deeper than the tide: conviction outlasts the storm."',
  },
];

export interface LiteraryNewsItem {
  id: string;
  image: string;
  tagBn: string;
  tagEn: string;
  titleBn: string;
  titleEn: string;
  bylineBn: string;
  bylineEn: string;
  summaryBn: string;
  summaryEn: string;
}

export const LITERARY_NEWS: LiteraryNewsItem[] = [
  {
    id: 'ngugi-soyinka-africa',
    image: '/assets/aistudio/887786483_1756525523142426_6941554705284765051_n_40fbda94.jpg',
    tagBn: 'প্রবন্ধ · বিশ্বসাহিত্য',
    tagEn: 'Essay · World Literature',
    titleBn: 'ন্‌গুগি ওয়া থিয়োঙ’ ও ওলে শোয়িঙ্কা: আফ্রিকার বিবেক',
    titleEn: "Ngũgĩ wa Thiong'o & Wole Soyinka: Conscience of Africa",
    bylineBn: 'ভূমিকা ও ভাষান্তর: গৌরাঙ্গ মোহান্ত · গল্পকার পৃষ্ঠা ৭৬',
    bylineEn: 'Intro & Translation: Gourango Mohanto · Golpokar p. 76',
    summaryBn:
      'আধুনিক আফ্রিকান সাহিত্যের অন্যতম রূপকার ন্‌গুগি ওয়া থিয়োঙ’ও (১৯৩৮-২০২৫) ও নোবেলজয়ী ওলে শোয়িঙ্কার ঔপনিবেশিক প্রতিরোধ, ভাষা ও ক্ষমতার রাজনীতি বিষয়ক বিশেষ প্রবন্ধ।',
    summaryEn:
      "An exploration of modern African literature's titans, examining anti-colonial aesthetics, language politics, and human dignity.",
  },
  {
    id: 'laszlo-krasznahorkai-herscht',
    image: '/assets/aistudio/883920804_1754211990040446_3062031902093011956_n_42132817.jpg',
    tagBn: 'পাঠ প্রতিক্রিয়া · নোবেল সাহিত্য',
    tagEn: 'Review · Nobel Literature',
    titleBn: 'ক্ষুদ্র সব প্রলয়গুলো: লাসলো ক্রাসনাহোরকাইয়ের উপন্যাস Herscht 07769',
    titleEn: 'Little Apocalypses: László Krasznahorkai’s Herscht 07769',
    bylineBn: 'মূল: ইভান গ্রিলন · অনুবাদ: জাবেদ আমিন · গল্পকার পৃষ্ঠা ৮৪',
    bylineEn: 'By Evan Grillone · Trans. Jabed Amin · Golpokar p. 84',
    summaryBn:
      'নোবেলজয়ী হাঙ্গেরীয় লেখক লাসলো ক্রাসনাহোরকাইয়ের বহুল আলোচিত উপন্যাস Herscht 07769 এবং বাখ-এর থুরিঙ্গিয়া পটভূমি নিয়ে গভীর সাহিত্যিক পর্যালোচনা।',
    summaryEn:
      'Critical literary review of Nobel laureate László Krasznahorkai’s acclaimed novel Herscht 07769 set in Bach’s Thuringia.',
  },
  {
    id: 'anne-carson-glass-essay',
    image: '/assets/aistudio/856338344_1751674370294208_9094354217991539991_n_6e99a2c3.jpg',
    tagBn: 'সাহিত্যে নোবেল ২০২৬ · কবিতা পাঠ',
    tagEn: '2026 Nobel Feature · Poetry Reading',
    titleBn: 'দ্য গ্লাস অ্যাসে: বিচ্ছেদোত্তর অ্যান কার্সনের কবিতা পাঠ',
    titleEn: 'The Glass Essay: Reading Anne Carson After Heartbreak',
    bylineBn: 'মূল: সারাহ চিহায়া · অনুবাদ: শওকত হোসেন · গল্পকার পৃষ্ঠা ৩২',
    bylineEn: 'By Sarah Chihaya · Trans. Showkat Hossain · Golpokar p. 32',
    summaryBn:
      'সাহিত্যে নোবেল ২০২৬ বিজয়ী কানাডীয় কবি অ্যান কার্সনের দীর্ঘ কবিতা “দ্য গ্লাস অ্যাসে” ও এমিলি ব্রন্টির জীবন-চেতনার অন্তরঙ্গ পাঠ প্রতিক্রিয়া।',
    summaryEn:
      'An intimate critical reading of 2026 Nobel laureate Anne Carson’s landmark poem "The Glass Essay" and Emily Brontë’s enduring resonance.',
  },
];

export const MAGAZINE_ISSUE = {
  issueCode: '১২তম বর্ষ · সেপ্টেম্বর-অক্টোবর ২০২৬',
  issueCodeEn: 'Year 12 · Sept–Oct 2026',
  dateBn: 'নির্বাচিত ১৩টি গল্প · অনুবাদ ও শিল্প-সাহিত্য সংবাদ',
  dateEn: '13 Selected Stories · Translations & Literary News',
  titleBn: 'গল্পকার — গল্প বিষয়ক মাসিক পত্রিকা',
  titleEn: 'Golpokar Monthly Literary Magazine',
  subtitleBn: 'অ্যান কার্সনের নোবেল জয়, সাক্ষাৎকার, ফ্ল্যাশ ফিকশন ও শিল্প-সাহিত্য সংবাদ',
  subtitleEn: 'Anne Carson Nobel Feature, Interviews, Flash Fiction & Arts Journalism',
  editorBn: 'সম্পাদকীয় পর্ষদ · গল্পকার প্রকাশনা, কাঁঠালবাগান, ঢাকা',
  editorEn: 'Editorial Board · Golpokar Publications, Katalbagan, Dhaka',
  pages: 96,
  pdfSize: '3.2 MB PDF',
  excerpts: [
    {
      sectionBn: 'সম্পাদকীয়',
      sectionEn: 'Editorial Note',
      titleBn: 'পাঠকের কাছে ফিরে আসার ঋতু',
      titleEn: 'A Season of Returning to the Reader',
      authorBn: 'সম্পাদক, গল্পকার',
      authorEn: 'Editor, Golpokar',
      bodyBn:
        'বারো বছর আগে ফ্রি স্কুল স্ট্রিটের ছোট্ট একটি টেবিল থেকে যে স্বপ্নযাত্রা শুরু হয়েছিল, আজ বইমেলা ২০২৭-এর প্রাক্কালে তা হাজারো পাঠকের ভালোবাসায় মহীরুহ হয়ে উঠেছে। প্রযুক্তি আর দ্রুত সময়ের ভিড়েও ছাপা অক্ষরের ঘ্রাণ এবং গভীর গল্পের আবেদন আজও অম্লান। এবারের সংখ্যায় থাকছে আসন্ন বইমেলার পাঁচটি নতুন গ্রন্থের নেপথ্য কথা, নির্বাচিত গল্প ও সমকালীন কবিতা।',
      bodyEn:
        'Twelve years ago, Golpokar began around a modest editorial table on Free School Street in Katalbagan. As Boimela 2027 approaches, our commitment remains unchanged: publishing courageous fiction, reflective essays, and enduring poetry accessible both in print across Bangladesh and digitally to Bengali readers worldwide.',
    },
    {
      sectionBn: 'বিশেষ গল্পাংশ',
      sectionEn: 'Featured Story Excerpt',
      titleBn: 'কাঁঠালবাগানের শেষ বুকস্টল',
      titleEn: 'The Last Bookstall of Katalbagan',
      authorBn: 'মোরশেদুল ইসলাম',
      authorEn: 'Morshedul Islam',
      bodyBn:
        'সন্ধ্যা নামার ঠিক আগে দোকানের ঝাঁপ আধাআধি নামিয়ে রফিক সাহেব পুরনো ক্যাটালগটা খুলে বসলেন। বাইরের রাস্তায় রিকশার টুংটাং শব্দ আর চায়ের কাপের ধোঁয়ার ভেতর তিনি খুঁজছিলেন বিশ বছর আগে হারিয়ে যাওয়া একটা পাণ্ডুলিপির নাম। ঠিক তখনই দরজার পর্দা সরিয়ে ভেতরে এল এক তরুণ পাঠক—হাতে তার ছেঁড়া খাতার পাতা...',
      bodyEn:
        'Just before dusk, Rafiq Sahib lowered the shutter halfway and opened the old ledger. Amid the chime of passing rickshaws and steam rising from a clay cup of tea, he searched for a manuscript lost twenty years earlier—when a young reader stepped inside carrying torn notebook pages.',
    },
    {
      sectionBn: 'নির্বাচিত কবিতা',
      sectionEn: 'Selected Verse',
      titleBn: 'পাণ্ডুলিপির মার্জিনে',
      titleEn: 'In the Margins of a Manuscript',
      authorBn: 'জিয়া সাঈদ',
      authorEn: 'Zia Sayeed',
      bodyBn:
        'যে কথাগুলো বইয়ের পাতায় জায়গা পেল না কোনোদিন, / সেগুলোই জমা হয়ে থাকে প্রুফ-কপির লাল কালির দাগে— / যেন অসমাপ্ত এক শহরের মানচিত্র, / যেখানে প্রতিটি পাঠক নিজেই একটি নতুন রাস্তা খুঁজে নেয়।',
      bodyEn:
        'The lines that never reached the printed page / gather quietly in the proofreader’s crimson ink— / an unfinished map of a city / where every reader discovers a road of their own.',
    },
  ],
};

interface RawMagazineSeed {
  id: string;
  year: string;
  monthBn: string;
  monthEn: string;
  specialBn?: string;
  specialEn?: string;
  image: string;
}

const RAW_MONTHLY_MAGAZINES: RawMagazineSeed[] = [
  // ── ২০১৮ (2018 — ১১টি সংখ্যা) ──
  {
    id: 'mag-2018-12',
    year: '2018',
    monthBn: 'ডিসেম্বর ২০১৮',
    monthEn: 'December 2018',
    specialBn: 'বিজয় সংখ্যা',
    specialEn: 'Victory Day Issue',
    image: '/assets/aistudio/2018_12_1a4e2ada.jpg',
  },
  {
    id: 'mag-2018-11',
    year: '2018',
    monthBn: 'নভেম্বর ২০১৮',
    monthEn: 'November 2018',
    image: '/assets/aistudio/2018_11_8e075eba.jpg',
  },
  {
    id: 'mag-2018-10',
    year: '2018',
    monthBn: 'অক্টোবর ২০১৮',
    monthEn: 'October 2018',
    image: '/assets/aistudio/2018_10_7a018055.jpg',
  },
  {
    id: 'mag-2018-09',
    year: '2018',
    monthBn: 'সেপ্টেম্বর ২০১৮',
    monthEn: 'September 2018',
    image: '/assets/aistudio/2018_09_0f37413d.jpg',
  },
  {
    id: 'mag-2018-08',
    year: '2018',
    monthBn: 'আগস্ট ২০১৮',
    monthEn: 'August 2018',
    image: '/assets/aistudio/2018_08_ff5458be.jpg',
  },
  {
    id: 'mag-2018-06',
    year: '2018',
    monthBn: 'জুন ২০১৮',
    monthEn: 'June 2018',
    specialBn: 'ঈদ সংখ্যা',
    specialEn: 'Eid Special Issue',
    image: '/assets/aistudio/2018_06_745f34fb.jpg',
  },
  {
    id: 'mag-2018-05',
    year: '2018',
    monthBn: 'মে ২০১৮',
    monthEn: 'May 2018',
    image: '/assets/aistudio/2018_05_1bc2100d.jpg',
  },
  {
    id: 'mag-2018-04',
    year: '2018',
    monthBn: 'এপ্রিল ২০১৮',
    monthEn: 'April 2018',
    image: '/assets/aistudio/2018_04_c2c158f8.jpg',
  },
  {
    id: 'mag-2018-03',
    year: '2018',
    monthBn: 'মার্চ ২০১৮',
    monthEn: 'March 2018',
    image: '/assets/aistudio/2018_03_d48d0620.jpg',
  },
  {
    id: 'mag-2018-02',
    year: '2018',
    monthBn: 'ফেব্রুয়ারি ২০১৮',
    monthEn: 'February 2018',
    specialBn: 'অনুবাদ সংখ্যা',
    specialEn: 'Translation Special',
    image: '/assets/aistudio/2018_02_de4623c5.jpg',
  },
  {
    id: 'mag-2018-01',
    year: '2018',
    monthBn: 'জানুয়ারি ২০১৮',
    monthEn: 'January 2018',
    image: '/assets/aistudio/2018_01_a3b2233b.jpg',
  },

  // ── ২০১৭ (2017 — ১০টি সংখ্যা) ──
  {
    id: 'mag-2017-12',
    year: '2017',
    monthBn: 'ডিসেম্বর ২০১৭',
    monthEn: 'December 2017',
    specialBn: 'বিজয় সংখ্যা',
    specialEn: 'Victory Day Issue',
    image: '/assets/aistudio/2017_12_ccef3c64.jpg',
  },
  {
    id: 'mag-2017-11',
    year: '2017',
    monthBn: 'নভেম্বর ২০১৭',
    monthEn: 'November 2017',
    image: '/assets/aistudio/2017_11_411cf0fc.jpg',
  },
  {
    id: 'mag-2017-10',
    year: '2017',
    monthBn: 'অক্টোবর ২০১৭',
    monthEn: 'October 2017',
    image: '/assets/aistudio/2017_10_bb9e7fd5.jpg',
  },
  {
    id: 'mag-2017-08-09',
    year: '2017',
    monthBn: 'আগস্ট-সেপ্টেম্বর ২০১৭',
    monthEn: 'August–September 2017',
    specialBn: 'ঈদুজ্জোহা সংখ্যা',
    specialEn: 'Eid-ul-Adha Special',
    image: '/assets/aistudio/2017_08-09_900b56bd.jpg',
  },
  {
    id: 'mag-2017-06-07',
    year: '2017',
    monthBn: 'জুন-জুলাই ২০১৭',
    monthEn: 'June–July 2017',
    specialBn: 'ঈদ সংখ্যা',
    specialEn: 'Eid Special Issue',
    image: '/assets/aistudio/2017_06-07_93777eae.jpg',
  },
  {
    id: 'mag-2017-05',
    year: '2017',
    monthBn: 'মে ২০১৭',
    monthEn: 'May 2017',
    image: '/assets/aistudio/2017_05_6af729fb.jpg',
  },
  {
    id: 'mag-2017-04',
    year: '2017',
    monthBn: 'এপ্রিল ২০১৭',
    monthEn: 'April 2017',
    image: '/assets/aistudio/2017_04_0ef56de5.jpg',
  },
  {
    id: 'mag-2017-03',
    year: '2017',
    monthBn: 'মার্চ ২০১৭',
    monthEn: 'March 2017',
    image: '/assets/aistudio/2017_03_ddf535ce.jpg',
  },
  {
    id: 'mag-2017-02',
    year: '2017',
    monthBn: 'ফেব্রুয়ারি ২০১৭',
    monthEn: 'February 2017',
    image: '/assets/aistudio/2017_02_d5e491bd.jpg',
  },
  {
    id: 'mag-2017-01',
    year: '2017',
    monthBn: 'জানুয়ারি ২০১৭',
    monthEn: 'January 2017',
    image: '/assets/aistudio/2017_01_179ca9c3.jpg',
  },

  // ── ২০১৬ (2016 — ১০টি সংখ্যা) ──
  {
    id: 'mag-2016-12',
    year: '2016',
    monthBn: 'ডিসেম্বর ২০১৬',
    monthEn: 'December 2016',
    specialBn: 'বিজয় সংখ্যা',
    specialEn: 'Victory Day Issue',
    image: '/assets/aistudio/2016_12_b2efa734.jpg',
  },
  {
    id: 'mag-2016-11',
    year: '2016',
    monthBn: 'নভেম্বর ২০১৬',
    monthEn: 'November 2016',
    image: '/assets/aistudio/2016_11_50c4877c.jpg',
  },
  {
    id: 'mag-2016-10',
    year: '2016',
    monthBn: 'অক্টোবর ২০১৬',
    monthEn: 'October 2016',
    image: '/assets/aistudio/2016_10_f755979b.jpg',
  },
  {
    id: 'mag-2016-09',
    year: '2016',
    monthBn: 'সেপ্টেম্বর ২০১৬',
    monthEn: 'September 2016',
    image: '/assets/aistudio/2016_09_34832c62.jpg',
  },
  {
    id: 'mag-2016-06-07',
    year: '2016',
    monthBn: 'জুন-জুলাই ২০১৬',
    monthEn: 'June–July 2016',
    specialBn: 'ঈদ সংখ্যা',
    specialEn: 'Eid Special Issue',
    image: '/assets/aistudio/2016_06-07_6ce84538.jpg',
  },
  {
    id: 'mag-2016-05',
    year: '2016',
    monthBn: 'মে ২০১৬',
    monthEn: 'May 2016',
    image: '/assets/aistudio/2016_05_91716950.jpg',
  },
  {
    id: 'mag-2016-04',
    year: '2016',
    monthBn: 'এপ্রিল ২০১৬',
    monthEn: 'April 2016',
    image: '/assets/aistudio/2016_04_a5748646.jpg',
  },
  {
    id: 'mag-2016-03',
    year: '2016',
    monthBn: 'মার্চ ২০১৬',
    monthEn: 'March 2016',
    image: '/assets/aistudio/2016_03_27a7031c.jpg',
  },
  {
    id: 'mag-2016-02',
    year: '2016',
    monthBn: 'ফেব্রুয়ারি ২০১৬',
    monthEn: 'February 2016',
    image: '/assets/aistudio/2016_02_4891c235.jpg',
  },
  {
    id: 'mag-2016-01',
    year: '2016',
    monthBn: 'জানুয়ারি ২০১৬',
    monthEn: 'January 2016',
    image: '/assets/aistudio/2016_01_57c5c5a3.jpg',
  },

  // ── ২০১৫ (2015 — ১১টি সংখ্যা) ──
  {
    id: 'mag-2015-12',
    year: '2015',
    monthBn: 'ডিসেম্বর ২০১৫',
    monthEn: 'December 2015',
    specialBn: 'বিজয় সংখ্যা',
    specialEn: 'Victory Day Issue',
    image: '/assets/aistudio/2015_12_7c6aa999.jpg',
  },
  {
    id: 'mag-2015-11',
    year: '2015',
    monthBn: 'নভেম্বর ২০১৫',
    monthEn: 'November 2015',
    image: '/assets/aistudio/2015_11_1580e6e6.jpg',
  },
  {
    id: 'mag-2015-10',
    year: '2015',
    monthBn: 'অক্টোবর ২০১৫',
    monthEn: 'October 2015',
    image: '/assets/aistudio/2015_10_57161b4f.jpg',
  },
  {
    id: 'mag-2015-09',
    year: '2015',
    monthBn: 'সেপ্টেম্বর ২০১৫',
    monthEn: 'September 2015',
    image: '/assets/aistudio/2015_09_3f23b507.jpg',
  },
  {
    id: 'mag-2015-08',
    year: '2015',
    monthBn: 'আগস্ট ২০১৫',
    monthEn: 'August 2015',
    image: '/assets/aistudio/2015_08_373c15b4.jpg',
  },
  {
    id: 'mag-2015-07',
    year: '2015',
    monthBn: 'জুলাই ২০১৫',
    monthEn: 'July 2015',
    specialBn: 'ঈদ সংখ্যা',
    specialEn: 'Eid Special Issue',
    image: '/assets/aistudio/2015_07_d039cace.jpg',
  },
  {
    id: 'mag-2015-05',
    year: '2015',
    monthBn: 'মে ২০১৫',
    monthEn: 'May 2015',
    image: '/assets/aistudio/2015_05_4395cd7c.jpg',
  },
  {
    id: 'mag-2015-04',
    year: '2015',
    monthBn: 'এপ্রিল ২০১৫',
    monthEn: 'April 2015',
    image: '/assets/aistudio/2015_04_c3aa6885.jpg',
  },
  {
    id: 'mag-2015-03',
    year: '2015',
    monthBn: 'মার্চ ২০১৫',
    monthEn: 'March 2015',
    image: '/assets/aistudio/2015_03_caf0bcd2.jpg',
  },
  {
    id: 'mag-2015-02',
    year: '2015',
    monthBn: 'ফেব্রুয়ারি ২০১৫',
    monthEn: 'February 2015',
    image: '/assets/aistudio/2015_02_d584a291.jpg',
  },
  {
    id: 'mag-2015-01',
    year: '2015',
    monthBn: 'জানুয়ারি ২০১৫',
    monthEn: 'January 2015',
    image: '/assets/aistudio/2015_01_5344fc9f.jpg',
  },
];

export const MONTHLY_MAGAZINES: BookItem[] = RAW_MONTHLY_MAGAZINES.map((item, idx) => ({
  id: item.id,
  titleBn: item.specialBn
    ? `গল্পকার · ${item.monthBn} (${item.specialBn})`
    : `গল্পকার · ${item.monthBn}`,
  titleEn: item.specialEn
    ? `Golpokar · ${item.monthEn} (${item.specialEn})`
    : `Golpokar · ${item.monthEn}`,
  authorBn: 'মাসিক গল্পকার পত্রিকা · সম্পাদকীয় পর্ষদ',
  authorEn: 'Golpokar Monthly Literary Magazine',
  category: 'fiction',
  genreBn: item.specialBn ? `মাসিক পত্রিকা · ${item.specialBn}` : 'মাসিক গল্প বিষয়ক পত্রিকা',
  genreEn: item.specialEn ? `Monthly Issue · ${item.specialEn}` : 'Monthly Literary Magazine',
  year: item.year,
  pages: item.specialBn ? 128 : 80,
  isbn: `ISSN-GLP-${item.year}-${String(42 - idx).padStart(2, '0')}`,
  boimela2027: false,
  isNew: false,
  isMagazineIssue: true,
  image: item.image,
  isPosterImage: true,
  pdfPriceBdt: 50,
  pdfPriceUsd: 1,
  printPriceBdt: 60,
  descriptionBn: `গল্প বিষয়ক মাসিক পত্রিকা “গল্পকার”-এর ${item.monthBn}${item.specialBn ? ` (${item.specialBn})` : ''} সংগ্রাহক সংখ্যা। নির্বাচিত মৌলিক গল্প, বিশ্বসাহিত্য অনুবাদ, নোবেল সংবাদ ও বই আলোচনা সমৃদ্ধ মুদ্রিত সংখ্যা।`,
  descriptionEn: `Collector’s print issue of Golpokar Monthly Literary Magazine (${item.monthEn}${item.specialEn ? ` — ${item.specialEn}` : ''}), featuring original short fiction, world literature translations, interviews, and literary journalism.`,
  excerptBn: `“${item.monthBn} সংখ্যা — বাংলা গল্প ও বিশ্বসাহিত্যের নির্বাচিত সম্ভার (মূল্য: ৬০ টাকা)।”`,
  excerptEn: `"${item.monthEn} Issue — curated short stories, world literature, and arts commentary (৳60 BDT)."`,
}));

export const ALL_CATALOG_ITEMS: BookItem[] = [...BOOKS_CATALOG, ...MONTHLY_MAGAZINES];

