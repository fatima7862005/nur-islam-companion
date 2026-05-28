// Master Islamic Learning Journey — chronological, beginner → advanced.
// All content is summarized from authentic Qur'an and Sunnah sources.
// Keep tone respectful, beginner-friendly, non-sectarian.

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface QuranRef {
  surah: string;
  ayah: string;
  text?: string;
}
export interface HadithRef {
  collection: string;
  reference: string;
  text?: string;
}

export interface Lesson {
  id: string;
  title: string;
  intro: string;
  readingMinutes: number;
  difficulty: Difficulty;
  body: string[]; // paragraphs
  keyLessons: string[];
  quranRefs?: QuranRef[];
  hadithRefs?: HadithRef[];
  arabic?: { text: string; translation: string };
  xp: number;
}

export interface JourneySection {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  era: string;
  difficulty: Difficulty;
  description: string;
  lessons: Lesson[];
}

const L = (
  id: string,
  title: string,
  intro: string,
  body: string[],
  keyLessons: string[],
  opts: Partial<Lesson> = {},
): Lesson => ({
  id,
  title,
  intro,
  readingMinutes: opts.readingMinutes ?? Math.max(3, Math.round(body.join(" ").split(" ").length / 180)),
  difficulty: opts.difficulty ?? "beginner",
  body,
  keyLessons,
  xp: opts.xp ?? 20,
  ...opts,
});

export const JOURNEY: JourneySection[] = [
  {
    id: "who-is-allah",
    number: 1,
    title: "Who Is Allah?",
    subtitle: "The One Who was, before anything was.",
    era: "Before time",
    difficulty: "beginner",
    description:
      "Begin the journey by knowing the One who created you — His existence, His names, His oneness, and why He created the universe.",
    lessons: [
      L(
        "existence",
        "The Existence of Allah",
        "Everything around us points to a Creator — the order of the stars, the precision of the cell, the rhythm of the seasons.",
        [
          "Allah is the Creator, Sustainer, and Owner of everything that exists. Reason alone leads the sincere heart toward Him: nothing comes from nothing, and design points to a Designer.",
          "The Qur'an invites human beings to reflect on creation — the alternation of night and day, the rain that revives dead earth, the human being itself — as living signs (ayat) of the One who made them.",
          "Faith in Allah is not blind belief. It is the natural response of a sound heart to the evidence already placed inside us (fitrah) and all around us in the cosmos.",
        ],
        [
          "Allah's existence is the most fundamental truth.",
          "Creation itself is evidence of the Creator.",
          "Every soul is born with an inner inclination (fitrah) toward Him.",
        ],
        {
          quranRefs: [
            { surah: "Al-Baqarah", ayah: "2:164", text: "Indeed in the creation of the heavens and the earth… are signs for a people who use reason." },
          ],
          arabic: { text: "هُوَ ٱللَّهُ ٱلَّذِى لَآ إِلَـٰهَ إِلَّا هُوَ", translation: "He is Allah; there is no god but Him." },
        },
      ),
      L(
        "names-attributes",
        "The Names and Attributes of Allah",
        "Allah introduced Himself by His beautiful names so we could know Him, love Him, and call upon Him.",
        [
          "Allah has the most beautiful names (al-Asma' al-Husna). Each name is a window into His perfection: Ar-Rahman (the Most Merciful), Al-Quddus (the Most Pure), Al-'Alim (the All-Knowing), Al-Hakim (the All-Wise).",
          "Knowing these names changes how we live. The one who knows Ar-Razzaq (the Provider) does not panic over rizq. The one who knows Al-Ghafur (the Most Forgiving) never despairs of mercy.",
          "We call upon Allah by these names in du'a, and we strive to reflect their meanings in our character — mercy, justice, patience, generosity.",
        ],
        [
          "Allah's names describe His perfection.",
          "Each name is an invitation to a relationship.",
          "Calling on Allah by His names is encouraged in the Qur'an.",
        ],
        {
          quranRefs: [{ surah: "Al-A'raf", ayah: "7:180", text: "And to Allah belong the most beautiful names, so invoke Him by them." }],
          hadithRefs: [{ collection: "Bukhari", reference: "2736", text: "Allah has ninety-nine names; whoever preserves them will enter Paradise." }],
        },
      ),
      L(
        "tawheed",
        "Tawheed — The Oneness of Allah",
        "The heart of Islam is the simple, world-changing truth: there is no god but Allah.",
        [
          "Tawheed means affirming Allah as the only Lord (Rububiyyah), the only One worthy of worship (Uluhiyyah), and the One unique in His names and attributes (al-Asma' wa-s-Sifat).",
          "Every prophet, from Adam to Muhammad ﷺ, came with this same core message: worship Allah alone, with no partners.",
          "Shirk — associating partners with Allah — is the one sin Allah does not forgive if a person dies upon it. Tawheed is therefore the foundation of salvation.",
        ],
        ["Tawheed is the message of every prophet.", "Worship belongs to Allah alone.", "Shirk nullifies all good deeds."],
        {
          quranRefs: [{ surah: "Al-Ikhlas", ayah: "112:1-4" }],
          difficulty: "beginner",
          xp: 25,
        },
      ),
      L(
        "purpose",
        "The Purpose of Creation",
        "Why did Allah create us? The Qur'an answers in one verse.",
        [
          "Allah created jinn and humankind only to worship Him. Worship here is broad: every act of obedience done sincerely for Allah — prayer, kindness, honesty, work — is worship.",
          "Life on earth is a test. Wealth, health, and trials are all part of the exam. Success is measured by faith and righteous action, not by worldly accumulation.",
          "Knowing our purpose brings peace. We are not here by accident, and we are not here forever — we are travelers returning to our Lord.",
        ],
        ["Our purpose is to worship Allah.", "Life is a test, not a destination.", "Every good action can be worship when done with sincerity."],
        { quranRefs: [{ surah: "Adh-Dhariyat", ayah: "51:56" }] },
      ),
    ],
  },

  {
    id: "creation-universe",
    number: 2,
    title: "Creation of the Universe",
    subtitle: "The heavens, the earth, the angels, and the Throne.",
    era: "The first creation",
    difficulty: "beginner",
    description:
      "Before mankind, Allah created the heavens, the earth, the angels of light, and the jinn of fire. Discover the unseen architecture of reality.",
    lessons: [
      L(
        "heavens-earth",
        "The Heavens and the Earth",
        "Allah created the universe in six days, by His command 'Be — and it is.'",
        [
          "The Qur'an describes the creation of the heavens and earth in six 'days' (ayyam), then Allah rose above the Throne in a manner befitting His majesty.",
          "Seven heavens were established, each with its own order. The lowest heaven was adorned with stars.",
          "Modern science describes expansion, fine-tuning, and origin — all of which echo what revelation taught fourteen centuries ago.",
        ],
        ["Creation is purposeful and ordered.", "The universe declares Allah's greatness.", "Time and matter are Allah's creation, not His equals."],
        { quranRefs: [{ surah: "Al-A'raf", ayah: "7:54" }, { surah: "Adh-Dhariyat", ayah: "51:47" }] },
      ),
      L(
        "angels",
        "Creation of the Angels",
        "Angels are noble beings of light who never disobey Allah.",
        [
          "Angels were created from light. They do not eat, drink, or sleep, and they worship Allah continuously.",
          "Each angel has a role: Jibril carries revelation, Mika'il oversees rain and provision, Israfil will blow the Horn, and the angel of death takes souls.",
          "Two angels accompany every human, recording good and bad deeds. Belief in angels is one of the six pillars of faith.",
        ],
        ["Angels are real and active in our lives.", "They worship Allah without pause.", "Our deeds are witnessed and recorded."],
        { quranRefs: [{ surah: "Al-Anbiya", ayah: "21:19-20" }] },
      ),
      L(
        "jinn",
        "Creation of the Jinn",
        "Allah created the jinn from smokeless fire — beings with free will, like us.",
        [
          "Jinn live in a world parallel to ours. Most are hidden from sight; some are believers, others are disbelievers.",
          "Iblis was a jinn who worshipped Allah for ages but refused to bow to Adam out of arrogance — and so became Shaytan.",
          "The jinn, like humans, will be judged. Surah al-Jinn tells us that some believed in the Qur'an the moment they heard it.",
        ],
        ["Jinn have free will.", "They can choose belief or rebellion.", "Shaytan was a jinn, not a fallen angel."],
        { quranRefs: [{ surah: "Ar-Rahman", ayah: "55:15" }, { surah: "Al-Jinn", ayah: "72:1-2" }] },
      ),
      L(
        "arsh-pen",
        "The Throne, the Pen, and Destiny",
        "Allah's Throne (al-'Arsh) is the greatest of created things. Before creation, He wrote everything that would be.",
        [
          "Allah's Throne is above the seven heavens, carried by mighty angels. Its grandeur is beyond human imagination.",
          "Allah created the Pen and commanded it to write — and it wrote everything that will happen until the Day of Judgment. This is al-Qadar (divine decree).",
          "Belief in Qadar gives the believer deep peace: nothing reaches us except what Allah has already written, and His decree is always wise.",
        ],
        ["Allah's knowledge encompasses all that will be.", "Qadar is one of the pillars of iman.", "Trust in Allah's decree brings tranquility."],
        {
          difficulty: "intermediate",
          hadithRefs: [{ collection: "Tirmidhi", reference: "2155", text: "The first thing Allah created was the Pen…" }],
        },
      ),
    ],
  },

  {
    id: "adam",
    number: 3,
    title: "The Creation of Adam ﷺ",
    subtitle: "The first human, the first prophet.",
    era: "The dawn of humanity",
    difficulty: "beginner",
    description: "Allah created Adam with His own hand, taught him the names of all things, and honored him above the angels.",
    lessons: [
      L(
        "creation-adam",
        "The Creation of Adam",
        "Allah shaped Adam from clay, breathed into him His spirit, and brought him to life.",
        [
          "Allah announced to the angels: 'I will place upon the earth a successor (khalifah).' The angels asked in wonder, and Allah said, 'I know what you do not know.'",
          "Adam was taught the names of all things — a gift of knowledge that distinguished him from every other creature.",
          "The angels were commanded to prostrate to Adam in honor. All did — except Iblis.",
        ],
        ["Knowledge is a gift that honors humanity.", "Humans are entrusted as stewards on earth.", "Honor comes from obedience to Allah."],
        { quranRefs: [{ surah: "Al-Baqarah", ayah: "2:30-34" }] },
      ),
      L(
        "iblis",
        "The Story of Iblis",
        "Pride destroyed the worship of ages — a warning for every soul.",
        [
          "Iblis refused to bow to Adam, saying, 'I am better than him. You created me from fire and him from clay.' Arrogance led him to disobey openly.",
          "He asked Allah for respite until the Day of Judgment, vowing to mislead the children of Adam. Allah granted him respite — but warned that the sincere servants would be beyond his reach.",
          "The lesson is timeless: arrogance, envy, and racial pride were the first sins in the unseen world. Humility is the path back to Allah.",
        ],
        ["Pride is the root of rebellion.", "Shaytan is a sworn enemy — but he has no power over the sincere.", "Sincerity is our shield."],
        { quranRefs: [{ surah: "Al-A'raf", ayah: "7:11-18" }] },
      ),
      L(
        "adam-hawwa",
        "Adam, Hawwa, and the Garden",
        "Allah created Hawwa as a companion for Adam, and placed them in a garden of delight.",
        [
          "They were told to enjoy everything freely — except one tree. Shaytan whispered to them until they ate from it.",
          "When they realized their mistake, they did not despair. They turned to Allah with the beautiful words: 'Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.'",
          "Allah accepted their repentance. The first lesson for humanity: every soul falls, but the door of return is always open.",
        ],
        ["Sin is human; repentance is divine.", "Never despair of Allah's mercy.", "Marriage is a mercy from Allah."],
        { quranRefs: [{ surah: "Al-A'raf", ayah: "7:19-23" }] },
      ),
      L(
        "descent",
        "Descent to Earth",
        "Adam and Hawwa descended to begin life on earth — the start of the human story.",
        [
          "Earth became the testing ground. Adam was made the first prophet, teaching his children to worship Allah alone.",
          "Allah promised: 'Guidance will come to you from Me — whoever follows My guidance will not go astray nor suffer.'",
          "Human life is a temporary journey home. We were created in Paradise, fell from it, and are invited to return to it.",
        ],
        ["Earth is our temporary home.", "Guidance is Allah's mercy to humanity.", "Our true home is Paradise."],
        { quranRefs: [{ surah: "Ta-Ha", ayah: "20:123" }] },
      ),
    ],
  },

  {
    id: "early-humanity",
    number: 4,
    title: "Early Humanity",
    subtitle: "The children of Adam and the first conflicts.",
    era: "After the descent",
    difficulty: "beginner",
    description: "From the first family came the first sacrifice, the first murder, and the first lessons in justice and jealousy.",
    lessons: [
      L(
        "habil-qabil",
        "Habil and Qabil",
        "Two brothers, two offerings — one accepted, one rejected.",
        [
          "Habil offered the best of what he had, with sincerity. Qabil offered carelessly, with envy in his heart. Allah accepted only what was given with taqwa.",
          "Consumed by jealousy, Qabil killed his brother — the first murder on earth. Habil's response is preserved in the Qur'an: 'I will not raise my hand against you; I fear Allah, Lord of all worlds.'",
          "The Prophet ﷺ said that whenever a soul is killed unjustly, the first son of Adam carries a share of the sin, because he opened that door.",
        ],
        ["Allah looks at the heart, not the offering.", "Envy destroys deeds.", "Justice and restraint are signs of true faith."],
        { quranRefs: [{ surah: "Al-Ma'idah", ayah: "5:27-31" }] },
      ),
      L(
        "civilization",
        "The Beginning of Civilization",
        "Generations after Adam, humanity grew — and so did the temptation to forget Allah.",
        [
          "The children of Adam multiplied, learning agriculture, trade, and craft. For a time, they remained on tawheed.",
          "As generations passed, devotion to righteous ancestors slowly turned into images, then idols, then worship of those idols.",
          "This is why Allah keeps sending prophets — to restore what people forget. The first major prophet sent to a deviated people was Nuh ﷺ.",
        ],
        ["Forgetting Allah begins gradually.", "Honoring the righteous must never become worship of them.", "Allah always sends guidance."],
      ),
    ],
  },

  {
    id: "prophets",
    number: 5,
    title: "Stories of the Prophets",
    subtitle: "The chain of guidance from Nuh to Isa.",
    era: "Generations of mercy",
    difficulty: "intermediate",
    description:
      "Allah sent prophets to every nation. Each story is a lamp for our own hearts — patience, trust, courage, and love of truth.",
    lessons: [
      L("nuh", "Nuh ﷺ — The Patient Caller", "950 years of calling his people — and only a few believed.", [
        "Nuh ﷺ called his people to worship Allah alone for 950 years. They mocked him, plugged their ears, and clung to their idols.",
        "Allah commanded him to build the Ark. When the flood came, only the believers — and pairs of every creature — were saved.",
        "Even Nuh's own son refused to board. The lesson: family bonds cannot replace faith.",
      ], ["Da'wah requires patience.", "Truth is not measured by numbers.", "Salvation is by faith, not lineage."], {
        quranRefs: [{ surah: "Hud", ayah: "11:25-49" }],
      }),
      L("hud", "Hud ﷺ — Sent to 'Aad", "A mighty people, undone by arrogance.", [
        "'Aad were giants in stature and strength, builders of towering monuments. They thought no one could overpower them.",
        "Hud ﷺ called them to humility before Allah. They refused, saying, 'Who is mightier than us?'",
        "A scorching wind destroyed them in seven nights and eight days — a sign that no worldly strength can stand against Allah.",
      ], ["Power without humility is fragile.", "Allah's punishment is sudden.", "Hud was saved with the believers."], {
        quranRefs: [{ surah: "Al-Ahqaf", ayah: "46:21-25" }],
      }),
      L("salih", "Salih ﷺ — The She-Camel of Allah", "A miracle, a covenant, and a broken trust.", [
        "Thamud asked for a sign. Allah brought a magnificent she-camel out of the rock and commanded them to leave her in peace.",
        "They killed her in defiance. Three days later, a single Cry destroyed them all in their homes.",
        "Their ruins still stand in northern Arabia — a silent warning to every passerby.",
      ], ["Signs are mercy, not entertainment.", "Breaking Allah's covenant has consequences.", "Creation is a trust."], {
        quranRefs: [{ surah: "Ash-Shams", ayah: "91:11-15" }],
      }),
      L("ibrahim", "Ibrahim ﷺ — The Friend of Allah", "Father of prophets, breaker of idols, builder of the Kaaba.", [
        "Ibrahim ﷺ reasoned with his people and his father about the foolishness of worshipping stones. He smashed their idols and was thrown into a fire — which Allah made cool and peaceful.",
        "He was tested with leaving his wife Hajar and infant son Isma'il in the desert valley of Makkah, then later with the command to sacrifice Isma'il. He passed every test with total trust.",
        "With Isma'il, he raised the foundations of the Kaaba and prayed for a prophet to rise from his descendants — a prayer answered in Muhammad ﷺ.",
      ], ["Trust in Allah opens every door.", "Sacrifice is the proof of love.", "Ibrahim is the father of the monotheistic path."], {
        quranRefs: [{ surah: "As-Saffat", ayah: "37:99-113" }, { surah: "Al-Baqarah", ayah: "2:124-129" }],
        xp: 30,
      }),
      L("lut", "Lut ﷺ — A Stand Against Corruption", "A prophet sent to a people who normalized evil.", [
        "The people of Lut openly committed shameless acts. Lut ﷺ called them to purity for years; they answered with mockery and threats.",
        "When the angels visited him in human form, his people came demanding to harm them. The angels revealed themselves and Allah destroyed the city.",
        "Lut and the believers were saved — except his wife, who sided with the wrongdoers.",
      ], ["Standing for truth can be lonely.", "A nation that normalizes sin invites ruin.", "Family ties cannot save without faith."], {
        quranRefs: [{ surah: "Hud", ayah: "11:77-83" }],
      }),
      L("ismail", "Isma'il ﷺ — The Patient Son", "The boy who said: 'Father, do as you are commanded.'", [
        "When Ibrahim told his son of the dream to sacrifice him, Isma'il replied with breathtaking submission: 'O my father, do as you are commanded. You will find me, in sha Allah, among the patient.'",
        "At the moment of sacrifice, Allah ransomed Isma'il with a great ram — and the act became Eid al-Adha for all believers.",
        "Isma'il became the ancestor of the Arabs and of the final Prophet ﷺ.",
      ], ["Submission is the heart of Islam.", "Allah never wastes sincerity.", "Tests are never beyond our capacity."], {
        quranRefs: [{ surah: "As-Saffat", ayah: "37:102-107" }],
      }),
      L("yusuf", "Yusuf ﷺ — From the Well to the Throne", "The most beautiful story in the Qur'an.", [
        "Yusuf ﷺ was thrown into a well by his brothers, sold as a slave, falsely accused, imprisoned — and then raised to be a minister of Egypt.",
        "Through every trial he held to truth. When he finally met his brothers, he forgave them with the words: 'No blame upon you today. May Allah forgive you.'",
        "His story teaches that Allah's plan is always greater than what we can see in the moment.",
      ], ["Patience turns wounds into wisdom.", "Forgiveness is strength.", "Allah's timing is perfect."], {
        quranRefs: [{ surah: "Yusuf", ayah: "12:1-111" }],
        difficulty: "intermediate",
        xp: 30,
      }),
      L("ayyub", "Ayyub ﷺ — The Patient One", "Wealth, family, health — all taken, yet his heart never broke.", [
        "Ayyub ﷺ lost his wealth, his children, and his health. For years he was tested with illness, yet he never complained against Allah.",
        "He whispered only: 'Indeed, hardship has touched me, and You are the Most Merciful of the merciful.' Allah restored everything and more.",
        "His name became a synonym for patience for all generations.",
      ], ["Patience is worship.", "Du'a is a quiet revolution.", "Allah replaces what we lose for His sake."], {
        quranRefs: [{ surah: "Al-Anbiya", ayah: "21:83-84" }],
      }),
      L("musa", "Musa ﷺ — Against Pharaoh", "The prophet who stood before the greatest tyrant of his time.", [
        "Raised in Pharaoh's palace, Musa fled to Madyan, then returned by Allah's command to free Bani Isra'il.",
        "Pharaoh refused. Plague after plague struck Egypt. Finally, Musa led the believers across the parted sea, and Pharaoh drowned chasing them.",
        "Musa received the Torah on Mount Tur and conversed directly with Allah — earning the title Kalim Allah, the one who spoke to Allah.",
      ], ["Truth always defeats tyranny.", "Fear no one except Allah.", "Liberation begins with worship."], {
        quranRefs: [{ surah: "Ta-Ha", ayah: "20:9-98" }],
        difficulty: "intermediate",
        xp: 30,
      }),
      L("dawud-sulayman", "Dawud & Sulayman ﷺ — Power with Worship", "Kings who never forgot they were servants.", [
        "Dawud ﷺ was given the Zabur (Psalms) and a voice so beautiful that mountains and birds joined his praise of Allah. He judged with justice.",
        "His son Sulayman ﷺ was given a kingdom no one after him would have — control over wind, jinn, and the speech of animals. Yet he prayed: 'My Lord, enable me to be grateful.'",
        "Their lives show that the highest power is the power that bows to Allah.",
      ], ["Authority is a trust.", "Justice is worship.", "Gratitude is the crown of leadership."], {
        quranRefs: [{ surah: "Saba", ayah: "34:10-13" }],
      }),
      L("isa", "Isa ﷺ — The Word of Allah", "Born without a father, speaking from the cradle, raised to the heavens.", [
        "Isa ﷺ was born of the virgin Maryam — a sign for all worlds. As an infant he defended his mother by speaking from the cradle: 'Indeed, I am a servant of Allah.'",
        "He performed miracles by Allah's permission — healing the blind, reviving the dead. He called his people to worship Allah alone, the One God of Ibrahim and Musa.",
        "When they plotted to kill him, Allah raised him to the heavens. He will return before the Day of Judgment to confirm the truth Muhammad ﷺ brought.",
      ], ["Isa is a beloved prophet, not a god.", "Miracles only happen by Allah's permission.", "His return is one of the major signs."], {
        quranRefs: [{ surah: "Maryam", ayah: "19:16-36" }, { surah: "Al-Ma'idah", ayah: "5:116-117" }],
        difficulty: "intermediate",
      }),
    ],
  },

  {
    id: "pre-islamic-arabia",
    number: 6,
    title: "Pre-Islamic Arabia",
    subtitle: "The world before the final messenger.",
    era: "The Age of Ignorance",
    difficulty: "beginner",
    description: "Makkah, the Kaaba, the tribes, and the darkness that preceded the dawn of Islam.",
    lessons: [
      L("makkah", "Makkah Before Islam", "A sacred city wrapped in idolatry.", [
        "Makkah housed the Kaaba — the first house built for the worship of Allah, raised by Ibrahim and Isma'il. By the 6th century CE, 360 idols filled it.",
        "The Quraysh held religious authority over the city. Pilgrimage continued, but the meaning had been lost.",
        "Society was tribal, fiercely proud, and unforgiving. Strong tribes oppressed the weak, and slavery was widespread.",
      ], ["Sacred places can be lost to sacred meaning.", "Tradition without truth becomes corruption.", "Allah preserved the Kaaba for the final restoration."]),
      L("jahiliyyah", "The Age of Ignorance (Jahiliyyah)", "Honor without justice, religion without truth.", [
        "Women were treated as property. Female infants were sometimes buried alive out of fear of shame or poverty.",
        "Wine and gambling were widespread. Tribal vendettas could last for generations over a single insult.",
        "Yet there remained a few Hunafa' — sincere monotheists who rejected the idols and waited for a prophet.",
      ], ["Wealth and culture do not guarantee morality.", "Justice is a divine value, not a human invention.", "Allah preserves a remnant of truth in every age."]),
    ],
  },

  {
    id: "prophet-muhammad",
    number: 7,
    title: "Life of Prophet Muhammad ﷺ",
    subtitle: "The mercy to all worlds.",
    era: "570 – 632 CE",
    difficulty: "intermediate",
    description:
      "From the orphan of Makkah to the leader of a transformed Ummah — the seerah is the most studied life in human history.",
    lessons: [
      L("birth", "Birth of the Prophet ﷺ", "Born in the Year of the Elephant, into the noble tribe of Quraysh.", [
        "Muhammad ﷺ was born in Makkah in the Year of the Elephant (c. 570 CE), when Allah destroyed Abraha's army that came to demolish the Kaaba.",
        "His father 'Abdullah died before his birth; his mother Aminah passed when he was six. He was raised first by his grandfather 'Abd al-Muttalib and then by his uncle Abu Talib.",
        "From the beginning, his life was shaped by loss, responsibility, and quiet strength.",
      ], ["Greatness often begins in hardship.", "Allah was preparing him from birth.", "Orphanhood was part of his prophetic path."]),
      L("youth", "Childhood and Youth", "The trusted one — long before prophethood.", [
        "He worked as a shepherd, then in trade. The people of Makkah called him al-Amin (the Trustworthy) and as-Sadiq (the Truthful) long before he received revelation.",
        "At twenty-five he married Khadijah (RA), a noble and wise businesswoman fifteen years his senior. She would become his greatest supporter.",
        "When the Quraysh quarreled over who would replace the Black Stone, they accepted his wisdom in placing it on a cloth they all lifted together.",
      ], ["Character is built before mission.", "Trustworthiness is the foundation of leadership.", "Marriage is a partnership of mercy."]),
      L("first-revelation", "The First Revelation", "In the cave of Hira, the world changed forever.", [
        "At forty, while in seclusion in the cave of Hira, the Prophet ﷺ was visited by the angel Jibril, who commanded: 'Iqra — Read!'",
        "The first revealed verses were from Surah al-'Alaq: 'Read, in the name of your Lord who created…'",
        "He returned home trembling. Khadijah reassured him with words of unmatched faith: 'Allah will never disgrace you.'",
      ], ["Knowledge is the first command of Islam.", "Allah honors the sincere.", "A righteous spouse is a gift."], {
        quranRefs: [{ surah: "Al-'Alaq", ayah: "96:1-5" }],
      }),
      L("makkan-period", "Persecution in Makkah", "Thirteen years of patience under fire.", [
        "The early Muslims — Khadijah, Abu Bakr, 'Ali, Bilal, Sumayyah, and others — faced beating, boycott, and exile. Sumayyah became the first martyr of Islam.",
        "Yet they did not retaliate. The Prophet ﷺ taught them patience, prayer, and unshakable hope in Allah.",
        "The Year of Sorrow saw the death of both Khadijah and Abu Talib. Then came the journey of al-Isra wa al-Mi'raj — a divine consolation.",
      ], ["Faith is forged under pressure.", "Patience is a form of victory.", "Allah's relief always comes."], { difficulty: "intermediate" }),
      L("hijrah", "The Hijrah to Madinah", "The migration that began the Islamic calendar.", [
        "Persecution intensified. The Prophet ﷺ and Abu Bakr (RA) migrated to Yathrib, which became al-Madinah al-Munawwarah — the Illuminated City.",
        "He built the first mosque, established brotherhood between the Muhajirun and Ansar, and drafted the Constitution of Madinah — one of the earliest written constitutions in history.",
        "The Hijrah marks the beginning of the Islamic state — and the Islamic year.",
      ], ["Sometimes the right move is to move.", "Brotherhood is the foundation of community.", "Faith builds nations."]),
      L("battles", "The Great Battles", "Badr, Uhud, and the Trench — tests of faith and unity.", [
        "At Badr, 313 Muslims faced an army of about 1,000 — and Allah granted them a decisive victory.",
        "At Uhud, a moment of misjudgment turned victory into hardship — teaching the Ummah the cost of disobedience.",
        "At the Trench (Khandaq), the Muslims defended Madinah from a coalition of tribes by digging a trench — a strategy advised by Salman al-Farisi (RA).",
      ], ["Victory is from Allah.", "Discipline matters as much as courage.", "Consultation (shura) is prophetic leadership."]),
      L("conquest", "The Conquest of Makkah", "Returning home with mercy, not vengeance.", [
        "After the Treaty of Hudaybiyyah was broken, the Prophet ﷺ entered Makkah with 10,000 companions — almost without bloodshed.",
        "Standing before the Quraysh who had tortured, exiled, and killed his companions, he asked: 'What do you think I will do to you?' They said, 'A noble brother.' He replied, 'Go — you are free.'",
        "He cleansed the Kaaba of its 360 idols and restored it to the worship of Allah alone.",
      ], ["Mercy is the heart of Islam.", "Power is for justice, not revenge.", "Tawheed restores everything."], { xp: 30 }),
      L("final-sermon", "The Final Sermon and Passing", "His last words still guide a quarter of humanity.", [
        "On Mount Arafat, during the Farewell Pilgrimage, he delivered the final sermon: equality of all races, sanctity of life and wealth, rights of women, and the abolition of usury.",
        "He said, 'I have left among you that which, if you hold to it, you will never go astray: the Book of Allah and my Sunnah.'",
        "He passed away in 632 CE in the arms of 'A'ishah (RA), his head resting on her chest, his final word: 'Ar-Rafiq al-A'la' — the Highest Companion.",
      ], ["His message is for all humanity.", "The Qur'an and Sunnah are our compass.", "He completed his trust."], {
        difficulty: "intermediate",
        xp: 35,
      }),
    ],
  },

  {
    id: "caliphs",
    number: 8,
    title: "The Rightly Guided Caliphs",
    subtitle: "The four who carried the trust.",
    era: "632 – 661 CE",
    difficulty: "intermediate",
    description:
      "Abu Bakr, 'Umar, 'Uthman, and 'Ali — companions of the Prophet ﷺ who led the Ummah with the same light he taught.",
    lessons: [
      L("abu-bakr", "Abu Bakr as-Siddiq (RA)", "The first to believe, the first to lead.", [
        "When the Prophet ﷺ passed, the Ummah was in shock. Abu Bakr stood and reminded them: 'Whoever worshipped Muhammad — Muhammad has died. Whoever worships Allah — Allah is ever-living.'",
        "He united Arabia in the wars against apostasy and oversaw the first compilation of the Qur'an into one volume.",
        "His humility was legendary: he ruled an empire while milking his neighbors' sheep.",
      ], ["Worship Allah, not people.", "Strong faith stabilizes a community.", "Leadership is service."]),
      L("umar", "'Umar ibn al-Khattab (RA)", "Justice that became a standard for the world.", [
        "Under 'Umar, Islam spread across Persia, the Levant, and Egypt. Yet he walked the streets at night to check on the poor.",
        "He instituted the Hijri calendar, salaries for soldiers, public welfare, and a formal judiciary.",
        "He famously said, 'If a mule stumbles in Iraq, I fear Allah will ask me why I did not pave its road.'",
      ], ["Power must serve the powerless.", "Accountability before Allah shapes great leaders.", "Islam transforms civilizations."], {
        difficulty: "intermediate",
      }),
      L("uthman", "'Uthman ibn 'Affan (RA)", "The compiler of the standardized Qur'an.", [
        "'Uthman was famed for generosity. He funded armies, dug wells for the community, and expanded the Prophet's Mosque.",
        "His most enduring legacy is the standardization of the Qur'an into one authoritative recitation, sent to every major region — the same text Muslims read today.",
        "He was martyred while reading the Qur'an in his home — a tragedy that began the first major fitnah.",
      ], ["Generosity earns Paradise.", "Preserving the Qur'an preserves the Ummah.", "Trials test the heart of every community."]),
      L("ali", "'Ali ibn Abi Talib (RA)", "The wise companion, the gate of knowledge.", [
        "'Ali was the cousin and son-in-law of the Prophet ﷺ — raised in his household, married to his daughter Fatimah (RA).",
        "Known for unmatched courage and deep knowledge, he led during one of the most difficult periods of Islamic history.",
        "His sermons and letters, especially those preserved in Nahj al-Balaghah, remain treasures of wisdom.",
      ], ["Knowledge and courage together build leaders.", "Trial does not diminish nobility.", "Truth is heavier than the world."]),
    ],
  },

  {
    id: "civilization",
    number: 9,
    title: "Islamic Civilization",
    subtitle: "The light that lit the world.",
    era: "8th – 14th century",
    difficulty: "intermediate",
    description: "From Andalusia to Baghdad, Muslims built libraries, hospitals, observatories, and a civilization of knowledge.",
    lessons: [
      L("golden-age", "The Golden Age of Islam", "Centuries of science, art, and scholarship.", [
        "In Baghdad's House of Wisdom, scholars translated and built upon the works of every prior civilization — Greek, Persian, Indian.",
        "Al-Khwarizmi developed algebra. Ibn al-Haytham founded modern optics. Ibn Sina revolutionized medicine. Al-Biruni measured the earth.",
        "Spain's Cordoba had street lighting and public libraries while much of Europe lived in darkness.",
      ], ["Islam honors knowledge as worship.", "Faith and science are companions, not enemies.", "A confident Ummah produces a brilliant civilization."], {
        difficulty: "intermediate",
      }),
      L("scholars", "Scholars of Islam", "The minds who preserved and clarified the deen.", [
        "The Imams of the four schools — Abu Hanifah, Malik, ash-Shafi'i, Ahmad — devoted their lives to understanding Qur'an and Sunnah.",
        "The hadith scholars — Bukhari, Muslim, and their peers — traveled thousands of miles to authenticate every narration.",
        "Their effort is why we can read an authentic hadith fourteen centuries later.",
      ], ["Knowledge requires sacrifice.", "Scholarship protects revelation.", "The Ummah is forever indebted to its scholars."]),
    ],
  },

  {
    id: "end-times",
    number: 10,
    title: "Signs of the End Times",
    subtitle: "Minor signs, major signs, and the Hour.",
    era: "From now until the Day",
    difficulty: "advanced",
    description: "The Prophet ﷺ described the end of the world in remarkable detail — many of those signs are unfolding now.",
    lessons: [
      L("minor-signs", "The Minor Signs", "Most have already appeared.", [
        "The Prophet ﷺ said his coming was itself a sign. He also foretold: the spread of knowledge then its loss with the death of scholars, widespread immorality, the murder of the innocent, and competition in tall buildings by desert peoples.",
        "He spoke of time passing quickly, trust disappearing from people's hearts, and a flood of fitnah that would make a person believer in the morning and disbeliever by evening.",
        "These signs are reminders to wake up — not to fear, but to prepare.",
      ], ["The signs are a mercy, urging us to return.", "Awareness sharpens faith.", "Every age has its trials."]),
      L("major-signs", "The Major Signs", "Ten that mark the imminent Hour.", [
        "Among them: the appearance of the Dajjal (the false messiah), the descent of Isa ﷺ who will defeat the Dajjal, the emergence of Ya'juj and Ma'juj, the rising of the sun from the west, and the great Smoke.",
        "The final sign is a fire that will gather all people for the place of judgment.",
        "These events are described in detail in authentic hadith collections.",
      ], ["The end is real and certain.", "Only Allah knows the exact time.", "Preparation is daily, not eventual."], { difficulty: "advanced" }),
    ],
  },

  {
    id: "judgment-day",
    number: 11,
    title: "The Day of Judgment",
    subtitle: "Death, resurrection, accountability.",
    era: "After the Hour",
    difficulty: "advanced",
    description: "Every soul will be raised, every deed weighed, and every injustice corrected before the Most Just.",
    lessons: [
      L("death-barzakh", "Death and the Barzakh", "The bridge between this life and the next.", [
        "At death, the angel of death takes the soul. The believer's soul rises easily; the disbeliever's is wrenched away.",
        "In the grave, two angels question every soul: 'Who is your Lord? What is your religion? Who is this man sent to you?' The truthful are shown a window to Paradise; the wrongdoer is shown one to the Fire.",
        "The barzakh is a real existence — waiting, not nothingness.",
      ], ["Every breath is precious.", "The grave is not the end.", "Prepare answers with your daily life."]),
      L("resurrection", "Resurrection and the Scale", "The day every secret will appear.", [
        "Allah will resurrect every human being. People will stand barefoot, naked, and unmarked, sweating in fear under the sun.",
        "Deeds will be weighed on the Mizan — the just scale. A single word of sincere tawheed can outweigh mountains.",
        "Then comes the Sirat — a bridge over Jahannam that every soul must cross.",
      ], ["Nothing is hidden from Allah.", "Sincerity is the heaviest currency.", "The mercy of Allah is greater than His wrath."], {
        quranRefs: [{ surah: "Al-Zalzalah", ayah: "99:7-8" }],
      }),
    ],
  },

  {
    id: "jannah-jahannam",
    number: 12,
    title: "Jannah and Jahannam",
    subtitle: "The eternal destinations.",
    era: "Eternity",
    difficulty: "advanced",
    description: "The reward and the warning — described by Allah and His Messenger ﷺ so we may choose wisely.",
    lessons: [
      L("jannah", "The Gardens of Paradise", "Beyond anything imagined.", [
        "Jannah has eight gates and many levels. The highest is al-Firdaws, beneath which flows the river of Kawthar.",
        "The Prophet ﷺ said: 'In it is what no eye has seen, no ear has heard, and no heart has imagined.'",
        "The greatest reward of Paradise is to see the Face of Allah — a vision granted to the people of Jannah.",
      ], ["Paradise is real and worth every sacrifice.", "Every good deed plants a tree in Jannah.", "The greatest pleasure is the pleasure of Allah."], {
        quranRefs: [{ surah: "As-Sajdah", ayah: "32:17" }],
      }),
      L("jahannam", "The Fire and the Mercy of Allah", "A warning given out of love.", [
        "Jahannam is described with terrifying detail so that no sincere heart walks into it carelessly. Its fire is unlike any worldly fire.",
        "Yet Allah's mercy precedes His wrath. He forgives every sin for the one who turns back, no matter how vast.",
        "The Prophet ﷺ said Allah is more merciful to His servant than a mother to her child.",
      ], ["Repentance is always open.", "Allah's mercy is greater than our sins.", "Fear and hope together carry the believer home."], {
        hadithRefs: [{ collection: "Bukhari", reference: "5999" }],
        difficulty: "advanced",
        xp: 30,
      }),
    ],
  },
];

export function getSection(id: string): JourneySection | undefined {
  return JOURNEY.find((s) => s.id === id);
}
export function getLesson(sectionId: string, lessonId: string): { section: JourneySection; lesson: Lesson } | undefined {
  const section = getSection(sectionId);
  const lesson = section?.lessons.find((l) => l.id === lessonId);
  if (!section || !lesson) return undefined;
  return { section, lesson };
}
export function getAllLessons(): { sectionId: string; lessonId: string; title: string; sectionTitle: string }[] {
  return JOURNEY.flatMap((s) => s.lessons.map((l) => ({ sectionId: s.id, lessonId: l.id, title: l.title, sectionTitle: s.title })));
}
export function getNextLesson(sectionId: string, lessonId: string) {
  const sIdx = JOURNEY.findIndex((s) => s.id === sectionId);
  if (sIdx < 0) return undefined;
  const section = JOURNEY[sIdx];
  const lIdx = section.lessons.findIndex((l) => l.id === lessonId);
  if (lIdx < section.lessons.length - 1) {
    const next = section.lessons[lIdx + 1];
    return { sectionId: section.id, lessonId: next.id, title: next.title };
  }
  const nextSection = JOURNEY[sIdx + 1];
  if (!nextSection) return undefined;
  const next = nextSection.lessons[0];
  return { sectionId: nextSection.id, lessonId: next.id, title: next.title };
}
