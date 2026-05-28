// Curated set of widely-loved Surahs & verses for the Qur'an experience.
// Translations are paraphrased for educational use.

export interface QuranVerse {
  ayah: number;
  arabic: string;
  translation: string;
  translation_hi?: string;
  transliteration?: string;
  theme?: string;
  /** Global ayah index in the Mushaf (1..6236) for per-verse audio. */
  globalNumber?: number;
}

export interface QuranSurah {
  number: number;
  slug: string;
  name: string;
  arabic: string;
  meaning: string;
  meaning_hi?: string;
  ayahCount: number;
  category: "opening" | "short" | "story" | "comfort" | "wisdom";
  description: string;
  verses: QuranVerse[];
}

export const SURAHS: QuranSurah[] = [
  {
    number: 1, slug: "al-fatihah", name: "Al-Fātiḥah", arabic: "الفاتحة",
    meaning: "The Opening", meaning_hi: "आरंभ", ayahCount: 7, category: "opening",
    description: "The greatest chapter — recited in every prayer.",
    verses: [
      { ayah: 1, globalNumber: 1, arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
        transliteration: "Bismillāhi r-Raḥmāni r-Raḥīm.",
        translation: "In the name of Allah, the Most Compassionate, the Most Merciful.",
        translation_hi: "अल्लाह के नाम से, जो अत्यंत कृपाशील, अत्यंत दयावान है।",
        theme: "mercy" },
      { ayah: 5, globalNumber: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn.",
        translation: "You alone we worship, and You alone we ask for help.",
        translation_hi: "हम केवल तेरी ही इबादत करते हैं, और केवल तुझी से सहायता मांगते हैं।",
        theme: "tawhid" },
      { ayah: 6, globalNumber: 6, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
        transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm.",
        translation: "Guide us to the straight path.",
        translation_hi: "हमें सीधा मार्ग दिखा।",
        theme: "guidance" },
    ],
  },
  {
    number: 94, slug: "ash-sharh", name: "Ash-Sharḥ", arabic: "الشرح",
    meaning: "The Relief", meaning_hi: "राहत", ayahCount: 8, category: "comfort",
    description: "A gentle reminder that ease follows hardship.",
    verses: [
      { ayah: 5, globalNumber: 6098, arabic: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
        transliteration: "Fa-inna maʿa l-ʿusri yusran.",
        translation: "So indeed, with hardship comes ease.",
        translation_hi: "तो निश्चय ही कठिनाई के साथ आसानी है।",
        theme: "patience" },
      { ayah: 6, globalNumber: 6099, arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
        transliteration: "Inna maʿa l-ʿusri yusran.",
        translation: "Indeed, with hardship comes ease.",
        translation_hi: "निस्संदेह कठिनाई के साथ आसानी है।",
        theme: "patience" },
      { ayah: 8, globalNumber: 6101, arabic: "وَإِلَىٰ رَبِّكَ فَٱرْغَب",
        transliteration: "Wa-ilā rabbika fa-rghab.",
        translation: "And to your Lord, turn with longing.",
        translation_hi: "और अपने रब की ओर लौ लगाओ।",
        theme: "devotion" },
    ],
  },
  {
    number: 112, slug: "al-ikhlas", name: "Al-Ikhlāṣ", arabic: "الإخلاص",
    meaning: "Sincerity", meaning_hi: "एकता", ayahCount: 4, category: "short",
    description: "A pure declaration of God's oneness — equal to a third of the Qur'an.",
    verses: [
      { ayah: 1, arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", transliteration: "Qul huwa Allāhu aḥad.",
        translation: "Say: He is Allah, the One.",
        translation_hi: "कह दो: वह अल्लाह एक है।", theme: "tawhid" },
      { ayah: 2, arabic: "ٱللَّهُ ٱلصَّمَدُ", transliteration: "Allāhu ṣ-ṣamad.",
        translation: "Allah, the Eternal Refuge.",
        translation_hi: "अल्लाह सर्वथा निरपेक्ष है।", theme: "tawhid" },
      { ayah: 4, arabic: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", transliteration: "Wa-lam yakun lahū kufuwan aḥad.",
        translation: "And there is none comparable to Him.",
        translation_hi: "और उसके समान कोई नहीं।", theme: "tawhid" },
    ],
  },
  {
    number: 36, slug: "ya-sin", name: "Yā-Sīn", arabic: "يس",
    meaning: "Ya-Sin", meaning_hi: "या-सीन", ayahCount: 83, category: "wisdom",
    description: "Called the heart of the Qur'an.",
    verses: [
      { ayah: 12, arabic: "إِنَّا نَحْنُ نُحْىِ ٱلْمَوْتَىٰ",
        transliteration: "Innā naḥnu nuḥyī l-mawtā.",
        translation: "Indeed, We bring the dead to life.",
        translation_hi: "निस्संदेह हम ही मुर्दों को जीवित करते हैं।",
        theme: "afterlife" },
      { ayah: 82, arabic: "إِنَّمَآ أَمْرُهُۥٓ إِذَآ أَرَادَ شَيْـًٔا أَن يَقُولَ لَهُۥ كُن فَيَكُونُ",
        transliteration: "Innamā amruhū idhā arāda shay'an an yaqūla lahū kun fa-yakūn.",
        translation: "When He wills a thing, He only says 'Be' — and it is.",
        translation_hi: "जब वह किसी चीज़ का इरादा करता है तो बस कहता है 'हो जा' और वह हो जाती है।",
        theme: "power" },
    ],
  },
  {
    number: 55, slug: "ar-rahman", name: "Ar-Raḥmān", arabic: "الرحمن",
    meaning: "The Most Merciful", meaning_hi: "अत्यंत दयावान", ayahCount: 78, category: "wisdom",
    description: "A poetic chapter of divine blessings.",
    verses: [
      { ayah: 13, arabic: "فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ",
        transliteration: "Fa-bi-ayyi ālā'i rabbikumā tukadhdhibān.",
        translation: "Then which of the favors of your Lord will you deny?",
        translation_hi: "तो तुम दोनों अपने रब के किन-किन उपकारों को झुठलाओगे?",
        theme: "gratitude" },
      { ayah: 60, arabic: "هَلْ جَزَآءُ ٱلْإِحْسَٰنِ إِلَّا ٱلْإِحْسَٰنُ",
        transliteration: "Hal jazā'u l-iḥsāni illā l-iḥsān.",
        translation: "Is the reward for good anything but good?",
        translation_hi: "क्या नेकी का बदला नेकी के सिवा कुछ और हो सकता है?",
        theme: "ihsan" },
    ],
  },
  {
    number: 18, slug: "al-kahf", name: "Al-Kahf", arabic: "الكهف",
    meaning: "The Cave", meaning_hi: "गुफा", ayahCount: 110, category: "story",
    description: "Stories of faith, trial, and wisdom — recited on Fridays.",
    verses: [
      { ayah: 10, arabic: "رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
        transliteration: "Rabbanā ātinā min ladunka raḥmatan wa-hayyi' lanā min amrinā rashadā.",
        translation: "Our Lord, grant us mercy from Yourself and prepare for us guidance in our affair.",
        translation_hi: "ऐ हमारे रब! हमें अपने पास से दया प्रदान कर और हमारे मामले में हमारे लिए मार्गदर्शन तैयार कर।",
        theme: "dua" },
      { ayah: 46, arabic: "ٱلْمَالُ وَٱلْبَنُونَ زِينَةُ ٱلْحَيَوٰةِ ٱلدُّنْيَا",
        transliteration: "Al-mālu wa-l-banūna zīnatu l-ḥayāti d-dunyā.",
        translation: "Wealth and children are the adornment of worldly life.",
        translation_hi: "धन और संतान सांसारिक जीवन की शोभा हैं।",
        theme: "perspective" },
    ],
  },
  {
    number: 2, slug: "al-baqarah", name: "Al-Baqarah", arabic: "البقرة",
    meaning: "The Cow", meaning_hi: "गाय", ayahCount: 286, category: "wisdom",
    description: "The longest chapter — a complete guide for life.",
    verses: [
      { ayah: 255, arabic: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ",
        transliteration: "Allāhu lā ilāha illā huwa l-ḥayyu l-qayyūm.",
        translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer. (Āyat al-Kursī)",
        translation_hi: "अल्लाह — उसके सिवा कोई पूज्य नहीं, वही जीवित है, सबको थामे रखने वाला है। (आयतुल कुर्सी)",
        theme: "tawhid" },
      { ayah: 286, arabic: "لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        transliteration: "Lā yukallifu Allāhu nafsan illā wusʿahā.",
        translation: "Allah does not burden a soul beyond what it can bear.",
        translation_hi: "अल्लाह किसी जान पर उसकी क्षमता से अधिक बोझ नहीं डालता।",
        theme: "comfort" },
    ],
  },
  {
    number: 113, slug: "al-falaq", name: "Al-Falaq", arabic: "الفلق",
    meaning: "The Daybreak", meaning_hi: "प्रभात", ayahCount: 5, category: "short",
    description: "A protective prayer recited morning and night.",
    verses: [
      { ayah: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
        transliteration: "Qul aʿūdhu bi-rabbi l-falaq.",
        translation: "Say: I seek refuge in the Lord of daybreak.",
        translation_hi: "कह दो: मैं प्रभात के रब की शरण मांगता हूँ।",
        theme: "protection" },
    ],
  },
];

export function findSurah(slug: string): QuranSurah | undefined {
  return SURAHS.find((s) => s.slug === slug);
}

/** Full surah recitation by Mishary Alafasy (128 kbps). */
export function surahAudioUrl(surahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahNumber}.mp3`;
}

/** Per-ayah recitation. Requires Mushaf-global ayah number (1..6236). */
export function verseAudioUrl(globalNumber: number): string {
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalNumber}.mp3`;
}

export function pickTranslation(v: QuranVerse, lang: "en" | "hi"): string {
  if (lang === "hi" && v.translation_hi) return v.translation_hi;
  return v.translation;
}

export function pickSurahMeaning(s: QuranSurah, lang: "en" | "hi"): string {
  if (lang === "hi" && s.meaning_hi) return s.meaning_hi;
  return s.meaning;
}

export function buildExplanationPrompt(
  surah: QuranSurah,
  verse: QuranVerse,
  mode: "tafsir" | "reflect" | "context",
): string {
  const ref = `Surah ${surah.name} (${surah.number}:${verse.ayah})`;
  const verseLine = `> "${verse.translation}" — ${ref}`;
  if (mode === "tafsir") {
    return `Please explain ${ref} in depth.\n\n${verseLine}\n\nProvide:\n1. The literal meaning\n2. The classical tafsir (briefly cite a mainstream mufassir if relevant)\n3. Key lessons for a Muslim today\n4. A short, gentle reflection`;
  }
  if (mode === "context") {
    return `Tell me about the context (asbāb al-nuzūl) and surrounding verses of ${ref}.\n\n${verseLine}\n\nKeep it accessible and respectful.`;
  }
  return `Help me reflect spiritually on ${ref}.\n\n${verseLine}\n\nGuide me with a calm, heart-centered reflection I can carry into my day.`;
}
