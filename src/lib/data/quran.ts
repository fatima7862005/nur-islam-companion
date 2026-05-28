// Curated set of widely-loved Surahs & verses for the Qur'an explanation mode.
// Translations are paraphrased (Sahih International style) for educational use.

export interface QuranVerse {
  ayah: number;
  arabic: string;
  translation: string;
  theme?: string;
}

export interface QuranSurah {
  number: number;
  slug: string;
  name: string;
  arabic: string;
  meaning: string;
  ayahCount: number;
  category: "opening" | "short" | "story" | "comfort" | "wisdom";
  description: string;
  verses: QuranVerse[];
}

export const SURAHS: QuranSurah[] = [
  {
    number: 1, slug: "al-fatihah", name: "Al-Fātiḥah", arabic: "الفاتحة",
    meaning: "The Opening", ayahCount: 7, category: "opening",
    description: "The greatest chapter — recited in every prayer.",
    verses: [
      { ayah: 1, arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", translation: "In the name of Allah, the Most Compassionate, the Most Merciful.", theme: "mercy" },
      { ayah: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "You alone we worship, and You alone we ask for help.", theme: "tawhid" },
      { ayah: 6, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", translation: "Guide us to the straight path.", theme: "guidance" },
    ],
  },
  {
    number: 94, slug: "ash-sharh", name: "Ash-Sharḥ", arabic: "الشرح",
    meaning: "The Relief", ayahCount: 8, category: "comfort",
    description: "A gentle reminder that ease follows hardship.",
    verses: [
      { ayah: 5, arabic: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", translation: "So indeed, with hardship comes ease.", theme: "patience" },
      { ayah: 6, arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", translation: "Indeed, with hardship comes ease.", theme: "patience" },
      { ayah: 8, arabic: "وَإِلَىٰ رَبِّكَ فَٱرْغَب", translation: "And to your Lord, turn with longing.", theme: "devotion" },
    ],
  },
  {
    number: 112, slug: "al-ikhlas", name: "Al-Ikhlāṣ", arabic: "الإخلاص",
    meaning: "Sincerity", ayahCount: 4, category: "short",
    description: "A pure declaration of God's oneness — equal to a third of the Qur'an.",
    verses: [
      { ayah: 1, arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", translation: "Say: He is Allah, the One.", theme: "tawhid" },
      { ayah: 2, arabic: "ٱللَّهُ ٱلصَّمَدُ", translation: "Allah, the Eternal Refuge.", theme: "tawhid" },
      { ayah: 4, arabic: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", translation: "And there is none comparable to Him.", theme: "tawhid" },
    ],
  },
  {
    number: 36, slug: "ya-sin", name: "Yā-Sīn", arabic: "يس",
    meaning: "Ya-Sin", ayahCount: 83, category: "wisdom",
    description: "Called the heart of the Qur'an.",
    verses: [
      { ayah: 12, arabic: "إِنَّا نَحْنُ نُحْىِ ٱلْمَوْتَىٰ", translation: "Indeed, We bring the dead to life.", theme: "afterlife" },
      { ayah: 82, arabic: "إِنَّمَآ أَمْرُهُۥٓ إِذَآ أَرَادَ شَيْـًٔا أَن يَقُولَ لَهُۥ كُن فَيَكُونُ", translation: "When He wills a thing, He only says 'Be' — and it is.", theme: "power" },
    ],
  },
  {
    number: 55, slug: "ar-rahman", name: "Ar-Raḥmān", arabic: "الرحمن",
    meaning: "The Most Merciful", ayahCount: 78, category: "wisdom",
    description: "A poetic chapter of divine blessings.",
    verses: [
      { ayah: 13, arabic: "فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ", translation: "Then which of the favors of your Lord will you deny?", theme: "gratitude" },
      { ayah: 60, arabic: "هَلْ جَزَآءُ ٱلْإِحْسَٰنِ إِلَّا ٱلْإِحْسَٰنُ", translation: "Is the reward for good anything but good?", theme: "ihsan" },
    ],
  },
  {
    number: 18, slug: "al-kahf", name: "Al-Kahf", arabic: "الكهف",
    meaning: "The Cave", ayahCount: 110, category: "story",
    description: "Stories of faith, trial, and wisdom — recited on Fridays.",
    verses: [
      { ayah: 10, arabic: "رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", translation: "Our Lord, grant us mercy from Yourself and prepare for us guidance in our affair.", theme: "dua" },
      { ayah: 46, arabic: "ٱلْمَالُ وَٱلْبَنُونَ زِينَةُ ٱلْحَيَوٰةِ ٱلدُّنْيَا", translation: "Wealth and children are the adornment of worldly life.", theme: "perspective" },
    ],
  },
  {
    number: 2, slug: "al-baqarah", name: "Al-Baqarah", arabic: "البقرة",
    meaning: "The Cow", ayahCount: 286, category: "wisdom",
    description: "The longest chapter — a complete guide for life.",
    verses: [
      { ayah: 255, arabic: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ", translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer. (Āyat al-Kursī)", theme: "tawhid" },
      { ayah: 286, arabic: "لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا", translation: "Allah does not burden a soul beyond what it can bear.", theme: "comfort" },
    ],
  },
  {
    number: 113, slug: "al-falaq", name: "Al-Falaq", arabic: "الفلق",
    meaning: "The Daybreak", ayahCount: 5, category: "short",
    description: "A protective prayer recited morning and night.",
    verses: [
      { ayah: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", translation: "Say: I seek refuge in the Lord of daybreak.", theme: "protection" },
    ],
  },
];

export function findSurah(slug: string): QuranSurah | undefined {
  return SURAHS.find((s) => s.slug === slug);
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
