// Curated Surah learning content — ordered from shortest to longest.
// Translations paraphrased for educational use. Reuses Mishary Alafasy audio.

export type SurahDifficulty = "beginner" | "intermediate" | "advanced";

export interface WordByWord {
  arabic: string;
  translit: string;
  meaning: string;
}

export interface SurahAyah {
  number: number;
  arabic: string;
  transliteration: string;
  translation: string;
  translation_hi?: string;
  wordByWord?: WordByWord[];
}

export interface SurahLesson {
  slug: string;
  number: number; // mushaf surah number
  name: string;
  arabic: string;
  meaning: string;
  ayahCount: number;
  revealedIn: "Makkah" | "Madinah";
  difficulty: SurahDifficulty;
  xpReward: number;
  estMinutes: number;
  description: string;
  context: string; // context of revelation
  tafsirSummary: string;
  reflection: string;
  benefits: string[];
  memorizationTips: string[];
  ayahs: SurahAyah[];
}

export function surahAudio(num: number) {
  return `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${num}.mp3`;
}

export const SURAH_LESSONS: SurahLesson[] = [
  {
    slug: "al-asr", number: 103, name: "Al-ʿAsr", arabic: "العصر",
    meaning: "The Declining Day", ayahCount: 3, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 40, estMinutes: 4,
    description: "Imam Shafi'i said: if people reflected on this Surah, it would suffice them.",
    context: "Revealed in Makkah, addressing the universal human condition — time is passing, and only a few are saved.",
    tafsirSummary: "Allah swears by time itself: humanity is in loss, except those with four qualities — faith, righteous deeds, mutual counsel in truth, and mutual counsel in patience.",
    reflection: "Every breath is a coin from a vanishing wealth. What am I spending mine on?",
    benefits: ["A complete blueprint for a successful life in 3 verses.", "Companions would not part without reciting it to each other."],
    memorizationTips: ["Memorize one ayah per day.", "Recite after every Fajr for a week.", "Connect each ayah to the next — they describe a chain: belief → action → community → endurance."],
    ayahs: [
      { number: 1, arabic: "وَٱلْعَصْرِ", transliteration: "Wal-ʿaṣr.",
        translation: "By time —", translation_hi: "समय की क़सम —" },
      { number: 2, arabic: "إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ", transliteration: "Inna l-insāna la-fī khusr.",
        translation: "Indeed, mankind is in loss,", translation_hi: "निस्संदेह मनुष्य घाटे में है," },
      { number: 3, arabic: "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ",
        transliteration: "Illā lladhīna āmanū wa-ʿamilū ṣ-ṣāliḥāti wa-tawāṣaw bi-l-ḥaqqi wa-tawāṣaw bi-ṣ-ṣabr.",
        translation: "except those who believe, do righteous deeds, advise one another to truth, and advise one another to patience.",
        translation_hi: "सिवाय उनके जो ईमान लाए, अच्छे कर्म किए, एक-दूसरे को सत्य की वसीयत की और एक-दूसरे को सब्र की वसीयत की।" },
    ],
  },
  {
    slug: "al-kawthar", number: 108, name: "Al-Kawthar", arabic: "الكوثر",
    meaning: "Abundance", ayahCount: 3, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 40, estMinutes: 3,
    description: "The shortest Surah of the Qur'an — a gift of comfort to the Prophet ﷺ.",
    context: "Revealed when the Prophet ﷺ was mocked for losing his sons. Allah responded with a promise of abundance — al-Kawthar — a river in Paradise.",
    tafsirSummary: "Allah gives the Prophet ﷺ al-Kawthar (abundant good, including a river in Jannah). In return: pray and sacrifice for Him alone. The one who mocks you is the one truly cut off.",
    reflection: "When the world takes something from you, Allah's gift is greater than what was lost.",
    benefits: ["A reminder that loss in dunya can be replaced by infinite gain.", "The 'Kawthar' river will quench the thirst of believers on Judgment Day."],
    memorizationTips: ["So short you can memorize in one sitting.", "Pair with Surah Al-Maʿun — they were revealed close together."],
    ayahs: [
      { number: 1, arabic: "إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ", transliteration: "Innā aʿṭaynāka l-kawthar.",
        translation: "Indeed, We have given you abundance.", translation_hi: "निस्संदेह हमने आपको कौसर दिया।" },
      { number: 2, arabic: "فَصَلِّ لِرَبِّكَ وَٱنْحَرْ", transliteration: "Fa-ṣalli li-rabbika wa-nḥar.",
        translation: "So pray to your Lord and sacrifice.", translation_hi: "तो अपने रब के लिए नमाज़ पढ़ो और क़ुर्बानी करो।" },
      { number: 3, arabic: "إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ", transliteration: "Inna shāni'aka huwa l-abtar.",
        translation: "Indeed, your enemy — he is the one cut off.", translation_hi: "निस्संदेह आपका दुश्मन ही जड़कटा है।" },
    ],
  },
  {
    slug: "al-ikhlas", number: 112, name: "Al-Ikhlāṣ", arabic: "الإخلاص",
    meaning: "Sincerity", ayahCount: 4, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 40, estMinutes: 4,
    description: "Equal in reward to a third of the Qur'an — the purest declaration of tawḥīd.",
    context: "Revealed when the people asked the Prophet ﷺ: 'Describe your Lord to us.' This Surah was the answer.",
    tafsirSummary: "Allah is One, Self-Sufficient (al-Ṣamad — to whom all turn in need), He does not beget nor is begotten, and nothing in creation is like Him.",
    reflection: "The clearer my understanding of who Allah is, the clearer everything else becomes.",
    benefits: ["Reciting 3x = reward of reciting the whole Qur'an.", "Whoever loves this Surah, Allah loves them (Bukhari)."],
    memorizationTips: ["Most Muslims memorize this first.", "Recite 3x morning and evening as part of the daily adhkār."],
    ayahs: [
      { number: 1, arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", transliteration: "Qul huwa Llāhu aḥad.",
        translation: "Say: He is Allah, the One.", translation_hi: "कह दो: वह अल्लाह एक है।" },
      { number: 2, arabic: "ٱللَّهُ ٱلصَّمَدُ", transliteration: "Allāhu ṣ-ṣamad.",
        translation: "Allah, the Eternal Refuge.", translation_hi: "अल्लाह सर्वथा निरपेक्ष है।" },
      { number: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", transliteration: "Lam yalid wa-lam yūlad.",
        translation: "He neither begets nor is born.", translation_hi: "न उसने किसी को जना और न वह जना गया।" },
      { number: 4, arabic: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", transliteration: "Wa-lam yakun lahū kufuwan aḥad.",
        translation: "And there is none comparable to Him.", translation_hi: "और उसके बराबर कोई नहीं।" },
    ],
  },
  {
    slug: "al-falaq", number: 113, name: "Al-Falaq", arabic: "الفلق",
    meaning: "The Daybreak", ayahCount: 5, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 45, estMinutes: 4,
    description: "One of the two Muʿawwidhatān — Surahs of refuge. Recited every morning and evening.",
    context: "Revealed alongside An-Nās as protection from external evils — darkness, magic, envy.",
    tafsirSummary: "Seek refuge in the Lord of the daybreak from: the evil of what He created, the evil of darkness when it gathers, the evil of those who blow on knots (magic), and the evil of the envier when he envies.",
    reflection: "I am small, but my Lord — the One who splits the dawn — is enough.",
    benefits: ["Protection from evil eye, magic, and harm.", "Recite 3x morning and evening with Al-Ikhlāṣ and An-Nās."],
    memorizationTips: ["Memorize together with An-Nās — they are a pair.", "Notice the progression: external harm → hidden harm → spiritual harm."],
    ayahs: [
      { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", transliteration: "Qul aʿūdhu bi-rabbi l-falaq.",
        translation: "Say: I seek refuge in the Lord of the daybreak,", translation_hi: "कह दो: मैं प्रभात के रब की शरण लेता हूँ," },
      { number: 2, arabic: "مِن شَرِّ مَا خَلَقَ", transliteration: "Min sharri mā khalaq.",
        translation: "from the evil of what He created,", translation_hi: "उसकी रचनाओं के बुरे प्रभाव से," },
      { number: 3, arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", transliteration: "Wa-min sharri ghāsiqin idhā waqab.",
        translation: "from the evil of darkness when it settles,", translation_hi: "और रात के अंधेरे की बुराई से जब वह छा जाए," },
      { number: 4, arabic: "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", transliteration: "Wa-min sharri n-naffāthāti fī l-ʿuqad.",
        translation: "from the evil of those who blow on knots,", translation_hi: "और गिरहों में फूँकने वालियों की बुराई से," },
      { number: 5, arabic: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", transliteration: "Wa-min sharri ḥāsidin idhā ḥasad.",
        translation: "and from the evil of the envier when he envies.", translation_hi: "और हसद करने वाले की बुराई से जब वह हसद करे।" },
    ],
  },
  {
    slug: "an-nas", number: 114, name: "An-Nās", arabic: "الناس",
    meaning: "Mankind", ayahCount: 6, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 45, estMinutes: 4,
    description: "The final Surah — refuge from the whispers within the heart.",
    context: "The closing seal of the Qur'an — seeking protection from internal evil after seeking it from external evil in Al-Falaq.",
    tafsirSummary: "Seek refuge in three: the Lord of mankind, the King of mankind, the God of mankind — from the whispering of the retreating whisperer (Shayṭān), who whispers in the chests of people, from jinn and humans alike.",
    reflection: "The greatest battles are silent — fought inside the chest.",
    benefits: ["Protection from waswasah (whispers and doubts).", "A daily reset for the heart."],
    memorizationTips: ["Notice the three names of Allah — Rabb, Malik, Ilāh — each closer than the last.", "Recite when overwhelmed by intrusive thoughts."],
    ayahs: [
      { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", transliteration: "Qul aʿūdhu bi-rabbi n-nās.",
        translation: "Say: I seek refuge in the Lord of mankind,", translation_hi: "कह दो: मैं मनुष्यों के रब की शरण लेता हूँ," },
      { number: 2, arabic: "مَلِكِ ٱلنَّاسِ", transliteration: "Maliki n-nās.",
        translation: "the King of mankind,", translation_hi: "मनुष्यों के बादशाह की," },
      { number: 3, arabic: "إِلَٰهِ ٱلنَّاسِ", transliteration: "Ilāhi n-nās.",
        translation: "the God of mankind,", translation_hi: "मनुष्यों के पूज्य की," },
      { number: 4, arabic: "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", transliteration: "Min sharri l-waswāsi l-khannās.",
        translation: "from the evil of the retreating whisperer,", translation_hi: "वसवसा डालने वाले की बुराई से जो पीछे हट जाता है," },
      { number: 5, arabic: "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", transliteration: "Alladhī yuwaswisu fī ṣudūri n-nās.",
        translation: "who whispers in the chests of mankind —", translation_hi: "जो मनुष्यों के सीनों में वसवसा डालता है —" },
      { number: 6, arabic: "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ", transliteration: "Mina l-jinnati wa-n-nās.",
        translation: "from among the jinn and mankind.", translation_hi: "जिन्नों और मनुष्यों में से।" },
    ],
  },
  {
    slug: "al-fil", number: 105, name: "Al-Fīl", arabic: "الفيل",
    meaning: "The Elephant", ayahCount: 5, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 45, estMinutes: 5,
    description: "The famous story of how Allah defended the Kaʿbah from an army of elephants.",
    context: "Revealed about an event in the year the Prophet ﷺ was born — when Abraha came with elephants to destroy the Kaʿbah and was destroyed instead.",
    tafsirSummary: "Allah asks: have you not seen what your Lord did with the Companions of the Elephant? He made their plot go astray and sent birds carrying stones of baked clay, leaving them like devoured straw.",
    reflection: "What Allah protects, no army can touch. What He releases, no shield can save.",
    benefits: ["A reminder of Allah's protection of His sacred places.", "Comfort for the oppressed — the small bird humbled the great elephant."],
    memorizationTips: ["Picture the scene as you recite.", "Pair with Surah Quraysh — they were one Surah in some recitations."],
    ayahs: [
      { number: 1, arabic: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ ٱلْفِيلِ", transliteration: "Alam tara kayfa faʿala rabbuka bi-aṣḥābi l-fīl.",
        translation: "Have you not seen how your Lord dealt with the People of the Elephant?",
        translation_hi: "क्या आपने नहीं देखा आपके रब ने हाथी वालों के साथ क्या किया?" },
      { number: 2, arabic: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍ", transliteration: "Alam yajʿal kaydahum fī taḍlīl.",
        translation: "Did He not make their plot go astray?", translation_hi: "क्या उसने उनकी चाल को नाकाम नहीं कर दिया?" },
      { number: 3, arabic: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", transliteration: "Wa-arsala ʿalayhim ṭayran abābīl.",
        translation: "And sent against them flocks of birds,", translation_hi: "और उन पर झुंड के झुंड पक्षी भेजे," },
      { number: 4, arabic: "تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ", transliteration: "Tarmīhim bi-ḥijāratin min sijjīl.",
        translation: "striking them with stones of baked clay,", translation_hi: "जो उन पर पकी हुई मिट्टी के पत्थर फेंकते थे," },
      { number: 5, arabic: "فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ", transliteration: "Fa-jaʿalahum ka-ʿaṣfin ma'kūl.",
        translation: "making them like chewed-up straw.", translation_hi: "तो उन्हें खाई हुई भूसी की तरह कर दिया।" },
    ],
  },
  {
    slug: "quraysh", number: 106, name: "Quraysh", arabic: "قريش",
    meaning: "Quraysh", ayahCount: 4, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 40, estMinutes: 3,
    description: "A reminder to the tribe of Quraysh — gratitude for safety and provision.",
    context: "Revealed after Surah Al-Fīl, reminding Quraysh that the protection they enjoyed for their trade caravans was a gift from the Lord of the Kaʿbah.",
    tafsirSummary: "For the bonding of Quraysh — their caravans of winter and summer — let them worship the Lord of this House who fed them against hunger and made them safe from fear.",
    reflection: "Food and safety — two of the greatest blessings. Have I thanked Him today?",
    benefits: ["Increases awareness of daily blessings.", "Reminds us that prosperity has a Source."],
    memorizationTips: ["Recite when sitting down to eat or feeling safe at home.", "Connect each blessing to a daily duʿā."],
    ayahs: [
      { number: 1, arabic: "لِإِيلَٰفِ قُرَيْشٍ", transliteration: "Li-īlāfi Quraysh.",
        translation: "For the bonding of the Quraysh —", translation_hi: "क़ुरैश के परिचय के लिए —" },
      { number: 2, arabic: "إِۦلَٰفِهِمْ رِحْلَةَ ٱلشِّتَآءِ وَٱلصَّيْفِ", transliteration: "Īlāfihim riḥlata sh-shitā'i wa-ṣ-ṣayf.",
        translation: "their bonding in the journey of winter and summer —",
        translation_hi: "उनके सर्दी और गर्मी की यात्रा के परिचय के लिए —" },
      { number: 3, arabic: "فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ", transliteration: "Fa-l-yaʿbudū rabba hādhā l-bayt.",
        translation: "so let them worship the Lord of this House,", translation_hi: "तो उन्हें इस घर के रब की इबादत करनी चाहिए," },
      { number: 4, arabic: "ٱلَّذِىٓ أَطْعَمَهُم مِّن جُوعٍ وَءَامَنَهُم مِّنْ خَوْفٍۭ", transliteration: "Alladhī aṭʿamahum min jūʿin wa-āmanahum min khawf.",
        translation: "who fed them against hunger and made them safe from fear.",
        translation_hi: "जिसने उन्हें भूख में खिलाया और भय से उन्हें सुरक्षित किया।" },
    ],
  },
  {
    slug: "al-maun", number: 107, name: "Al-Māʿūn", arabic: "الماعون",
    meaning: "Small Kindnesses", ayahCount: 7, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 45, estMinutes: 5,
    description: "A devastating warning against empty religion — prayer without compassion.",
    context: "Exposes the hypocrites who pray for show while neglecting the orphan and refusing small acts of kindness.",
    tafsirSummary: "Have you seen the one who denies the Judgment? He repels the orphan and does not urge feeding the poor. Woe to those who pray — but are heedless of their prayer, who pray to be seen, and refuse even small kindnesses.",
    reflection: "True faith always shows up in how I treat the weakest person in the room.",
    benefits: ["A check against hypocrisy.", "Reminds us that worship without compassion is hollow."],
    memorizationTips: ["Recite when you feel your worship becoming routine.", "Connect each ayah to a real act in your day."],
    ayahs: [
      { number: 1, arabic: "أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ", transliteration: "Ara'ayta lladhī yukadhdhibu bi-d-dīn.",
        translation: "Have you seen the one who denies the Recompense?",
        translation_hi: "क्या आपने उसे देखा जो बदले के दिन को झुठलाता है?" },
      { number: 2, arabic: "فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ", transliteration: "Fa-dhālika lladhī yaduʿʿu l-yatīm.",
        translation: "That is the one who drives away the orphan,", translation_hi: "तो यह वही है जो अनाथ को धक्के देता है," },
      { number: 3, arabic: "وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ", transliteration: "Wa-lā yaḥuḍḍu ʿalā ṭaʿāmi l-miskīn.",
        translation: "and does not encourage the feeding of the poor.",
        translation_hi: "और मिस्कीन को खाना खिलाने पर नहीं उभारता।" },
      { number: 4, arabic: "فَوَيْلٌ لِّلْمُصَلِّينَ", transliteration: "Fa-waylun li-l-muṣallīn.",
        translation: "So woe to those who pray —", translation_hi: "तो उन नमाज़ियों के लिए विनाश है —" },
      { number: 5, arabic: "ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ", transliteration: "Alladhīna hum ʿan ṣalātihim sāhūn.",
        translation: "who are heedless of their prayer,", translation_hi: "जो अपनी नमाज़ से ग़ाफ़िल हैं," },
      { number: 6, arabic: "ٱلَّذِينَ هُمْ يُرَآءُونَ", transliteration: "Alladhīna hum yurā'ūn.",
        translation: "who pray to be seen,", translation_hi: "जो दिखावा करते हैं," },
      { number: 7, arabic: "وَيَمْنَعُونَ ٱلْمَاعُونَ", transliteration: "Wa-yamnaʿūna l-māʿūn.",
        translation: "and refuse even small kindnesses.", translation_hi: "और छोटी-छोटी मदद की चीज़ें रोकते हैं।" },
    ],
  },
  {
    slug: "al-kafirun", number: 109, name: "Al-Kāfirūn", arabic: "الكافرون",
    meaning: "The Disbelievers", ayahCount: 6, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 45, estMinutes: 4,
    description: "A clear declaration of religious distinction with respect — no compromise on tawḥīd.",
    context: "Revealed when the leaders of Quraysh proposed that the Prophet ﷺ worship their gods for a year and they would worship his for a year.",
    tafsirSummary: "Say: O disbelievers, I do not worship what you worship, nor do you worship what I worship. And I will not worship what you worship, nor will you worship what I worship. For you is your religion, and for me is mine.",
    reflection: "I can be kind to those who differ without erasing what I believe.",
    benefits: ["Equal in reward to a quarter of the Qur'an (Tirmidhi).", "Recite before sleeping — frees from shirk."],
    memorizationTips: ["The repetition is intentional — recite slowly, feel each clear line.", "A perfect Surah for understanding 'no compulsion in religion'."],
    ayahs: [
      { number: 1, arabic: "قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ", transliteration: "Qul yā ayyuhā l-kāfirūn.",
        translation: "Say: O disbelievers,", translation_hi: "कह दो: ऐ इनकार करने वालो," },
      { number: 2, arabic: "لَآ أَعْبُدُ مَا تَعْبُدُونَ", transliteration: "Lā aʿbudu mā taʿbudūn.",
        translation: "I do not worship what you worship,", translation_hi: "मैं उसकी इबादत नहीं करता जिसकी तुम इबादत करते हो," },
      { number: 3, arabic: "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ", transliteration: "Wa-lā antum ʿābidūna mā aʿbud.",
        translation: "nor are you worshippers of what I worship.",
        translation_hi: "और न तुम उसकी इबादत करने वाले हो जिसकी मैं इबादत करता हूँ।" },
      { number: 4, arabic: "وَلَآ أَنَا۠ عَابِدٌ مَّا عَبَدتُّمْ", transliteration: "Wa-lā anā ʿābidun mā ʿabadtum.",
        translation: "And I will not be a worshipper of what you worship,",
        translation_hi: "और मैं उसकी इबादत करने वाला नहीं जिसकी तुमने इबादत की।" },
      { number: 5, arabic: "وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ", transliteration: "Wa-lā antum ʿābidūna mā aʿbud.",
        translation: "Nor will you be worshippers of what I worship.",
        translation_hi: "और न तुम उसकी इबादत करने वाले हो जिसकी मैं इबादत करता हूँ।" },
      { number: 6, arabic: "لَكُمْ دِينُكُمْ وَلِىَ دِينِ", transliteration: "Lakum dīnukum wa-liya dīn.",
        translation: "For you is your religion, and for me is mine.", translation_hi: "तुम्हारे लिए तुम्हारा दीन और मेरे लिए मेरा दीन।" },
    ],
  },
  {
    slug: "an-nasr", number: 110, name: "An-Naṣr", arabic: "النصر",
    meaning: "Divine Help", ayahCount: 3, revealedIn: "Madinah",
    difficulty: "beginner", xpReward: 45, estMinutes: 4,
    description: "One of the last Surahs revealed — a gentle signal to the Prophet ﷺ that his mission was nearing completion.",
    context: "After the conquest of Makkah, people entered Islam in crowds. This Surah hinted at the Prophet's ﷺ approaching return to Allah.",
    tafsirSummary: "When the help of Allah comes, and the victory, and you see people entering Allah's religion in crowds — then glorify the praise of your Lord and seek His forgiveness. Indeed, He is ever the Acceptor of repentance.",
    reflection: "Success is not a destination — it is a call to even deeper humility before Allah.",
    benefits: ["Equal to a quarter of the Qur'an in some narrations.", "Teaches the manners of victory: gratitude, dhikr, istighfār."],
    memorizationTips: ["Recite after completing any task you struggled with.", "Notice: even at the peak of success, the command is istighfār."],
    ayahs: [
      { number: 1, arabic: "إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ", transliteration: "Idhā jā'a naṣru Llāhi wa-l-fatḥ.",
        translation: "When the help of Allah and the victory come,",
        translation_hi: "जब अल्लाह की मदद और जीत आ जाए," },
      { number: 2, arabic: "وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًا", transliteration: "Wa-ra'ayta n-nāsa yadkhulūna fī dīni Llāhi afwājā.",
        translation: "and you see people entering Allah's religion in crowds,",
        translation_hi: "और तुम लोगों को अल्लाह के दीन में गिरोह-दर-गिरोह दाख़िल होते देखो," },
      { number: 3, arabic: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَٱسْتَغْفِرْهُ ۚ إِنَّهُۥ كَانَ تَوَّابًۢا", transliteration: "Fa-sabbiḥ bi-ḥamdi rabbika wa-staghfirh. Innahū kāna tawwābā.",
        translation: "then glorify your Lord's praise and seek His forgiveness. Indeed, He is ever the Acceptor of repentance.",
        translation_hi: "तो अपने रब की हम्द के साथ उसकी तस्बीह करो और उससे माफ़ी माँगो। निश्चय ही वह बहुत तौबा क़बूल करने वाला है।" },
    ],
  },
  {
    slug: "al-fatihah", number: 1, name: "Al-Fātiḥah", arabic: "الفاتحة",
    meaning: "The Opening", ayahCount: 7, revealedIn: "Makkah",
    difficulty: "intermediate", xpReward: 60, estMinutes: 7,
    description: "The Mother of the Qur'an — recited in every unit of every prayer.",
    context: "The first Surah revealed in its complete form. It opens the Qur'an and opens every salah.",
    tafsirSummary: "A perfect prayer: praise to Allah, recognition of His mercy and sovereignty, declaration of pure worship and reliance, and a plea for guidance to the straight path.",
    reflection: "If I never said another duʿā in my life, this one would still ask for everything I need.",
    benefits: ["A direct conversation with Allah — He responds ayah by ayah (Muslim).", "A cure for the body and the heart."],
    memorizationTips: ["The first Surah every Muslim must memorize for salah.", "Reflect on its meaning every time you recite — never let it become automatic."],
    ayahs: [
      { number: 1, arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", transliteration: "Bismi Llāhi r-Raḥmāni r-Raḥīm.",
        translation: "In the name of Allah, the Most Compassionate, the Most Merciful.",
        translation_hi: "अल्लाह के नाम से, जो अत्यंत कृपाशील, अत्यंत दयावान है।" },
      { number: 2, arabic: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", transliteration: "Al-ḥamdu li-Llāhi rabbi l-ʿālamīn.",
        translation: "All praise is for Allah, Lord of the worlds,", translation_hi: "सब प्रशंसा अल्लाह के लिए है, जो सारे जहानों का रब है," },
      { number: 3, arabic: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", transliteration: "Ar-Raḥmāni r-Raḥīm.",
        translation: "the Most Compassionate, the Most Merciful,", translation_hi: "अत्यंत कृपाशील, अत्यंत दयावान," },
      { number: 4, arabic: "مَٰلِكِ يَوْمِ ٱلدِّينِ", transliteration: "Māliki yawmi d-dīn.",
        translation: "Master of the Day of Judgment.", translation_hi: "बदले के दिन का मालिक।" },
      { number: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn.",
        translation: "You alone we worship, and You alone we ask for help.",
        translation_hi: "हम तेरी ही इबादत करते हैं और तुझी से मदद माँगते हैं।" },
      { number: 6, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm.",
        translation: "Guide us to the straight path —", translation_hi: "हमें सीधा रास्ता दिखा —" },
      { number: 7, arabic: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", transliteration: "Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa-lā ḍ-ḍāllīn.",
        translation: "the path of those You have blessed — not of those who earned anger, nor of those who went astray.",
        translation_hi: "उनका रास्ता जिन पर तूने इनाम किया — न उनका जिन पर ग़ज़ब हुआ, और न भटके हुओं का।" },
    ],
  },
  {
    slug: "ash-sharh", number: 94, name: "Ash-Sharḥ", arabic: "الشرح",
    meaning: "The Relief", ayahCount: 8, revealedIn: "Makkah",
    difficulty: "beginner", xpReward: 50, estMinutes: 5,
    description: "A gentle Surah of comfort — ease follows hardship, twice.",
    context: "Revealed to comfort the Prophet ﷺ during the harshest period in Makkah.",
    tafsirSummary: "Did We not expand your chest for you, remove your burden, raise your remembrance? So indeed, with hardship comes ease — indeed, with hardship comes ease. So when you are free, work hard, and to your Lord, turn with longing.",
    reflection: "Allah mentions ease twice with one hardship. The way out is never as far as it feels.",
    benefits: ["Comfort during difficulty.", "A reminder that struggle is followed by relief — always."],
    memorizationTips: ["Memorize when you are going through hardship — the ayahs will live with you.", "Pair with Surah Ad-Duḥā which preceded it."],
    ayahs: [
      { number: 1, arabic: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", transliteration: "Alam nashraḥ laka ṣadrak.",
        translation: "Did We not expand for you your chest?", translation_hi: "क्या हमने आपका सीना नहीं खोल दिया?" },
      { number: 2, arabic: "وَوَضَعْنَا عَنكَ وِزْرَكَ", transliteration: "Wa-waḍaʿnā ʿanka wizrak.",
        translation: "And removed from you your burden,", translation_hi: "और आपका बोझ आप पर से नहीं उतार दिया," },
      { number: 3, arabic: "ٱلَّذِىٓ أَنقَضَ ظَهْرَكَ", transliteration: "Alladhī anqaḍa ẓahrak.",
        translation: "which weighed heavily upon your back?", translation_hi: "जो आपकी पीठ तोड़े डालता था?" },
      { number: 4, arabic: "وَرَفَعْنَا لَكَ ذِكْرَكَ", transliteration: "Wa-rafaʿnā laka dhikrak.",
        translation: "And raised for you your remembrance.", translation_hi: "और आपके लिए आपकी याद को बुलंद किया।" },
      { number: 5, arabic: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", transliteration: "Fa-inna maʿa l-ʿusri yusrā.",
        translation: "So indeed, with hardship comes ease.", translation_hi: "तो निश्चय ही कठिनाई के साथ आसानी है।" },
      { number: 6, arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", transliteration: "Inna maʿa l-ʿusri yusrā.",
        translation: "Indeed, with hardship comes ease.", translation_hi: "निस्संदेह कठिनाई के साथ आसानी है।" },
      { number: 7, arabic: "فَإِذَا فَرَغْتَ فَٱنصَبْ", transliteration: "Fa-idhā faraghta fa-nṣab.",
        translation: "So when you are free, devote yourself to worship,", translation_hi: "तो जब आप फ़ारिग़ हों तो मेहनत करें," },
      { number: 8, arabic: "وَإِلَىٰ رَبِّكَ فَٱرْغَب", transliteration: "Wa-ilā rabbika fa-rghab.",
        translation: "and to your Lord turn with longing.", translation_hi: "और अपने रब की ओर ही रग़बत करें।" },
    ],
  },
];

export function getSurahLesson(slug: string): SurahLesson | undefined {
  return SURAH_LESSONS.find((s) => s.slug === slug);
}
