// Complete metadata for all 114 surahs of the Qur'an.
// Source: standard Mushaf order (al-Madinah). Hindi names are
// transliterations of the surah names to keep the UI consistent.

export type RevelationType = "Meccan" | "Medinan";

export interface SurahMeta {
  number: number;          // 1..114
  slug: string;
  name: string;            // English transliteration
  nameHindi: string;       // Hindi transliteration of the name
  arabic: string;          // Arabic name
  meaning: string;         // English meaning
  meaningHindi: string;    // Hindi meaning
  ayahCount: number;
  revelation: RevelationType;
  juz: number;             // primary juz it begins in
}

export const SURAHS_META: SurahMeta[] = [
  { number: 1, slug: "al-fatihah", name: "Al-Fātiḥah", nameHindi: "अल-फ़ातिहा", arabic: "الفاتحة", meaning: "The Opening", meaningHindi: "आरंभ", ayahCount: 7, revelation: "Meccan", juz: 1 },
  { number: 2, slug: "al-baqarah", name: "Al-Baqarah", nameHindi: "अल-बक़रा", arabic: "البقرة", meaning: "The Cow", meaningHindi: "गाय", ayahCount: 286, revelation: "Medinan", juz: 1 },
  { number: 3, slug: "ali-imran", name: "Āl-ʿImrān", nameHindi: "आल-इमरान", arabic: "آل عمران", meaning: "Family of Imran", meaningHindi: "इमरान का घराना", ayahCount: 200, revelation: "Medinan", juz: 3 },
  { number: 4, slug: "an-nisa", name: "An-Nisāʾ", nameHindi: "अन-निसा", arabic: "النساء", meaning: "The Women", meaningHindi: "औरतें", ayahCount: 176, revelation: "Medinan", juz: 4 },
  { number: 5, slug: "al-maidah", name: "Al-Māʾidah", nameHindi: "अल-माइदा", arabic: "المائدة", meaning: "The Table Spread", meaningHindi: "दस्तरख़्वान", ayahCount: 120, revelation: "Medinan", juz: 6 },
  { number: 6, slug: "al-anam", name: "Al-Anʿām", nameHindi: "अल-अनआम", arabic: "الأنعام", meaning: "The Cattle", meaningHindi: "मवेशी", ayahCount: 165, revelation: "Meccan", juz: 7 },
  { number: 7, slug: "al-araf", name: "Al-Aʿrāf", nameHindi: "अल-आराफ़", arabic: "الأعراف", meaning: "The Heights", meaningHindi: "ऊँचाइयाँ", ayahCount: 206, revelation: "Meccan", juz: 8 },
  { number: 8, slug: "al-anfal", name: "Al-Anfāl", nameHindi: "अल-अनफ़ाल", arabic: "الأنفال", meaning: "The Spoils of War", meaningHindi: "ग़नीमतें", ayahCount: 75, revelation: "Medinan", juz: 9 },
  { number: 9, slug: "at-tawbah", name: "At-Tawbah", nameHindi: "अत-तौबा", arabic: "التوبة", meaning: "The Repentance", meaningHindi: "तौबा", ayahCount: 129, revelation: "Medinan", juz: 10 },
  { number: 10, slug: "yunus", name: "Yūnus", nameHindi: "यूनुस", arabic: "يونس", meaning: "Jonah", meaningHindi: "यूनुस", ayahCount: 109, revelation: "Meccan", juz: 11 },
  { number: 11, slug: "hud", name: "Hūd", nameHindi: "हूद", arabic: "هود", meaning: "Hud", meaningHindi: "हूद", ayahCount: 123, revelation: "Meccan", juz: 11 },
  { number: 12, slug: "yusuf", name: "Yūsuf", nameHindi: "यूसुफ़", arabic: "يوسف", meaning: "Joseph", meaningHindi: "यूसुफ़", ayahCount: 111, revelation: "Meccan", juz: 12 },
  { number: 13, slug: "ar-rad", name: "Ar-Raʿd", nameHindi: "अर-रअद", arabic: "الرعد", meaning: "The Thunder", meaningHindi: "गरज", ayahCount: 43, revelation: "Medinan", juz: 13 },
  { number: 14, slug: "ibrahim", name: "Ibrāhīm", nameHindi: "इब्राहीम", arabic: "ابراهيم", meaning: "Abraham", meaningHindi: "इब्राहीम", ayahCount: 52, revelation: "Meccan", juz: 13 },
  { number: 15, slug: "al-hijr", name: "Al-Ḥijr", nameHindi: "अल-हिज्र", arabic: "الحجر", meaning: "The Rocky Tract", meaningHindi: "हिज्र", ayahCount: 99, revelation: "Meccan", juz: 14 },
  { number: 16, slug: "an-nahl", name: "An-Naḥl", nameHindi: "अन-नहल", arabic: "النحل", meaning: "The Bee", meaningHindi: "मधुमक्खी", ayahCount: 128, revelation: "Meccan", juz: 14 },
  { number: 17, slug: "al-isra", name: "Al-Isrāʾ", nameHindi: "अल-इसरा", arabic: "الإسراء", meaning: "The Night Journey", meaningHindi: "रात की यात्रा", ayahCount: 111, revelation: "Meccan", juz: 15 },
  { number: 18, slug: "al-kahf", name: "Al-Kahf", nameHindi: "अल-कहफ़", arabic: "الكهف", meaning: "The Cave", meaningHindi: "गुफा", ayahCount: 110, revelation: "Meccan", juz: 15 },
  { number: 19, slug: "maryam", name: "Maryam", nameHindi: "मरयम", arabic: "مريم", meaning: "Mary", meaningHindi: "मरयम", ayahCount: 98, revelation: "Meccan", juz: 16 },
  { number: 20, slug: "ta-ha", name: "Ṭā-Hā", nameHindi: "ता-हा", arabic: "طه", meaning: "Ta-Ha", meaningHindi: "ता-हा", ayahCount: 135, revelation: "Meccan", juz: 16 },
  { number: 21, slug: "al-anbiya", name: "Al-Anbiyāʾ", nameHindi: "अल-अंबिया", arabic: "الأنبياء", meaning: "The Prophets", meaningHindi: "नबीगण", ayahCount: 112, revelation: "Meccan", juz: 17 },
  { number: 22, slug: "al-hajj", name: "Al-Ḥajj", nameHindi: "अल-हज", arabic: "الحج", meaning: "The Pilgrimage", meaningHindi: "हज", ayahCount: 78, revelation: "Medinan", juz: 17 },
  { number: 23, slug: "al-muminun", name: "Al-Muʾminūn", nameHindi: "अल-मुअमिनून", arabic: "المؤمنون", meaning: "The Believers", meaningHindi: "ईमान वाले", ayahCount: 118, revelation: "Meccan", juz: 18 },
  { number: 24, slug: "an-nur", name: "An-Nūr", nameHindi: "अन-नूर", arabic: "النور", meaning: "The Light", meaningHindi: "प्रकाश", ayahCount: 64, revelation: "Medinan", juz: 18 },
  { number: 25, slug: "al-furqan", name: "Al-Furqān", nameHindi: "अल-फ़ुरक़ान", arabic: "الفرقان", meaning: "The Criterion", meaningHindi: "कसौटी", ayahCount: 77, revelation: "Meccan", juz: 18 },
  { number: 26, slug: "ash-shuara", name: "Ash-Shuʿarāʾ", nameHindi: "अश-शुअरा", arabic: "الشعراء", meaning: "The Poets", meaningHindi: "कविगण", ayahCount: 227, revelation: "Meccan", juz: 19 },
  { number: 27, slug: "an-naml", name: "An-Naml", nameHindi: "अन-नमल", arabic: "النمل", meaning: "The Ant", meaningHindi: "चींटी", ayahCount: 93, revelation: "Meccan", juz: 19 },
  { number: 28, slug: "al-qasas", name: "Al-Qaṣaṣ", nameHindi: "अल-क़सस", arabic: "القصص", meaning: "The Stories", meaningHindi: "कथाएँ", ayahCount: 88, revelation: "Meccan", juz: 20 },
  { number: 29, slug: "al-ankabut", name: "Al-ʿAnkabūt", nameHindi: "अल-अनकबूत", arabic: "العنكبوت", meaning: "The Spider", meaningHindi: "मकड़ी", ayahCount: 69, revelation: "Meccan", juz: 20 },
  { number: 30, slug: "ar-rum", name: "Ar-Rūm", nameHindi: "अर-रूम", arabic: "الروم", meaning: "The Romans", meaningHindi: "रोमवासी", ayahCount: 60, revelation: "Meccan", juz: 21 },
  { number: 31, slug: "luqman", name: "Luqmān", nameHindi: "लुक़मान", arabic: "لقمان", meaning: "Luqman", meaningHindi: "लुक़मान", ayahCount: 34, revelation: "Meccan", juz: 21 },
  { number: 32, slug: "as-sajdah", name: "As-Sajdah", nameHindi: "अस-सजदा", arabic: "السجدة", meaning: "The Prostration", meaningHindi: "सजदा", ayahCount: 30, revelation: "Meccan", juz: 21 },
  { number: 33, slug: "al-ahzab", name: "Al-Aḥzāb", nameHindi: "अल-अहज़ाब", arabic: "الأحزاب", meaning: "The Confederates", meaningHindi: "गठबंधन", ayahCount: 73, revelation: "Medinan", juz: 21 },
  { number: 34, slug: "saba", name: "Sabaʾ", nameHindi: "सबा", arabic: "سبأ", meaning: "Sheba", meaningHindi: "सबा", ayahCount: 54, revelation: "Meccan", juz: 22 },
  { number: 35, slug: "fatir", name: "Fāṭir", nameHindi: "फ़ातिर", arabic: "فاطر", meaning: "The Originator", meaningHindi: "रचयिता", ayahCount: 45, revelation: "Meccan", juz: 22 },
  { number: 36, slug: "ya-sin", name: "Yā-Sīn", nameHindi: "या-सीन", arabic: "يس", meaning: "Ya-Sin", meaningHindi: "या-सीन", ayahCount: 83, revelation: "Meccan", juz: 22 },
  { number: 37, slug: "as-saffat", name: "Aṣ-Ṣāffāt", nameHindi: "अस-साफ़्फ़ात", arabic: "الصافات", meaning: "Those Ranged in Ranks", meaningHindi: "पंक्तिबद्ध", ayahCount: 182, revelation: "Meccan", juz: 23 },
  { number: 38, slug: "sad", name: "Ṣād", nameHindi: "साद", arabic: "ص", meaning: "Sad", meaningHindi: "साद", ayahCount: 88, revelation: "Meccan", juz: 23 },
  { number: 39, slug: "az-zumar", name: "Az-Zumar", nameHindi: "अज़-ज़ुमर", arabic: "الزمر", meaning: "The Groups", meaningHindi: "गिरोह", ayahCount: 75, revelation: "Meccan", juz: 23 },
  { number: 40, slug: "ghafir", name: "Ghāfir", nameHindi: "ग़ाफ़िर", arabic: "غافر", meaning: "The Forgiver", meaningHindi: "क्षमाशील", ayahCount: 85, revelation: "Meccan", juz: 24 },
  { number: 41, slug: "fussilat", name: "Fuṣṣilat", nameHindi: "फ़ुस्सिलत", arabic: "فصلت", meaning: "Explained in Detail", meaningHindi: "विस्तारित", ayahCount: 54, revelation: "Meccan", juz: 24 },
  { number: 42, slug: "ash-shura", name: "Ash-Shūrā", nameHindi: "अश-शूरा", arabic: "الشورى", meaning: "The Consultation", meaningHindi: "परामर्श", ayahCount: 53, revelation: "Meccan", juz: 25 },
  { number: 43, slug: "az-zukhruf", name: "Az-Zukhruf", nameHindi: "अज़-ज़ुख़रुफ़", arabic: "الزخرف", meaning: "The Gold Adornments", meaningHindi: "स्वर्ण अलंकरण", ayahCount: 89, revelation: "Meccan", juz: 25 },
  { number: 44, slug: "ad-dukhan", name: "Ad-Dukhān", nameHindi: "अद-दुख़ान", arabic: "الدخان", meaning: "The Smoke", meaningHindi: "धुआँ", ayahCount: 59, revelation: "Meccan", juz: 25 },
  { number: 45, slug: "al-jathiyah", name: "Al-Jāthiyah", nameHindi: "अल-जासिया", arabic: "الجاثية", meaning: "The Kneeling", meaningHindi: "घुटने टेकना", ayahCount: 37, revelation: "Meccan", juz: 25 },
  { number: 46, slug: "al-ahqaf", name: "Al-Aḥqāf", nameHindi: "अल-अहक़ाफ़", arabic: "الأحقاف", meaning: "The Sand Dunes", meaningHindi: "रेत के टीले", ayahCount: 35, revelation: "Meccan", juz: 26 },
  { number: 47, slug: "muhammad", name: "Muḥammad", nameHindi: "मुहम्मद", arabic: "محمد", meaning: "Muhammad", meaningHindi: "मुहम्मद", ayahCount: 38, revelation: "Medinan", juz: 26 },
  { number: 48, slug: "al-fath", name: "Al-Fatḥ", nameHindi: "अल-फ़तह", arabic: "الفتح", meaning: "The Victory", meaningHindi: "विजय", ayahCount: 29, revelation: "Medinan", juz: 26 },
  { number: 49, slug: "al-hujurat", name: "Al-Ḥujurāt", nameHindi: "अल-हुजुरात", arabic: "الحجرات", meaning: "The Chambers", meaningHindi: "कक्ष", ayahCount: 18, revelation: "Medinan", juz: 26 },
  { number: 50, slug: "qaf", name: "Qāf", nameHindi: "क़ाफ़", arabic: "ق", meaning: "Qaf", meaningHindi: "क़ाफ़", ayahCount: 45, revelation: "Meccan", juz: 26 },
  { number: 51, slug: "adh-dhariyat", name: "Adh-Dhāriyāt", nameHindi: "अज़-ज़ारियात", arabic: "الذاريات", meaning: "The Winds", meaningHindi: "हवाएँ", ayahCount: 60, revelation: "Meccan", juz: 26 },
  { number: 52, slug: "at-tur", name: "Aṭ-Ṭūr", nameHindi: "अत-तूर", arabic: "الطور", meaning: "The Mount", meaningHindi: "तूर पर्वत", ayahCount: 49, revelation: "Meccan", juz: 27 },
  { number: 53, slug: "an-najm", name: "An-Najm", nameHindi: "अन-नज्म", arabic: "النجم", meaning: "The Star", meaningHindi: "तारा", ayahCount: 62, revelation: "Meccan", juz: 27 },
  { number: 54, slug: "al-qamar", name: "Al-Qamar", nameHindi: "अल-क़मर", arabic: "القمر", meaning: "The Moon", meaningHindi: "चाँद", ayahCount: 55, revelation: "Meccan", juz: 27 },
  { number: 55, slug: "ar-rahman", name: "Ar-Raḥmān", nameHindi: "अर-रहमान", arabic: "الرحمن", meaning: "The Most Merciful", meaningHindi: "अत्यंत दयावान", ayahCount: 78, revelation: "Medinan", juz: 27 },
  { number: 56, slug: "al-waqiah", name: "Al-Wāqiʿah", nameHindi: "अल-वाक़िआ", arabic: "الواقعة", meaning: "The Inevitable", meaningHindi: "घटित होने वाली", ayahCount: 96, revelation: "Meccan", juz: 27 },
  { number: 57, slug: "al-hadid", name: "Al-Ḥadīd", nameHindi: "अल-हदीद", arabic: "الحديد", meaning: "The Iron", meaningHindi: "लोहा", ayahCount: 29, revelation: "Medinan", juz: 27 },
  { number: 58, slug: "al-mujadilah", name: "Al-Mujādilah", nameHindi: "अल-मुजादिला", arabic: "المجادلة", meaning: "The Pleading Woman", meaningHindi: "विवाद करने वाली", ayahCount: 22, revelation: "Medinan", juz: 28 },
  { number: 59, slug: "al-hashr", name: "Al-Ḥashr", nameHindi: "अल-हशर", arabic: "الحشر", meaning: "The Gathering", meaningHindi: "एकत्रीकरण", ayahCount: 24, revelation: "Medinan", juz: 28 },
  { number: 60, slug: "al-mumtahanah", name: "Al-Mumtaḥanah", nameHindi: "अल-मुमतहिना", arabic: "الممتحنة", meaning: "She That Is To Be Examined", meaningHindi: "परीक्षित स्त्री", ayahCount: 13, revelation: "Medinan", juz: 28 },
  { number: 61, slug: "as-saff", name: "Aṣ-Ṣāff", nameHindi: "अस-सफ़", arabic: "الصف", meaning: "The Ranks", meaningHindi: "पंक्ति", ayahCount: 14, revelation: "Medinan", juz: 28 },
  { number: 62, slug: "al-jumuah", name: "Al-Jumuʿah", nameHindi: "अल-जुमुआ", arabic: "الجمعة", meaning: "Friday", meaningHindi: "जुमा", ayahCount: 11, revelation: "Medinan", juz: 28 },
  { number: 63, slug: "al-munafiqun", name: "Al-Munāfiqūn", nameHindi: "अल-मुनाफ़िक़ून", arabic: "المنافقون", meaning: "The Hypocrites", meaningHindi: "पाखंडी", ayahCount: 11, revelation: "Medinan", juz: 28 },
  { number: 64, slug: "at-taghabun", name: "At-Taghābun", nameHindi: "अत-तग़ाबुन", arabic: "التغابن", meaning: "Mutual Disillusion", meaningHindi: "पारस्परिक हानि", ayahCount: 18, revelation: "Medinan", juz: 28 },
  { number: 65, slug: "at-talaq", name: "Aṭ-Ṭalāq", nameHindi: "अत-तलाक़", arabic: "الطلاق", meaning: "Divorce", meaningHindi: "तलाक़", ayahCount: 12, revelation: "Medinan", juz: 28 },
  { number: 66, slug: "at-tahrim", name: "At-Taḥrīm", nameHindi: "अत-तहरीम", arabic: "التحريم", meaning: "The Prohibition", meaningHindi: "निषेध", ayahCount: 12, revelation: "Medinan", juz: 28 },
  { number: 67, slug: "al-mulk", name: "Al-Mulk", nameHindi: "अल-मुल्क", arabic: "الملك", meaning: "The Sovereignty", meaningHindi: "राज्य", ayahCount: 30, revelation: "Meccan", juz: 29 },
  { number: 68, slug: "al-qalam", name: "Al-Qalam", nameHindi: "अल-क़लम", arabic: "القلم", meaning: "The Pen", meaningHindi: "क़लम", ayahCount: 52, revelation: "Meccan", juz: 29 },
  { number: 69, slug: "al-haqqah", name: "Al-Ḥāqqah", nameHindi: "अल-हाक़्क़ा", arabic: "الحاقة", meaning: "The Reality", meaningHindi: "यथार्थ", ayahCount: 52, revelation: "Meccan", juz: 29 },
  { number: 70, slug: "al-maarij", name: "Al-Maʿārij", nameHindi: "अल-मआरिज", arabic: "المعارج", meaning: "The Ascending Ways", meaningHindi: "ऊँचाइयाँ", ayahCount: 44, revelation: "Meccan", juz: 29 },
  { number: 71, slug: "nuh", name: "Nūḥ", nameHindi: "नूह", arabic: "نوح", meaning: "Noah", meaningHindi: "नूह", ayahCount: 28, revelation: "Meccan", juz: 29 },
  { number: 72, slug: "al-jinn", name: "Al-Jinn", nameHindi: "अल-जिन्न", arabic: "الجن", meaning: "The Jinn", meaningHindi: "जिन्न", ayahCount: 28, revelation: "Meccan", juz: 29 },
  { number: 73, slug: "al-muzzammil", name: "Al-Muzzammil", nameHindi: "अल-मुज़्ज़म्मिल", arabic: "المزمل", meaning: "The Enshrouded One", meaningHindi: "वस्त्र ओढ़ने वाला", ayahCount: 20, revelation: "Meccan", juz: 29 },
  { number: 74, slug: "al-muddaththir", name: "Al-Muddaththir", nameHindi: "अल-मुद्दस्सिर", arabic: "المدثر", meaning: "The Cloaked One", meaningHindi: "लबादा ओढ़ने वाला", ayahCount: 56, revelation: "Meccan", juz: 29 },
  { number: 75, slug: "al-qiyamah", name: "Al-Qiyāmah", nameHindi: "अल-क़ियामा", arabic: "القيامة", meaning: "The Resurrection", meaningHindi: "क़ियामत", ayahCount: 40, revelation: "Meccan", juz: 29 },
  { number: 76, slug: "al-insan", name: "Al-Insān", nameHindi: "अल-इंसान", arabic: "الإسنسان", meaning: "Man", meaningHindi: "मनुष्य", ayahCount: 31, revelation: "Medinan", juz: 29 },
  { number: 77, slug: "al-mursalat", name: "Al-Mursalāt", nameHindi: "अल-मुरसलात", arabic: "المرسلات", meaning: "Those Sent Forth", meaningHindi: "भेजे गए", ayahCount: 50, revelation: "Meccan", juz: 29 },
  { number: 78, slug: "an-naba", name: "An-Nabaʾ", nameHindi: "अन-नबा", arabic: "النبأ", meaning: "The Great News", meaningHindi: "बड़ी खबर", ayahCount: 40, revelation: "Meccan", juz: 30 },
  { number: 79, slug: "an-naziat", name: "An-Nāziʿāt", nameHindi: "अन-नाज़िआत", arabic: "النازعات", meaning: "Those Who Pull Out", meaningHindi: "खींचने वाले", ayahCount: 46, revelation: "Meccan", juz: 30 },
  { number: 80, slug: "abasa", name: "ʿAbasa", nameHindi: "अबसा", arabic: "عبس", meaning: "He Frowned", meaningHindi: "वह त्योरी चढ़ाई", ayahCount: 42, revelation: "Meccan", juz: 30 },
  { number: 81, slug: "at-takwir", name: "At-Takwīr", nameHindi: "अत-तकवीर", arabic: "التكوير", meaning: "The Overthrowing", meaningHindi: "लपेटना", ayahCount: 29, revelation: "Meccan", juz: 30 },
  { number: 82, slug: "al-infitar", name: "Al-Infiṭār", nameHindi: "अल-इंफ़ितार", arabic: "الإنفطار", meaning: "The Cleaving", meaningHindi: "फटना", ayahCount: 19, revelation: "Meccan", juz: 30 },
  { number: 83, slug: "al-mutaffifin", name: "Al-Muṭaffifīn", nameHindi: "अल-मुतफ़्फ़िफ़ीन", arabic: "المطففين", meaning: "Defrauding", meaningHindi: "नाप-तौल में कमी", ayahCount: 36, revelation: "Meccan", juz: 30 },
  { number: 84, slug: "al-inshiqaq", name: "Al-Inshiqāq", nameHindi: "अल-इंशिक़ाक़", arabic: "الإنشقاق", meaning: "The Splitting Asunder", meaningHindi: "फट जाना", ayahCount: 25, revelation: "Meccan", juz: 30 },
  { number: 85, slug: "al-buruj", name: "Al-Burūj", nameHindi: "अल-बुरूज", arabic: "البروج", meaning: "The Constellations", meaningHindi: "नक्षत्र मंडल", ayahCount: 22, revelation: "Meccan", juz: 30 },
  { number: 86, slug: "at-tariq", name: "Aṭ-Ṭāriq", nameHindi: "अत-तारिक़", arabic: "الطارق", meaning: "The Night-Comer", meaningHindi: "रात को आने वाला", ayahCount: 17, revelation: "Meccan", juz: 30 },
  { number: 87, slug: "al-ala", name: "Al-Aʿlā", nameHindi: "अल-आला", arabic: "الأعلى", meaning: "The Most High", meaningHindi: "सर्वोच्च", ayahCount: 19, revelation: "Meccan", juz: 30 },
  { number: 88, slug: "al-ghashiyah", name: "Al-Ghāshiyah", nameHindi: "अल-ग़ाशिया", arabic: "الغاشية", meaning: "The Overwhelming", meaningHindi: "छा जाने वाली", ayahCount: 26, revelation: "Meccan", juz: 30 },
  { number: 89, slug: "al-fajr", name: "Al-Fajr", nameHindi: "अल-फ़ज्र", arabic: "الفجر", meaning: "The Dawn", meaningHindi: "भोर", ayahCount: 30, revelation: "Meccan", juz: 30 },
  { number: 90, slug: "al-balad", name: "Al-Balad", nameHindi: "अल-बलद", arabic: "البلد", meaning: "The City", meaningHindi: "नगर", ayahCount: 20, revelation: "Meccan", juz: 30 },
  { number: 91, slug: "ash-shams", name: "Ash-Shams", nameHindi: "अश-शम्स", arabic: "الشمس", meaning: "The Sun", meaningHindi: "सूर्य", ayahCount: 15, revelation: "Meccan", juz: 30 },
  { number: 92, slug: "al-layl", name: "Al-Layl", nameHindi: "अल-लैल", arabic: "الليل", meaning: "The Night", meaningHindi: "रात", ayahCount: 21, revelation: "Meccan", juz: 30 },
  { number: 93, slug: "ad-duha", name: "Aḍ-Ḍuḥā", nameHindi: "अद-दुहा", arabic: "الضحى", meaning: "The Morning Hours", meaningHindi: "पूर्वाह्न", ayahCount: 11, revelation: "Meccan", juz: 30 },
  { number: 94, slug: "ash-sharh", name: "Ash-Sharḥ", nameHindi: "अश-शरह", arabic: "الشرح", meaning: "The Relief", meaningHindi: "राहत", ayahCount: 8, revelation: "Meccan", juz: 30 },
  { number: 95, slug: "at-tin", name: "At-Tīn", nameHindi: "अत-तीन", arabic: "التين", meaning: "The Fig", meaningHindi: "अंजीर", ayahCount: 8, revelation: "Meccan", juz: 30 },
  { number: 96, slug: "al-alaq", name: "Al-ʿAlaq", nameHindi: "अल-अलक़", arabic: "العلق", meaning: "The Clot", meaningHindi: "थक्का", ayahCount: 19, revelation: "Meccan", juz: 30 },
  { number: 97, slug: "al-qadr", name: "Al-Qadr", nameHindi: "अल-क़द्र", arabic: "القدر", meaning: "The Power", meaningHindi: "क़द्र की रात", ayahCount: 5, revelation: "Meccan", juz: 30 },
  { number: 98, slug: "al-bayyinah", name: "Al-Bayyinah", nameHindi: "अल-बय्यिना", arabic: "البينة", meaning: "The Clear Proof", meaningHindi: "स्पष्ट प्रमाण", ayahCount: 8, revelation: "Medinan", juz: 30 },
  { number: 99, slug: "az-zalzalah", name: "Az-Zalzalah", nameHindi: "अज़-ज़लज़ला", arabic: "الزلزلة", meaning: "The Earthquake", meaningHindi: "भूकंप", ayahCount: 8, revelation: "Medinan", juz: 30 },
  { number: 100, slug: "al-adiyat", name: "Al-ʿĀdiyāt", nameHindi: "अल-आदियात", arabic: "العاديات", meaning: "The Chargers", meaningHindi: "दौड़ने वाले", ayahCount: 11, revelation: "Meccan", juz: 30 },
  { number: 101, slug: "al-qariah", name: "Al-Qāriʿah", nameHindi: "अल-क़ारिआ", arabic: "القارعة", meaning: "The Striking Hour", meaningHindi: "खटखटाने वाली", ayahCount: 11, revelation: "Meccan", juz: 30 },
  { number: 102, slug: "at-takathur", name: "At-Takāthur", nameHindi: "अत-तकासुर", arabic: "التكاثر", meaning: "Competition", meaningHindi: "प्रतिस्पर्धा", ayahCount: 8, revelation: "Meccan", juz: 30 },
  { number: 103, slug: "al-asr", name: "Al-ʿAṣr", nameHindi: "अल-अस्र", arabic: "العصر", meaning: "The Declining Day", meaningHindi: "समय", ayahCount: 3, revelation: "Meccan", juz: 30 },
  { number: 104, slug: "al-humazah", name: "Al-Humazah", nameHindi: "अल-हुमज़ा", arabic: "الهمزة", meaning: "The Slanderer", meaningHindi: "निंदक", ayahCount: 9, revelation: "Meccan", juz: 30 },
  { number: 105, slug: "al-fil", name: "Al-Fīl", nameHindi: "अल-फ़ील", arabic: "الفيل", meaning: "The Elephant", meaningHindi: "हाथी", ayahCount: 5, revelation: "Meccan", juz: 30 },
  { number: 106, slug: "quraysh", name: "Quraysh", nameHindi: "क़ुरैश", arabic: "قريش", meaning: "Quraysh", meaningHindi: "क़ुरैश", ayahCount: 4, revelation: "Meccan", juz: 30 },
  { number: 107, slug: "al-maun", name: "Al-Māʿūn", nameHindi: "अल-माऊन", arabic: "الماعون", meaning: "Small Kindnesses", meaningHindi: "मामूली चीजें", ayahCount: 7, revelation: "Meccan", juz: 30 },
  { number: 108, slug: "al-kawthar", name: "Al-Kawthar", nameHindi: "अल-कौसर", arabic: "الكوثر", meaning: "Abundance", meaningHindi: "प्रचुरता", ayahCount: 3, revelation: "Meccan", juz: 30 },
  { number: 109, slug: "al-kafirun", name: "Al-Kāfirūn", nameHindi: "अल-काफ़िरून", arabic: "الكافرون", meaning: "The Disbelievers", meaningHindi: "अविश्वासी", ayahCount: 6, revelation: "Meccan", juz: 30 },
  { number: 110, slug: "an-nasr", name: "An-Naṣr", nameHindi: "अन-नस्र", arabic: "النصر", meaning: "Divine Support", meaningHindi: "सहायता", ayahCount: 3, revelation: "Medinan", juz: 30 },
  { number: 111, slug: "al-masad", name: "Al-Masad", nameHindi: "अल-मसद", arabic: "المسد", meaning: "The Palm Fiber", meaningHindi: "खजूर की रस्सी", ayahCount: 5, revelation: "Meccan", juz: 30 },
  { number: 112, slug: "al-ikhlas", name: "Al-Ikhlāṣ", nameHindi: "अल-इख़लास", arabic: "الإخلاص", meaning: "Sincerity", meaningHindi: "एकता", ayahCount: 4, revelation: "Meccan", juz: 30 },
  { number: 113, slug: "al-falaq", name: "Al-Falaq", nameHindi: "अल-फ़लक़", arabic: "الفلق", meaning: "The Daybreak", meaningHindi: "प्रभात", ayahCount: 5, revelation: "Meccan", juz: 30 },
  { number: 114, slug: "an-nas", name: "An-Nās", nameHindi: "अन-नास", arabic: "الناس", meaning: "Mankind", meaningHindi: "मनुष्य", ayahCount: 6, revelation: "Meccan", juz: 30 },
];

export function getSurahMeta(n: number): SurahMeta | undefined {
  return SURAHS_META[n - 1];
}

export function getSurahMetaBySlug(slug: string): SurahMeta | undefined {
  return SURAHS_META.find((s) => s.slug === slug);
}
