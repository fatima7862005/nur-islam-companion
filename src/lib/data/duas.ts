export interface Dua {
  id: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  category: DuaCategory;
}

export type DuaCategory =
  | "morning"
  | "evening"
  | "sleep"
  | "travel"
  | "stress"
  | "gratitude";

export const DUA_CATEGORIES: { id: DuaCategory; label: string; description: string; icon: string }[] = [
  { id: "morning", label: "Morning", description: "Begin your day with light.", icon: "sunrise" },
  { id: "evening", label: "Evening", description: "Close the day with remembrance.", icon: "sunset" },
  { id: "sleep", label: "Sleep", description: "Rest in the protection of Allah.", icon: "moon" },
  { id: "travel", label: "Travel", description: "Companions for the road.", icon: "compass" },
  { id: "stress", label: "Stress & Anxiety", description: "Words for a heavy heart.", icon: "heart-pulse" },
  { id: "gratitude", label: "Gratitude", description: "Praise that lifts the soul.", icon: "sparkles" },
];

export const DUAS: Dua[] = [
  {
    id: "m1",
    title: "Upon waking",
    category: "morning",
    arabic:
      "ٱلْحَمْدُ لِلَّهِ ٱلَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ ٱلنُّشُورُ",
    transliteration:
      "Alḥamdu lillāhi alladhī aḥyānā baʿda mā amātanā wa-ilayhi an-nushūr.",
    translation:
      "All praise is for Allah who gave us life after taking it, and to Him is the resurrection.",
    reference: "Bukhārī",
  },
  {
    id: "m2",
    title: "Morning remembrance",
    category: "morning",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ ٱلْمُلْكُ لِلَّهِ، وَٱلْحَمْدُ لِلَّهِ",
    transliteration: "Aṣbaḥnā wa-aṣbaḥa al-mulku lillāh, wa-l-ḥamdu lillāh.",
    translation:
      "We have entered the morning and the kingdom belongs to Allah; all praise is for Allah.",
    reference: "Muslim",
  },
  {
    id: "e1",
    title: "Evening remembrance",
    category: "evening",
    arabic:
      "أَمْسَيْنَا وَأَمْسَى ٱلْمُلْكُ لِلَّهِ، وَٱلْحَمْدُ لِلَّهِ",
    transliteration: "Amsaynā wa-amsā al-mulku lillāh, wa-l-ḥamdu lillāh.",
    translation:
      "We have entered the evening and the kingdom belongs to Allah; all praise is for Allah.",
    reference: "Muslim",
  },
  {
    id: "s1",
    title: "Before sleep",
    category: "sleep",
    arabic: "بِٱسْمِكَ ٱللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika allāhumma amūtu wa-aḥyā.",
    translation: "In Your name, O Allah, I die and I live.",
    reference: "Bukhārī",
  },
  {
    id: "t1",
    title: "When setting out",
    category: "travel",
    arabic:
      "سُبْحَانَ ٱلَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُۥ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
    transliteration:
      "Subḥāna alladhī sakhkhara lanā hādhā wa-mā kunnā lahū muqrinīn, wa-innā ilā rabbinā lamunqalibūn.",
    translation:
      "Glory to Him who has subjected this to us, and we could never have it by our efforts. Surely to our Lord we shall return.",
    reference: "Qur'an 43:13–14",
  },
  {
    id: "x1",
    title: "Relief from anxiety",
    category: "stress",
    arabic:
      "ٱللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ ٱلْهَمِّ وَٱلْحَزَنِ، وَٱلْعَجْزِ وَٱلْكَسَلِ",
    transliteration:
      "Allāhumma innī aʿūdhu bika mina al-hammi wa-l-ḥazan, wa-l-ʿajzi wa-l-kasal.",
    translation:
      "O Allah, I seek refuge in You from anxiety and sorrow, and from weakness and laziness.",
    reference: "Bukhārī",
  },
  {
    id: "x2",
    title: "Hasbunallāh",
    category: "stress",
    arabic: "حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "Ḥasbunā Allāhu wa-niʿma al-wakīl.",
    translation: "Allah is sufficient for us, and He is the best disposer of affairs.",
    reference: "Qur'an 3:173",
  },
  {
    id: "g1",
    title: "Gratitude",
    category: "gratitude",
    arabic:
      "ٱللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allāhumma aʿinnī ʿalā dhikrika wa-shukrika wa-ḥusni ʿibādatik.",
    translation:
      "O Allah, help me remember You, thank You, and worship You in the best way.",
    reference: "Abū Dāwūd",
  },
];

export const DHIKR_PRESETS = [
  { id: "subhanallah", arabic: "سُبْحَانَ ٱللَّه", translit: "SubḥānAllāh", translation: "Glory be to Allah", target: 33 },
  { id: "alhamdulillah", arabic: "ٱلْحَمْدُ لِلَّه", translit: "Alḥamdulillāh", translation: "All praise is for Allah", target: 33 },
  { id: "allahu-akbar", arabic: "ٱللَّهُ أَكْبَر", translit: "Allāhu Akbar", translation: "Allah is the greatest", target: 34 },
  { id: "la-ilaha", arabic: "لَا إِلَٰهَ إِلَّا ٱللَّه", translit: "Lā ilāha illā Allāh", translation: "There is no god but Allah", target: 100 },
  { id: "istighfar", arabic: "أَسْتَغْفِرُ ٱللَّه", translit: "Astaghfirullāh", translation: "I seek Allah's forgiveness", target: 100 },
  { id: "salawat", arabic: "ٱللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّد", translit: "Allāhumma ṣalli ʿalā Muḥammad", translation: "Send blessings upon Muḥammad ﷺ", target: 100 },
];
