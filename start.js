// Beginner (A1) Hindi units and the level tests used by the start screen.
// The A1 units go BEFORE the original Hindi course. They have their own ids (hi-a1…), and BH.hi.early
// says how many there are, so the older ids (hi-u1…, hi-d11…) and saved progress keep their meaning.
{
const hi = window.BH.hi, gu = window.BH.gu;
const A1 = [
{
  title: "Namaste: hello and names", level: "A1", scene: "Meera meets her new neighbour, Arjun.",
  dialogue: [
    ["Meera", "नमस्ते!", "Namaste!", "Hello!"],
    ["Arjun", "नमस्ते! आपका नाम क्या है?", "Namaste! Aapka naam kya hai?", "Hello! What's your name?"],
    ["Meera", "मेरा नाम मीरा है। और आपका?", "Mera naam Meera hai. Aur aapka?", "My name is Meera. And yours?"],
    ["Arjun", "मैं अर्जुन हूँ।", "Main Arjun hoon.", "I'm Arjun."],
    ["Meera", "आप कहाँ से हैं?", "Aap kahaan se hain?", "Where are you from?"],
    ["Arjun", "मैं दिल्ली से हूँ।", "Main Dilli se hoon.", "I'm from Delhi."],
    ["Meera", "अच्छा! मिलकर अच्छा लगा।", "Accha! Milkar accha laga.", "Oh nice! Good to meet you."]
  ],
  notes: [
    ["नमस्ते works any time", "Use it to say hello or goodbye, morning or night. With friends, people mostly just say 'hi' or 'हेलो'."],
    ["Word order", "The verb goes last: मेरा नाम मीरा है is word for word 'my name Meera is'."]
  ],
  phrases: [
    ["नमस्ते!", "namaste!", "Hello!", "polite", "Good with anyone, especially elders."],
    ["आपका नाम क्या है?", "aapka naam kya hai?", "What's your name?", "polite", "To someone your age or younger: तुम्हारा नाम क्या है?"],
    ["मेरा नाम मीरा है।", "mera naam Meera hai.", "My name is Meera.", "friendly", "Swap in your own name."],
    ["मैं दिल्ली से हूँ।", "main Dilli se hoon.", "I'm from Delhi.", "friendly", "से = from."],
    ["मिलकर अच्छा लगा।", "milkar accha laga.", "Nice to meet you.", "polite", ""],
    ["शुक्रिया!", "shukriya!", "Thank you!", "friendly", "थैंक यू is just as common. धन्यवाद is more formal."],
    ["जी नहीं।", "ji nahin.", "No. (polite)", "polite", "जी makes हाँ and नहीं respectful: जी हाँ, जी नहीं."],
    ["फिर मिलेंगे!", "phir milenge!", "See you again!", "friendly", ""]
  ]
},
{
  title: "Ye kya hai? Asking about things", level: "A1", scene: "Little Tara and her dad are at a fruit stall.",
  dialogue: [
    ["Tara", "पापा, ये क्या है?", "Papa, ye kya hai?", "Dad, what's this?"],
    ["Papa", "ये आम है।", "Ye aam hai.", "This is a mango."],
    ["Tara", "और वो?", "Aur vo?", "And that?"],
    ["Papa", "वो केला है।", "Vo kela hai.", "That's a banana."],
    ["Tara", "ये आम मीठा है?", "Ye aam meetha hai?", "Is this mango sweet?"],
    ["Papa", "हाँ, बहुत मीठा है।", "Haan, bahut meetha hai.", "Yes, it's very sweet."],
    ["Tara", "और ये नींबू?", "Aur ye neemboo?", "And this lemon?"],
    ["Papa", "नहीं, नींबू खट्टा है!", "Nahin, neemboo khatta hai!", "No, lemons are sour!"]
  ],
  notes: [
    ["Questions use the same order", "ये आम मीठा है is 'this mango is sweet'. Raise your voice at the end and it's a question."],
    ["ये and वो", "They mean this/he/she nearby, and that/he/she further away. In books you'll see यह and वह, but people say ये and वो."]
  ],
  phrases: [
    ["ये क्या है?", "ye kya hai?", "What's this?", "friendly", ""],
    ["वो कौन है?", "vo kaun hai?", "Who is that?", "friendly", "For an elder: वो कौन हैं?"],
    ["बाथरूम कहाँ है?", "bathroom kahaan hai?", "Where's the bathroom?", "friendly", "Put any place before कहाँ है."],
    ["मुझे नहीं पता।", "mujhe nahin pata.", "I don't know.", "friendly", ""],
    ["ठीक है।", "theek hai.", "Okay.", "friendly", "Also 'it's fine'."],
    ["बहुत अच्छा!", "bahut accha!", "Very good!", "friendly", ""],
    ["एक और।", "ek aur.", "One more.", "friendly", ""],
    ["ये कितने का है?", "ye kitne ka hai?", "How much is this?", "friendly", "For buying one thing in a shop."]
  ]
},
{
  title: "Mera parivaar: my family", level: "A1", scene: "Dev shows Neha a family photo on his phone.",
  dialogue: [
    ["Neha", "ये कौन है?", "Ye kaun hai?", "Who's this?"],
    ["Dev", "ये मेरी बहन है, रिया।", "Ye meri behen hai, Riya.", "This is my sister, Riya."],
    ["Neha", "और ये तुम्हारा भाई है?", "Aur ye tumhara bhai hai?", "And is this your brother?"],
    ["Dev", "हाँ, ये मेरा छोटा भाई है।", "Haan, ye mera chhota bhai hai.", "Yes, this is my little brother."],
    ["Neha", "ये तुम्हारे दादाजी हैं?", "Ye tumhare dadaji hain?", "Is this your grandfather?"],
    ["Dev", "हाँ, और ये मेरी दादी हैं।", "Haan, aur ye meri dadi hain.", "Yes, and this is my grandmother."],
    ["Neha", "तुम्हारा परिवार बड़ा है!", "Tumhara parivaar bada hai!", "Your family is big!"]
  ],
  notes: [
    ["Respect uses हैं", "For an elder, even one person takes हैं: ये मेरे पापा हैं. For a brother or friend, है is fine."],
    ["Two sets of grandparents", "दादा and दादी are your father's parents. नाना and नानी are your mother's."]
  ],
  phrases: [
    ["ये मेरी बहन है।", "ye meri behen hai.", "This is my sister.", "friendly", ""],
    ["ये मेरा छोटा भाई है।", "ye mera chhota bhai hai.", "This is my little brother.", "friendly", "Older brother: बड़ा भाई."],
    ["ये मेरे पापा हैं।", "ye mere papa hain.", "This is my dad.", "polite", "मेरे and हैं show respect."],
    ["मेरे दो भाई हैं।", "mere do bhai hain.", "I have two brothers.", "friendly", "Hindi says 'my two brothers are'."],
    ["तुम्हारा घर कहाँ है?", "tumhara ghar kahaan hai?", "Where's your house?", "friendly", ""],
    ["मम्मी घर पर हैं।", "mummy ghar par hain.", "Mom is at home.", "friendly", ""],
    ["ये मेरा दोस्त है।", "ye mera dost hai.", "This is my friend.", "friendly", "A female friend: ये मेरी दोस्त है।"],
    ["घर पर सब कैसे हैं?", "ghar par sab kaise hain?", "How is everyone at home?", "friendly", "A warm thing to ask relatives."]
  ]
},
{
  title: "Chahiye: at the table", level: "A1", scene: "Kavi is eating at his grandmother's house.",
  dialogue: [
    ["Dadi", "आओ, बैठो। क्या चाहिए?", "Aao, baitho. Kya chahiye?", "Come, sit. What do you want?"],
    ["Kavi", "दादी, मुझे पानी चाहिए।", "Dadi, mujhe paani chahiye.", "Grandma, I want some water."],
    ["Dadi", "और खाना?", "Aur khaana?", "And food?"],
    ["Kavi", "हाँ, थोड़ा सा।", "Haan, thoda sa.", "Yes, just a little."],
    ["Dadi", "ये लो, गरम रोटी।", "Ye lo, garam roti.", "Here, hot roti."],
    ["Kavi", "वाह, बहुत अच्छी है!", "Vaah, bahut acchi hai!", "Wow, it's really good!"],
    ["Dadi", "और लो!", "Aur lo!", "Have some more!"],
    ["Kavi", "बस दादी, हो गया।", "Bas Dadi, ho gaya.", "That's enough, Grandma, I'm done."]
  ],
  notes: [
    ["मुझे … चाहिए", "Say मुझे, then the thing, then चाहिए. It covers both 'I want' and 'I need'."],
    ["बस stops the food", "Relatives will keep serving you. बस (enough) or हो गया (done) is the way out."]
  ],
  phrases: [
    ["मुझे पानी चाहिए।", "mujhe paani chahiye.", "I want some water.", "friendly", ""],
    ["आपको क्या चाहिए?", "aapko kya chahiye?", "What would you like?", "polite", "To a friend: तुम्हें क्या चाहिए?"],
    ["चाय पियोगे?", "chai piyoge?", "Will you have some tea?", "friendly", "To a woman or girl: चाय पियोगी?"],
    ["थोड़ा सा।", "thoda sa.", "Just a little.", "friendly", ""],
    ["और लो!", "aur lo!", "Have some more!", "friendly", "To an elder: और लीजिए!"],
    ["बस, हो गया।", "bas, ho gaya.", "That's enough, I'm done.", "friendly", ""],
    ["खाना बहुत अच्छा है।", "khaana bahut accha hai.", "The food is really good.", "friendly", ""],
    ["मुझे नहीं चाहिए।", "mujhe nahin chahiye.", "I don't want any.", "friendly", "Softer: नहीं, शुक्रिया।"]
  ]
},
{
  title: "Kahaan ja rahe ho? Right now", level: "A1", scene: "Amit runs into Simran on the street.",
  dialogue: [
    ["Amit", "अरे सिमरन, कहाँ जा रही हो?", "Are Simran, kahaan ja rahi ho?", "Hey Simran, where are you going?"],
    ["Simran", "मैं बाज़ार जा रही हूँ। और तुम?", "Main bazaar ja rahi hoon. Aur tum?", "I'm going to the market. And you?"],
    ["Amit", "मैं घर जा रहा हूँ।", "Main ghar ja raha hoon.", "I'm going home."],
    ["Simran", "आज क्या कर रहे हो?", "Aaj kya kar rahe ho?", "What are you doing today?"],
    ["Amit", "कुछ नहीं। मैच देख रहा हूँ।", "Kuchh nahin. Match dekh raha hoon.", "Nothing. I'm watching the match."],
    ["Simran", "किसका मैच है?", "Kiska match hai?", "Who's playing?"],
    ["Amit", "इंडिया का! आओ ना।", "India ka! Aao na.", "India! Come over."],
    ["Simran", "ठीक है, बाद में आती हूँ।", "Theek hai, baad mein aati hoon.", "Okay, I'll come later."]
  ],
  notes: [
    ["Men say रहा, women say रही", "Amit says जा रहा हूँ, Simran says जा रही हूँ. The word matches the person doing it."],
    ["Dropping मैं", "Once it's clear who you mean, people leave मैं out: मैच देख रहा हूँ."]
  ],
  phrases: [
    ["कहाँ जा रहे हो?", "kahaan ja rahe ho?", "Where are you going?", "friendly", "To a woman or girl: कहाँ जा रही हो?"],
    ["मैं घर जा रहा हूँ।", "main ghar ja raha hoon.", "I'm going home.", "friendly", "Female speaker: जा रही हूँ।"],
    ["क्या कर रहे हो?", "kya kar rahe ho?", "What are you doing?", "friendly", "To a woman or girl: क्या कर रही हो?"],
    ["कुछ नहीं।", "kuchh nahin.", "Nothing.", "friendly", ""],
    ["मैं आ रहा हूँ।", "main aa raha hoon.", "I'm coming.", "friendly", "Female speaker: आ रही हूँ।"],
    ["बारिश हो रही है।", "baarish ho rahi hai.", "It's raining.", "friendly", "बारिश is feminine, so रही."],
    ["अभी नहीं।", "abhi nahin.", "Not now.", "friendly", ""],
    ["बाद में।", "baad mein.", "Later.", "friendly", ""]
  ]
},
{
  title: "Roz: every day, and what time", level: "A1", scene: "Zoya and Sam compare their mornings.",
  dialogue: [
    ["Zoya", "तुम कितने बजे उठते हो?", "Tum kitne baje uthte ho?", "What time do you get up?"],
    ["Sam", "मैं सात बजे उठता हूँ।", "Main saat baje uthta hoon.", "I get up at seven."],
    ["Zoya", "इतनी जल्दी! मैं नौ बजे उठती हूँ।", "Itni jaldi! Main nau baje uthti hoon.", "So early! I get up at nine."],
    ["Sam", "सुबह क्या पीती हो?", "Subah kya peeti ho?", "What do you drink in the morning?"],
    ["Zoya", "चाय। और तुम?", "Chai. Aur tum?", "Tea. And you?"],
    ["Sam", "मैं कॉफ़ी पीता हूँ।", "Main coffee peeta hoon.", "I drink coffee."],
    ["Zoya", "और रात को कब सोते हो?", "Aur raat ko kab sote ho?", "And when do you go to sleep at night?"],
    ["Sam", "दस बजे।", "Das baje.", "At ten."]
  ],
  notes: [
    ["Telling the time", "Number + बजे: सात बजे = at seven. Ask with कितने बजे."],
    ["Habit or right now?", "पीता हूँ = I drink (usually). पी रहा हूँ = I'm drinking (right now)."]
  ],
  phrases: [
    ["कितने बजे हैं?", "kitne baje hain?", "What time is it?", "friendly", "टाइम क्या हुआ है? is also very common."],
    ["पाँच बजे हैं।", "paanch baje hain.", "It's five o'clock.", "friendly", "One o'clock is एक बजा है।"],
    ["मैं सुबह चाय पीता हूँ।", "main subah chai peeta hoon.", "I drink tea in the morning.", "friendly", "Female speaker: पीती हूँ।"],
    ["आप क्या करते हैं?", "aap kya karte hain?", "What do you do? (for work)", "polite", "To a woman: आप क्या करती हैं?"],
    ["मैं हिंदी सीख रहा हूँ।", "main Hindi seekh raha hoon.", "I'm learning Hindi.", "friendly", "Female speaker: सीख रही हूँ।"],
    ["रोज़ नहीं।", "roz nahin.", "Not every day.", "friendly", ""],
    ["कभी-कभी।", "kabhi-kabhi.", "Sometimes.", "friendly", ""],
    ["कल मिलते हैं।", "kal milte hain.", "See you tomorrow.", "friendly", ""]
  ]
}
];
hi.early = A1.length;
hi.units = [...A1, ...hi.units];
hi.syllabus = [
  {level: "A1", title: A1[0].title, can: "Greet people, say your name and where you're from", pattern: "हूँ / हो / है / हैं", theme: "meeting people"},
  {level: "A1", title: A1[1].title, can: "Ask what, who, where and how much", pattern: "Questions with क्या, कौन, कहाँ", theme: "market"},
  {level: "A1", title: A1[2].title, can: "Introduce your family", pattern: "मेरा / मेरी / मेरे", theme: "family"},
  {level: "A1", title: A1[3].title, can: "Ask for things and say when you've had enough", pattern: "मुझे … चाहिए", theme: "food"},
  {level: "A1", title: A1[4].title, can: "Say what's happening right now", pattern: "रहा / रही / रहे", theme: "everyday"},
  {level: "A1", title: A1[5].title, can: "Talk about your day and tell the time", pattern: "करता / करती हूँ", theme: "daily routine"},
  ...hi.syllabus
];
hi.patterns = [
{
  id: "hi-p-hona", unit: "hi-a1", title: "I am, you are: हूँ, हो, है, हैं",
  rule: "मैं … हूँ. तुम … हो. वो / तू … है. आप / हम … हैं.",
  trick: "Respect and groups both get the extra dot: है becomes हैं for आप, for हम and for elders.",
  examples: [["मैं ठीक हूँ।", "main theek hoon.", "I'm fine."], ["तुम कहाँ हो?", "tum kahaan ho?", "Where are you?"], ["आप कैसे हैं?", "aap kaise hain?", "How are you?"]],
  compare: {lang: "gu", text: "Gujarati does the same job with છું, છે, છો, છીએ: હું છું, એ છે, તમે છો, અમે છીએ."},
  drills: [
    ["Say it about yourself (मैं)", "वो दिल्ली से है।", "मैं दिल्ली से हूँ।", "main Dilli se hoon.", "I'm from Delhi.", ["मैं दिल्ली से है।", "मैं दिल्ली से हैं।"], "vo Dilli se hai."],
    ["Say it to an elder (आप)", "तुम कैसे हो?", "आप कैसे हैं?", "aap kaise hain?", "How are you?", ["आप कैसे है?", "आप कैसे हूँ?"], "tum kaise ho?"],
    ["Say it about all of us (हम)", "मैं घर पर हूँ।", "हम घर पर हैं।", "hum ghar par hain.", "We're at home.", ["हम घर पर हूँ।", "हम घर पर है।"], "main ghar par hoon."],
    ["Say it about a friend (वो)", "मैं ठीक हूँ।", "वो ठीक है।", "vo theek hai.", "He's fine. / She's fine.", ["वो ठीक हूँ।", "वो ठीक हो।"], "main theek hoon."]
  ]
},
{
  id: "hi-p-mera", unit: "hi-a3", title: "My: मेरा, मेरी, मेरे",
  rule: "मेरा + masculine, मेरी + feminine, मेरे + more than one (or one respected man).",
  trick: "Match the thing, not the owner. A boy and a girl both say मेरी बहन, because बहन is feminine.",
  examples: [["मेरा भाई", "mera bhai", "my brother"], ["मेरी बहन", "meri behen", "my sister"], ["मेरे पापा", "mere papa", "my dad (respect)"]],
  compare: {lang: "gu", text: "Gujarati has a third form for neuter things: મારો ભાઈ, મારી બહેન, મારું ઘર."},
  drills: [
    ["Change भाई to बहन (sister)", "ये मेरा भाई है।", "ये मेरी बहन है।", "ye meri behen hai.", "This is my sister.", ["ये मेरा बहन है।", "ये मेरे बहन है।"], "ye mera bhai hai."],
    ["Change भाई to पापा (show respect)", "ये मेरा भाई है।", "ये मेरे पापा हैं।", "ye mere papa hain.", "This is my dad.", ["ये मेरा पापा है।", "ये मेरी पापा हैं।"], "ye mera bhai hai."],
    ["Change घर to चाबी (key, feminine)", "मेरा घर कहाँ है?", "मेरी चाबी कहाँ है?", "meri chaabi kahaan hai?", "Where's my key?", ["मेरा चाबी कहाँ है?", "मेरे चाबी कहाँ है?"], "mera ghar kahaan hai?"],
    ["Say you have two brothers", "मेरा एक भाई है।", "मेरे दो भाई हैं।", "mere do bhai hain.", "I have two brothers.", ["मेरा दो भाई हैं।", "मेरी दो भाई हैं।"], "mera ek bhai hai."]
  ]
},
{
  id: "hi-p-raha", unit: "hi-a5", title: "Happening right now: रहा, रही, रहे",
  rule: "Verb stem + रहा / रही / रहे + हूँ / हो / है / हैं.",
  trick: "रहा comes from 'stay': you're staying in the middle of the action. -ā for him, -ī for her, -e for तुम, आप or a group of men.",
  examples: [["मैं खा रहा हूँ।", "main kha raha hoon.", "I'm eating. (man)"], ["वो सो रही है।", "vo so rahi hai.", "She's sleeping."], ["तुम क्या कर रहे हो?", "tum kya kar rahe ho?", "What are you doing?"]],
  compare: {lang: "gu", text: "Gujarati doesn't need a separate form: હું ઘરે જાઉં છું covers both 'I go home' and 'I'm going home'."},
  drills: [
    ["Make it happen right now", "मैं घर जाता हूँ।", "मैं घर जा रहा हूँ।", "main ghar ja raha hoon.", "I'm going home.", ["मैं घर जाता रहा हूँ।", "मैं घर जा रहा है।"], "main ghar jaata hoon."],
    ["Change the speaker to a woman", "मैं आ रहा हूँ।", "मैं आ रही हूँ।", "main aa rahi hoon.", "I'm coming.", ["मैं आ रही है।", "मैं आ रहे हूँ।"], "main aa raha hoon."],
    ["Make it happen right now", "वो खाना खाती है।", "वो खाना खा रही है।", "vo khaana kha rahi hai.", "She's eating.", ["वो खाना खाती रही है।", "वो खाना खा रही हूँ।"], "vo khaana khaati hai."],
    ["Ask a friend with तुम", "तू क्या कर रहा है?", "तुम क्या कर रहे हो?", "tum kya kar rahe ho?", "What are you doing?", ["तुम क्या कर रहा हो?", "तुम क्या कर रहे हूँ?"], "tu kya kar raha hai?"]
  ]
},
{
  id: "hi-p-ta", unit: "hi-a6", title: "Every day: करता, करती, करते",
  rule: "Verb stem + ता / ती / ते + हूँ / हो / है / हैं. To say no, put नहीं before the verb; हूँ is often dropped.",
  trick: "ता = time after time. रहा = right now.",
  examples: [["मैं रोज़ चाय पीता हूँ।", "main roz chai peeta hoon.", "I drink tea every day. (man)"], ["वो यहाँ काम करती है।", "vo yahaan kaam karti hai.", "She works here."], ["मैं मीट नहीं खाती।", "main meat nahin khaati.", "I don't eat meat. (woman)"]],
  compare: {lang: "gu", text: "In Gujarati the ending changes with the person, not with man or woman: હું પીઉં છું, એ પીએ છે."},
  drills: [
    ["Change the speaker to a woman", "मैं चाय पीता हूँ।", "मैं चाय पीती हूँ।", "main chai peeti hoon.", "I drink tea.", ["मैं चाय पीती है।", "मैं चाय पीते हूँ।"], "main chai peeta hoon."],
    ["Make it a habit", "मैं सात बजे उठ रहा हूँ।", "मैं सात बजे उठता हूँ।", "main saat baje uthta hoon.", "I get up at seven.", ["मैं सात बजे उठा हूँ।", "मैं सात बजे उठता है।"], "main saat baje uth raha hoon."],
    ["Say you don't", "मैं कॉफ़ी पीता हूँ।", "मैं कॉफ़ी नहीं पीता।", "main coffee nahin peeta.", "I don't drink coffee.", ["मैं कॉफ़ी मत पीता।", "मैं कॉफ़ी नहीं पी।"], "main coffee peeta hoon."],
    ["Ask an elder with आप", "तुम कहाँ रहते हो?", "आप कहाँ रहते हैं?", "aap kahaan rehte hain?", "Where do you live?", ["आप कहाँ रहता हैं?", "आप कहाँ रहते हूँ?"], "tum kahaan rehte ho?"]
  ]
},
...hi.patterns
];

// Level tests. hear: four items per level, [sentence, romanization, right meaning, wrong, wrong, wrong].
// The sentence is played and shown in English letters, so people who can't read the script can still show what
// they understand. read: [word in script, right romanization, wrong…], easy letters first, joined letters last.
hi.test = {
hear: {
A1: [
  ["मेरा नाम रवि है।", "mera naam Ravi hai.", "My name is Ravi.", "Is your name Ravi?", "I know Ravi well.", "Ravi isn't here."],
  ["पानी चाहिए?", "paani chahiye?", "Do you want water?", "Is there no water?", "Did you drink water?", "Where is the water?"],
  ["आप कहाँ रहते हैं?", "aap kahaan rehte hain?", "Where do you live?", "Where are you going?", "When did you come?", "What do you do?"],
  ["मैं घर जा रहा हूँ।", "main ghar ja raha hoon.", "I'm going home.", "I'm at home now.", "I came from home.", "I like my home."]
],
A2: [
  ["खाना खा लिया?", "khaana kha liya?", "Have you eaten?", "Will you cook today?", "Is the food cold?", "Who ate the food?"],
  ["कल मेरी छुट्टी है।", "kal meri chhutti hai.", "I'm off tomorrow.", "I was off yesterday.", "I'm working tomorrow.", "My holiday is over."],
  ["थोड़ी देर में आता हूँ।", "thodi der mein aata hoon.", "I'll come in a little while.", "I came a little too late.", "I hardly ever come here.", "I left a little while ago."],
  ["मुझे ये पसंद नहीं आया।", "mujhe ye pasand nahin aaya.", "I didn't like this.", "I didn't buy this.", "He didn't like this.", "This didn't arrive."]
],
B1: [
  ["वो पहुँच गया होगा।", "vo pahunch gaya hoga.", "He must have arrived by now.", "He'll arrive some time tomorrow.", "He still hasn't arrived.", "He arrives at this time every day."],
  ["मैं तो भूल ही गया था।", "main toh bhool hi gaya tha.", "I had completely forgotten.", "I never forget anything.", "I'm sure I'll forget.", "Please don't forget me."],
  ["समोसे ले लें?", "samose le lein?", "Shall we get samosas?", "Did you take the samosas?", "Are the samosas finished?", "Do you like samosas?"],
  ["बचपन में हम यहाँ खेलते थे।", "bachpan mein hum yahaan khelte the.", "We used to play here as kids.", "The kids are playing here now.", "We played here only once.", "Kids aren't allowed to play here."]
],
B2: [
  ["अगर तुम आते तो मज़ा आता।", "agar tum aate toh maza aata.", "If you had come, it would have been fun.", "When you come, it will be fun.", "You came, and it was fun.", "If you come, bring something fun."],
  ["मैंने बाल कटवाए।", "maine baal katvaaye.", "I got a haircut.", "I cut my own hair.", "I need a haircut.", "I cut his hair."],
  ["जो होगा, देखा जाएगा।", "jo hoga, dekha jaayega.", "Whatever happens, we'll deal with it.", "We'll see who turns up today.", "Everyone saw what happened.", "Nothing is going to happen."],
  ["उसने कहा कि वो नहीं आ पाएगी।", "usne kaha ki vo nahin aa paayegi.", "She said she won't be able to come.", "She asked us not to come.", "She said she would come later.", "She said they couldn't find her."]
],
C1: [
  ["बात हाथ से निकल गई।", "baat haath se nikal gayi.", "Things got out of hand.", "It slipped and broke.", "I forgot what to say.", "The talk went well."],
  ["सबके सामने उसकी नाक कट गई।", "sabke saamne uski naak kat gayi.", "He was humiliated in front of everyone.", "He hurt his nose in front of everyone.", "He lied in front of everyone.", "He showed off in front of everyone."],
  ["ये तो ऊँट के मुँह में जीरा है।", "ye toh oont ke munh mein jeera hai.", "This is far too little to matter.", "This is much too strong for me.", "This is a very strange mixture.", "This is worth a lot of money."],
  ["वो हर बात में बाल की खाल निकालता है।", "vo har baat mein baal ki khaal nikaalta hai.", "He nitpicks about everything.", "He works hard at everything.", "He jokes about everything.", "He gets angry about everything."]
]
},
read: [["घर", "ghar", "dhar", "kar", "ghan"], ["पानी", "paani", "baani", "maani", "paanu"], ["लड़की", "ladki", "ladka", "lakdi", "larke"], ["मीठा", "meetha", "meethi", "mootha", "meeta"], ["रास्ता", "raasta", "raata", "naashta", "sasta"], ["विद्यार्थी", "vidyaarthi", "vidyaalay", "pradarshan", "vishwaas"]]
};
gu.test = {
hear: {
A1: [
  ["તમારું નામ શું છે?", "tamāru nām shu che?", "What's your name?", "Where's your house?", "What's his name?", "How are you?"],
  ["મને પાણી આપો.", "mane pāṇī āpo.", "Give me some water.", "I drank some water.", "I don't want water.", "Do you want water?"],
  ["હું ઘરે છું.", "hu ghare chu.", "I'm at home.", "I'm going home.", "This is my home.", "He's at home."],
  ["મને ખબર નથી.", "mane khabar nathī.", "I don't know.", "I'm not hungry.", "I'm not at home.", "I don't like it."]
],
A2: [
  ["તમે ક્યાં જાઓ છો?", "tame kyā̃ jāo cho?", "Where are you going?", "When are you coming?", "Who are you with?", "What are you eating?"],
  ["કાલે અમે મંદિર ગયા હતા.", "kāle ame mandir gayā hatā.", "We went to the temple yesterday.", "We'll go to the temple tomorrow.", "We go to the temple every day.", "They didn't go to the temple."],
  ["જમી લીધું?", "jamī līdhu?", "Have you eaten?", "Did you cook?", "Did you sleep?", "Have you paid?"],
  ["મને આ શાક બહુ ભાવ્યું.", "mane ā shāk bahu bhāvyu.", "I really liked this vegetable dish.", "I made a lot of this vegetable dish.", "This vegetable dish is too expensive.", "I don't want any more of this dish."]
],
B1: [
  ["વરસાદ પડશે તો અમે નહીં આવીએ.", "varsād paḍshe to ame nahī̃ āvīe.", "If it rains, we won't come.", "It rained, so we didn't come.", "We'll come even if it rains.", "We came, but it started raining."],
  ["એ ઊંઘી ગયો હશે.", "e ū̃ghī gayo hashe.", "He must have fallen asleep.", "He'll go to sleep later.", "He didn't sleep at all.", "He wants to go to sleep."],
  ["મારે દવા લેવાની છે.", "māre davā levānī che.", "I have to take medicine.", "I already took medicine.", "I don't need medicine.", "He gave me medicine."],
  ["નાનપણમાં અમે અહીં રમતા હતા.", "nānpaṇmā̃ ame ahī̃ ramtā hatā.", "We used to play here as kids.", "The kids are playing here now.", "We played here only once.", "Kids aren't allowed to play here."]
],
B2: [
  ["તમે આવ્યા હોત તો મજા આવત.", "tame āvyā hot to majā āvat.", "If you had come, it would have been fun.", "When you come, it will be fun.", "You came, and it was fun.", "If you come, bring something fun."],
  ["મેં વાળ કપાવ્યા.", "me vāḷ kapāvyā.", "I got a haircut.", "I cut my own hair.", "I need a haircut.", "I cut his hair."],
  ["એનાથી આ કામ નહીં થાય.", "enāthī ā kām nahī̃ thāy.", "He won't be able to do this.", "He doesn't want to do this.", "He has already done this.", "He told me not to do this."],
  ["જે થવાનું હશે તે થશે.", "je thavānu hashe te thashe.", "Whatever is meant to happen will happen.", "Everyone knows what happened.", "What should have happened didn't.", "Nothing is ever going to happen."]
],
C1: [
  ["બોલે તેનાં બોર વેચાય.", "bole tenā̃ bor vechāy.", "If you speak up, you get results.", "People who talk too much lie.", "Good things sell themselves.", "Stay quiet and stay safe."],
  ["ઝાઝા હાથ રળિયામણા.", "jhājhā hāth raḷiyāmaṇā.", "Many people make work easier.", "Too many cooks spoil the food.", "Clean hands bring good luck.", "Hard work always pays off."],
  ["વાતનું વતેસર ન કરો.", "vātnu vatesar na karo.", "Don't make a big deal out of nothing.", "Don't change the subject like that.", "Don't tell anyone about this.", "Don't talk while you're eating."],
  ["ઉતાવળે આંબા ન પાકે.", "utāvaḷe āmbā na pāke.", "Good things can't be rushed.", "You missed your chance.", "Hard work brings rewards.", "Don't trust sweet words."]
]
},
read: [["ઘર", "ghar", "dhar", "kar", "ghan"], ["પાણી", "pāṇī", "bāṇī", "māṇī", "pāṇu"], ["છોકરો", "chokro", "chokrī", "dhokro", "chopḍo"], ["મીઠું", "mīṭhu", "mīṭhī", "mūṭhī", "mīnu"], ["રસ્તો", "rasto", "raso", "nāsto", "sasto"], ["વિદ્યાર્થી", "vidyārthī", "vidyālay", "pradarshan", "vishvās"]]
};
}
