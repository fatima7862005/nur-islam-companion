import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

type QuizQ = { q: string; options: string[]; answer: number };
type LessonContent = { body: string; takeaway: string; quiz: QuizQ[] };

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

const SEED: PathSeed[] = [
  {
    title: "Foundations of Islam",
    description:
      "Begin your journey with the six pillars of faith and five pillars of practice — gently explained.",
    difficulty_level: "beginner",
    estimated_duration: 35,
    lessons: [
      {
        title: "What is Islam?",
        description: "A gentle introduction to the meaning of Islam and the heart of submission to Allah.",
        xp_reward: 15,
        content: {
          body: "Islam means peaceful submission to Allah ﷻ — aligning the heart, words, and actions with His guidance.\n\nIt is built on six pillars of faith (īmān) and five pillars of practice (Islām). Together they shape a complete, balanced life.\n\nThe goal is not perfection on day one — it is direction. Every step toward Allah counts.",
          takeaway: "Islam is direction, not destination. Every sincere step counts.",
          quiz: [
            { q: 'What does the word "Islam" mean?', options: ["Wealth", "Peaceful submission to Allah", "A nation", "A language"], answer: 1 },
            { q: "How many pillars of practice are there?", options: ["Three", "Four", "Five", "Six"], answer: 2 },
          ],
        },
      },
      {
        title: "The Six Pillars of Faith",
        description: "Belief in Allah, His angels, books, messengers, the Last Day, and divine decree.",
        xp_reward: 15,
        content: {
          body: "A Muslim believes in:\n\n1. Allah — One, without partner.\n2. His angels — created from light, serving His command.\n3. His books — the Qurʾān being the final, preserved revelation.\n4. His messengers — from Ādam to Muḥammad ﷺ.\n5. The Last Day — accountability and meeting Allah.\n6. Qadr — divine decree, good and bad, with trust in His wisdom.",
          takeaway: "Belief gives the heart its compass.",
          quiz: [
            { q: "Which is NOT a pillar of īmān?", options: ["Belief in angels", "Belief in qadr", "Belief in wealth", "Belief in messengers"], answer: 2 },
          ],
        },
      },
      {
        title: "The Five Pillars of Practice",
        description: "Shahādah, Salah, Zakāh, Ṣawm, Ḥajj — the structure of a living faith.",
        xp_reward: 15,
        content: {
          body: "1. Shahādah — bearing witness that none is worthy of worship but Allah, and Muḥammad ﷺ is His messenger.\n2. Salah — five daily prayers.\n3. Zakāh — purifying wealth by giving to those in need.\n4. Ṣawm — fasting Ramaḍān.\n5. Ḥajj — pilgrimage to Makkah, once in a lifetime, if able.",
          takeaway: "Faith without practice is a tree without fruit.",
          quiz: [
            { q: "Which pillar involves fasting?", options: ["Zakāh", "Ṣawm", "Ḥajj", "Salah"], answer: 1 },
          ],
        },
      },
      {
        title: "Living with Iḥsān",
        description: "Worship Allah as though you see Him — the highest station of faith.",
        xp_reward: 20,
        content: {
          body: 'The Prophet ﷺ said: "Iḥsān is to worship Allah as though you see Him, and though you do not see Him, He sees you." (Bukhārī)\n\nIḥsān turns ordinary actions into worship. A kind word, an honest deal, a smile — when done with awareness of Allah — become acts of light.',
          takeaway: "Awareness of Allah transforms the ordinary into the sacred.",
          quiz: [],
        },
      },
    ],
  },
  {
    title: "Learn Salah Step-by-Step",
    description: "From intention to taslīm — every motion, every word, with calm guidance.",
    difficulty_level: "beginner",
    estimated_duration: 45,
    lessons: [
      {
        title: "Why We Pray",
        description: "Salah is the meeting between you and your Creator — five times a day.",
        xp_reward: 10,
        content: {
          body: "Salah is not a tax — it is a gift. Five times a day, you pause the world and stand before the One who made you.\n\nIt anchors the soul, resets the heart, and keeps you connected.",
          takeaway: "Prayer is a return — not a burden.",
          quiz: [{ q: "How many obligatory prayers per day?", options: ["Three", "Four", "Five", "Seven"], answer: 2 }],
        },
      },
      {
        title: "Wuḍūʾ — Ritual Purity",
        description: "How to perform ablution before prayer — step by clean step.",
        xp_reward: 15,
        content: {
          body: "Steps:\n1. Intention in the heart.\n2. Wash hands three times.\n3. Rinse mouth three times.\n4. Sniff water into nose three times.\n5. Wash face three times.\n6. Wash arms to elbows three times (right then left).\n7. Wipe head once and ears.\n8. Wash feet to ankles three times (right then left).",
          takeaway: "Outer purity prepares the heart for inner stillness.",
          quiz: [{ q: "Which limb is washed first after the face?", options: ["Feet", "Arms", "Head", "Ears"], answer: 1 }],
        },
      },
      {
        title: "The Postures of Salah",
        description: "Standing, bowing, prostrating — the body in conversation with the soul.",
        xp_reward: 20,
        content: {
          body: 'Each rakʿah includes:\n• Qiyām — standing, reciting al-Fātiḥah.\n• Rukūʿ — bowing, saying "Subḥāna rabbiyal-ʿaẓīm".\n• Sujūd — prostrating twice, saying "Subḥāna rabbiyal-aʿlā".\n• Jalsah — sitting briefly between prostrations.\n\nMove slowly. Let each posture settle.',
          takeaway: "Stillness in posture invites stillness in the heart.",
          quiz: [{ q: "What do we say in rukūʿ?", options: ["Subḥāna rabbiyal-aʿlā", "Subḥāna rabbiyal-ʿaẓīm", "Allāhu akbar", "Bismillāh"], answer: 1 }],
        },
      },
      {
        title: "Completing the Prayer",
        description: "Tashahhud, salutations on the Prophet ﷺ, and the closing taslīm.",
        xp_reward: 20,
        content: {
          body: '1. Tashahhud — bearing witness to Allah and His messenger.\n2. Ṣalawāt — sending peace upon the Prophet ﷺ and the family of Ibrāhīm.\n3. Taslīm — turning right then left saying "as-salāmu ʿalaykum wa raḥmatullāh".',
          takeaway: "You leave the prayer carrying peace to the worlds on your right and left.",
          quiz: [],
        },
      },
    ],
  },
  {
    title: "Understanding the Qurʾān",
    description: "Meet the Book of Allah — how to read it, hear it, and let it shape your heart.",
    difficulty_level: "beginner",
    estimated_duration: 40,
    lessons: [
      {
        title: "What is the Qurʾān?",
        description: "The final, preserved word of Allah — revealed to the Prophet ﷺ over 23 years.",
        xp_reward: 15,
        content: {
          body: "The Qurʾān is the literal speech of Allah, revealed in Arabic, preserved unchanged for over 1,400 years.\n\n114 chapters (surahs), over 6,000 verses (āyāt). A guidance, a healing, and a mercy.",
          takeaway: "It is not a book you read — it is a Voice that reads you.",
          quiz: [{ q: "How many surahs are in the Qurʾān?", options: ["99", "100", "114", "120"], answer: 2 }],
        },
      },
      {
        title: "How to Approach the Qurʾān",
        description: "Practical etiquette and a heart-first method of reading.",
        xp_reward: 15,
        content: {
          body: '• Begin with wuḍūʾ when possible.\n• Say "Aʿūdhu billāhi minash-shayṭānir-rajīm" then "Bismillāh".\n• Read slowly. Even one verse, reflected upon, is more than a thousand rushed.\n• Pair the Arabic with a translation in a language you understand.',
          takeaway: "Quality of presence > quantity of pages.",
          quiz: [{ q: "What do we say before beginning recitation?", options: ["Alḥamdulillāh", "Aʿūdhu billāh then Bismillāh", "Allāhu akbar", "Subḥān Allāh"], answer: 1 }],
        },
      },
      {
        title: "Surah al-Fātiḥah — The Opening",
        description: "The seven verses recited in every prayer — the heart of the Qurʾān.",
        xp_reward: 20,
        content: {
          body: 'Al-Fātiḥah is a conversation. You speak; Allah responds.\n\n"All praise belongs to Allah, Lord of the worlds. The Most Compassionate, the Most Merciful. Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us to the straight path…"\n\nWhen you say it next, listen — He is answering.',
          takeaway: "Every prayer begins with a dialogue, not a recitation.",
          quiz: [{ q: "How many verses are in al-Fātiḥah?", options: ["Five", "Six", "Seven", "Ten"], answer: 2 }],
        },
      },
      {
        title: "Reflecting (Tadabbur)",
        description: "Moving from reading to feeling — letting verses settle in the heart.",
        xp_reward: 20,
        content: {
          body: "Tadabbur means deep reflection. Stop at a verse. Ask:\n• What is Allah saying to me?\n• What does this change today?\n• What do I want to do differently?\n\nThe Qurʾān was revealed to be lived — not only memorised.",
          takeaway: "A verse not reflected upon is a letter unopened.",
          quiz: [],
        },
      },
    ],
  },
  {
    title: "Seerah — The Prophet ﷺ Journey",
    description: "Walk through the life of the Beloved ﷺ — from Makkah to Madīnah.",
    difficulty_level: "intermediate",
    estimated_duration: 60,
    lessons: [
      {
        title: "Arabia Before Islam",
        description: "The world the Prophet ﷺ was born into — and why light was needed.",
        xp_reward: 15,
        content: {
          body: "7th-century Arabia: tribal honour, idol worship around the Kaʿbah, deep injustice toward the poor, women, and orphans. Knowledge of Allah was buried under custom.\n\nInto this — Allah sent His Beloved ﷺ.",
          takeaway: "Allah sends light precisely where darkness is heaviest.",
          quiz: [],
        },
      },
      {
        title: "The Birth and Youth of the Prophet ﷺ",
        description: "Born an orphan, raised by his grandfather and uncle, known as al-Amīn.",
        xp_reward: 20,
        content: {
          body: 'Muḥammad ﷺ was born in 570 CE in Makkah. His father had passed; his mother passed when he was six. Raised in trust and integrity, the people called him al-Amīn — "the trustworthy" — before any revelation came.',
          takeaway: "Character precedes prophethood — Allah prepared him long before Cave Ḥirāʾ.",
          quiz: [{ q: "What was the Prophet ﷺ known as before prophethood?", options: ["Al-Amīn", "Al-Mahdī", "Al-Khalīl", "Al-Ḥakīm"], answer: 0 }],
        },
      },
      {
        title: "The First Revelation",
        description: 'Cave Ḥirāʾ, the angel Jibrīl, and the words: "Read, in the name of your Lord."',
        xp_reward: 20,
        content: {
          body: 'At forty, in the stillness of Cave Ḥirāʾ, Jibrīl appeared and commanded: "Iqraʾ — read!"\n\nThe Prophet ﷺ trembled. Khadījah ﷜ wrapped him in a cloak and said the words that comforted history: "Allah will never disgrace you. You keep ties, carry the weak, give to the poor, and stand by the truth."',
          takeaway: "The first miracle of Islam was a wife who believed.",
          quiz: [],
        },
      },
      {
        title: "Madīnah — A New Society",
        description: "The hijrah and the building of the first Muslim community.",
        xp_reward: 25,
        content: {
          body: "After years of persecution in Makkah, the Prophet ﷺ migrated to Madīnah. He built a mosque, paired Muhājirūn with Anṣār as brothers, signed a covenant with the Jewish tribes, and laid the foundations of a society anchored in justice.",
          takeaway: "Faith builds — it does not only believe.",
          quiz: [{ q: "What was the migration to Madīnah called?", options: ["Fatḥ", "Hijrah", "Isrāʾ", "Miʿrāj"], answer: 1 }],
        },
      },
    ],
  },
  {
    title: "Character & Akhlāq",
    description: "The inner work — patience, honesty, mercy, humility. Become beautiful inside.",
    difficulty_level: "intermediate",
    estimated_duration: 35,
    lessons: [
      {
        title: "Why Character Matters",
        description: 'The Prophet ﷺ said: "I was only sent to perfect noble character."',
        xp_reward: 15,
        content: {
          body: "Akhlāq is the proof of īmān. You can pray a thousand rakaʿāt — but if your tongue wounds, your dealings cheat, your heart envies — something essential is missing.\n\nThe heaviest thing on the scales is good character.",
          takeaway: "Worship without character is a candle without flame.",
          quiz: [],
        },
      },
      {
        title: "Patience (Ṣabr)",
        description: "The art of staying soft when life is hard.",
        xp_reward: 20,
        content: {
          body: "Ṣabr is not silent suffering — it is the choice to keep walking with Allah when the road is steep.\n\nThree kinds: patience in obedience, patience away from sin, and patience through trials.",
          takeaway: "Ṣabr is what turns hardship into harvest.",
          quiz: [{ q: "How many kinds of ṣabr are commonly mentioned?", options: ["Two", "Three", "Four", "Five"], answer: 1 }],
        },
      },
      {
        title: "Honesty (Ṣidq)",
        description: "Truth in word, in deed, and in the secret rooms of the heart.",
        xp_reward: 20,
        content: {
          body: 'The Prophet ﷺ said: "Truthfulness leads to righteousness, and righteousness leads to Paradise."\n\nA single honest word can carry more weight than a thousand polished lies.',
          takeaway: "A truthful heart is a peaceful heart.",
          quiz: [],
        },
      },
      {
        title: "Mercy (Raḥmah)",
        description: "The quality Allah named Himself by — and asks us to live by.",
        xp_reward: 25,
        content: {
          body: '"Those who show mercy are shown mercy by the Most Merciful. Be merciful to those on earth, and the One in the heavens will be merciful to you." (Tirmidhī)\n\nMercy with parents, children, strangers, animals, even with yourself.',
          takeaway: "You are most like Allah when you forgive.",
          quiz: [],
        },
      },
    ],
  },
  {
    title: "Daily Duas",
    description: "Short prayers for waking, eating, traveling, sleeping — the Prophet ﷺ way.",
    difficulty_level: "beginner",
    estimated_duration: 25,
    lessons: [
      {
        title: "Duʿāʾ on Waking",
        description: "The first words of the day — gratitude before anything else.",
        xp_reward: 10,
        content: {
          body: '"Alḥamdulillāhilladhī aḥyānā baʿda mā amātanā wa ilayhin-nushūr."\n\n"All praise is for Allah who gave us life after death, and to Him is the return."',
          takeaway: "Begin the day by thanking the One who gave it.",
          quiz: [],
        },
      },
      {
        title: "Duʿāʾ Before Eating",
        description: "A bismillāh that turns food into blessing.",
        xp_reward: 10,
        content: {
          body: '"Bismillāh."\n\nAnd if you forget at the start: "Bismillāhi awwalahu wa ākhirahu."\n\nAfter eating: "Alḥamdulillāhilladhī aṭʿamanī hādhā wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwah."',
          takeaway: "Naming Allah turns a meal into worship.",
          quiz: [],
        },
      },
      {
        title: "Duʿāʾ When Traveling",
        description: "Trust given over to the One who holds every road.",
        xp_reward: 10,
        content: {
          body: '"Subḥānalladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn, wa innā ilā rabbinā lamunqalibūn."\n\n"Glory be to the One who has subjected this to us, and we could never have done it ourselves. And indeed to our Lord we shall return."',
          takeaway: "Every journey ends in Him.",
          quiz: [],
        },
      },
      {
        title: "Duʿāʾ Before Sleep",
        description: "The final breath of the day, surrendered.",
        xp_reward: 15,
        content: {
          body: '"Bismika allāhumma amūtu wa aḥyā."\n\n"In Your name, O Allah, I die and I live."\n\nRecite Ayat al-Kursī. Brush your hands over what they can reach of your body with the last three surahs.',
          takeaway: "Surrender the day before the night takes it.",
          quiz: [],
        },
      },
    ],
  },
];

function inferCategory(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("salah") || t.includes("prayer")) return "Worship";
  if (t.includes("qur")) return "Qurʾān";
  if (t.includes("seerah") || t.includes("prophet")) return "Seerah";
  if (t.includes("character") || t.includes("akhl")) return "Character";
  if (t.includes("dua") || t.includes("duʿāʾ")) return "Duas";
  return "Foundations";
}

let seedRunning = false;

export const seedLearnIfEmpty = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ ok: boolean; seeded: number }> => {
    if (seedRunning) return { ok: true, seeded: 0 };
    seedRunning = true;
    try {
      const { count } = await supabaseAdmin
        .from("learning_paths")
        .select("id", { count: "exact", head: true });
      if ((count ?? 0) > 0) return { ok: true, seeded: 0 };

      let seeded = 0;
      for (let i = 0; i < SEED.length; i++) {
        const p = SEED[i];
        const { data: path, error: pErr } = await supabaseAdmin
          .from("learning_paths")
          .insert({
            title: p.title,
            description: p.description,
            category: p.category ?? inferCategory(p.title),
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
      return { ok: true, seeded };
    } finally {
      seedRunning = false;
    }
  },
);
