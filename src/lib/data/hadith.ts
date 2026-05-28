// Hadith learning ecosystem — curated, beginner-friendly, organized by theme.

export type Authenticity = "Sahih" | "Hasan" | "Daif";

export interface HadithLesson {
  id: string;
  arabic: string;
  transliteration?: string;
  translation: string;
  source: string; // e.g. "Sahih al-Bukhari 1"
  narrator: string;
  authenticity: Authenticity;
  simpleExplanation: string;
  deepExplanation: string;
  practicalLessons: string[];
  reflection: string;
  modernApplication: string;
  xpReward: number;
}

export interface HadithCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string; // lucide name
  hadiths: HadithLesson[];
}

const h = (
  id: string, arabic: string, translation: string,
  source: string, narrator: string, authenticity: Authenticity,
  simple: string, deep: string, lessons: string[], reflection: string, modern: string,
  xp = 30,
): HadithLesson => ({
  id, arabic, translation, source, narrator, authenticity,
  simpleExplanation: simple, deepExplanation: deep,
  practicalLessons: lessons, reflection, modernApplication: modern, xpReward: xp,
});

export const HADITH_CATEGORIES: HadithCategory[] = [
  {
    id: "intro", title: "Introduction to Hadith",
    subtitle: "What is Sunnah, and why does it matter?",
    description: "Begin your Hadith journey by understanding what a Hadith is, how it was preserved, and how to read it.",
    icon: "BookOpenText",
    hadiths: [
      h("intro-1",
        "إِنَّمَا ٱلْأَعْمَالُ بِٱلنِّيَّاتِ، وَإِنَّمَا لِكُلِّ ٱمْرِئٍ مَا نَوَىٰ",
        "Actions are only by intentions, and every person will have only what they intended.",
        "Sahih al-Bukhari 1, Sahih Muslim 1907",
        "ʿUmar ibn al-Khaṭṭāb (RA)", "Sahih",
        "Every action — small or great — is weighed by the intention behind it.",
        "The first Hadith of Sahih al-Bukhari. The scholars said: it is one third of all knowledge. Why? Because deeds have three components — intention, action, and sincerity — and intention covers them all. A small act done sincerely for Allah outweighs a great act done for show.",
        ["Pause before any major action and quietly correct your niyyah.", "The same act can be worship or waste — intention decides.", "Do not delay good waiting for the 'perfect' intention; renew it as you go."],
        "If I am not paid for an act, would I still do it for Allah? If yes — my intention is becoming pure.",
        "Before posting online, before helping someone, before praying — ask once: 'For whom?' That one second can transform an ordinary day into a Day of Light.",
        40),
      h("intro-2",
        "ٱلدِّينُ ٱلنَّصِيحَةُ",
        "The religion is sincerity.",
        "Sahih Muslim 55",
        "Tamīm ad-Dārī (RA)", "Sahih",
        "Islam, at its core, is sincere goodwill — toward Allah, His Book, His Messenger ﷺ, the leaders of Muslims, and the common people.",
        "Naṣīḥah means more than 'advice' — it is the unbreakable thread of honesty and care that runs through every relationship. Sincere to Allah by tawḥīd. Sincere to the Qur'an by living it. Sincere to people by wanting for them what we want for ourselves.",
        ["Speak the truth gently, even when uncomfortable.", "Don't congratulate someone on something you know will harm them.", "Pray for people behind their backs."],
        "Am I sincere — or am I performing?",
        "In an age of curated images, sincerity is a quiet revolution.",
        35),
      h("intro-3",
        "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ ٱللَّٰهُ لَهُ بِهِ طَرِيقًا إِلَىٰ ٱلْجَنَّةِ",
        "Whoever travels a path seeking knowledge — Allah will ease for him a path to Paradise.",
        "Sahih Muslim 2699",
        "Abū Hurayrah (RA)", "Sahih",
        "Seeking sacred knowledge is itself a road to Jannah.",
        "Every minute spent learning the religion is recorded as worship. The angels lower their wings out of love for the seeker of knowledge. Knowledge here means knowledge of Allah, His Messenger ﷺ, and how to please Him.",
        ["Set a daily knowledge minimum — even 5 minutes.", "Teach what you learn; teaching is the seal of learning.", "Choose teachers carefully — knowledge transmits with the heart."],
        "Allah only opens this door for those who knock.",
        "Reading this lesson right now is the angel's wing under your feet.",
        30),
    ],
  },
  {
    id: "collections", title: "Major Hadith Collections",
    subtitle: "The trusted books of the Sunnah.",
    description: "Meet the giants who preserved the Hadith — Bukhari, Muslim, Nawawi, and more — and their landmark collections.",
    icon: "Library",
    hadiths: [
      h("col-1",
        "بُنِىَ ٱلْإِسْلَامُ عَلَىٰ خَمْسٍ",
        "Islam is built on five: the testimony that there is no god but Allah and that Muhammad is His Messenger, establishing the prayer, giving zakat, pilgrimage to the House, and fasting Ramadan.",
        "Sahih al-Bukhari 8, Sahih Muslim 16",
        "Ibn ʿUmar (RA)", "Sahih",
        "The five pillars are the foundation — without them, the building has no base.",
        "Imam Bukhari (d. 256 AH) traveled for years collecting 600,000 narrations and recorded only ~7,000 that met his strict criteria. He included this Hadith near the start because it maps the visible structure of practice.",
        ["Audit your five pillars yearly — strengthen the weakest.", "Don't skip a pillar waiting for the others to be perfect.", "Connect each pillar to its purpose."],
        "A house is only as strong as its foundation. So is my faith.",
        "Track your pillars like you track fitness. Honest measurement breeds growth.",
        35),
      h("col-2",
        "مَنْ كَانَ يُؤْمِنُ بِٱللَّٰهِ وَٱلْيَوْمِ ٱلْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
        "Sahih al-Bukhari 6018, Sahih Muslim 47",
        "Abū Hurayrah (RA)", "Sahih",
        "Faith is shown in what we choose to say — and what we choose not to say.",
        "Imam Nawawi placed this Hadith in his famous Forty as a complete adab of speech. Faith and speech are bound: the believer's tongue is restrained by his awareness of Allah's hearing.",
        ["Before speaking, ask: is it true, kind, necessary?", "Silence is sometimes the greatest worship.", "Train yourself to leave gossip mid-sentence."],
        "If my words were weighed today, would they tip toward khayr — or toward harm?",
        "Apply this rule to your messages too: type, then pause, then send only what is good.",
        30),
    ],
  },
  {
    id: "character", title: "Character & Manners",
    subtitle: "The best of you are the best in character.",
    description: "Hadith on akhlāq — the manners that define a believer.",
    icon: "Heart",
    hadiths: [
      h("ch-1",
        "إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا",
        "Indeed, the best of you are the best of you in character.",
        "Sahih al-Bukhari 3559",
        "ʿAbdullāh ibn ʿAmr (RA)", "Sahih",
        "Excellence in Islam is measured by how you treat others — not by how loudly you worship.",
        "The Prophet ﷺ was sent to perfect character. The early Muslims understood that ʿibādah without akhlāq is incomplete. A person of great character is praised in this world and beloved to Allah in the next.",
        ["Smile first.", "Greet even those who don't greet you.", "Hold your tongue when angry — count to ten silently."],
        "My salah may shape my day, but my character shapes who I become.",
        "Audit your character weekly: how did I treat my family, strangers, and the difficult people?",
        35),
      h("ch-2",
        "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
        "None of you truly believes until he loves for his brother what he loves for himself.",
        "Sahih al-Bukhari 13, Sahih Muslim 45",
        "Anas ibn Mālik (RA)", "Sahih",
        "Real faith expands the heart beyond the self.",
        "This is the standard of complete belief. Not 'tolerate' — but actively wish for them what you wish for yourself: forgiveness, success, ease, Jannah.",
        ["Make duʿā for a friend the way you'd make it for yourself.", "Celebrate other people's success — sincerely.", "If you wouldn't accept it for yourself, don't do it to them."],
        "Where does my love for myself end, and where does my love for others begin?",
        "Try this for one week: every time you pray for yourself, pray the same for someone else.",
        40),
    ],
  },
  {
    id: "prayer", title: "Prayer & Worship",
    subtitle: "The light of the heart.",
    description: "Hadith on salah, dhikr, and the spiritual life.",
    icon: "Sparkles",
    hadiths: [
      h("pr-1",
        "أَوَّلُ مَا يُحَاسَبُ بِهِ ٱلْعَبْدُ يَوْمَ ٱلْقِيَامَةِ مِنْ عَمَلِهِ صَلَاتُهُ",
        "The first matter the servant will be brought to account for on the Day of Judgment is his prayer.",
        "Sunan an-Nasa'i 465",
        "Abū Hurayrah (RA)", "Sahih",
        "Prayer is the first thing measured — fix it first, and everything else falls into place.",
        "If the prayer is sound, the rest of the deeds are accepted. If the prayer fails, the rest fail with it. This is why the salah is called the pillar of the religion.",
        ["Pray on time, not 'when free'.", "Improve the quality of one prayer per day this week.", "Never skip a prayer for sleep, screen, or work."],
        "What I do first reveals what I value most.",
        "Set prayer alarms with khushūʿ reminders, not just times.",
        35),
      h("pr-2",
        "أَفْضَلُ ٱلذِّكْرِ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
        "The best of remembrance is: Lā ilāha illā Llāh.",
        "Sunan at-Tirmidhi 3383",
        "Jābir ibn ʿAbdillāh (RA)", "Hasan",
        "The greatest words a tongue can repeat.",
        "This phrase contains both negation and affirmation — denying every false god and affirming the One. It is the kalimah of tawḥīd. The Prophet ﷺ said whoever's last words are this enters Paradise.",
        ["Repeat throughout the day — under your breath while walking.", "Reflect on each part: 'no god' — what am I worshipping besides Him?", "Make it your dhikr after fard salah."],
        "These five syllables can be heavier on the scale than mountains of gold.",
        "Replace one social-media scroll with one minute of this dhikr.",
        30),
    ],
  },
  {
    id: "mercy", title: "Mercy & Kindness",
    subtitle: "Allah is merciful to the merciful.",
    description: "Hadith on raḥmah — to people, to animals, to ourselves.",
    icon: "Heart",
    hadiths: [
      h("me-1",
        "ٱلرَّاحِمُونَ يَرْحَمُهُمُ ٱلرَّحْمَٰنُ، ٱرْحَمُوا مَنْ فِى ٱلْأَرْضِ يَرْحَمْكُمْ مَنْ فِى ٱلسَّمَاءِ",
        "The merciful are shown mercy by the Most Merciful. Show mercy to those on earth, and the One above the heavens will show mercy to you.",
        "Sunan Abi Dawud 4941, Tirmidhi 1924",
        "ʿAbdullāh ibn ʿAmr (RA)", "Sahih",
        "Mercy is a currency — what you spend on earth returns from heaven.",
        "Allah's name ar-Raḥmān derives from raḥmah. He places His mercy where mercy lives. The Prophet ﷺ extended this to animals, neighbors, and strangers — not only fellow believers.",
        ["Be gentle with children, elders, and animals.", "Forgive someone today who hasn't apologized.", "Speak softly to those who serve you."],
        "Every harshness costs me from a balance I can't see — but Allah does.",
        "Your patience with one difficult person may be your ticket out of a difficult moment with Allah.",
        35),
    ],
  },
  {
    id: "family", title: "Family & Relationships",
    subtitle: "The home is where Islam is lived.",
    description: "Hadith on parents, spouses, children, and neighbors.",
    icon: "Users",
    hadiths: [
      h("fa-1",
        "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ",
        "The best of you is the one who is best to his family.",
        "Sunan at-Tirmidhi 3895",
        "ʿĀ'ishah (RA)", "Sahih",
        "Public goodness is not enough — the home is the real measure.",
        "The Prophet ﷺ was the gentlest in his home. He helped with chores, played with children, was patient with his wives. He never struck a servant. The home is the place where masks fall off — what we are there is who we truly are.",
        ["Greet your family with the same warmth you'd greet a guest.", "Help with one household task today without being asked.", "Speak to your spouse the way you'd want to be remembered."],
        "If my family wrote my eulogy honestly, what would it say?",
        "Replace 'I'm too tired' with one small act of love each night.",
        35),
      h("fa-2",
        "ٱلْجَنَّةُ تَحْتَ أَقْدَامِ ٱلْأُمَّهَاتِ",
        "Paradise lies under the feet of mothers.",
        "Sunan an-Nasa'i 3104 (with supporting narrations)",
        "Various", "Hasan",
        "The way to Jannah passes through honoring your mother.",
        "While the exact wording is debated, the meaning is firmly established in Quran and Sunnah: a man asked who deserved his best companionship — the Prophet ﷺ replied 'your mother' three times before mentioning the father. Honoring her is among the highest deeds.",
        ["Call her today.", "Sit with her without your phone.", "Forgive what you've held against her."],
        "Many doors close in life; this one is opened by a single phone call.",
        "If she has passed: make duʿā, give sadaqah on her behalf, honor her friends.",
        40),
    ],
  },
  {
    id: "patience", title: "Patience & Gratitude",
    subtitle: "The two wings of the believer.",
    description: "Hadith on ṣabr and shukr — the inner skills of a serene life.",
    icon: "Lightbulb",
    hadiths: [
      h("pa-1",
        "عَجَبًا لِأَمْرِ ٱلْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ لَهُ خَيْرٌ",
        "How wondrous is the affair of the believer! All of it is good for him — and that is for no one but the believer. If ease comes, he is grateful, and it is good for him. If hardship comes, he is patient, and it is good for him.",
        "Sahih Muslim 2999",
        "Ṣuhayb ar-Rūmī (RA)", "Sahih",
        "The believer never loses — every outcome carries reward.",
        "Two skills make this possible: shukr in ease (so blessings expand) and ṣabr in hardship (so the soul matures). Together they form the believer's emotional immune system.",
        ["When happy, say Alḥamdulillāh out loud.", "When hurting, do not complain to creation — only to the Creator.", "Notice small mercies — they are everywhere."],
        "Allah designed me to win in both directions. Why do I forget?",
        "Keep a simple gratitude note every night before sleep — three things, however small.",
        35),
    ],
  },
  {
    id: "akhirah", title: "Jannah & Akhirah",
    subtitle: "The home that does not end.",
    description: "Hadith on Paradise, the Hereafter, and the meeting with Allah.",
    icon: "Star",
    hadiths: [
      h("ak-1",
        "إِنَّ فِى ٱلْجَنَّةِ مَا لَا عَيْنٌ رَأَتْ وَلَا أُذُنٌ سَمِعَتْ وَلَا خَطَرَ عَلَىٰ قَلْبِ بَشَرٍ",
        "In Paradise there is what no eye has seen, no ear has heard, and what has not crossed the heart of any human.",
        "Sahih al-Bukhari 3244, Sahih Muslim 2824",
        "Abū Hurayrah (RA)", "Sahih",
        "The reward is beyond what we can imagine — so don't measure it by what you've known.",
        "Every pleasure in this dunya is a faint shadow of something in Jannah. The Prophet ﷺ said: a single space the size of a whip in Jannah is better than the world and all that is in it.",
        ["When dunya feels too sweet — remember Jannah is sweeter.", "When dunya feels too bitter — remember Jannah is the cure.", "Make duʿā for Jannah by name daily."],
        "If I really believed in Jannah today, what would I do differently?",
        "Replace one daily comfort with one act of effort for Jannah. Just one.",
        40),
    ],
  },
];

export function getHadithCategory(id: string): HadithCategory | undefined {
  return HADITH_CATEGORIES.find((c) => c.id === id);
}

export function getHadithLesson(categoryId: string, hadithId: string): HadithLesson | undefined {
  return getHadithCategory(categoryId)?.hadiths.find((h) => h.id === hadithId);
}

export function getAllHadiths(): { category: HadithCategory; hadith: HadithLesson }[] {
  return HADITH_CATEGORIES.flatMap((c) => c.hadiths.map((h) => ({ category: c, hadith: h })));
}

// Deterministic daily hadith picker.
export function getDailyHadith() {
  const all = getAllHadiths();
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return all[day % all.length];
}
