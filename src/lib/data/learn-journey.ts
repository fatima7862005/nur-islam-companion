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
    description: "From the first family came the first sacrifice, the first murder, and the first lessons in justice, jealousy, and the slow drift into idolatry.",
    lessons: [
      L("children-of-adam", "The Children of Adam", "The first family on earth — and the first community of believers.", [
        "Adam ﷺ and Hawwa were blessed with many children. The earth was new, food was simple, and worship of Allah was the center of family life.",
        "Adam taught his children the names Allah had taught him, the meaning of prayer, and the duty of gratitude. He warned them about Shaytan, the enemy who had vowed to mislead them.",
        "From this first family, all of humanity descends — every race, every tongue, every nation traces back to one father and one mother under one Lord.",
      ], ["All humans are one family.", "Knowledge is passed down through faithful parents.", "Worship is the first inheritance."]),
      L("habil-qabil", "Habil and Qabil", "Two brothers, two offerings — one accepted, one rejected.", [
        "Habil offered the best of what he had, with sincerity. Qabil offered carelessly, with envy in his heart. Allah accepted only what was given with taqwa.",
        "Qabil's jealousy grew until he threatened his brother's life. Habil's response is preserved in the Qur'an: 'I will not raise my hand against you; I fear Allah, Lord of all worlds.'",
        "Two hearts, two paths — and the same lesson for every soul that follows.",
      ], ["Allah looks at the heart, not the offering.", "Envy destroys deeds.", "Restraint in the face of harm is true faith."], {
        quranRefs: [{ surah: "Al-Ma'idah", ayah: "5:27-28" }],
      }),
      L("first-murder", "The First Murder", "When jealousy reached its terrible end.", [
        "Qabil killed his brother — the first blood ever spilled on earth. He stood over Habil's body, unsure even how to bury him, until Allah sent a crow that scratched the earth to show him.",
        "He buried his brother in regret, becoming, in his own words, 'one of the regretful.' But regret without true repentance does not undo the deed.",
        "The Prophet ﷺ said: whenever a soul is killed unjustly, the first son of Adam carries a share of the sin, because he opened that door for humanity.",
      ], ["One sin can open a thousand doors.", "Regret alone is not repentance.", "The sanctity of human life is sacred from the beginning."], {
        quranRefs: [{ surah: "Al-Ma'idah", ayah: "5:30-32" }],
      }),
      L("corruption-on-earth", "Corruption on Earth", "How sin spreads when hearts forget the One.", [
        "After the first murder, violence, theft, and oppression slowly entered human life. Some people clung to the teachings of Adam; others drifted further away with each generation.",
        "Allah described this drift gently in the Qur'an: humanity was 'one community,' then they differed — and so He began sending messengers as bearers of glad tidings and warning.",
        "Corruption is never sudden. It seeps in when truth is no longer taught at home, in the marketplace, in worship.",
      ], ["Sin spreads when truth is silenced.", "Society begins to die when the home stops teaching.", "Allah's mercy always responds with guidance."], {
        quranRefs: [{ surah: "Al-Baqarah", ayah: "2:213" }],
      }),
      L("early-civilization", "Early Human Civilization", "The first villages, tools, and trades.", [
        "The children of Adam learned agriculture, animal husbandry, and craft. They built homes from stone and clay, lit fires for warmth, and traded what their lands produced.",
        "For a long time, the descendants of Adam remained on tawheed — they worshipped Allah alone, and remembered Him in their gatherings.",
        "Civilization, at its purest, is not iron and brick but a community that remembers its Creator together.",
      ], ["Allah teaches humanity through capability.", "Skill is a trust to be used in worship.", "True civilization is built on tawheed."]),
      L("beginning-of-idolatry", "The Beginning of Idol Worship", "How love of the righteous slowly turned into worship of the dead.", [
        "Five righteous men — Wadd, Suwa', Yaghuth, Ya'uq, and Nasr — died, and the people grieved deeply. Shaytan whispered to make statues of them as reminders to inspire worship.",
        "Generations passed. The original meaning was forgotten. Children grew up seeing the statues honored — and began to worship them directly.",
        "This is why the first major prophet sent to a deviated people was Nuh ﷺ — to restore the simple truth: worship belongs to Allah alone.",
      ], ["Innovation in worship is dangerous, even when well-intentioned.", "Honoring the righteous must never become worship of them.", "Allah always sends a prophet to renew tawheed."], {
        quranRefs: [{ surah: "Nuh", ayah: "71:23" }],
      }),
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
    description: "Makkah, the Kaaba, the tribes, the trade routes, and the darkness that preceded the dawn of Islam.",
    lessons: [
      L("year-of-elephant", "The Year of the Elephant", "The miracle that protected the Kaaba.", [
        "In the year of the Prophet's birth (c. 570 CE), Abraha, the Christian ruler of Yemen, marched on Makkah with a massive army — led by a war elephant — intending to destroy the Kaaba.",
        "As they approached, the elephant refused to move toward the sacred house. Then Allah sent flocks of birds carrying small stones of baked clay, which struck the army and destroyed them.",
        "The Quraysh witnessed this protection with their own eyes. Allah preserved the Kaaba for the messenger who would soon be born among them.",
      ], ["Allah defends His sacred signs.", "No army can stand against divine will.", "The Prophet ﷺ was born into a year of miracles."], {
        quranRefs: [{ surah: "Al-Fil", ayah: "105:1-5" }],
      }),
      L("lineage", "The Lineage of the Prophet ﷺ", "A noble line stretching back to Ibrahim.", [
        "The Prophet ﷺ descended from Isma'il ﷺ, son of Ibrahim ﷺ — fulfilling Ibrahim's own du'a that Allah would raise a messenger from his offspring.",
        "His tribe, Quraysh, was the most respected in Arabia, and his clan, Banu Hashim, was its most noble. His grandfather 'Abd al-Muttalib was a custodian of the Kaaba.",
        "He was born into honor, but raised through hardship — orphaned of his father before birth and his mother by age six.",
      ], ["Allah chose the noblest lineage for the final prophet.", "Honor of lineage does not replace honor of faith.", "Hardship in childhood shaped a prophet of mercy."]),
      L("kaaba-before-islam", "The Kaaba Before Islam", "A sacred house surrounded by 360 idols.", [
        "The Kaaba was the first house built for the worship of Allah, raised by Ibrahim and Isma'il. For centuries it remained a place of tawheed.",
        "Slowly, as people forgot, idols were placed around and inside it — 360 by the time of the Prophet ﷺ. Yet pilgrimage continued; the rituals remained, but the meaning had been hollowed out.",
        "Allah preserved the Kaaba through every age until the day it would be cleansed and restored to its original purpose.",
      ], ["Sacred places can be lost to sacred meaning.", "Tradition without truth becomes corruption.", "Allah preserves what He will restore."]),
      L("jahiliyyah", "The Age of Ignorance (Jahiliyyah)", "Honor without justice, religion without truth.", [
        "Arabia in the 6th century was not ignorant of poetry, trade, or courage — but it was ignorant of Allah. The Qur'an calls this state Jahiliyyah: not lack of knowledge, but lack of divine guidance.",
        "Wine and gambling were widespread. Promiscuity, exposed slavery, and feudal pride were normal.",
        "Yet there remained a few Hunafa' — sincere monotheists who rejected the idols and waited for a prophet they sensed was coming.",
      ], ["Knowledge without revelation is not enlightenment.", "Culture cannot replace conscience.", "Allah preserves a remnant of truth in every age."]),
      L("tribal-warfare", "Tribal Warfare and Honor", "Generations of revenge over a single insult.", [
        "Arabia was ruled by tribal loyalty above all else — even above truth. If a man of your tribe killed unjustly, you defended him; if a man of another tribe insulted you, the response was blood.",
        "Wars like the famous Harb al-Basus and Harb al-Fijar dragged on for decades and consumed thousands of lives over offenses that, in Islam, would be settled in a single afternoon of justice.",
        "Islam did not abolish loyalty — it elevated it. The Prophet ﷺ taught: 'Help your brother whether he is the oppressor or the oppressed' — by stopping him from injustice.",
      ], ["Loyalty without justice is poison.", "Honor is the slowest thing to reform in a culture.", "Islam reframes tribe into Ummah."]),
      L("condition-of-women", "The Condition of Women", "From a property to a soul of equal worth.", [
        "Before Islam, a woman could be inherited like property, divorced at whim with no recourse, and married without consent. In some tribes, female infants were buried alive out of fear of shame or poverty.",
        "Islam revolutionized this. Allah revealed: women have the right to inherit, to consent in marriage, to keep their wealth, to be honored as mothers, daughters, and wives.",
        "The Prophet ﷺ said: 'The best of you are those best to their women.' The change was so profound that 'Umar (RA) said, 'By Allah, we did not consider women to be anything in Jahiliyyah — until Allah revealed what He revealed about them.'",
      ], ["Islam came as the first feminist revolution in history.", "Honor of a woman is honor of a society.", "Allah's justice reaches every soul."], {
        quranRefs: [{ surah: "An-Nahl", ayah: "16:58-59" }],
      }),
      L("trade-routes", "The Trade Routes of Arabia", "Why Makkah mattered to the world.", [
        "Makkah sat on the great trade route between Yemen and Sham (Syria). Two great caravans left it each year — one in winter, one in summer — described in Surah Quraysh.",
        "The city was a meeting point for cultures, languages, and religions. News from Persia, Byzantium, and Africa flowed through it.",
        "Allah placed His final messenger at the crossroads of humanity — so that when the message came, it could travel everywhere.",
      ], ["Allah's timing places truth where it can spread.", "Commerce can carry either corruption or guidance.", "Makkah was prepared for its role for centuries."], {
        quranRefs: [{ surah: "Quraysh", ayah: "106:1-4" }],
      }),
      L("religion-before-islam", "Religious Practices Before Islam", "A patchwork of idolatry, Judaism, Christianity, and the Hunafa'.", [
        "Most Arabs worshipped idols — Hubal, al-Lat, al-'Uzza, Manat — alongside a vague belief in Allah as the highest god. They turned to the idols for daily needs and to Allah only in extremes.",
        "Jewish tribes lived in Madinah and Khaybar; Christian communities flourished in Najran and along the borders. Both awaited a prophet whose description matched their own scriptures.",
        "The Hunafa' — among them Waraqah ibn Nawfal and Zayd ibn 'Amr — rejected idols entirely, fasted, and worshipped only Allah, waiting for a guidance they sensed was near.",
      ], ["Truth is rarely completely absent — it waits to be restored.", "Allah always leaves a trace of His message.", "The Prophet ﷺ came as the awaited fulfillment for many."]),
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
    era: "8th – 17th century",
    difficulty: "intermediate",
    description: "From Damascus to Baghdad, Cordoba to Istanbul — a thousand years of libraries, hospitals, observatories, and scholarship that reshaped human knowledge.",
    lessons: [
      L("umayyad", "The Umayyad Empire", "From Damascus, Islam reached three continents.", [
        "After the four Rightly Guided Caliphs, the Umayyad dynasty (661–750 CE) made Damascus its capital. Within a century, Islam stretched from Spain in the west to the Indus river in the east.",
        "The Umayyads built the Dome of the Rock in Jerusalem and the Great Mosque of Damascus — early masterpieces of Islamic art. They unified the currency, the postal system, and Arabic as the language of administration.",
        "Their rule was not without controversy, but they laid the foundations on which later Islamic civilization would build.",
      ], ["The first Islamic empire reached three continents.", "Architecture became a language of tawheed.", "Unity of language and currency strengthened the Ummah."]),
      L("abbasid", "The Abbasid Caliphate", "Baghdad, the round city of learning.", [
        "The Abbasids (750–1258 CE) moved the capital to a newly founded city — Baghdad — designed as a perfect circle with the caliph's palace and the great mosque at its center.",
        "Under caliphs like Harun al-Rashid and al-Ma'mun, Baghdad became the wealthiest city in the world. Trade, art, poetry, and theology flourished side by side.",
        "It was the Abbasid era that gave the world the Golden Age of Islam — five centuries of relentless intellectual progress.",
      ], ["A confident Ummah produces a brilliant civilization.", "Wealth used for knowledge is wealth used for Allah.", "Cities can be built to reflect divine order."]),
      L("house-of-wisdom", "The House of Wisdom", "Where every great book of humanity was translated.", [
        "Bayt al-Hikmah — the House of Wisdom — was a great library and translation institute in Baghdad. Scholars there translated the works of Greece, Persia, India, and Egypt into Arabic.",
        "It was not mere translation. Muslim scholars corrected, expanded, and built entirely new fields of knowledge on top of what they received.",
        "For centuries, Arabic was the language of science the way English is today. Europe would later learn from these Arabic books to begin its own renaissance.",
      ], ["Knowledge belongs to all of humanity.", "Translation is a sacred act.", "A great civilization receives, refines, and returns."]),
      L("scientists", "The Scientists of Islam", "Names every educated person should know.", [
        "Al-Khwarizmi gave us algebra and the algorithm. Ibn al-Haytham invented modern optics and the scientific method. Ibn Sina (Avicenna) wrote The Canon of Medicine, the medical textbook of Europe for 600 years.",
        "Al-Biruni measured the radius of the earth with stunning accuracy. Al-Razi pioneered chemistry and clinical medicine. Ibn Khaldun founded the field of sociology.",
        "They were not 'secular' scientists — they were believing Muslims who saw the universe as Allah's signs and study as a form of worship.",
      ], ["Faith and science are companions, not enemies.", "Reflecting on creation is a Quranic command.", "Muslim minds shaped the modern world."]),
      L("math-and-medicine", "Mathematics and Medicine", "Numbers, healing, and the architecture of knowledge.", [
        "Muslims introduced the zero, the decimal system, and the numerals we use today (called 'Arabic numerals' in the West).",
        "Hospitals (bimaristans) in Baghdad, Cairo, and Damascus offered free care, separated wards for different illnesses, and trained surgeons centuries before Europe.",
        "Ibn al-Nafis described pulmonary circulation 300 years before Western medicine discovered it. Al-Zahrawi designed surgical instruments still used today.",
      ], ["Healing the body is service to Allah's creation.", "Numbers are Allah's quiet language.", "Muslim medicine put dignity at the center of care."]),
      L("architecture", "Islamic Architecture", "Stone and light shaped by tawheed.", [
        "From the soaring domes of Istanbul to the courtyards of Cordoba, Islamic architecture is unified by certain principles: geometry, light, calligraphy, water, and the absence of images.",
        "The mosque became the heart of every Muslim city — a place of prayer, study, charity, and gathering, often beside a school, a hospital, and a market.",
        "The Alhambra, the Blue Mosque, the Taj Mahal, the Mosque-Cathedral of Cordoba — each is a sermon written in stone.",
      ], ["Beauty is a way of remembering Allah.", "Architecture can elevate the soul.", "Geometry is the silent language of tawheed."]),
      L("andalusia", "Andalusia — Islam in Europe", "Seven centuries of light in Spain.", [
        "Muslims ruled parts of Spain from 711 to 1492 CE. Cordoba had street lighting, public libraries with hundreds of thousands of books, and running water — while much of Europe lived in mud and fear.",
        "Jews, Christians, and Muslims lived side by side in a way the world had rarely seen. Scholars like Ibn Rushd (Averroes) shaped European philosophy.",
        "Andalusia eventually fell to the Reconquista, and the Muslims of Spain were exiled or forced to convert — a wound the Ummah remembers.",
      ], ["Civilization rises when faith is confident.", "Tolerance, when rooted in tawheed, transforms cities.", "Even great civilizations fall when faith weakens."]),
      L("ottoman", "The Ottoman Empire", "Six centuries that shaped East and West.", [
        "From a small frontier emirate in Anatolia, the Ottomans grew into one of the longest-lasting empires in history (1299–1924 CE), ruling from Vienna to Yemen and from Algeria to Iraq.",
        "Sultan Mehmet II conquered Constantinople in 1453, fulfilling a prophecy of Prophet Muhammad ﷺ. Suleyman the Magnificent codified law, built grand mosques, and brought the Hajj routes into a single secure network.",
        "The Ottomans were the political guardians of the Two Holy Mosques for centuries.",
      ], ["Allah raises and lowers nations by His wisdom.", "A prophecy fulfilled is an anchor for faith.", "Service to the holy sanctuaries is a sacred trust."]),
      L("scholars", "The Scholars of Islam", "The minds who preserved and clarified the deen.", [
        "The Imams of the four schools — Abu Hanifah, Malik, ash-Shafi'i, Ahmad — devoted their lives to understanding Qur'an and Sunnah.",
        "The hadith scholars — Bukhari, Muslim, and their peers — traveled thousands of miles to authenticate every narration. Bukhari rejected a hadith because the narrator had once deceived an animal.",
        "Their effort is why we can read an authentic hadith fourteen centuries later. Every Muslim today is in their debt.",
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
    description: "The Prophet ﷺ described the end of the world in remarkable detail — many of those signs are unfolding around us now.",
    lessons: [
      L("minor-signs", "The Minor Signs", "Most have already appeared.", [
        "The Prophet ﷺ said his own coming was itself a sign — the seal of prophethood. After him, the signs would continue to accumulate.",
        "He foretold: the spread of knowledge then its loss with the death of scholars, widespread immorality, the murder of the innocent, time passing more quickly, and competition in tall buildings by desert peoples.",
        "Trust would disappear from people's hearts, and a flood of fitnah would make a person a believer in the morning and a disbeliever by evening.",
        "These are not predictions to frighten us — they are mercies, urging us to wake up and return to Allah.",
      ], ["The signs are a mercy, urging us to return.", "Awareness sharpens faith.", "Every age has its trials."]),
      L("major-signs", "The Major Signs", "Ten that mark the imminent Hour.", [
        "The Prophet ﷺ listed ten major signs: the Dajjal, the descent of Isa ﷺ, the emergence of Ya'juj and Ma'juj, three great sinkings of the earth, a great Smoke, the sunrise from the west, the Beast of the Earth, and finally a fire that gathers people for the place of judgment.",
        "Once these begin, they will come in rapid succession 'like beads of a broken necklace.'",
        "Only Allah knows the exact time — but the Prophet ﷺ taught us to live every day as if the Hour might be tomorrow.",
      ], ["The end is real and certain.", "Only Allah knows the exact time.", "Preparation is daily, not eventual."], { difficulty: "advanced" }),
      L("dajjal", "The Appearance of the Dajjal", "The greatest fitnah from the time of Adam ﷺ to the Hour.", [
        "The Dajjal — the false messiah — will claim to be God. He will be one-eyed, with the word kafir written between his eyes, readable by every believer.",
        "He will be given power to seemingly bring rain, produce food, and even raise the dead through illusion. He will travel the earth swiftly, entering every city except Makkah and Madinah.",
        "The Prophet ﷺ taught us to seek refuge from his fitnah in every prayer, and to memorize the first ten verses of Surah al-Kahf as protection.",
      ], ["The greatest deception is the one that imitates truth.", "Surah al-Kahf is a shield for the believer.", "Allah always provides protection for the sincere."], {
        hadithRefs: [{ collection: "Muslim", reference: "809" }],
        difficulty: "advanced",
      }),
      L("isa-return", "The Return of Isa ﷺ", "The prophet who never died will descend again.", [
        "Isa ﷺ was not killed and not crucified — Allah raised him to the heavens. He will descend at the white minaret east of Damascus, his hands resting on the wings of two angels.",
        "He will be a follower of Muhammad ﷺ, praying behind the Imam Mahdi. He will break the cross, kill the swine, abolish the jizyah, and rule with the Shari'ah of Muhammad ﷺ.",
        "He will kill the Dajjal at the gate of Ludd. After his death, he will be buried beside the Prophet ﷺ in Madinah.",
      ], ["Isa is a prophet of Allah, not God.", "He will confirm Muhammad ﷺ, not contradict him.", "The world will witness justice in his rule."], { difficulty: "advanced" }),
      L("mahdi", "The Imam Mahdi", "A just leader from the family of the Prophet ﷺ.", [
        "The Mahdi will be a descendant of the Prophet ﷺ through his daughter Fatimah (RA). He will share the Prophet's name and his father's name.",
        "He will appear at a time of great injustice and unite the believers. The Prophet ﷺ said: 'He will fill the earth with justice and equity as it was filled with oppression and tyranny.'",
        "He will lead the Muslims when Isa ﷺ descends — and Isa will pray behind him as a sign that the Shari'ah of Muhammad ﷺ is preserved until the end.",
      ], ["Allah raises just leaders in the darkest hours.", "Justice is the central promise of Islam.", "The unity of the Ummah is restored before the end."], { difficulty: "advanced" }),
      L("yajuj-majuj", "Ya'juj and Ma'juj", "The hordes held back by a barrier of iron and copper.", [
        "Dhul-Qarnayn, a righteous traveler-king, built a great barrier between two mountains that has held back the tribes of Ya'juj and Ma'juj for millennia.",
        "Near the end of time, they will break through. The Prophet ﷺ described them: 'They will drink the lakes dry and the sky black with their numbers.'",
        "Isa ﷺ and the believers will seek refuge on Mount Tur. Allah will destroy Ya'juj and Ma'juj overnight with worms that strike their necks.",
      ], ["No force is great enough to overcome Allah.", "Refuge is always with Him.", "Even the mightiest tribulation ends."], {
        quranRefs: [{ surah: "Al-Kahf", ayah: "18:93-99" }],
        difficulty: "advanced",
      }),
      L("final-trumpet", "The Final Trumpet", "When Israfil blows, the world will end.", [
        "The angel Israfil holds the Sur — the great Trumpet — and waits for Allah's command. When he blows the first blast, every living being in the heavens and the earth will fall dead, except those Allah wills.",
        "A pause — only Allah knows how long. Then the second blast: every soul will rise from the grave for the Day of Judgment.",
        "Between the two blasts, the earth itself will be remade.",
      ], ["The world has an end-date written before time.", "Allah's command is a single word.", "Every breath is a countdown — and a gift."], {
        quranRefs: [{ surah: "Az-Zumar", ayah: "39:68" }],
        difficulty: "advanced",
      }),
      L("end-of-world", "The Destruction of the World", "Mountains like wool, stars scattered.", [
        "The Qur'an describes the end in cosmic imagery: the sun folded up, the stars falling, the mountains set in motion like clouds, the seas set on fire, the earth shaking with a final convulsion.",
        "Every familiar thing will dissolve. The reality that seemed solid will be revealed as temporary.",
        "Only Allah remains. The believer who lived for Him has nothing to fear in that moment.",
      ], ["This world is a borrowed home.", "Attachment to dunya is attachment to ashes.", "Only the One who created remains."], {
        quranRefs: [{ surah: "At-Takwir", ayah: "81:1-14" }, { surah: "Al-Qari'ah", ayah: "101:1-11" }],
        difficulty: "advanced",
        xp: 30,
      }),
    ],
  },

  {
    id: "judgment-day",
    number: 11,
    title: "The Day of Judgment",
    subtitle: "Death, resurrection, accountability.",
    era: "After the Hour",
    difficulty: "advanced",
    description: "Every soul will be raised, every deed weighed, every injustice corrected before the Most Just — and every sincere heart welcomed by mercy.",
    lessons: [
      L("death-barzakh", "Death and the Barzakh", "The bridge between this life and the next.", [
        "At death, the angel of death takes the soul. For the believer, the soul rises easily — angels of mercy meet it and carry it gently upward. For the wrongdoer, it is wrenched away in fear.",
        "In the grave, two angels question every soul: 'Who is your Lord? What is your religion? Who is this man sent to you?' The truthful are shown a window to Paradise and the grave is widened. The wrongdoer is shown one to the Fire.",
        "The barzakh is a real existence — a waiting room between two worlds. Du'a from the living can reach the dead.",
      ], ["Every breath is precious.", "The grave is not the end.", "Prepare answers with your daily life."]),
      L("resurrection", "The Resurrection", "Every soul returns to its body.", [
        "When Israfil blows the trumpet the second time, every human being from Adam ﷺ to the last child will rise. The bodies will be restored from the smallest bone — the tailbone — which never decays.",
        "People will rise barefoot, naked, and unmarked. The Prophet ﷺ said no one will look at another, so consumed will each soul be with itself.",
        "It will be a moment of awe — the meeting we were created for.",
      ], ["Death is not the end — it is the beginning of accountability.", "Allah's power to recreate is greater than His power to create.", "The truth we ignored becomes undeniable."], {
        quranRefs: [{ surah: "Al-Qiyamah", ayah: "75:3-4" }],
        difficulty: "advanced",
      }),
      L("gathering", "The Gathering of Humanity", "Standing under the sun, sweating, waiting.", [
        "Humanity will be gathered on a vast plain. The sun will be drawn unbearably close. People will sweat according to their deeds — some up to their ankles, some up to their necks.",
        "The day will be fifty thousand years long. Some — the just leader, the youth raised in worship, the one who gave charity in secret — will be shaded by Allah's Throne.",
        "Mothers will forget their nursing children. Every soul will plead, 'Myself, myself.' Only Muhammad ﷺ will be granted the right to intercede.",
      ], ["The Day's length is shaped by our deeds.", "The Throne's shade is sought through small, sincere acts.", "Our greatest hope is the intercession of the Prophet ﷺ."], {
        hadithRefs: [{ collection: "Bukhari", reference: "660" }],
        difficulty: "advanced",
      }),
      L("accountability", "The Accountability", "Standing alone before the Most Just.", [
        "Every soul will be questioned: about its life and how it was spent, its youth and how it was used, its wealth and how it was earned and spent, and its knowledge and how it was acted upon.",
        "Nothing will be hidden. The earth will testify, the limbs will speak, the skin itself will bear witness against those who denied Allah.",
        "Yet Allah is the Most Just. Not a particle of good will be lost; not a particle of injustice will be ignored.",
      ], ["Privacy is a worldly illusion.", "Every blessing will be questioned.", "Justice on that Day is absolute."], {
        quranRefs: [{ surah: "Al-Zalzalah", ayah: "99:7-8" }, { surah: "Fussilat", ayah: "41:19-22" }],
      }),
      L("book-of-deeds", "The Book of Deeds", "Every word, every action, recorded.", [
        "Throughout life, two angels — Kiraman Katibin — have written down every deed. On the Day of Judgment, the books are distributed.",
        "The righteous will receive theirs in the right hand and rejoice. The wrongdoers will receive theirs from behind or in the left hand and despair.",
        "The Prophet ﷺ said that some will see in their book deeds they don't remember — and Allah will explain: 'These are the deeds of those who were harmed by you in life.'",
      ], ["Hidden good is never lost.", "Hidden harm is never forgotten.", "Forgive others — so the burden is not on your final book."], {
        quranRefs: [{ surah: "Al-Haqqah", ayah: "69:19-29" }],
      }),
      L("scale", "The Scale (Al-Mizan)", "Where deeds are weighed in absolute justice.", [
        "Allah will set up the great scale — the Mizan. Not a single atom of good or evil will be missed.",
        "The Prophet ﷺ said a single word of sincere tawheed can outweigh mountains. He also said the two words 'SubhanAllahi wa bihamdihi, SubhanAllahil Adheem' are light on the tongue but heavy on the Scale.",
        "Small, sincere acts done consistently outweigh occasional grand ones done for show.",
      ], ["Sincerity multiplies weight.", "Consistency beats intensity.", "The smallest good for Allah is never small."], {
        hadithRefs: [{ collection: "Bukhari", reference: "6406" }],
      }),
      L("sirat", "The Sirat Bridge", "A bridge over Jahannam that every soul must cross.", [
        "After the scales, every soul must cross the Sirat — a bridge stretched over Jahannam, described as thinner than a hair and sharper than a sword.",
        "People will cross according to their deeds: some like lightning, some like the wind, some running, some walking, some crawling, some falling.",
        "On either side are hooks that snatch the souls who do not deserve to pass. The believers who cross will enter Paradise.",
      ], ["Faith is the light by which we cross.", "Every good deed widens the bridge for us.", "Hope and fear walk together for the believer."]),
      L("intercession", "The Intercession (Shafa'ah)", "The mercy of the Prophet ﷺ for his Ummah.", [
        "On that overwhelming Day, the people will go from prophet to prophet seeking intercession. Each will excuse himself — except Muhammad ﷺ, who will fall in prostration and intercede on behalf of humanity.",
        "He has been promised the Maqam Mahmud — the praised station. His greatest intercession is reserved for those of his Ummah who said 'La ilaha illa Allah' sincerely.",
        "Every time a Muslim asks Allah to send the wasilah and the high station to the Prophet ﷺ after the adhan, they earn his intercession on that Day.",
      ], ["The Prophet ﷺ never abandons his Ummah.", "Sending blessings on him is a gift to ourselves.", "His intercession is the believer's quiet hope."], {
        hadithRefs: [{ collection: "Bukhari", reference: "614" }],
      }),
      L("mercy", "The Mercy That Outweighs Everything", "The Day belongs to the Most Merciful.", [
        "It is easy to imagine the Day of Judgment as pure terror. The reality is that the Day belongs to ar-Rahman — the Most Merciful.",
        "The Prophet ﷺ said Allah has divided mercy into one hundred parts. One part He sent down to His creation — and by it mothers love children, animals are gentle with their young, and humans show kindness. The other ninety-nine He has kept for the Day of Judgment.",
        "For the believer who clung to Allah, even with stumbling, the Day will end in joy.",
      ], ["Allah's mercy precedes His wrath.", "Repentance is the fastest journey home.", "Despair is not a virtue — hope is."], {
        hadithRefs: [{ collection: "Muslim", reference: "2752" }],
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
    description: "The reward and the warning — described by Allah and His Messenger ﷺ so we may choose wisely while we still have time.",
    lessons: [
      L("gates", "The Gates of Jannah", "Eight gates, each for a different path of worship.", [
        "Jannah has eight gates. There is a gate for those constant in prayer, a gate for those who fought for Allah's sake, a gate for those who fasted (Bab ar-Rayyan), a gate for those who gave charity, and so on.",
        "Some of the most sincere — like Abu Bakr (RA) — will be invited to enter from any gate they wish.",
        "Every gate is a reminder that there is no single path of righteousness — Allah opens many doors for many hearts.",
      ], ["There is a path for every sincere heart.", "Every act of worship has a door waiting for you.", "Consistency in one act can lead to eternal joy."], {
        hadithRefs: [{ collection: "Bukhari", reference: "1897" }],
      }),
      L("levels", "The Levels of Jannah", "One hundred ranks, the highest of which is al-Firdaws.", [
        "Jannah has one hundred levels. Between each level is a distance like that between the heavens and the earth.",
        "The highest level is al-Firdaws al-A'la — from which the four great rivers of Paradise spring, and above which is the Throne of Allah.",
        "The Prophet ﷺ said: 'When you ask Allah for Paradise, ask Him for al-Firdaws.'",
      ], ["Aim for the highest — Allah loves ambition in worship.", "Every good deed lifts your rank.", "Al-Firdaws is the gift to ask for."]),
      L("rewards", "The Rewards of Paradise", "Beyond what eyes have seen or hearts imagined.", [
        "The Prophet ﷺ said: 'Allah said: I have prepared for My righteous servants what no eye has seen, no ear has heard, and no heart has imagined.'",
        "Rivers of milk, honey, wine that does not intoxicate, and water of unchanging purity. Gardens whose shade extends forever. Companions of unmatched beauty. Food and drink without need or waste.",
        "And every wish granted the moment it crosses the heart.",
      ], ["Paradise is real and worth every sacrifice.", "Every good deed plants a tree in Jannah.", "The Creator of beauty has prepared beauty beyond imagination."], {
        quranRefs: [{ surah: "As-Sajdah", ayah: "32:17" }],
      }),
      L("seeing-allah", "Seeing the Face of Allah", "The greatest reward of Paradise.", [
        "The Prophet ﷺ said: 'When the people of Paradise have entered Paradise, Allah will say: Do you wish for anything more? They will say: Have You not brightened our faces, entered us into Paradise, and saved us from the Fire? Then the veil will be lifted, and they will look at the face of their Lord. They will not have been given anything more beloved to them than looking at Him.'",
        "Every other pleasure of Paradise is a means; this is the end. The eye that lowered itself for Allah in the world will see Him in eternity.",
        "It is for this vision — not for the rivers or the gardens — that the believers truly long.",
      ], ["The greatest reward is the Reward-Giver Himself.", "Every restraint in this life is for a reward in the next.", "Love of Allah is its own paradise."], {
        hadithRefs: [{ collection: "Muslim", reference: "181" }],
        difficulty: "advanced",
        xp: 30,
      }),
      L("jahannam-description", "The Description of Jahannam", "A warning given out of love.", [
        "Jahannam is described in the Qur'an and Sunnah with terrifying detail — not to torment us, but so no sincere heart walks into it carelessly.",
        "Its fire is seventy times hotter than worldly fire. It has seven gates, each for a level of wrongdoing. The food is from the Zaqqum tree; the drink is boiling water.",
        "The Prophet ﷺ said the easiest punishment in Jahannam will be a man wearing two sandals of fire that boil his brain — and he will think no one is suffering more than him.",
      ], ["The warning is itself a mercy.", "Sin must be feared as much as wrongdoers fear punishment.", "Allah describes the Fire so we may flee toward Him."], {
        hadithRefs: [{ collection: "Bukhari", reference: "6562" }],
        difficulty: "advanced",
      }),
      L("punishments", "The Punishments of the Fire", "Justice for what was done in defiance.", [
        "Jahannam is the consequence of choices — not arbitrary cruelty. Those who oppressed, who denied truth they knew, who consumed others' wealth, who shed blood — meet the result of what they built.",
        "The Prophet ﷺ described specific punishments: the backbiter whose tongue is dragged, the proud whose form is like ants, the one who delayed prayer.",
        "Every detail is a chance — while we still breathe — to course-correct.",
      ], ["The world is the only place we can change our destination.", "Sin has weight even when we do not feel it.", "Today's repentance can change tomorrow's eternity."]),
      L("repentance", "Repentance and the Mercy of Allah", "The door that never closes until the soul reaches the throat.", [
        "Allah says: 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.'",
        "The Prophet ﷺ said Allah is more joyful at the repentance of a servant than a traveler who lost his camel in the desert and then found it.",
        "Tawbah requires sincerity, leaving the sin, regret, and resolve not to return. Allah accepts the believer who comes to Him walking — by running toward him.",
      ], ["Repentance is always open.", "Allah's mercy is greater than our sins.", "Despair is its own sin — hope is faith in action."], {
        quranRefs: [{ surah: "Az-Zumar", ayah: "39:53" }],
        hadithRefs: [{ collection: "Bukhari", reference: "6309" }],
      }),
      L("hope-and-fear", "Hope and Fear in Islam", "The two wings that carry the believer home.", [
        "Imam Ibn al-Qayyim said: 'The heart in its journey to Allah is like a bird. Love is its head; hope and fear are its two wings.'",
        "Too much fear paralyzes us into despair. Too much hope makes us reckless. Together, they keep us walking — humble, working, trusting.",
        "The Prophet ﷺ taught us to live between these two so completely that the believer never becomes proud of his worship and never gives up on his Lord's mercy.",
        "May Allah make us among those who fear Him with love, hope in Him with effort, and meet Him with peace.",
      ], ["Hope without fear is heedlessness.", "Fear without hope is despair.", "The balanced heart flies home."], {
        difficulty: "advanced",
        xp: 35,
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

export function getPrevLesson(sectionId: string, lessonId: string) {
  const sIdx = JOURNEY.findIndex((s) => s.id === sectionId);
  if (sIdx < 0) return undefined;
  const section = JOURNEY[sIdx];
  const lIdx = section.lessons.findIndex((l) => l.id === lessonId);
  if (lIdx > 0) {
    const prev = section.lessons[lIdx - 1];
    return { sectionId: section.id, lessonId: prev.id, title: prev.title };
  }
  const prevSection = JOURNEY[sIdx - 1];
  if (!prevSection) return undefined;
  const prev = prevSection.lessons[prevSection.lessons.length - 1];
  return { sectionId: prevSection.id, lessonId: prev.id, title: prev.title };
}
