import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

type QuizQ = { q: string; options: string[]; answer: number };
type AyahRef = {
  surah: string | number;
  surahName?: string;
  ayah: number;
  globalNumber?: number;
  arabic: string;
  translation?: string;
};
type LessonContent = {
  body: string;
  takeaway: string;
  quiz: QuizQ[];
  ayah?: AyahRef;
  audioTranslations?: { "hi-IN"?: string; "en-US"?: string; "ar-SA"?: string };
};

interface LessonSeed {
  title: string;
  description: string;
  content: LessonContent;
  xp_reward: number;
}

interface PathSeed {
  title: string;
  description: string;
  category?: string;
  difficulty_level: "beginner" | "intermediate" | "advanced";
  estimated_duration: number;
  lessons: LessonSeed[];
}

// ============================================================================
// CONTENT VERSION — bump to trigger automatic re-seed on next visit.
// ============================================================================
const CONTENT_VERSION = "v2-2026-05-28";

// ============================================================================
// SEED — 6 complete courses (Foundations, Quran, Salah, Seerah, Akhlaq, Arabic)
// ============================================================================
const SEED: PathSeed[] = [
  // ───────────────────────── 1. FOUNDATIONS OF FAITH ────────────────────────
  {
    title: "Foundations of Faith",
    description:
      "Begin your journey with the six pillars of īmān and the heart of Islamic belief — gently, clearly, and beautifully.",
    category: "Foundations of Islam",
    difficulty_level: "beginner",
    estimated_duration: 45,
    lessons: [
      {
        title: "What is Islam?",
        description: "The meaning of Islam, the purpose of life, and our relationship with Allah ﷻ.",
        xp_reward: 15,
        content: {
          body:
            "Islam means peaceful submission to Allah ﷻ — aligning the heart, the words, and the actions with His guidance.\n\nThe word itself comes from the root s-l-m: peace, safety, wholeness. To be Muslim is to find peace by surrendering willingly to the One who created you, knows you, and loves you more than you can imagine.\n\nThe purpose of life is named in the Qurʾān: to worship Allah. Not only in prayer, but in every breath — honest work is worship, kindness to your mother is worship, a smile to a stranger is worship — when the heart is turned toward Him.\n\nYour relationship with Allah is direct. No middlemen, no ranks. He is closer to you than your jugular vein, and He responds when you call.",
          takeaway: "Islam is direction, not destination. Every sincere step counts.",
          quiz: [
            { q: 'What does the word "Islam" mean?', options: ["Wealth", "Peaceful submission to Allah", "A nation", "A language"], answer: 1 },
            { q: "According to the Qurʾān, the purpose of life is to…", options: ["Be successful", "Worship Allah", "Travel", "Be famous"], answer: 1 },
            { q: "How close is Allah to His servant?", options: ["Far in the sky", "Closer than the jugular vein", "Only at the Kaʿbah", "Only during ḥajj"], answer: 1 },
          ],
          ayah: {
            surah: 51, surahName: "Adh-Dhāriyāt", ayah: 56, globalNumber: 4731,
            arabic: "وَمَا خَلَقْتُ ٱلْجِنَّ وَٱلْإِنسَ إِلَّا لِيَعْبُدُونِ",
            translation: "I did not create jinn and humans except to worship Me.",
          },
          audioTranslations: {
            "hi-IN":
              "इस्लाम का अर्थ है — अल्लाह के सामने शांतिपूर्ण समर्पण। यह दिल, ज़बान और कर्म को उसकी हिदायत के साथ जोड़ने का नाम है। जीवन का उद्देश्य अल्लाह की इबादत है — सिर्फ़ नमाज़ में नहीं, बल्कि हर सच्चे काम में। अल्लाह आपकी रग से भी ज़्यादा क़रीब है और जब आप पुकारते हैं, वह सुनता है।",
          },
        },
      },
      {
        title: "The Six Pillars of Īmān",
        description: "Belief in Allah, His angels, books, messengers, the Last Day, and divine decree.",
        xp_reward: 20,
        content: {
          body:
            "A Muslim's belief rests on six foundations — the pillars of īmān:\n\n1. Belief in Allah — One, eternal, unlike anything we can imagine.\n2. Belief in His angels — beings of light, sinless, executing His command.\n3. Belief in His books — Torah, Psalms, Gospel, and the Qurʾān — the final, preserved word.\n4. Belief in His messengers — from Ādam to Muḥammad ﷺ. All taught the same essence: worship the One God.\n5. Belief in the Last Day — life is a journey with a destination. Every soul will stand before Allah.\n6. Belief in Qadr — divine decree. Nothing happens by accident. Even pain has a place in a wise plan.\n\nThese are not abstract ideas. Together they give the heart a compass, the day a meaning, and the soul a home.",
          takeaway: "Belief gives the heart its compass and the day its meaning.",
          quiz: [
            { q: "Which is NOT a pillar of īmān?", options: ["Belief in angels", "Belief in qadr", "Belief in wealth", "Belief in messengers"], answer: 2 },
            { q: "The final, preserved book of Allah is the…", options: ["Torah", "Gospel", "Psalms", "Qurʾān"], answer: 3 },
            { q: "Angels are created from…", options: ["Fire", "Clay", "Light", "Water"], answer: 2 },
          ],
          audioTranslations: {
            "hi-IN":
              "ईमान के छह सतून हैं: अल्लाह पर, उसके फ़रिश्तों पर, उसकी किताबों पर, उसके रसूलों पर, क़यामत के दिन पर, और तक़दीर पर ईमान लाना। यह सिर्फ़ विचार नहीं — यह दिल को दिशा देते हैं और जीवन को अर्थ।",
          },
        },
      },
      {
        title: "Tawḥīd — The Oneness of Allah",
        description: "The single most important belief in Islam: there is none worthy of worship but Allah.",
        xp_reward: 20,
        content: {
          body:
            "Tawḥīd is the heart of Islam. It has three dimensions:\n\n• Rubūbiyyah — Allah alone creates, sustains, and controls everything.\n• Ulūhiyyah — Allah alone is worshipped. No saint, no idol, no created thing shares this right.\n• Asmāʾ wa-Ṣifāt — His names and attributes are perfect. The Most Merciful, the All-Hearing, the All-Knowing — they belong to Him uniquely.\n\nA common misconception is that worship only means prayer. In Islam, worship is anything Allah loves: sincerity, gratitude, fearing Him, loving Him, hoping in Him. To direct any of these solely to other than Allah is to fracture tawḥīd.\n\nWhen tawḥīd is settled in the heart, the world becomes lighter. You stop fearing the creation and start trusting the Creator.",
          takeaway: "When you fear only Allah, you fear nothing else.",
          quiz: [
            { q: "How many dimensions of tawḥīd are commonly taught?", options: ["One", "Two", "Three", "Five"], answer: 2 },
            { q: "Worship in Islam includes…", options: ["Only prayer", "Only ḥajj", "Anything Allah loves", "Only fasting"], answer: 2 },
          ],
          ayah: {
            surah: 112, surahName: "Al-Ikhlāṣ", ayah: 1, globalNumber: 6222,
            arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
            translation: "Say: He is Allah, the One.",
          },
          audioTranslations: {
            "hi-IN":
              "तौहीद इस्लाम का दिल है। अल्लाह अकेला रचनाकार है, अकेला इबादत के लायक़ है, और उसके नाम और गुण परिपूर्ण हैं। जब तौहीद दिल में बैठ जाती है, तो इंसान सिर्फ़ अल्लाह से डरता है — और किसी से नहीं।",
          },
        },
      },
      {
        title: "Being a Muslim Today",
        description: "Living your faith in a modern world — intentions, mindfulness, and quiet worship.",
        xp_reward: 20,
        content: {
          body:
            'The Prophet ﷺ said: "Actions are by intentions, and every person will have what they intended." (Bukhārī)\n\nIn a busy modern life, you may not always pray more or read more — but you can intend more. The same email, the same school run, the same meal — when done for Allah, become acts of worship.\n\nThree habits help:\n• Begin with Bismillāh — name Allah at the start of small things.\n• Pause for ḥamd — say Alḥamdulillāh when something goes well.\n• Return with istighfār — say Astaghfirullāh when you slip.\n\nIslam is not lived only in mosques. It is lived in traffic, in conversations, in your patience with your parents, in your honesty in business. The whole day can be a quiet, beautiful worship.',
          takeaway: "Intention turns the ordinary into the sacred.",
          quiz: [
            { q: "What did the Prophet ﷺ say actions are judged by?", options: ["Their results", "Their intentions", "Their length", "Their reward"], answer: 1 },
            { q: "Astaghfirullāh is said when…", options: ["You eat", "You slip into sin", "You travel", "You sleep"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी ﷺ ने फ़रमाया: अमल नीयत पर निर्भर है। आज की भागदौड़ में आप ज़्यादा नहीं कर सकते, मगर बेहतर नीयत कर सकते हैं। हर काम बिस्मिल्लाह से शुरू करें, अल्हम्दुलिल्लाह से क़द्र करें, और इस्तिग़फ़ार से लौटें।",
          },
        },
      },
      {
        title: "Living with Iḥsān",
        description: "The highest station of faith — to worship Allah as if you see Him.",
        xp_reward: 25,
        content: {
          body:
            'When Jibrīl ﷺ asked the Prophet ﷺ about iḥsān, he replied: "It is to worship Allah as if you see Him, and though you do not see Him, He sees you." (Muslim)\n\nIḥsān is the difference between a prayer and a presence. Between giving and giving with a smile. Between work and work done with quality because Allah is watching.\n\nIt transforms three things:\n• Your worship — becomes alive, not mechanical.\n• Your relationships — you treat people gently, knowing He sees.\n• Your secret deeds — you don\'t need anyone\'s applause.\n\nThis is the summit. It is not for the few — it is the invitation given to every believer, every day.',
          takeaway: "Awareness of Allah transforms the ordinary into the sacred.",
          quiz: [
            { q: "Iḥsān means to worship Allah…", options: ["When others watch", "As if you see Him", "Only at night", "Only in Ramaḍān"], answer: 1 },
            { q: "Who narrated the famous ḥadīth of Jibrīl?", options: ["Bukhārī only", "Tirmidhī", "Muslim", "Abū Dāwūd"], answer: 2 },
          ],
          audioTranslations: {
            "hi-IN":
              "एहसान का मतलब है — अल्लाह की इबादत इस तरह करो जैसे तुम उसे देख रहे हो, और अगर तुम नहीं देखते, तो वह तुम्हें देख रहा है। यह नमाज़ को ज़िंदा बना देता है, रिश्तों को नर्म, और छुपे अमलों को असली।",
          },
        },
      },
    ],
  },

  // ───────────────────────── 2. QURAN FOR BEGINNERS ─────────────────────────
  {
    title: "Quran for Beginners",
    description:
      "Build a real, daily connection with the Book of Allah — listening, reading, understanding, and reflecting.",
    category: "Quran Learning",
    difficulty_level: "beginner",
    estimated_duration: 50,
    lessons: [
      {
        title: "What is the Qurʾān?",
        description: "The final word of Allah — revealed, preserved, and alive.",
        xp_reward: 15,
        content: {
          body:
            "The Qurʾān is the literal, eternal speech of Allah, revealed in Arabic to the Prophet Muḥammad ﷺ through the angel Jibrīl over 23 years.\n\nIt has 114 chapters (surahs) and over 6,000 verses (āyāt). The first revelation came in Cave Ḥirāʾ in Ramaḍān. The last verses came near the end of the Prophet's ﷺ life.\n\nWhat makes the Qurʾān unique:\n• It is preserved word-for-word, unchanged for 1,400+ years.\n• It is recited daily by hundreds of millions, in every language and land.\n• It is memorised cover-to-cover by children as young as seven.\n• It speaks to every heart — the rich and poor, the scholar and seeker.\n\nIt is not a book about Allah. It is the speech of Allah, addressed to you.",
          takeaway: "It is not a book you read — it is a Voice that reads you.",
          quiz: [
            { q: "How many surahs are in the Qurʾān?", options: ["99", "100", "114", "120"], answer: 2 },
            { q: "Over how many years was the Qurʾān revealed?", options: ["10", "15", "23", "40"], answer: 2 },
            { q: "The first revelation came in…", options: ["Madīnah", "Cave Ḥirāʾ", "The Kaʿbah", "Yemen"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "क़ुरआन अल्लाह का असली कलाम है, जो नबी मुहम्मद ﷺ पर 23 साल में जिब्रील के ज़रिए अरबी में नाज़िल हुआ। इसमें 114 सूरतें और 6000 से ज़्यादा आयतें हैं। यह 1400 साल से ज्यों का त्यों महफ़ूज़ है।",
          },
        },
      },
      {
        title: "The Etiquette of Listening",
        description: "Adab — how to receive the Qurʾān with your ears and your heart.",
        xp_reward: 15,
        content: {
          body:
            'Allah says in the Qurʾān: "When the Qurʾān is recited, listen to it and be silent — so that you may receive mercy." (Al-Aʿrāf 7:204)\n\nListening is the first stage of connection. Before reading, before memorising — just listen.\n\nSimple adab for listening:\n• Sit quietly. Pause whatever you\'re doing.\n• Hold an intention: "Yā Allah, let me hear what You want me to hear today."\n• Notice what stirs in you — a sentence, a word, a tone.\n• If tears come, let them come. They are a gift.\n\nReciters like Mishary Rashid, Abdul Basit, and Mahmoud Khalil al-Husary carry the words with awe. Pick one voice you love. Return to it daily, even for two minutes.',
          takeaway: "The Qurʾān asks little — just your silence and your attention.",
          quiz: [
            { q: "What does Allah ask of us when the Qurʾān is recited?", options: ["Memorise it instantly", "Listen and be silent", "Translate it", "Repeat aloud"], answer: 1 },
            { q: "The first stage of connection with the Qurʾān is…", options: ["Memorisation", "Reading", "Listening", "Teaching"], answer: 2 },
          ],
          ayah: {
            surah: 7, surahName: "Al-Aʿrāf", ayah: 204, globalNumber: 1158,
            arabic: "وَإِذَا قُرِئَ ٱلْقُرْءَانُ فَٱسْتَمِعُوا۟ لَهُۥ وَأَنصِتُوا۟ لَعَلَّكُمْ تُرْحَمُونَ",
            translation: "When the Qurʾān is recited, listen attentively and be silent, so that you may receive mercy.",
          },
          audioTranslations: {
            "hi-IN":
              "अल्लाह फ़रमाता है: जब क़ुरआन पढ़ा जाए, तो ख़ामोशी से सुनो — ताकि तुम पर रहमत हो। बस बैठो, ख़ामोश हो जाओ, और सुनो। आँसू आ जाएँ तो आने दो — यह तोहफ़ा है।",
          },
        },
      },
      {
        title: "Reading the Qurʾān — Beginner's Path",
        description: "From the alphabet to your first āyah — without rush, without shame.",
        xp_reward: 20,
        content: {
          body:
            "Many adults feel embarrassed they don't read Arabic. Please put that aside — the Prophet ﷺ said the one who struggles with the Qurʾān has a double reward.\n\nA gentle path:\n1. Learn the 28 Arabic letters and their sounds. (See our Arabic Letters course.)\n2. Learn the short vowels: fatḥah (a), kasrah (i), ḍammah (u).\n3. Practice joining letters into syllables: ba, bi, bu — ka, ki, ku.\n4. Start with the short surahs of the last juzʾ: an-Nās, al-Falaq, al-Ikhlāṣ.\n5. Use a Qurʾān with colour-coded tajwīd to learn the rules naturally.\n\nFive minutes a day, every day, will beat one hour once a week. The goal is not speed. The goal is a relationship.",
          takeaway: "The Qurʾān is patient with you. Be patient with yourself.",
          quiz: [
            { q: "The Prophet ﷺ said the one who struggles with the Qurʾān has…", options: ["No reward", "Half a reward", "A double reward", "Lost their reward"], answer: 2 },
            { q: "Recommended short surahs to begin with are in…", options: ["Juzʾ 1", "The last juzʾ", "Sūrat al-Baqarah", "Sūrat Yāsīn"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "अरबी पढ़ना शर्म की बात नहीं। नबी ﷺ ने फ़रमाया: जो क़ुरआन पढ़ने में मेहनत करता है, उसे दोगुना अज्र मिलता है। पहले 28 अक्षर सीखो, फिर हरकात, फिर छोटे सूरतें। रोज़ पाँच मिनट काफ़ी हैं।",
          },
        },
      },
      {
        title: "Understanding — Translations & Tafsīr",
        description: "Reading meaning, not just letters. Where to start with tafsīr.",
        xp_reward: 20,
        content: {
          body:
            "Reciting Arabic without understanding is good — but Allah invites you deeper: \"Do they not contemplate the Qurʾān?\" (Muḥammad 47:24)\n\nThree layers help:\n\n1. Translation — start with one trustworthy English translation (Saheeh International, Mustafa Khattab's Clear Quran, or Abdul Haleem). For Hindi, the translations by Muhammad Farooq Khan or the Maududi rendition are widely used.\n\n2. Short tafsīr — Tafsīr Ibn Kathīr (abridged) or Maʿāriful Qurʾān give context: who said what to whom, when, and why.\n\n3. Reflection — a single verse, sat with for five minutes, can change a week. Don't rush. The Qurʾān is a slow ocean, not a fast river.",
          takeaway: "Understanding turns recitation into conversation.",
          quiz: [
            { q: "Allah asks: \"Do they not _____ the Qurʾān?\"", options: ["Translate", "Memorise", "Contemplate", "Print"], answer: 2 },
            { q: "Which is a recommended English translation?", options: ["Wikipedia", "Saheeh International", "Twitter posts", "Random website"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "सिर्फ़ पढ़ना अच्छा है, लेकिन अल्लाह गहराई में बुलाता है। एक भरोसेमंद तर्जुमा चुनो, छोटी तफ़सीर पढ़ो, और एक आयत पर पाँच मिनट सोचो। क़ुरआन तेज़ नदी नहीं, गहरा समुंदर है।",
          },
        },
      },
      {
        title: "Building a Daily Habit",
        description: "How to make the Qurʾān a daily companion, not a Ramaḍān visitor.",
        xp_reward: 20,
        content: {
          body:
            'The Prophet ﷺ said: "The most beloved deeds to Allah are those done consistently, even if small." (Bukhārī)\n\nFive minutes daily > one hour weekly. A simple system:\n\n• Anchor it — attach Qurʾān to a daily anchor: after Fajr, after Ṣalāh, before bed.\n• Tiny goal — one page, or even three āyāt.\n• Read + reflect — read aloud, then write one sentence: "Today this verse said to me…"\n• Track gently — don\'t shame yourself for missed days. Just return.\n\nMemorisation: 1 short āyah a week = 52 āyāt a year = a real portion of Qurʾān in your heart.\n\nKeep a small mushaf where you sit most. Make it easy.',
          takeaway: "Small. Daily. Forever.",
          quiz: [
            { q: "The Prophet ﷺ said the most beloved deeds are…", options: ["Large and rare", "Loud and public", "Consistent, even if small", "Done in Ramaḍān only"], answer: 2 },
            { q: "A good daily anchor for Qurʾān is…", options: ["Random times", "After Fajr or before bed", "Only weekends", "When inspired"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी ﷺ ने फ़रमाया: अल्लाह को सबसे प्यारे वो अमल हैं जो कम हों मगर पाबंदी से हों। रोज़ पाँच मिनट हफ़्ते के एक घंटे से बेहतर हैं। एक छोटी आदत बनाओ — फ़ज्र के बाद, या सोने से पहले।",
          },
        },
      },
    ],
  },

  // ───────────────────────── 3. THE BEAUTY OF SALAH ─────────────────────────
  {
    title: "The Beauty of Salah",
    description: "From intention to taslīm — every motion, every word, with calm and meaning.",
    category: "Salah & Worship",
    difficulty_level: "beginner",
    estimated_duration: 55,
    lessons: [
      {
        title: "Why Salah Matters",
        description: "Salah is the meeting between you and your Creator — five times a day.",
        xp_reward: 15,
        content: {
          body:
            'Salah is not a tax. It is a gift. Five times a day, you pause the world and stand before the One who made you.\n\nThe Prophet ﷺ described it: "The example of the five daily prayers is like a river flowing at the door of one of you, in which he bathes five times a day — would any dirt remain on him?" (Muslim)\n\nWhat salah does:\n• Anchors the day — Fajr, Ẓuhr, ʿAṣr, Maghrib, ʿIshāʾ — like five soft bells.\n• Cleans the heart — between every prayer, small sins fall away.\n• Builds discipline — when you can show up for salah, you can show up for anything.\n• Brings peace — "Verily, in the remembrance of Allah do hearts find rest." (Ar-Raʿd 13:28)',
          takeaway: "Prayer is a return — not a burden.",
          quiz: [
            { q: "How many obligatory prayers are there per day?", options: ["Three", "Four", "Five", "Seven"], answer: 2 },
            { q: "The Prophet ﷺ compared the five prayers to…", options: ["A mountain", "A river of cleansing", "A school", "A market"], answer: 1 },
          ],
          ayah: {
            surah: 13, surahName: "Ar-Raʿd", ayah: 28, globalNumber: 1735,
            arabic: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
            translation: "Truly, in the remembrance of Allah do hearts find rest.",
          },
          audioTranslations: {
            "hi-IN":
              "नमाज़ बोझ नहीं — तोहफ़ा है। दिन में पाँच बार आप दुनिया रोककर अपने रब के सामने खड़े होते हैं। नबी ﷺ ने फ़रमाया कि पाँच नमाज़ें एक बहती नदी की तरह हैं — जो हर बार आपको साफ़ कर देती हैं।",
          },
        },
      },
      {
        title: "Wuḍūʾ — Preparing for Prayer",
        description: "Ablution: the outer cleansing that prepares the inner stillness.",
        xp_reward: 15,
        content: {
          body:
            "Wuḍūʾ is the door to salah. The Prophet ﷺ said no prayer is accepted without it.\n\nSteps in order:\n1. Intention in the heart (no need to say it aloud).\n2. Bismillāh.\n3. Wash hands to the wrists, three times.\n4. Rinse mouth, three times.\n5. Sniff water into the nose and blow it out, three times.\n6. Wash the face from forehead to chin, ear to ear, three times.\n7. Wash arms to the elbows — right then left, three times.\n8. Wipe the head once with wet hands, and the inside/outside of the ears.\n9. Wash the feet to the ankles — right then left, three times.\n\nAfter wuḍūʾ, say:\n\"Ashhadu an lā ilāha illa-llāh, waḥdahu lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh.\"\n\nThe eight gates of Paradise open for the one who says this. (Muslim)",
          takeaway: "Outer purity prepares the heart for inner stillness.",
          quiz: [
            { q: "Which limb is washed first after the face?", options: ["Feet", "Arms", "Head", "Ears"], answer: 1 },
            { q: "After wuḍūʾ, what opens for the one who says the shahādah?", options: ["Five gates", "Seven gates", "Eight gates of Paradise", "Nothing special"], answer: 2 },
          ],
          audioTranslations: {
            "hi-IN":
              "वुज़ू नमाज़ का दरवाज़ा है। नीयत दिल में, फिर बिस्मिल्लाह। हाथ, मुँह, नाक, चेहरा, बाज़ू, सर का मसह, और पैर — सब तीन-तीन बार। आख़िर में शहादत पढ़ने से जन्नत के आठ दरवाज़े खुल जाते हैं।",
          },
        },
      },
      {
        title: "Step-by-Step: How to Pray",
        description: "Every movement and every word of one rakʿah, explained.",
        xp_reward: 25,
        content: {
          body:
            'A single rakʿah, slowly:\n\n1. Stand facing the qiblah. Raise hands, say: "Allāhu akbar".\n2. Place right hand over left on the chest.\n3. Recite the opening duʿāʾ silently: "Subḥānaka allāhumma…"\n4. Say: "Aʿūdhu billāhi minash-shayṭānir-rajīm. Bismillāhir-raḥmānir-raḥīm."\n5. Recite al-Fātiḥah, then a short surah (e.g. al-Ikhlāṣ).\n6. Rukūʿ: bow, hands on knees, back flat. Say three times: "Subḥāna rabbiyal-ʿaẓīm."\n7. Rise saying: "Samiʿa-llāhu liman ḥamidah" — then "Rabbanā wa laka-l-ḥamd."\n8. Sujūd: forehead, nose, palms, knees, toes on the floor. Say three times: "Subḥāna rabbiyal-aʿlā."\n9. Sit briefly. Sujūd again.\n10. Stand for the next rakʿah.\n\nMove slowly. Each posture is a conversation, not a checkbox.',
          takeaway: "Stillness in posture invites stillness in the heart.",
          quiz: [
            { q: "What is said when going into rukūʿ position?", options: ["Subḥāna rabbiyal-aʿlā", "Subḥāna rabbiyal-ʿaẓīm", "Bismillāh", "Alḥamdulillāh"], answer: 1 },
            { q: "Which body parts touch the floor in sujūd?", options: ["Only forehead", "Forehead, nose, palms, knees, toes", "Only hands", "Hands and head only"], answer: 1 },
            { q: "After al-Fātiḥah we recite…", options: ["Nothing", "Another short surah", "Tashahhud", "Salām"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "एक रकात धीरे-धीरे: क़िब्ले की तरफ़ खड़े हों, अल्लाहु अकबर कहें, हाथ बाँधें, सना पढ़ें, फिर सूरह फ़ातिहा और छोटी सूरत पढ़ें। फिर रुकू, क़ौमा, दो सजदे — हर हरकत आराम से। नमाज़ चेकलिस्ट नहीं, बातचीत है।",
          },
        },
      },
      {
        title: "Khushūʿ — Focus in Salah",
        description: "How to bring the heart into the prayer, not just the body.",
        xp_reward: 25,
        content: {
          body:
            'Allah says: "Successful indeed are the believers — those who have khushūʿ in their prayer." (Al-Muʾminūn 23:1–2)\n\nKhushūʿ is the calm presence of the heart with Allah during salah.\n\nPractical ways to grow it:\n• Arrive early — don\'t rush in from another world.\n• Translate al-Fātiḥah in your mind as you recite it.\n• Imagine Allah responding to each line of al-Fātiḥah (as the ḥadīth qudsī describes).\n• Slow down rukūʿ and sujūd. Sujūd is the closest a servant is to Allah.\n• When the mind wanders, gently return — don\'t scold yourself.\n• Pray as if it is your last prayer.\n\nThe Prophet ﷺ used to find his rest in salah: "O Bilāl, give us comfort by it."',
          takeaway: "Khushūʿ is not perfection — it is presence.",
          quiz: [
            { q: "Allah praises believers who have ___ in their prayer.", options: ["Speed", "Khushūʿ", "Length", "Volume"], answer: 1 },
            { q: "Sujūd is the closest the servant is to…", options: ["The ground", "Allah", "The Kaʿbah", "The qiblah"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "ख़ुशू का मतलब है — नमाज़ में दिल की मौजूदगी। जल्दबाज़ी मत करो, सूरह फ़ातिहा का तर्जुमा सोचो, सजदे को लंबा करो। जब ख़याल भटके, धीरे से वापस आ जाओ। नबी ﷺ नमाज़ में सुकून पाते थे।",
          },
        },
      },
      {
        title: "Consistency — Salah Every Day",
        description: "How to never miss a prayer — gently, sustainably.",
        xp_reward: 20,
        content: {
          body:
            "Missing prayers is one of the heaviest things. The first thing we'll be asked about on the Day of Judgement is salah.\n\nHow to stay consistent:\n• Set adhan alarms on your phone (most prayer apps do this).\n• Pray as soon as the time enters — \"early is better than perfect later.\"\n• At work or travel: every space can become a musallā.\n• If you miss a prayer, pray it as soon as you remember. No guilt — just return.\n• Keep wuḍūʾ — staying in a state of purity makes praying easier.\n\nIf you've been away from salah, start with one prayer a day. Maghrib is often easiest. Build from there. Allah loves the one who returns.",
          takeaway: "Don't aim for perfect. Aim for never quitting.",
          quiz: [
            { q: "On the Day of Judgement, the first thing we are asked about is…", options: ["Wealth", "Family", "Salah", "Fasting"], answer: 2 },
            { q: "If you miss a prayer, you should…", options: ["Skip it forever", "Pray it when you remember", "Pay a fine", "Pray double the next day only"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "नमाज़ छोड़ना सबसे भारी चीज़ों में से है। मोबाइल पर अज़ान की अलार्म लगाओ। वक़्त आते ही पढ़ो। अगर छूट जाए, तो याद आते ही क़ज़ा कर लो — बिना शर्म, सिर्फ़ वापसी। अल्लाह लौटने वालों से मोहब्बत करता है।",
          },
        },
      },
    ],
  },

  // ───────────────────────── 4. STORIES OF THE PROPHET ﷺ ─────────────────────
  {
    title: "Stories of the Prophet ﷺ",
    description: "Walk through the life of the Beloved ﷺ — from Makkah to Madīnah, with heart.",
    category: "Seerah",
    difficulty_level: "intermediate",
    estimated_duration: 60,
    lessons: [
      {
        title: "Early Life — Born an Orphan",
        description: "A childhood marked by loss, and a character that became a light.",
        xp_reward: 15,
        content: {
          body:
            'Muḥammad ﷺ was born in Makkah in the Year of the Elephant (~570 CE). His father ʿAbdullāh died before his birth. His mother Āminah passed when he was just six. His grandfather ʿAbd al-Muṭṭalib raised him for two years — then died. His uncle Abū Ṭālib became his guardian.\n\nAs a young man he worked as a shepherd, and later as a merchant. The people of Makkah called him "al-Amīn" — the trustworthy — and "as-Ṣādiq" — the truthful. Long before any revelation, his character spoke louder than his words.\n\nHe married Khadījah ﷜ at twenty-five. She was forty, a successful businesswoman, and the first person he told about the revelation. She believed him before anyone else did.',
          takeaway: "Character precedes prophethood — Allah prepared him long before Ḥirāʾ.",
          quiz: [
            { q: "What was the Prophet ﷺ known as before prophethood?", options: ["Al-Amīn", "Al-Mahdī", "Al-Khalīl", "Al-Ḥakīm"], answer: 0 },
            { q: "Who was his first wife?", options: ["ʿĀʾishah", "Khadījah", "Ḥafṣah", "Zaynab"], answer: 1 },
            { q: "Who raised him after his grandfather passed away?", options: ["His uncle Abū Ṭālib", "His mother", "His aunt", "His father"], answer: 0 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी मुहम्मद ﷺ मक्का में 570 ई. के क़रीब पैदा हुए। पैदा होने से पहले वालिद का इंतिक़ाल हुआ, छह साल की उम्र में वालिदा गुज़र गईं। उन्हें दादा ने पाला, फिर चचा अबू तालिब ने। लोग उन्हें अल-अमीन — भरोसेमंद — कहते थे, नुबूवत से पहले।",
          },
        },
      },
      {
        title: "The First Revelation — Cave Ḥirāʾ",
        description: "Jibrīl ﷺ, the word \"Iqraʾ\", and a wife who believed.",
        xp_reward: 20,
        content: {
          body:
            'At forty, the Prophet ﷺ would retreat to Cave Ḥirāʾ above Makkah to worship in solitude. One night in Ramaḍān, the angel Jibrīl ﷺ appeared and commanded: "Iqraʾ" — Read!\n\nHe replied: "I cannot read." Jibrīl embraced him tightly three times, then revealed the first verses of Sūrat al-ʿAlaq:\n\n"Read in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the Most Generous, who taught by the pen, taught man what he did not know."\n\nThe Prophet ﷺ rushed home trembling: "Zammilūnī — cover me!" Khadījah ﷜ wrapped him in a cloak and spoke the words that would comfort history: "Allah will never disgrace you. You keep ties, carry the weak, give to the poor, host guests, and stand by the truth."',
          takeaway: "The first miracle of Islam was a wife who believed.",
          quiz: [
            { q: "What was the first word revealed?", options: ["Bismillāh", "Iqraʾ (Read)", "Alḥamdulillāh", "Lā ilāha illa-llāh"], answer: 1 },
            { q: "Who comforted the Prophet ﷺ after the first revelation?", options: ["Abū Bakr", "Khadījah", "ʿUmar", "ʿAlī"], answer: 1 },
            { q: "At what age did the first revelation come?", options: ["Twenty-five", "Thirty", "Forty", "Fifty"], answer: 2 },
          ],
          ayah: {
            surah: 96, surahName: "Al-ʿAlaq", ayah: 1, globalNumber: 6125,
            arabic: "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ",
            translation: "Read in the name of your Lord who created.",
          },
          audioTranslations: {
            "hi-IN":
              "चालीस साल की उम्र में नबी ﷺ हिरा गुफ़ा में थे। जिब्रील आए और कहा: इक़रा — पढ़ो। तीन बार गले लगाने के बाद सूरह अलक़ की पहली आयतें उतरीं। नबी ﷺ काँपते हुए घर आए। ख़दीजा ﷜ ने उन्हें ढाँपा और तसल्ली दी — सबसे पहले उन्होंने यक़ीन किया।",
          },
        },
      },
      {
        title: "Years of Hardship in Makkah",
        description: "Persecution, patience, and an unshakable trust in Allah.",
        xp_reward: 25,
        content: {
          body:
            "For thirteen years, the Prophet ﷺ called Makkah to tawḥīd. He was mocked, stoned, starved, and boycotted. His followers were tortured — Bilāl ﷜ pinned under a rock in the sun, Sumayyah ﷜ killed for her faith — the first martyr in Islam.\n\nThe Year of Sorrow (ʿĀm al-Ḥuzn) took both his beloved Khadījah and his protector Abū Ṭālib in the same year.\n\nHe walked to Ṭāʾif seeking refuge. Its children pelted him with stones until his feet bled. Sitting bloodied in a garden, he made one of the most beautiful duʿāʾs ever uttered: \"O Allah, to You I complain of my weakness… if You are not angry with me, I do not care.\"\n\nFrom this lowest point, Allah took him on the Night Journey — al-Isrāʾ wa-l-Miʿrāj — to Jerusalem and through the heavens. Hardship preceded honour.",
          takeaway: "Allah is closest when the road is hardest.",
          quiz: [
            { q: "Who was the first martyr in Islam?", options: ["Bilāl", "Sumayyah", "Ḥamzah", "Yāsir"], answer: 1 },
            { q: "What was the Year of Sorrow named for?", options: ["A famine", "Loss of Khadījah and Abū Ṭālib", "A war", "A flood"], answer: 1 },
            { q: "After Ṭāʾif, the Prophet ﷺ experienced…", options: ["Hijrah immediately", "Al-Isrāʾ wa-l-Miʿrāj", "Battle of Badr", "Fatḥ Makkah"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "तेरह साल तक नबी ﷺ ने मक्का में तौहीद का दावा दिया। उन्हें सताया गया, उनके साथियों को तकलीफ़ें दी गईं। एक साल में ख़दीजा और अबू तालिब दोनों गुज़र गए — आम-उल-हुज़्न। ताइफ़ में पत्थर खाए, मगर बद्दुआ नहीं की। मुश्किल के बाद इस्रा-व-मेराज का तोहफ़ा मिला।",
          },
        },
      },
      {
        title: "Hijrah & Madīnah — A New Society",
        description: "The migration that built the first Muslim community.",
        xp_reward: 25,
        content: {
          body:
            "In 622 CE, Allah commanded the Prophet ﷺ to leave Makkah. He and Abū Bakr ﷜ hid in the Cave of Thawr while the Quraysh searched. The pursuers stood at the cave's mouth — but a spider had spun its web, and a dove nested at the entrance. Abū Bakr trembled. The Prophet ﷺ whispered the words preserved in the Qurʾān: \"Do not grieve. Allah is with us.\"\n\nIn Madīnah, the Prophet ﷺ built three things first:\n• A mosque — the centre of community life.\n• Brotherhood — pairing each Muhājir (Makkan migrant) with an Anṣārī (Madinan host).\n• A covenant — the Madīnah Charter, including Jewish tribes and others as protected members of the new society.\n\nFrom seventy people, the community grew into a civilisation rooted in justice.",
          takeaway: "Faith doesn't only believe — it builds.",
          quiz: [
            { q: "What is the migration to Madīnah called?", options: ["Fatḥ", "Hijrah", "Isrāʾ", "Miʿrāj"], answer: 1 },
            { q: "Who hid in the Cave of Thawr with the Prophet ﷺ?", options: ["ʿUmar", "Abū Bakr", "ʿAlī", "ʿUthmān"], answer: 1 },
            { q: "The three things the Prophet ﷺ built first in Madīnah were…", options: ["Markets, walls, army", "Mosque, brotherhood, covenant", "Schools, hospitals, banks", "Palaces, gardens, roads"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "622 ई. में नबी ﷺ ने अबू बकर के साथ मदीना की तरफ़ हिजरत की। ग़ार-ए-सौर में छुप गए। दुश्मन क़रीब आ गए, मगर अल्लाह ने हिफ़ाज़त की। मदीना में पहले मस्जिद बनी, फिर भाईचारा, फिर मदीना का चार्टर — एक नया समाज, इंसाफ़ पर खड़ा।",
          },
        },
      },
      {
        title: "Lessons from the Seerah",
        description: "Mercy, patience, leadership — what his life still teaches us today.",
        xp_reward: 25,
        content: {
          body:
            'When the Prophet ﷺ conquered Makkah after years of persecution, he stood at the Kaʿbah surrounded by his enemies and asked them: "What do you think I will do with you?" They said: "A noble brother, son of a noble brother." He replied: "Go, you are free."\n\nThis is the Prophet ﷺ. Not weakness — strength held back by mercy.\n\nThe Qurʾān describes him: "We sent you only as a mercy to the worlds." (Al-Anbiyāʾ 21:107)\n\nThree of his timeless lessons:\n• Mercy with the weak — he kissed children, served his family, mended his own clothes.\n• Patience in adversity — he never despaired, even at Ṭāʾif.\n• Justice for all — even his enemies were treated fairly.\n\nTo love him is not just to celebrate him. It is to live like him.',
          takeaway: "He is not a story to read — he is a way to walk.",
          quiz: [
            { q: "When the Prophet ﷺ conquered Makkah, he said to its people…", options: ["You are punished", "Go, you are free", "You are exiled", "You must pay"], answer: 1 },
            { q: "The Qurʾān calls the Prophet ﷺ a mercy to…", options: ["The Arabs", "His family", "The worlds", "Madīnah"], answer: 2 },
          ],
          ayah: {
            surah: 21, surahName: "Al-Anbiyāʾ", ayah: 107, globalNumber: 2483,
            arabic: "وَمَآ أَرْسَلْنَـٰكَ إِلَّا رَحْمَةً لِّلْعَـٰلَمِينَ",
            translation: "We sent you only as a mercy to the worlds.",
          },
          audioTranslations: {
            "hi-IN":
              "मक्का फ़तह के दिन नबी ﷺ ने अपने दुश्मनों से कहा: जाओ, तुम सब आज़ाद हो। यही उनका किरदार है — ताक़त, मगर रहम के साथ। क़ुरआन कहता है: हमने आपको तमाम जहानों के लिए रहमत बनाकर भेजा। उनसे मोहब्बत का मतलब है — उनकी तरह जीना।",
          },
        },
      },
    ],
  },

  // ───────────────────────── 5. CHARACTER & AKHLAQ ──────────────────────────
  {
    title: "Character & Akhlaq",
    description: "The inner work — patience, honesty, mercy, humility. Become beautiful inside.",
    category: "Character Development",
    difficulty_level: "beginner",
    estimated_duration: 40,
    lessons: [
      {
        title: "Why Character Comes First",
        description: 'The Prophet ﷺ said: "I was only sent to perfect noble character."',
        xp_reward: 15,
        content: {
          body:
            'The Prophet ﷺ summarised his entire mission in one sentence: "I was only sent to perfect noble character." (Aḥmad)\n\nWorship without good character is incomplete. You can pray a thousand rakaʿāt, but if your tongue wounds, your dealings cheat, your heart envies — something essential is missing.\n\nThe Prophet ﷺ said: "The heaviest thing on the scales on the Day of Judgement is good character." (Tirmidhī)\n\nAkhlāq is not natural talent. It is daily training:\n• A small pause before reacting in anger.\n• A choice to say the kind thing.\n• A refusal to talk about people behind their backs.\n• A return to istighfār when you slip.\n\nThe nicest people in this world are usually the ones who worked hardest on themselves.',
          takeaway: "Worship without character is a candle without flame.",
          quiz: [
            { q: 'The Prophet ﷺ said he was sent to perfect…', options: ["Wealth", "Knowledge", "Noble character", "Politics"], answer: 2 },
            { q: "The heaviest thing on the scales on Judgement Day is…", options: ["Wealth", "Good character", "Fasting", "Beauty"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी ﷺ ने अपने पूरे मिशन को एक जुमले में बयान किया: मैं अच्छे अख़्लाक़ की तकमील के लिए भेजा गया हूँ। बिना अख़्लाक़ के इबादत अधूरी है। क़यामत के तराज़ू पर सबसे भारी चीज़ अच्छा अख़्लाक़ है।",
          },
        },
      },
      {
        title: "Controlling Anger",
        description: "The strongest person is the one who controls themselves when angry.",
        xp_reward: 20,
        content: {
          body:
            'A man came to the Prophet ﷺ and said: "Advise me." He said: "Do not get angry." The man asked again. The Prophet ﷺ said: "Do not get angry." (Bukhārī)\n\nAnger is human. Acting on anger is the problem.\n\nThe Prophet ﷺ taught practical tools:\n• If you are standing, sit down. If sitting, lie down.\n• Make wuḍūʾ — water cools the fire.\n• Stay silent. ("Whoever stays silent is saved.")\n• Seek refuge: "Aʿūdhu billāhi minash-shayṭānir-rajīm."\n\nA scenario:\nSomeone cuts you off in traffic. Your blood rises. Pause. Take a breath. Say in your heart: "Yā Allah, calm me, and forgive them." Watch how the moment passes. You kept your dignity. That moment was worship.\n\nThe strongest person is not the one who wrestles others — it is the one who controls themselves when angry. (Bukhārī)',
          takeaway: "Strength is not in striking back. It is in pausing.",
          quiz: [
            { q: 'The Prophet ﷺ\'s repeated advice to a man asking for guidance was…', options: ["Pray more", "Do not get angry", "Travel", "Give charity"], answer: 1 },
            { q: "When angry, the Prophet ﷺ recommended to…", options: ["Shout louder", "Sit down or make wuḍūʾ", "Walk away forever", "Complain to friends"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "एक शख़्स ने नसीहत माँगी। नबी ﷺ ने तीन बार कहा: ग़ुस्सा मत करो। ग़ुस्सा इंसानी है, मगर उस पर अमल करना मसला है। खड़े हो तो बैठ जाओ, बैठे हो तो लेट जाओ, वुज़ू कर लो, ख़ामोश रहो। असली ताक़त वही है जो ग़ुस्से में ख़ुद को रोक ले।",
          },
        },
      },
      {
        title: "Honesty & Integrity",
        description: "Truth in word, in business, and in the secret corners of the heart.",
        xp_reward: 20,
        content: {
          body:
            'The Prophet ﷺ said: "Truthfulness leads to righteousness, and righteousness leads to Paradise. A man keeps speaking the truth until he is written with Allah as a truthful one." (Bukhārī)\n\nHonesty has three layers:\n\n1. Honesty in words — don\'t lie, even in jest. The Prophet ﷺ once said he could not stand a man who lies to make people laugh.\n\n2. Honesty in dealings — don\'t cheat in business, exams, work hours. "Whoever cheats us is not of us." (Muslim)\n\n3. Honesty with yourself — don\'t pretend to be more spiritual, more knowledgeable, or more okay than you are. Allah loves truthfulness with Him.\n\nA truthful person sleeps lightly. A liar always has a story to remember. The Prophet ﷺ was called as-Ṣādiq al-Amīn before anyone called him a prophet.',
          takeaway: "A truthful heart is a peaceful heart.",
          quiz: [
            { q: 'The Prophet ﷺ said truthfulness leads to…', options: ["Wealth", "Righteousness and Paradise", "Fame", "Power"], answer: 1 },
            { q: "Cheating in business is described in the ḥadīth as…", options: ["A small mistake", "Acceptable in trade", "Not of us (the Muslims)", "Only forbidden on Fridays"], answer: 2 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी ﷺ ने फ़रमाया: सच्चाई नेकी की तरफ़ ले जाती है, और नेकी जन्नत की तरफ़। मज़ाक़ में भी झूठ मत बोलो। लेन-देन में बेईमानी मत करो। और सबसे ज़रूरी — ख़ुद से सच्चे रहो। सच्चा दिल सुकून का दिल है।",
          },
        },
      },
      {
        title: "Gratitude & Humility",
        description: "Two qualities that bring everything else into balance.",
        xp_reward: 20,
        content: {
          body:
            'Allah says: "If you are grateful, I will increase you." (Ibrāhīm 14:7)\n\nGratitude is not just for big things. It is noticing the small ones: that you woke up, that your body works, that there is food on the plate, that you have someone to call.\n\nA daily habit: list three things you\'re grateful for after each Fajr.\n\nHumility (tawāḍuʿ) is the second half of the same coin. The Prophet ﷺ said: "No one humbles themselves for Allah except that Allah raises them." (Muslim)\n\nSigns of humility:\n• You take advice from anyone, regardless of their position.\n• You apologise without needing to be right.\n• You sit with the poor and the rich the same way.\n\nArrogance, on the other hand, is the sin of Iblīs. The Prophet ﷺ said: "No one will enter Paradise who has an atom\'s weight of arrogance in their heart." (Muslim)',
          takeaway: "The grateful and humble heart is the heart Allah loves.",
          quiz: [
            { q: 'Allah says: "If you are grateful, I will ___ you."', options: ["Forget", "Increase", "Test", "Lower"], answer: 1 },
            { q: "Arrogance was the sin of…", options: ["Ādam", "Iblīs", "Mūsā", "ʿĪsā"], answer: 1 },
          ],
          ayah: {
            surah: 14, surahName: "Ibrāhīm", ayah: 7, globalNumber: 1757,
            arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
            translation: "If you are grateful, I will surely increase you.",
          },
          audioTranslations: {
            "hi-IN":
              "अल्लाह फ़रमाता है: अगर तुम शुक्र करोगे, मैं ज़रूर बढ़ाऊँगा। शुक्र छोटी चीज़ों में है — साँस, खाना, अपने लोग। हर फ़ज्र के बाद तीन चीज़ें गिनो। और तवाज़ो: नबी ﷺ ने फ़रमाया, जो अल्लाह के लिए झुक जाए, अल्लाह उसे बुलंद कर देता है।",
          },
        },
      },
      {
        title: "Daily Character Habits",
        description: "Small daily moves that shape a beautiful soul.",
        xp_reward: 20,
        content: {
          body:
            "The Prophet ﷺ said: \"The believers most perfect in faith are those best in character.\" (Tirmidhī)\n\nA daily akhlāq practice:\n\nMorning:\n• Smile at the first person you meet — it is a charity (ḥadīth).\n• Say something kind to your parents.\n• Greet your spouse and children warmly.\n\nThroughout the day:\n• When speaking about others, ask: would I say this to their face? Would Allah be pleased?\n• Hold doors. Make space. Give the better seat.\n• Forgive small slights before sleeping.\n\nEvening:\n• Reflect: where did I fall short today? Make istighfār.\n• Where was I kind today? Thank Allah for tawfīq.\n\nCharacter is built one small choice at a time. The Prophet ﷺ\'s wife ʿĀʾishah ﷜ described him: \"His character was the Qurʾān.\" Imagine — to live in such a way that those who love you can say the same.",
          takeaway: "Character is what you do when nobody is watching.",
          quiz: [
            { q: "The most perfect believers in faith are those…", options: ["Richest", "Best in character", "Most knowledgeable", "Most travelled"], answer: 1 },
            { q: "ʿĀʾishah ﷜ described the Prophet ﷺ\'s character as…", options: ["The sword", "The Qurʾān", "The desert", "The night"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "नबी ﷺ ने फ़रमाया: ईमान में सबसे कामिल वो हैं जिनका अख़्लाक़ सबसे अच्छा है। रोज़ की प्रैक्टिस: मुस्कुराओ, माँ-बाप से नर्म बोलो, दूसरों के बारे में सोच-समझकर बात करो, छोटी बातें माफ़ कर दो। आइशा ﷜ ने नबी ﷺ के बारे में कहा: उनका अख़्लाक़ क़ुरआन था।",
          },
        },
      },
    ],
  },

  // ───────────────────────── 6. ARABIC LETTERS ──────────────────────────────
  {
    title: "Arabic Letters",
    description: "Learn the Arabic alphabet gently — your first step to reading the Qurʾān.",
    category: "Arabic Basics",
    difficulty_level: "beginner",
    estimated_duration: 45,
    lessons: [
      {
        title: "Meeting the Alphabet",
        description: "An introduction to the 28 letters of Arabic — shapes and sounds.",
        xp_reward: 15,
        content: {
          body:
            "Arabic has 28 letters. They are written from right to left.\n\nUnlike English, each Arabic letter has up to four shapes depending on its position in a word:\n• Standalone\n• At the beginning\n• In the middle\n• At the end\n\nThis sounds harder than it is. The core shape stays recognisable; only small connectors change.\n\nThe full alphabet, in order:\nا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي\n\nDon't try to memorise them all today. Start with the first six: alif, bā, tā, thā, jīm, ḥā. Spend a week with these. Recognise them anywhere you see them.\n\nTip: the Qurʾān always uses the same beautiful script. Once you know a letter, you can find it on any page.",
          takeaway: "Six letters this week. The rest will come gently.",
          quiz: [
            { q: "How many letters are in the Arabic alphabet?", options: ["24", "26", "28", "30"], answer: 2 },
            { q: "Arabic is written from…", options: ["Left to right", "Right to left", "Top to bottom", "Bottom to top"], answer: 1 },
            { q: "Each letter can have up to how many shapes?", options: ["One", "Two", "Three", "Four"], answer: 3 },
          ],
          audioTranslations: {
            "hi-IN":
              "अरबी में 28 अक्षर हैं। दाएँ से बाएँ लिखी जाती है। हर अक्षर के चार रूप हो सकते हैं — अकेला, शुरू में, बीच में, और आख़िर में। मुश्किल नहीं है। पहले छह अक्षरों से शुरू करो: अलिफ़, बा, ता, सा, जीम, हा।",
          },
        },
      },
      {
        title: "Letter Sounds — Listen & Repeat",
        description: "Each Arabic letter has a precise sound. Pronunciation matters.",
        xp_reward: 20,
        content: {
          body:
            "Arabic sounds are precise. Some have no direct English equivalent:\n\n• ع (ʿayn) — a deep sound from the throat.\n• ح (ḥā) — a strong, breathy h from the chest.\n• ق (qāf) — a deep k from the back of the tongue.\n• ض (ḍād) — sometimes called the unique letter of Arabic; a heavy d.\n• ص (ṣād), ط (ṭā), ظ (ẓā) — heavy, full versions of s, t, dh.\n\nTraining your tongue takes weeks, not days. That's fine.\n\nMethod:\n1. Listen to a native reciter say each letter slowly.\n2. Repeat aloud, exaggerating the sound.\n3. Record yourself and compare.\n4. Don't be afraid to sound silly — children learn this way too.\n\nWhen you pray, every letter of the Qurʾān you pronounce earns reward. Even imperfect attempts are loved by Allah.",
          takeaway: "Train your tongue gently. Allah loves every attempt.",
          quiz: [
            { q: "ع (ʿayn) is pronounced from the…", options: ["Lips", "Throat", "Teeth", "Tongue tip"], answer: 1 },
            { q: "ق (qāf) is a deep k from the…", options: ["Front of the mouth", "Lips", "Back of the tongue", "Teeth"], answer: 2 },
          ],
          audioTranslations: {
            "hi-IN":
              "अरबी की आवाज़ें ठीक-ठीक हैं। कुछ अंग्रेज़ी में नहीं हैं — जैसे ‘ऐन, हा, क़ाफ़, साद, ता, ज़ा। जुबान की ट्रेनिंग में हफ़्ते लगते हैं। किसी अच्छे क़ारी को सुनो, धीरे-धीरे दोहराओ। हर ग़लत कोशिश भी अल्लाह को प्यारी है।",
          },
        },
      },
      {
        title: "Joining Letters",
        description: "How letters connect to form words.",
        xp_reward: 20,
        content: {
          body:
            "Most Arabic letters connect on both sides. A few only connect from the right side (so the next letter starts fresh): ا د ذ ر ز و.\n\nExample — the word كَتَبَ (kataba — \"he wrote\"):\n• ك (kāf) at the beginning\n• ت (tā) in the middle\n• ب (bā) at the end\n\nNotice how each letter's shape slightly adapts to its position.\n\nReading practice: try sounding out بَيْت (bayt — house), كِتَاب (kitāb — book), قَلَم (qalam — pen).\n\nDon't translate at first — just sound the letters out. Reading flow will develop. Every recitation builds the muscle.",
          takeaway: "Letters dance into words. You'll feel it after a week of practice.",
          quiz: [
            { q: "Which letter only connects from the right side?", options: ["ب", "ت", "ا", "ل"], answer: 2 },
            { q: 'The word كَتَبَ means…', options: ["Read", "Wrote", "Spoke", "Walked"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "ज़्यादातर अरबी अक्षर दोनों तरफ़ से जुड़ते हैं। मगर कुछ — अलिफ़, दाल, ज़ाल, रा, ज़ा, वाव — सिर्फ़ दाहिनी तरफ़ से जुड़ते हैं। पहले बस आवाज़ निकालो। तर्जुमा बाद में। हर कोशिश से रवानी आएगी।",
          },
        },
      },
      {
        title: "Ḥarakāt — The Short Vowels",
        description: "Fatḥah, kasrah, ḍammah — the tiny marks that give letters life.",
        xp_reward: 20,
        content: {
          body:
            "Arabic letters by themselves are silent shapes. Small marks (ḥarakāt) above or below them tell you the vowel sound.\n\nThe three short vowels:\n• Fatḥah (◌َ) — a short \"a\" sound, written above the letter. بَ = ba.\n• Kasrah (◌ِ) — a short \"i\" sound, written below the letter. بِ = bi.\n• Ḍammah (◌ُ) — a short \"u\" sound, written above. بُ = bu.\n\nOther important marks:\n• Sukūn (◌ْ) — no vowel; the letter is silent/stopped.\n• Shaddah (◌ّ) — the letter is doubled.\n• Tanwīn — double fatḥah/kasrah/ḍammah for an \"-an / -in / -un\" ending.\n\nPractice:\nبَ بِ بُ — ba bi bu\nتَ تِ تُ — ta ti tu\nكَتَبَ — ka-ta-ba (he wrote)\n\nOnce ḥarakāt click, the Qurʾān starts to open like a window.",
          takeaway: "Ḥarakāt are the heartbeat of every Arabic word.",
          quiz: [
            { q: "The fatḥah sound is…", options: ['"a"', '"i"', '"u"', '"e"'], answer: 0 },
            { q: "Kasrah is written…", options: ["Above the letter", "Below the letter", "Inside the letter", "Beside the letter"], answer: 1 },
            { q: "Shaddah means the letter is…", options: ["Silent", "Doubled", "Skipped", "Whispered"], answer: 1 },
          ],
          audioTranslations: {
            "hi-IN":
              "अकेले अक्षर ख़ामोश होते हैं। हरकात — फ़त्हा (अ), कसरा (इ), ज़म्मा (उ) — उन्हें आवाज़ देते हैं। बा-बि-बु, ता-ति-तु। सुकून का मतलब है रुकना, और शद्दा का मतलब है दो बार। जब हरकात समझ आ जाएँ, क़ुरआन खिड़की की तरह खुलने लगता है।",
          },
        },
      },
      {
        title: "Reading Your First Qurʾān Words",
        description: "Putting it all together — sounding out real Qurʾānic words.",
        xp_reward: 25,
        content: {
          body:
            "You're ready. Let's read together — slowly:\n\n• اللّٰه — Allāh\n• الرَّحْمٰن — ar-Raḥmān (the Most Merciful)\n• الرَّحِيم — ar-Raḥīm (the Most Compassionate)\n• الْحَمْدُ لِلّٰه — al-ḥamdu lillāh (all praise is for Allah)\n• بِسْمِ اللّٰهِ — bismi-llāh (in the name of Allah)\n\nNow the opening of al-Fātiḥah:\n\nبِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nbismi-llāhi r-raḥmāni r-raḥīm\n\nالْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِينَ\nal-ḥamdu lillāhi rabbi-l-ʿālamīn\n\nDon't worry about speed. Don't worry about perfection. The fact that you sounded these words is already worship.\n\nNext steps:\n• Read these five lines daily for one week.\n• Then move to Sūrat al-Ikhlāṣ (4 short verses).\n• Then al-Falaq and an-Nās.\n\nA whole world is opening. Welcome.",
          takeaway: "You just read the words of Allah. That is a beginning worth celebrating.",
          quiz: [
            { q: 'How do you say "in the name of Allah" in Arabic?', options: ["Alḥamdulillāh", "Bismillāh", "Subḥān Allāh", "Allāhu akbar"], answer: 1 },
            { q: "ar-Raḥmān means…", options: ["The Wise", "The Most Merciful", "The Creator", "The King"], answer: 1 },
          ],
          ayah: {
            surah: 1, surahName: "Al-Fātiḥah", ayah: 1, globalNumber: 1,
            arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
            translation: "In the name of Allah, the Most Merciful, the Most Compassionate.",
          },
          audioTranslations: {
            "hi-IN":
              "अब आप तैयार हैं। धीरे-धीरे पढ़ो: अल्लाह, अर्रहमान, अर्रहीम, अल्हम्दु लिल्लाह, बिस्मिल्लाह। फिर सूरह फ़ातिहा की पहली दो आयतें। रफ़्तार की चिंता मत करो — आपने अल्लाह के कलाम के अक्षर निकाले हैं। यह इबादत है। मुबारक हो।",
          },
        },
      },
    ],
  },
];

// ============================================================================
// Server functions: seed (idempotent + re-seed on version bump) and reset
// ============================================================================

let seedRunning = false;

async function seedAll(): Promise<number> {
  let seeded = 0;
  for (let i = 0; i < SEED.length; i++) {
    const p = SEED[i];
    const { data: path, error: pErr } = await supabaseAdmin
      .from("learning_paths")
      .insert({
        title: p.title,
        description: p.description,
        category: p.category ?? "Foundations",
        difficulty_level: p.difficulty_level,
        estimated_duration: p.estimated_duration,
        order_index: i + 1,
        is_published: true,
      })
      .select("id")
      .single();
    if (pErr || !path) continue;

    const rows = p.lessons.map((l, idx) => ({
      learning_path_id: path.id,
      title: l.title,
      description: l.description,
      content: l.content as never,
      xp_reward: l.xp_reward,
      order_index: idx + 1,
    }));
    const { error: lErr } = await supabaseAdmin.from("lessons").insert(rows);
    if (!lErr) seeded += rows.length;
  }
  return seeded;
}

/**
 * Idempotent seed. Also re-seeds when CONTENT_VERSION changes — uses a
 * marker row in `app_settings` if present, otherwise falls back to count-only.
 */
export const seedLearnIfEmpty = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ ok: boolean; seeded: number; reseeded?: boolean }> => {
    if (seedRunning) return { ok: true, seeded: 0 };
    seedRunning = true;
    try {
      const { count } = await supabaseAdmin
        .from("learning_paths")
        .select("id", { count: "exact", head: true });

      // Check stored content version (best-effort; ignore if table absent)
      let storedVersion: string | null = null;
      try {
        const { data } = await supabaseAdmin
          .from("app_settings" as never)
          .select("value")
          .eq("key", "learn_content_version")
          .maybeSingle();
        storedVersion = (data as { value?: string } | null)?.value ?? null;
      } catch {
        /* table may not exist — skip */
      }

      const empty = (count ?? 0) === 0;
      const versionStale = storedVersion !== null && storedVersion !== CONTENT_VERSION;

      if (!empty && !versionStale) return { ok: true, seeded: 0 };

      let reseeded = false;
      if (!empty && versionStale) {
        // Wipe and re-seed when version bumps.
        await supabaseAdmin.from("lessons").delete().not("id", "is", null);
        await supabaseAdmin.from("learning_paths").delete().not("id", "is", null);
        reseeded = true;
      }

      const seeded = await seedAll();

      // Best-effort: record current version
      try {
        await supabaseAdmin
          .from("app_settings" as never)
          .upsert([{ key: "learn_content_version", value: CONTENT_VERSION }] as never);
      } catch {
        /* ignore */
      }

      return { ok: true, seeded, reseeded };
    } finally {
      seedRunning = false;
    }
  },
);

/**
 * Force a full reset: wipe and re-seed all learning paths and lessons.
 * Intended for one-shot content migrations.
 */
export const reseedLearn = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ ok: boolean; seeded: number }> => {
    if (seedRunning) return { ok: false, seeded: 0 };
    seedRunning = true;
    try {
      await supabaseAdmin.from("lessons").delete().not("id", "is", null);
      await supabaseAdmin.from("learning_paths").delete().not("id", "is", null);
      const seeded = await seedAll();
      try {
        await supabaseAdmin
          .from("app_settings" as never)
          .upsert([{ key: "learn_content_version", value: CONTENT_VERSION }] as never);
      } catch {
        /* ignore */
      }
      return { ok: true, seeded };
    } finally {
      seedRunning = false;
    }
  },
);
