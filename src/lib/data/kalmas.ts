// Six Kalmas — foundational Islamic declarations.

export interface KalmaLesson {
  slug: string;
  number: number;
  name: string;
  nameArabic: string;
  arabic: string;
  transliteration: string;
  translation: string;
  translation_hi: string;
  meaningBreakdown: { phrase: string; meaning: string }[];
  importance: string;
  reflection: string;
  pronunciationGuide: string[];
  xpReward: number;
  estMinutes: number;
}

export const KALMAS: KalmaLesson[] = [
  {
    slug: "first-tayyibah", number: 1, name: "First Kalma — Ṭayyibah",
    nameArabic: "الكلمة الطيبة",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ",
    transliteration: "Lā ilāha illā Llāhu Muḥammadun Rasūlu Llāh.",
    translation: "There is no god except Allah; Muhammad is the Messenger of Allah.",
    translation_hi: "अल्लाह के सिवा कोई पूज्य नहीं; मुहम्मद ﷺ अल्लाह के रसूल हैं।",
    meaningBreakdown: [
      { phrase: "Lā ilāha illā Llāh", meaning: "Total negation of every false object of worship, then affirmation of Allah alone." },
      { phrase: "Muḥammadun Rasūlu Llāh", meaning: "The acceptance of Prophet Muhammad ﷺ as the final messenger and the way to know Allah." },
    ],
    importance: "The foundation of Islam. Whoever utters it with sincerity at any point in life enters into the fold of faith.",
    reflection: "This is the door. Every other act of worship begins here.",
    pronunciationGuide: [
      "Lā — long, flowing 'aa' sound",
      "ilāha — 'i-laa-ha', soft 'h' at the end",
      "illā Llāh — 'il-laa Allah', the L's connect",
      "Muḥammadun — 'mu-ham-ma-dun', heavy 'ḥ' from the throat",
      "Rasūlu Llāh — 'ra-soo-lu-llah'",
    ],
    xpReward: 30, estMinutes: 3,
  },
  {
    slug: "second-shahadah", number: 2, name: "Second Kalma — Shahādah",
    nameArabic: "كلمة الشهادة",
    arabic: "أَشْهَدُ أَنْ لَّا إِلَٰهَ إِلَّا ٱللَّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    transliteration: "Ashhadu an lā ilāha illā Llāhu wa-ashhadu anna Muḥammadan ʿabduhū wa-Rasūluh.",
    translation: "I bear witness that there is no god except Allah, and I bear witness that Muhammad is His servant and messenger.",
    translation_hi: "मैं गवाही देता हूँ कि अल्लाह के सिवा कोई पूज्य नहीं, और मैं गवाही देता हूँ कि मुहम्मद ﷺ उसके बंदे और रसूल हैं।",
    meaningBreakdown: [
      { phrase: "Ashhadu", meaning: "I testify — not just knowing, but bearing witness with the tongue and heart." },
      { phrase: "ʿabduhū wa-Rasūluh", meaning: "His servant AND messenger — never exalted beyond his human station, never reduced below his prophetic rank." },
    ],
    importance: "The formal testimony of faith. This is what one recites to enter Islam, and what is whispered to the dying.",
    reflection: "Bearing witness means living as though Allah is watching — because He is.",
    pronunciationGuide: [
      "Ashhadu — 'ash-ha-du', a clear 'sh' then 'h'",
      "an lā — 'al-laa', the 'n' assimilates",
      "ʿabduhū — 'ab-du-hu', with the 'ayn' from deep in the throat",
    ],
    xpReward: 30, estMinutes: 3,
  },
  {
    slug: "third-tamjeed", number: 3, name: "Third Kalma — Tamjīd",
    nameArabic: "كلمة التمجيد",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِىِّ ٱلْعَظِيمِ",
    transliteration: "Subḥāna Llāhi wa-l-ḥamdu li-Llāhi wa-lā ilāha illā Llāhu wa-Llāhu akbaru wa-lā ḥawla wa-lā quwwata illā bi-Llāhi l-ʿaliyyi l-ʿaẓīm.",
    translation: "Glory be to Allah, and all praise is for Allah, and there is no god except Allah, and Allah is the Greatest. There is no power and no strength except with Allah, the Most High, the Most Great.",
    translation_hi: "अल्लाह पाक है, और सब प्रशंसा अल्लाह के लिए है, और अल्लाह के सिवा कोई पूज्य नहीं, और अल्लाह सबसे बड़ा है। कोई शक्ति और सामर्थ्य नहीं सिवाय अल्लाह के, जो अति उच्च और महान है।",
    meaningBreakdown: [
      { phrase: "Subḥāna Llāh", meaning: "Allah is free from every imperfection." },
      { phrase: "Al-ḥamdu li-Llāh", meaning: "All forms of perfect praise belong to Him." },
      { phrase: "Lā ḥawla wa-lā quwwata illā bi-Llāh", meaning: "No movement away from sin nor strength toward good — except through Allah." },
    ],
    importance: "Glorification of Allah — the dhikr the Prophet ﷺ called 'the treasures of Paradise'.",
    reflection: "These short words plant trees in Jannah. How many can I plant today?",
    pronunciationGuide: [
      "Subḥāna — 'sub-haa-na', heavy 'ḥ'",
      "Allāhu akbar — 'al-laa-hu ak-bar', not 'akbarrr'",
      "ḥawla — 'haw-la', the 'ḥ' is from the chest",
    ],
    xpReward: 30, estMinutes: 4,
  },
  {
    slug: "fourth-tawheed", number: 4, name: "Fourth Kalma — Tawḥīd",
    nameArabic: "كلمة التوحيد",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ يُحْيِى وَيُمِيتُ وَهُوَ حَىٌّ لَّا يَمُوتُ أَبَدًا أَبَدًا ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ بِيَدِهِ ٱلْخَيْرُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ",
    transliteration: "Lā ilāha illā Llāhu waḥdahū lā sharīka lah. Lahu l-mulku wa-lahu l-ḥamd. Yuḥyī wa-yumīt. Wa-huwa ḥayyun lā yamūtu abadan abadā. Dhū l-jalāli wa-l-ikrām. Bi-yadihi l-khayr. Wa-huwa ʿalā kulli shay'in qadīr.",
    translation: "There is no god but Allah, alone, without partner. To Him belongs the dominion and to Him belongs all praise. He gives life and causes death. He is the Ever-Living, who never dies. Possessor of majesty and honor. In His hand is all good, and He is over all things capable.",
    translation_hi: "अल्लाह के सिवा कोई पूज्य नहीं, वह अकेला है, उसका कोई साझी नहीं। उसी की बादशाही है और उसी की प्रशंसा है। वह जिलाता है और मारता है। वह जीवित है, कभी नहीं मरेगा। वह जलाल और इकराम वाला है। उसके हाथ में भलाई है, और वह हर चीज़ पर सक्षम है।",
    meaningBreakdown: [
      { phrase: "Waḥdahū lā sharīka lah", meaning: "Alone — no partner in His essence, attributes, or worship." },
      { phrase: "Yuḥyī wa-yumīt", meaning: "The giver of life and the taker of life — no soul lives or dies outside His decree." },
      { phrase: "Bi-yadihi l-khayr", meaning: "All good is in His hand — what He withholds is also for our good." },
    ],
    importance: "A complete declaration of Allah's oneness, sovereignty, and power. The Prophet ﷺ called it among the most beloved dhikr.",
    reflection: "When I say this, I am realigning my entire worldview around the One who never dies.",
    pronunciationGuide: [
      "Waḥdahū — 'wah-da-hu', light pause after",
      "abadan abadā — 'a-ba-dan a-ba-daa', second one is longer",
      "Dhū l-jalāl — 'thoo-l-ja-laal', with 'dh' as in 'this'",
    ],
    xpReward: 35, estMinutes: 5,
  },
  {
    slug: "fifth-astaghfar", number: 5, name: "Fifth Kalma — Istighfār",
    nameArabic: "كلمة الاستغفار",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ رَبِّى مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ مِنَ ٱلذَّنْبِ ٱلَّذِى أَعْلَمُ وَمِنَ ٱلذَّنْبِ ٱلَّذِى لَا أَعْلَمُ إِنَّكَ أَنْتَ عَلَّامُ ٱلْغُيُوبِ وَسَتَّارُ ٱلْعُيُوبِ وَغَفَّارُ ٱلذُّنُوبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِىِّ ٱلْعَظِيمِ",
    transliteration: "Astaghfiru Llāha rabbī min kulli dhanbin adhnabtuhū ʿamadan aw khaṭa'an sirran aw ʿalāniyatan, wa-atūbu ilayhi mina dh-dhanbi lladhī aʿlamu wa-mina dh-dhanbi lladhī lā aʿlamu, innaka anta ʿallāmu l-ghuyūbi wa-sattāru l-ʿuyūbi wa-ghaffāru dh-dhunūbi wa-lā ḥawla wa-lā quwwata illā bi-Llāhi l-ʿaliyyi l-ʿaẓīm.",
    translation: "I seek forgiveness from Allah, my Lord, for every sin I committed knowingly or unknowingly, secretly or openly, and I repent to Him for the sins I know and the sins I do not know. Indeed, You are the Knower of all hidden things, the Concealer of faults, and the Forgiver of sins. There is no power and no strength except with Allah, the Most High, the Most Great.",
    translation_hi: "मैं अल्लाह से, अपने रब से, हर उस गुनाह की माफ़ी माँगता हूँ जो मैंने जानबूझकर या भूलकर, छिपकर या खुले में किया, और मैं उसकी ओर तौबा करता हूँ उन गुनाहों से जो मैं जानता हूँ और जो नहीं जानता। बेशक तू ही गुप्त बातों का जानने वाला, ऐबों को छिपाने वाला, और गुनाहों को माफ़ करने वाला है।",
    meaningBreakdown: [
      { phrase: "ʿamadan aw khaṭa'an", meaning: "Intentional or accidental — both need to be brought before Allah." },
      { phrase: "Sirran aw ʿalāniyah", meaning: "In secret or in public — He sees both equally." },
      { phrase: "Sattāru l-ʿuyūb", meaning: "He covers our flaws — even from us." },
    ],
    importance: "A comprehensive tawbah covering every kind of sin. Recite when conscience stirs.",
    reflection: "Even the sins I don't remember, He remembers. His mercy is wider than my memory.",
    pronunciationGuide: [
      "Astaghfiru Llāh — 'as-tagh-fi-ru llaah'",
      "ʿamadan — 'a-ma-dan', with the 'ayn' sound",
      "sattāru — emphasize the 't', double letter",
    ],
    xpReward: 35, estMinutes: 5,
  },
  {
    slug: "sixth-radde-kufr", number: 6, name: "Sixth Kalma — Radd al-Kufr",
    nameArabic: "كلمة رد الكفر",
    arabic: "اَللَّٰهُمَّ إِنِّى أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ ٱلْكُفْرِ وَٱلشِّرْكِ وَٱلْكِذْبِ وَٱلْغِيبَةِ وَٱلْبِدْعَةِ وَٱلنَّمِيمَةِ وَٱلْفَوَاحِشِ وَٱلْبُهْتَانِ وَٱلْمَعَاصِى كُلِّهَا وَأَسْلَمْتُ وَأَقُولُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ",
    transliteration: "Allāhumma innī aʿūdhu bika min an ushrika bika shay'an wa-anā aʿlamu bih, wa-astaghfiruka li-mā lā aʿlamu bih, tubtu ʿanhu wa-tabarra'tu mina l-kufri wa-sh-shirki wa-l-kidhbi wa-l-ghībati wa-l-bidʿati wa-n-namīmati wa-l-fawāḥishi wa-l-buhtāni wa-l-maʿāṣī kullihā, wa-aslamtu wa-aqūlu lā ilāha illā Llāhu Muḥammadun Rasūlu Llāh.",
    translation: "O Allah, I seek refuge in You from knowingly associating any partner with You, and I seek Your forgiveness for what I do not know. I repent from it and disown disbelief, polytheism, lying, backbiting, innovation, slander, indecency, false accusation, and all sins. I submit, and I declare: there is no god except Allah; Muhammad is His messenger.",
    translation_hi: "ऐ अल्लाह, मैं तेरी पनाह माँगता हूँ इससे कि जान-बूझकर तेरे साथ किसी को शरीक करूँ, और जो मैं नहीं जानता उसके लिए तुझसे माफ़ी माँगता हूँ। मैं उससे तौबा करता हूँ और कुफ़्र, शिर्क, झूठ, ग़ीबत, बिदअत, चुग़लखोरी, बेहयाई, झूठे इलज़ाम और सारे गुनाहों से बरी होता हूँ। मैं सर झुकाता हूँ और कहता हूँ: अल्लाह के सिवा कोई पूज्य नहीं; मुहम्मद ﷺ अल्लाह के रसूल हैं।",
    meaningBreakdown: [
      { phrase: "Aʿūdhu bika", meaning: "Seeking shelter in Allah from the worst of dangers — shirk." },
      { phrase: "Tabarra'tu", meaning: "I publicly disown — not just avoid, but renounce." },
    ],
    importance: "A renewal of faith — disowning every contradiction to tawḥīd. Recite when faith feels shaken or after exposure to harmful ideas.",
    reflection: "Some chains are easier to break with a single, clear declaration. This is that declaration.",
    pronunciationGuide: [
      "Allāhumma — 'al-laa-hum-ma'",
      "Ushrika — 'ush-ri-ka', soft 'sh'",
      "Tabarra'tu — 'ta-bar-ra-tu', with a glottal stop after 'rra'",
    ],
    xpReward: 40, estMinutes: 6,
  },
];

export function getKalma(slug: string): KalmaLesson | undefined {
  return KALMAS.find((k) => k.slug === slug);
}
