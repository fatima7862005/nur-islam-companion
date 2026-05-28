export type DuaCategory =
  | "morning"
  | "evening"
  | "sleep"
  | "travel"
  | "protection"
  | "stress"
  | "gratitude"
  | "daily"
  | "after-salah"
  | "food";

export interface Dua {
  id: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  translation_hi?: string;
  explanation?: string;
  explanation_hi?: string;
  benefit?: string;
  reference: string;
  category: DuaCategory;
  /** Optional URL for the Arabic recitation. */
  audioUrl?: string;
}

export const DUA_CATEGORIES: { id: DuaCategory; label: string; description: string; icon: string }[] = [
  { id: "morning", label: "Morning", description: "Begin your day with light.", icon: "sunrise" },
  { id: "evening", label: "Evening", description: "Close the day with remembrance.", icon: "sunset" },
  { id: "sleep", label: "Sleep", description: "Rest in the protection of Allah.", icon: "moon" },
  { id: "after-salah", label: "After Salāh", description: "What to say after prayer.", icon: "sparkles" },
  { id: "protection", label: "Protection", description: "Refuge from harm and evil.", icon: "shield" },
  { id: "stress", label: "Stress & Anxiety", description: "Words for a heavy heart.", icon: "heart-pulse" },
  { id: "gratitude", label: "Gratitude", description: "Praise that lifts the soul.", icon: "sparkles" },
  { id: "travel", label: "Travel", description: "Companions for the road.", icon: "compass" },
  { id: "food", label: "Food & Drink", description: "Before and after meals.", icon: "utensils" },
  { id: "daily", label: "Daily Life", description: "Small duʿās, big barakah.", icon: "sun" },
];

/** Helper to build a per-verse audio URL when a dua is a Qur'anic verse. */
const verseAudio = (globalNumber: number) =>
  `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalNumber}.mp3`;

export const DUAS: Dua[] = [
  // Morning
  {
    id: "m1",
    title: "Upon waking",
    category: "morning",
    arabic: "ٱلْحَمْدُ لِلَّهِ ٱلَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ ٱلنُّشُورُ",
    transliteration: "Alḥamdu lillāhi alladhī aḥyānā baʿda mā amātanā wa-ilayhi an-nushūr.",
    translation: "All praise is for Allah who gave us life after taking it, and to Him is the resurrection.",
    translation_hi: "सारी प्रशंसा अल्लाह की है, जिसने मृत्यु के बाद हमें जीवन दिया, और उसी की ओर लौटना है।",
    explanation: "A gentle reminder that each morning is a fresh return from sleep — a small resurrection.",
    explanation_hi: "हर सुबह नींद से एक छोटी पुनरुत्थान की तरह है — जीवन की नई शुरुआत।",
    reference: "Bukhārī",
  },
  {
    id: "m2",
    title: "Morning remembrance",
    category: "morning",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ ٱلْمُلْكُ لِلَّهِ، وَٱلْحَمْدُ لِلَّهِ",
    transliteration: "Aṣbaḥnā wa-aṣbaḥa al-mulku lillāh, wa-l-ḥamdu lillāh.",
    translation: "We have entered the morning and the kingdom belongs to Allah; all praise is for Allah.",
    translation_hi: "हम सुबह में आ गए और राज्य अल्लाह ही का है; सारी प्रशंसा अल्लाह की है।",
    reference: "Muslim",
  },
  // Evening
  {
    id: "e1",
    title: "Evening remembrance",
    category: "evening",
    arabic: "أَمْسَيْنَا وَأَمْسَى ٱلْمُلْكُ لِلَّهِ، وَٱلْحَمْدُ لِلَّهِ",
    transliteration: "Amsaynā wa-amsā al-mulku lillāh, wa-l-ḥamdu lillāh.",
    translation: "We have entered the evening and the kingdom belongs to Allah; all praise is for Allah.",
    translation_hi: "हम शाम में आ गए और राज्य अल्लाह ही का है; सारी प्रशंसा अल्लाह की है।",
    reference: "Muslim",
  },
  // Sleep
  {
    id: "s1",
    title: "Before sleep",
    category: "sleep",
    arabic: "بِٱسْمِكَ ٱللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika allāhumma amūtu wa-aḥyā.",
    translation: "In Your name, O Allah, I die and I live.",
    translation_hi: "हे अल्लाह! तेरे नाम से मैं मरता हूँ और तेरे नाम से जीता हूँ।",
    explanation: "Said before lying down — entrusting sleep itself to Allah.",
    reference: "Bukhārī",
  },
  {
    id: "s2",
    title: "Three protective surahs",
    category: "sleep",
    arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ … قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ … قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    transliteration: "Qul huwa Allāhu aḥad … Qul aʿūdhu bi-rabbi l-falaq … Qul aʿūdhu bi-rabbi n-nās.",
    translation: "Recite Sūrahs Ikhlāṣ, Falaq, and Nās — blow into the palms and wipe over the body.",
    translation_hi: "सूरह इख़्लास, फ़लक़ और नास पढ़ें, हथेलियों पर फूँक मारें और शरीर पर फेरें।",
    benefit: "A complete nightly protection taught by the Prophet ﷺ.",
    reference: "Bukhārī",
  },
  // After salah
  {
    id: "as1",
    title: "After Salāh — Tasbīḥ Fāṭimah",
    category: "after-salah",
    arabic: "سُبْحَانَ ٱللَّهِ × ٣٣  ·  ٱلْحَمْدُ لِلَّهِ × ٣٣  ·  ٱللَّهُ أَكْبَر × ٣٤",
    transliteration: "SubḥānAllāh ×33 · Alḥamdulillāh ×33 · Allāhu Akbar ×34.",
    translation: "Glorify Allah 33×, praise Him 33×, and proclaim His greatness 34×.",
    translation_hi: "33 बार सुबहानल्लाह, 33 बार अल्हम्दुलिल्लाह, और 34 बार अल्लाहु अकबर।",
    benefit: "The Prophet ﷺ said this is better than a servant after a long day.",
    reference: "Bukhārī, Muslim",
  },
  // Travel
  {
    id: "t1",
    title: "When setting out",
    category: "travel",
    arabic: "سُبْحَانَ ٱلَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُۥ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
    transliteration: "Subḥāna alladhī sakhkhara lanā hādhā wa-mā kunnā lahū muqrinīn, wa-innā ilā rabbinā lamunqalibūn.",
    translation: "Glory to Him who has subjected this to us, and we could never have it by our efforts. Surely to our Lord we shall return.",
    translation_hi: "पवित्र है वह जिसने इसे हमारे वश में किया, और हम इसे वश में करने वाले न थे; निस्संदेह हम अपने रब की ओर लौटने वाले हैं।",
    reference: "Qur'an 43:13–14",
  },
  // Protection
  {
    id: "p1",
    title: "Refuge in Allah's perfect words",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّهِ ٱلتَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "Aʿūdhu bi-kalimāti llāhi t-tāmmāti min sharri mā khalaq.",
    translation: "I seek refuge in Allah's perfect words from the evil of what He created.",
    translation_hi: "मैं अल्लाह के पूर्ण शब्दों की उसकी पैदा की हुई हर बुराई से शरण लेता हूँ।",
    benefit: "Said three times morning and evening for general protection.",
    reference: "Tirmidhī",
  },
  // Stress
  {
    id: "x1",
    title: "Relief from anxiety",
    category: "stress",
    arabic: "ٱللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ ٱلْهَمِّ وَٱلْحَزَنِ، وَٱلْعَجْزِ وَٱلْكَسَلِ",
    transliteration: "Allāhumma innī aʿūdhu bika mina al-hammi wa-l-ḥazan, wa-l-ʿajzi wa-l-kasal.",
    translation: "O Allah, I seek refuge in You from anxiety and sorrow, and from weakness and laziness.",
    translation_hi: "ऐ अल्लाह! मैं तेरी पनाह माँगता हूँ चिंता, दुःख, असमर्थता और सुस्ती से।",
    reference: "Bukhārī",
  },
  {
    id: "x2",
    title: "Ḥasbunallāh",
    category: "stress",
    arabic: "حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "Ḥasbunā Allāhu wa-niʿma al-wakīl.",
    translation: "Allah is sufficient for us, and He is the best disposer of affairs.",
    translation_hi: "अल्लाह हमारे लिए काफ़ी है, और वह सबसे अच्छा कार्यसाधक है।",
    reference: "Qur'an 3:173",
    audioUrl: verseAudio(467),
  },
  // Gratitude
  {
    id: "g1",
    title: "Help me remember & thank You",
    category: "gratitude",
    arabic: "ٱللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration: "Allāhumma aʿinnī ʿalā dhikrika wa-shukrika wa-ḥusni ʿibādatik.",
    translation: "O Allah, help me remember You, thank You, and worship You in the best way.",
    translation_hi: "ऐ अल्लाह! मेरी मदद कर तेरे ज़िक्र, शुक्र और उत्तम इबादत में।",
    reference: "Abū Dāwūd",
  },
  // Food
  {
    id: "f1",
    title: "Before eating",
    category: "food",
    arabic: "بِسْمِ ٱللَّهِ",
    transliteration: "Bismillāh.",
    translation: "In the name of Allah.",
    translation_hi: "अल्लाह के नाम से।",
    reference: "Bukhārī",
  },
  {
    id: "f2",
    title: "After eating",
    category: "food",
    arabic: "ٱلْحَمْدُ لِلَّهِ ٱلَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration: "Alḥamdu lillāhi alladhī aṭʿamanī hādhā wa-razaqanīhi min ghayri ḥawlin minnī wa-lā quwwah.",
    translation: "All praise is for Allah who fed me this and provided it for me without any might or power on my part.",
    translation_hi: "सारी प्रशंसा अल्लाह की है जिसने यह भोजन मुझे खिलाया और बिना मेरे प्रयास के मुझे प्रदान किया।",
    reference: "Tirmidhī",
  },
  // Daily
  {
    id: "d1",
    title: "Entering the home",
    category: "daily",
    arabic: "بِسْمِ ٱللَّهِ وَلَجْنَا، وَبِسْمِ ٱللَّهِ خَرَجْنَا، وَعَلَىٰ رَبِّنَا تَوَكَّلْنَا",
    transliteration: "Bismillāhi walajnā, wa-bismillāhi kharajnā, wa-ʿalā rabbinā tawakkalnā.",
    translation: "In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.",
    translation_hi: "अल्लाह के नाम से हम प्रवेश करते हैं, अल्लाह के नाम से निकलते हैं, और अपने रब पर भरोसा करते हैं।",
    reference: "Abū Dāwūd",
  },
];

export function pickDuaTranslation(d: Dua, lang: "en" | "hi"): string {
  return lang === "hi" && d.translation_hi ? d.translation_hi : d.translation;
}
export function pickDuaExplanation(d: Dua, lang: "en" | "hi"): string | undefined {
  return lang === "hi" && d.explanation_hi ? d.explanation_hi : d.explanation;
}

// ---------- Dhikr ----------

export type DhikrCategory = "core" | "morning" | "evening" | "stress" | "gratitude" | "salawat";

export interface DhikrPreset {
  id: string;
  arabic: string;
  translit: string;
  translation: string;
  translation_hi?: string;
  category: DhikrCategory;
  target: number;
  benefit?: string;
}

export const DHIKR_CATEGORIES: { id: DhikrCategory; label: string }[] = [
  { id: "core", label: "Core" },
  { id: "morning", label: "Morning" },
  { id: "evening", label: "Evening" },
  { id: "stress", label: "Stress" },
  { id: "gratitude", label: "Gratitude" },
  { id: "salawat", label: "Ṣalawāt" },
];

export const DHIKR_PRESETS: DhikrPreset[] = [
  { id: "subhanallah", arabic: "سُبْحَانَ ٱللَّه", translit: "SubḥānAllāh",
    translation: "Glory be to Allah", translation_hi: "अल्लाह की पवित्रता",
    target: 33, category: "core" },
  { id: "alhamdulillah", arabic: "ٱلْحَمْدُ لِلَّه", translit: "Alḥamdulillāh",
    translation: "All praise is for Allah", translation_hi: "सारी प्रशंसा अल्लाह के लिए",
    target: 33, category: "gratitude" },
  { id: "allahu-akbar", arabic: "ٱللَّهُ أَكْبَر", translit: "Allāhu Akbar",
    translation: "Allah is the greatest", translation_hi: "अल्लाह सबसे महान है",
    target: 34, category: "core" },
  { id: "la-ilaha", arabic: "لَا إِلَٰهَ إِلَّا ٱللَّه", translit: "Lā ilāha illā Allāh",
    translation: "There is no god but Allah", translation_hi: "अल्लाह के सिवा कोई पूज्य नहीं",
    target: 100, category: "core" },
  { id: "istighfar", arabic: "أَسْتَغْفِرُ ٱللَّه", translit: "Astaghfirullāh",
    translation: "I seek Allah's forgiveness", translation_hi: "मैं अल्लाह से माफ़ी मांगता हूँ",
    target: 100, category: "stress",
    benefit: "Polishes the heart; opens sustenance and ease." },
  { id: "salawat", arabic: "ٱللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّد", translit: "Allāhumma ṣalli ʿalā Muḥammad",
    translation: "Send blessings upon Muḥammad ﷺ", translation_hi: "ऐ अल्लाह! मुहम्मद ﷺ पर रहमत भेज",
    target: 100, category: "salawat" },
  { id: "hawqala", arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّه", translit: "Lā ḥawla wa-lā quwwata illā billāh",
    translation: "There is no power or might except with Allah",
    translation_hi: "अल्लाह के सिवा कोई शक्ति या ताक़त नहीं",
    target: 100, category: "stress",
    benefit: "A treasure from the treasures of Paradise." },
  { id: "tasbih-rabb", arabic: "سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ", translit: "SubḥānAllāhi wa-biḥamdih",
    translation: "Glory to Allah, and praise be to Him",
    translation_hi: "अल्लाह पवित्र है और उसी की प्रशंसा है",
    target: 100, category: "morning",
    benefit: "Said 100× a day; sins fall away like leaves." },
  { id: "hasbiyallah", arabic: "حَسْبِيَ ٱللَّهُ لَا إِلَٰهَ إِلَّا هُوَ", translit: "Ḥasbiyallāhu lā ilāha illā huwa",
    translation: "Allah is sufficient for me; there is no god but He",
    translation_hi: "मेरे लिए अल्लाह काफ़ी है, उसके सिवा कोई पूज्य नहीं",
    target: 7, category: "evening",
    benefit: "Said 7× morning and evening — Allah suffices in all worries." },
];

export function pickDhikrTranslation(d: DhikrPreset, lang: "en" | "hi") {
  return lang === "hi" && d.translation_hi ? d.translation_hi : d.translation;
}
