// The whole course, start to finish. Each entry is one unit, in teaching order.
// The first entries match the hand-written units in content.js (same order). Later entries are
// planned: when the learner reaches one, Claude drafts the unit from this plan (title, goal,
// theme and grammar pattern), and it's marked "drafted by Claude" until family checks it.
// Fields: level (CEFR), title, can ("you can..." goal), pattern (the grammar point), theme.
window.BH.hi.syllabus = [
  {level: "A2", title: "Tu, tum, aap: the three yous", can: "Talk to friends, family and elders with the right level of respect", pattern: "Commands for तू / तुम / आप", theme: "family"},
  {level: "A2", title: "Toh, hi, bhi, na: the little words", can: "Add the small words that make Hindi sound natural", pattern: "ही, तो, भी, ना", theme: "friends"},
  {level: "A2", title: "Compound verbs I: lena and dena", can: "Say whether you did something for yourself or for someone else", pattern: "Stem + लेना / देना", theme: "home"},
  {level: "B1", title: "Compound verbs II: jaana, baithna, daalna, padna", can: "Show how an action felt: sudden, rash, complete", pattern: "Stem + जाना / बैठना / डालना / पड़ना", theme: "stories"},
  {level: "B1", title: "The past with ने", can: "Tell people what you did", pattern: "ने with verbs that take an object", theme: "weekend"},
  {level: "B1", title: "Mujhe: needs, likes and feelings", can: "Say what you need, like, feel and have to do", pattern: "मुझे + चाहिए / पसंद है / लगता है / है", theme: "feelings"},
  {level: "B1", title: "Hinglish: English inside Hindi", can: "Mix English words in the way people really do", pattern: "English word + करना / होना", theme: "college and work"},
  {level: "B1", title: "Requests and 'shall we?'", can: "Order, ask politely and suggest plans", pattern: "Subjunctive: चलें? आऊँ?", theme: "food and chai"},
  {level: "B1", title: "Guessing: hoga, shayad, ho sakta hai", can: "Guess and talk about what's probably true", pattern: "होगा = probably", theme: "everyday"},
  {level: "B1", title: "Cricket talk", can: "Chat about a match with friends", pattern: "Should have / would have: खेलता (no है)", theme: "cricket"},
  {level: "B1", title: "Phone calls and plans", can: "Make, change and cancel plans on the phone", pattern: "वाला: about to (निकलने वाला हूँ)", theme: "everyday"},
  {level: "B1", title: "Telling stories about the past", can: "Describe what used to happen and what was going on", pattern: "करता था (used to) and कर रहा था (was doing)", theme: "childhood"},
  {level: "B1", title: "Cricket commentary I: what just happened", can: "Follow and give quick commentary on a ball or a wicket", pattern: "Compound verbs in commentary: आउट हो गया, छक्का मार दिया", theme: "cricket commentary"},
  {level: "B1", title: "Bollywood songs I: love and longing", can: "Understand the key words in film songs", pattern: "Song language: dropped है, Urdu words (दिल, जान, इश्क़)", theme: "songs"},
  {level: "B1", title: "Festivals: Diwali, Holi, Raksha Bandhan", can: "Wish people well and talk about how your family celebrates", pattern: "Blessings with the subjunctive: ख़ुश रहो, जीते रहो", theme: "festivals"},
  {level: "B1", title: "At the mandir: puja, aarti and prasad", can: "Take part in a visit to the temple and talk about it", pattern: "Respect forms: भगवान जी, आइए, लीजिए", theme: "religion"},
  {level: "B1", title: "At the doctor: feeling unwell", can: "Say what hurts and understand advice", pattern: "दर्द हो रहा है, लग रहा है", theme: "health"},
  {level: "B1", title: "Shopping and bargaining", can: "Compare things and bargain at a market", pattern: "Comparatives: से ज़्यादा, सबसे", theme: "market"},
  {level: "B1", title: "Arguments and making up", can: "Disagree, complain and apologise", pattern: "Rhetorical questions: क्यों नहीं?, तो क्या?", theme: "family"},
  {level: "B2", title: "Opinions: मुझे लगता है कि…", can: "Give and defend your opinion", pattern: "Clauses with कि", theme: "debate"},
  {level: "B2", title: "Who, which, whoever: जो…वो", can: "Describe people and things in detail", pattern: "Relative clauses: जो…वो, जहाँ…वहाँ", theme: "people"},
  {level: "B2", title: "Cricket commentary II: ball by ball", can: "Follow fast live Hindi commentary", pattern: "Commentary style: dropped verbs, ellipsis", theme: "cricket commentary"},
  {level: "B2", title: "Filmy dialogue", can: "Understand famous-style film dialogue and filmy talk", pattern: "Dramatic तो conditionals and imperatives", theme: "films"},
  {level: "B2", title: "Weddings and relatives", can: "Handle a family wedding: rituals, relatives and planning", pattern: "Causatives: करवाना, बनवाना", theme: "family and culture"},
  {level: "B2", title: "Karma, dharma and the Gita", can: "Talk about religious and philosophical ideas", pattern: "Abstract nouns: -ता, -पन, Sanskrit words", theme: "religion"},
  {level: "B2", title: "Bhajans and ghazals", can: "Follow devotional songs and ghazals", pattern: "Poetic word order and Urdu poetic words", theme: "songs"},
  {level: "B2", title: "News and current events", can: "Follow the news and talk about it", pattern: "Passive: किया गया, बताया जा रहा है", theme: "news"},
  {level: "B2", title: "Work and studies", can: "Talk about your studies, plans and career", pattern: "करने के बाद / से पहले / के लिए", theme: "college and work"},
  {level: "B2", title: "If only: अगर…तो in every tense", can: "Talk about possibilities and regrets", pattern: "Conditionals: अगर…तो", theme: "everyday"},
  {level: "B2", title: "Reported speech", can: "Pass on what someone said", pattern: "कहना / बताना / पूछना + कि", theme: "gossip"},
  {level: "B2", title: "Idioms I: मुहावरे", can: "Use common idioms the way people do", pattern: "Body-part idioms: नाक कटना, आँखें चुराना", theme: "idioms"},
  {level: "C1", title: "Humour, sarcasm and banter", can: "Joke, tease and be sarcastic", pattern: "Intonation and तो / ही for sarcasm", theme: "friends"},
  {level: "C1", title: "Mumbai, Delhi and UP Hindi", can: "Recognise regional ways of speaking", pattern: "Dialect markers: अपुन, बोले तो, हम for मैं", theme: "regions"},
  {level: "C1", title: "Urdu or Sanskrit? Choosing words", can: "Choose the right word for the setting", pattern: "Word pairs: मदद / सहायता, ज़िंदगी / जीवन", theme: "register"},
  {level: "C1", title: "Cricket analysis and debate", can: "Argue about team selection and tactics", pattern: "Concessions: भले ही, फिर भी, वैसे", theme: "cricket"},
  {level: "C1", title: "Ramayana and Mahabharata stories", can: "Follow and retell the epics", pattern: "Story language: कहा जाता है, था कि", theme: "religion"},
  {level: "C1", title: "Poetry and shayari", can: "Enjoy and recite short poems and shayari", pattern: "Word order in verse", theme: "poetry"},
  {level: "C1", title: "Formal speeches and writing", can: "Write and speak formally", pattern: "Formal connectors: अतः, परंतु, इसलिए", theme: "formal"},
  {level: "C1", title: "Idioms II: proverbs (कहावतें)", can: "Understand and use well-known proverbs", pattern: "Proverbs and what they mean", theme: "idioms"}
];

window.BH.gu.syllabus = [
  {level: "A1", title: "Kem cho? Everyday greetings", can: "Greet people and ask how they are", pattern: "તમે vs તું endings", theme: "greetings"},
  {level: "A1", title: "છે and નથી", can: "Say where you are and what is or isn't there", pattern: "છે / નથી", theme: "everyday"},
  {level: "A1", title: "Mane: likes and feelings", can: "Say what you like, feel and have to do", pattern: "મને vs મારે", theme: "feelings"},
  {level: "A1", title: "Family and introductions", can: "Introduce yourself and your family", pattern: "My, your: મારો / મારી / મારું", theme: "family"},
  {level: "A1", title: "Numbers, money and time", can: "Count, ask prices and tell the time", pattern: "કેટલા? and numbers", theme: "everyday"},
  {level: "A1", title: "Food: thali, farsan and chai", can: "Order and talk about Gujarati food", pattern: "Polite requests: આપો, લાવો", theme: "food"},
  {level: "A1", title: "My day", can: "Describe your daily routine", pattern: "Present: હું ઊઠું છું", theme: "everyday"},
  {level: "A2", title: "Going places", can: "Say where you're going and where you've come from", pattern: "Endings: -માં, -થી, -એ (ઘરે)", theme: "travel"},
  {level: "A2", title: "What happened: the past", can: "Say what you did", pattern: "Past tense and એ (મેં જોયું)", theme: "weekend"},
  {level: "A2", title: "Plans: the future", can: "Make plans", pattern: "Future: -ઈશ, -શે", theme: "plans"},
  {level: "A2", title: "Shopping and bargaining", can: "Compare and bargain", pattern: "Comparisons: કરતાં વધારે", theme: "market"},
  {level: "A2", title: "Navratri and garba", can: "Talk about Navratri and follow garba songs", pattern: "Let's: ચાલો, રમીએ", theme: "festivals and songs"},
  {level: "A2", title: "Diwali and Bestu Varas", can: "Give New Year wishes and talk about Diwali", pattern: "Wishes: સાલ મુબારક, નૂતન વર્ષાભિનંદન", theme: "festivals"},
  {level: "A2", title: "At the mandir: darshan and prasad", can: "Visit a temple and talk about it", pattern: "Respect forms: જય શ્રી કૃષ્ણ, પધારો", theme: "religion"},
  {level: "B1", title: "Phone calls with relatives", can: "Chat with relatives on the phone", pattern: "Have to: મારે જવાનું છે", theme: "family"},
  {level: "B1", title: "Cricket in Gujarati", can: "Talk about a match in Gujarati", pattern: "Compound verbs: આઉટ થઈ ગયો", theme: "cricket"},
  {level: "B1", title: "Health and feelings", can: "Say what hurts and how you feel", pattern: "મને દુખે છે, મને લાગે છે", theme: "health"},
  {level: "B1", title: "Stories from the past", can: "Tell stories about the past", pattern: "હતો / હતી / હતું", theme: "childhood"},
  {level: "B1", title: "Jokes and banter", can: "Joke and tease like family does", pattern: "Emphasis: જ and તો", theme: "family"},
  {level: "B1", title: "Business talk: dhandho", can: "Talk about work and business", pattern: "If: જો…તો", theme: "work"},
  {level: "B1", title: "Bhajans and folk songs", can: "Follow devotional and folk songs", pattern: "Poetic forms in song", theme: "songs and religion"},
  {level: "B2", title: "Opinions", can: "Give and defend opinions", pattern: "મને લાગે છે કે…", theme: "debate"},
  {level: "B2", title: "Who and which: જે…તે", can: "Describe people and things in detail", pattern: "Relative clauses: જે…તે", theme: "people"},
  {level: "B2", title: "Weddings and family events", can: "Handle family weddings and events", pattern: "Causatives: કરાવવું", theme: "family and culture"},
  {level: "B2", title: "Proverbs (કહેવતો)", can: "Understand and use common proverbs", pattern: "Well-known કહેવતો", theme: "idioms"},
  {level: "B2", title: "Hindi vs Gujarati: false friends", can: "Avoid mixing up Hindi and Gujarati", pattern: "Words that look the same but differ", theme: "language"},
  {level: "B2", title: "News and writing", can: "Read the news and write formally", pattern: "Formal register", theme: "news"},
  {level: "C1", title: "Surati and Kathiyawadi", can: "Recognise regional ways of speaking", pattern: "Dialect markers", theme: "regions"},
  {level: "C1", title: "Debate and persuasion", can: "Argue and persuade", pattern: "Concessions: છતાં, ભલે", theme: "debate"},
  {level: "C1", title: "Gujarati poetry", can: "Enjoy Gujarati poems and ghazals", pattern: "Word order in verse", theme: "poetry"}
];

// The alphabet in order (varnamala). Rows follow the mouth from the throat to the lips.
// Gujarati uses the same order; its letters are made from these by the app (same Unicode layout).
// Rows: [title, trick, [[letter, sound], ...]]
window.BH.alphabet = [
  ["Vowels", "Short then long: अ आ, इ ई, उ ऊ. Then ऋ, then ए ऐ ओ औ, and अं अः to finish.", [["अ", "a"], ["आ", "ā"], ["इ", "i"], ["ई", "ī"], ["उ", "u"], ["ऊ", "ū"], ["ऋ", "ri"], ["ए", "e"], ["ऐ", "ai"], ["ओ", "o"], ["औ", "au"], ["अं", "an"], ["अः", "ah"]]],
  ["Throat row: क", "Every consonant row has the same 5 steps: plain → with a puff of air → voiced → voiced with air → nasal. Here: k, kh, g, gh, ṅ, all made at the back of the mouth.", [["क", "ka"], ["ख", "kha"], ["ग", "ga"], ["घ", "gha"], ["ङ", "ṅa"]]],
  ["Palate row: च", "Same 5 steps, one spot forward: the tongue touches the roof of the mouth. ch, chh, j, jh, ñ.", [["च", "cha"], ["छ", "chha"], ["ज", "ja"], ["झ", "jha"], ["ञ", "ña"]]],
  ["Curled-tongue row: ट", "Same 5 steps with the tongue curled back: the 'hard' t and d. ṭ, ṭh, ḍ, ḍh, ṇ.", [["ट", "ṭa"], ["ठ", "ṭha"], ["ड", "ḍa"], ["ढ", "ḍha"], ["ण", "ṇa"]]],
  ["Teeth row: त", "Same 5 steps with the tongue on the teeth: the 'soft' t and d. t, th, d, dh, n.", [["त", "ta"], ["थ", "tha"], ["द", "da"], ["ध", "dha"], ["न", "na"]]],
  ["Lips row: प", "Same 5 steps at the lips. p, ph, b, bh, m. That completes the 5 × 5 grid: back of the mouth → lips.", [["प", "pa"], ["फ", "pha"], ["ब", "ba"], ["भ", "bha"], ["म", "ma"]]],
  ["In-between sounds: य र ल व", "After the grid come the four soft sounds, also ordered back to front: y, r, l, v.", [["य", "ya"], ["र", "ra"], ["ल", "la"], ["व", "va"]]],
  ["Hissing sounds and the last letters", "Then the 'sh' and 's' sounds and ह. The three joined letters क्ष त्र ज्ञ come last. Gujarati adds ળ after હ.", [["श", "sha"], ["ष", "ṣha"], ["स", "sa"], ["ह", "ha"], ["ळ", "ḷa", "gu"], ["क्ष", "kṣha"], ["त्र", "tra"], ["ज्ञ", "gya"]]]
];

// Letter add-ons: marks that change how a letter sounds. Taught one per session after the alphabet,
// and reviewed as "how is this said?" questions.
// Rows: {m: mark, name, does: what it does, trick, ex: [[word, romanization, English], ...]}
window.BH.addons = {
hi: [
  {m: "◌ं", name: "Bindu (anusvara): the nasal dot", does: "Adds an n / m sound before the next letter.", trick: "The dot becomes the nasal from the NEXT letter's row of the alphabet grid: before क-row it's ṅ, before त-row it's n, before प-row it's m. So हिंदी = hin-dī, but संबंध = sam-bandh.", ex: [["हिंदी", "hindī", "Hindi"], ["संबंध", "sambandh", "relationship"], ["ठंडा", "ṭhanḍā", "cold"], ["अंग्रेज़ी", "angrezī", "English"]]},
  {m: "◌ँ", name: "Chandrabindu: the moon dot", does: "Says the vowel through your nose, with no separate n.", trick: "Moon = nose. माँ is not 'maan', it's a nasal 'maa'. When a vowel sign already sits on the top line (में, नहीं), a plain dot is written instead, but it's still said through the nose.", ex: [["माँ", "mā̃", "mom"], ["हाँ", "hā̃", "yes"], ["चाँद", "chā̃d", "moon"], ["में", "mẽ", "in"], ["नहीं", "nahī̃", "no"]]},
  {m: "◌़", name: "Nukta: the dot below", does: "Changes the letter to a sound that came from Persian, Arabic or English.", trick: "Dot below = a 'borrowed' sound: ज़ = z, फ़ = f, क़ = q (deep k), ख़ = kh (throaty). And ड़ / ढ़ are a quick flap of the tongue (ṛ), as in लड़का and पढ़ना.", ex: [["ज़रूर", "zarūr", "of course"], ["फ़ोन", "fon", "phone"], ["लड़का", "laṛkā", "boy"], ["पढ़ना", "paṛhnā", "to study"], ["ख़ुश", "khush", "happy"]]},
  {m: "◌्", name: "Halant: the cut", does: "Removes the built-in 'a' so the letter joins the next one (a half letter).", trick: "Every consonant secretly ends in 'a' (क = ka). Halant cuts it off: क् = k. That's how half letters form: क्या = k + yā.", ex: [["क्या", "kyā", "what"], ["स्कूल", "skūl", "school"], ["बच्चा", "bachchā", "child"], ["प्यार", "pyār", "love"]]},
  {m: "र्◌", name: "Reph: r on top", does: "An r before a letter becomes a little hook on top of that letter.", trick: "The hook sits on the letter AFTER the r, but you say the r first: कर्म = kar-m. Hook on top = r said before.", ex: [["कर्म", "karm", "karma, action"], ["दर्द", "dard", "pain"], ["सूर्य", "sūrya", "sun"], ["शर्म", "sharm", "shame"]]},
  {m: "◌्र", name: "R below", does: "An r after a letter becomes a slanted stroke at its foot (a ^ under ट and ड).", trick: "Stroke below = r said after the letter: प्र = pra. Opposite of the hook on top. Lots of English words use it: ट्रेन, ड्रामा, क्रिकेट.", ex: [["प्रेम", "prem", "love"], ["क्रिकेट", "krikeṭ", "cricket"], ["ट्रेन", "ṭren", "train"], ["ग्रुप", "grup", "group"]]},
  {m: "रु रू", name: "The odd ones: रु and रू", does: "With र, the u and ū signs attach to the side, not underneath.", trick: "Only र does this. रु (short ru) has a small curl, रू (long rū) a longer tail.", ex: [["रुपया", "rupayā", "rupee"], ["रूप", "rūp", "form, looks"], ["शुरू", "shurū", "start"], ["गुरु", "guru", "teacher"]]},
  {m: "◌ृ", name: "Ri sign", does: "A small hook below that says 'ri'.", trick: "Hook below = ri. Mostly in Sanskrit words, and in Krishna's name.", ex: [["कृपया", "kripayā", "please"], ["कृष्ण", "krishṇa", "Krishna"], ["गृह", "grih", "home (formal)"], ["वृक्ष", "vriksh", "tree"]]},
  {m: "◌ॉ", name: "The English 'o': ॉ", does: "The open 'o' of English words like doctor and coffee.", trick: "ो with a moon on top = the English 'aw' sound. You'll see it in Hinglish: डॉक्टर, कॉफ़ी, कॉलेज.", ex: [["डॉक्टर", "ḍôkṭar", "doctor"], ["कॉफ़ी", "kôfī", "coffee"], ["कॉलेज", "kôlej", "college"], ["बॉल", "bôl", "ball"]]},
  {m: "◌ः", name: "Visarga", does: "A soft breath, like a light 'h', after the vowel.", trick: "Two dots like a colon = a little breath out. Rare, mostly in Sanskrit words such as दुःख.", ex: [["दुःख", "dukh", "sorrow"], ["प्रातः", "prātah", "morning (formal)"], ["अतः", "atah", "therefore"]]},
  {m: "(silent a)", name: "The silent 'a'", does: "The built-in 'a' is usually not said at the end of a word, and often dropped in the middle.", trick: "Write कमल, say 'kamal' (not kamala). In longer words, drop the 'a' before a syllable with a vowel: समझना = samajh-nā, बदलना = badal-nā.", ex: [["कमल", "kamal", "lotus"], ["समझना", "samajhnā", "to understand"], ["बदलना", "badalnā", "to change"], ["घर", "ghar", "home"]]}
],
gu: [
  {m: "◌ં", name: "Anusvar: the nasal dot", does: "Gujarati uses one dot for both jobs: an n / m before a letter, or a nasal vowel.", trick: "Before a letter it's that letter's nasal (હિંદી = hindī). At the end of a word it makes the vowel nasal: માં = 'in', and the neuter ending -ું (સારું).", ex: [["હિંદી", "hindī", "Hindi"], ["માં", "mā̃", "in"], ["સારું", "sāru̐", "good"], ["ઠંડું", "ṭhanḍu̐", "cold"]]},
  {m: "◌્", name: "Khodo: the cut", does: "Removes the built-in 'a' so letters join (half letters).", trick: "Same as Hindi halant: ક્ + ય = ક્ય. Most half letters just lose their stem.", ex: [["ક્યાં", "kyā̃", "where"], ["બચ્ચું", "bachchu̐", "child"], ["પ્યાર", "pyār", "love"], ["સ્કૂલ", "skūl", "school"]]},
  {m: "ર્◌", name: "Reph: r on top", does: "An r before a letter becomes a hook on top of that letter.", trick: "Exactly like Hindi: hook on top = r said first. કર્મ = kar-m.", ex: [["કર્મ", "karm", "karma"], ["દર્દ", "dard", "pain"], ["સૂર્ય", "sūrya", "sun"], ["વર્ષ", "varsh", "year"]]},
  {m: "◌્ર", name: "R below", does: "An r after a letter becomes a stroke at its foot.", trick: "Stroke below = r said after: પ્ર = pra.", ex: [["પ્રેમ", "prem", "love"], ["ક્રિકેટ", "krikeṭ", "cricket"], ["ટ્રેન", "ṭren", "train"], ["મિત્ર", "mitra", "friend"]]},
  {m: "રુ રૂ", name: "The odd ones: રુ and રૂ", does: "With ર, the u and ū signs attach to the side.", trick: "Same idea as Hindi रु रू, only ર does it.", ex: [["રૂપિયો", "rūpiyo", "rupee"], ["શરૂ", "sharū", "start"], ["ગુરુ", "guru", "teacher"]]},
  {m: "◌ૃ", name: "Ru sign", does: "A small hook below. Gujaratis say it 'ru'.", trick: "Same sign as Hindi ृ, but the sound is ru: કૃષ્ણ = krushṇa.", ex: [["કૃષ્ણ", "krushṇa", "Krishna"], ["કૃપા", "krupā", "grace"], ["ગૃહ", "gruh", "home (formal)"]]},
  {m: "◌ૉ", name: "The English 'o': ૉ", does: "The open 'o' of English words.", trick: "ો with a moon = 'aw': ડૉક્ટર, કૉફી.", ex: [["ડૉક્ટર", "ḍôkṭar", "doctor"], ["કૉલેજ", "kôlej", "college"], ["બૉલ", "bôl", "ball"]]},
  {m: "(silent a)", name: "The silent 'a'", does: "The built-in 'a' isn't said at the end of a word, and is often dropped in the middle.", trick: "Write કમળ, say 'kamaḷ'. સમજવું = samaj-vu̐.", ex: [["કમળ", "kamaḷ", "lotus"], ["સમજવું", "samajvu̐", "to understand"], ["ઘર", "ghar", "home"]]}
]
};
