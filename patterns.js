// Grammar patterns: one clear rule per pattern, with a memory trick, examples and drills.
// unit: the unit that teaches it (it unlocks when you reach that unit); none = a core pattern.
// examples rows: [script, romanization, English]
// drills rows: [instruction, given, answer, romanization, English, [wrong answers that test the rule], given romanization (Gujarati)]
// compare: the same idea in the other language.
window.BH.hi.patterns = [
{
  id: "hi-p-you", unit: "hi-u1", title: "Three yous, three verb endings",
  rule: "Commands change with the 'you': तू → bare stem (बैठ), तुम → stem + ओ (बैठो), आप → stem + इए (बैठिए).",
  trick: "More respect = a longer word. A few are irregular: दो → दीजिए, लो → लीजिए, करो → कीजिए (करिए is fine too).",
  examples: [["आ / आओ / आइए", "aa / aao / aaiye", "come (tu / tum / aap)"], ["दे / दो / दीजिए", "de / do / dijiye", "give (tu / tum / aap)"]],
  compare: {lang: "gu", text: "Gujarati has two levels: તું (friends) and તમે (respect). તમે commands end in -ો: આવો, બેસો."},
  drills: [
    ["Make it polite (आप)", "बैठो।", "बैठिए।", "baithiye.", "Please sit.", ["बैठ।", "बैठे।"]],
    ["Make it polite (आप)", "पानी दो।", "पानी दीजिए।", "paani dijiye.", "Please give me water.", ["पानी देइए।", "पानी दे।"]],
    ["Say it to a close friend (तू)", "इधर आओ।", "इधर आ।", "idhar aa.", "Come here.", ["इधर आइए।", "इधर आओगे।"]],
    ["Make it polite (आप)", "ये काम करो।", "ये काम कीजिए।", "ye kaam kijiye.", "Please do this work.", ["ये काम कर।", "ये काम करे।"]]
  ]
},
{
  id: "hi-p-gender", title: "Gender endings: -आ, -ई, -ए",
  rule: "Masculine -आ → feminine -ई → plural or respectful -ए. It shows up on adjectives, verbs and का / की / के.",
  trick: "Watch the last vowel: आ → ई → ए. अच्छा लड़का, अच्छी लड़की, अच्छे लड़के. If the speaker is a woman, her verbs take -ई too: मैं जा रही हूँ.",
  examples: [["मेरा भाई अच्छा है।", "mera bhai accha hai.", "My brother is nice."], ["मेरी बहन अच्छी है।", "meri behen acchi hai.", "My sister is nice."], ["मेरे दोस्त अच्छे हैं।", "mere dost acche hain.", "My friends are nice."]],
  compare: {lang: "gu", text: "Gujarati has three genders: -ો masculine, -ી feminine, -ું neuter (સારો છોકરો, સારી છોકરી, સારું ઘર)."},
  drills: [
    ["Make it about a girl", "मेरा भाई अच्छा है।", "मेरी बहन अच्छी है।", "meri behen acchi hai.", "My sister is nice.", ["मेरा बहन अच्छी है।", "मेरी बहन अच्छा है।"]],
    ["Make it plural", "बड़ा कमरा", "बड़े कमरे", "bade kamre", "big rooms", ["बड़ा कमरे", "बड़ी कमरे"]],
    ["Say it as a woman", "मैं जा रहा हूँ।", "मैं जा रही हूँ।", "main ja rahi hoon.", "I'm going (woman speaking).", ["मैं जा रहे हूँ।", "मैं जाती रही हूँ।"]]
  ]
},
{
  id: "hi-p-hi", unit: "hi-u2", title: "ही glues onto words",
  rule: "ही (exactly, only) fuses with small words: यह + ही = यही, वह + ही = वही, अब + ही = अभी, सब + ही = सभी, तब + ही = तभी.",
  trick: "ही zooms in, तो puts a spotlight on something, भी adds 'too'. Put each one right after the word it's about.",
  examples: [["यही तो!", "yahi toh!", "Exactly!"], ["अभी आ रहा हूँ।", "abhi aa raha hoon.", "I'm coming right now."], ["मैं भी चलूँगा।", "main bhi chaloonga.", "I'll come too."]],
  drills: [
    ["Join them with ही", "अब + ही", "अभी", "abhi", "right now", ["अबही", "अभि"]],
    ["Join them with ही", "यह + ही", "यही", "yahi", "this very one", ["यहही", "येही"]],
    ["Join them with ही", "वह + ही", "वही", "wahi", "that very one", ["वहही", "वाही"]],
    ["Add 'too' (me too)", "मैं जाऊँगा।", "मैं भी जाऊँगा।", "main bhi jaaunga.", "I'll go too.", ["भी मैं जाऊँगा।", "मैं जाऊँगा भी।"]]
  ]
},
{
  id: "hi-p-tense", title: "Tense ladder: ता, रहा, गा",
  rule: "करता हूँ = usually · कर रहा हूँ = right now · करूँगा = will · किया = did.",
  trick: "ता = habit, रहा = happening right now, गा = later. The ending also follows gender: करती, कर रही, करूँगी.",
  examples: [["मैं रोज़ क्रिकेट खेलता हूँ।", "main roz cricket khelta hoon.", "I play cricket every day."], ["मैं अभी खेल रहा हूँ।", "main abhi khel raha hoon.", "I'm playing right now."], ["मैं कल खेलूँगा।", "main kal kheloonga.", "I'll play tomorrow."]],
  compare: {lang: "gu", text: "Gujarati: હું રમું છું (I play / am playing), હું રમીશ (I'll play). There's no separate ता/रहा split in everyday speech."},
  drills: [
    ["Make it 'right now'", "मैं पढ़ता हूँ।", "मैं पढ़ रहा हूँ।", "main padh raha hoon.", "I'm studying right now.", ["मैं पढ़ता रहा हूँ।", "मैं पढ़ूँ हूँ।"]],
    ["Make it future", "वो क्रिकेट खेलती है।", "वो क्रिकेट खेलेगी।", "vo cricket khelegi.", "She'll play cricket.", ["वो क्रिकेट खेलेगा।", "वो क्रिकेट खेलती होगी।"]],
    ["Make it a habit (every day)", "मैं चाय पी रहा हूँ।", "मैं रोज़ चाय पीता हूँ।", "main roz chai peeta hoon.", "I drink tea every day.", ["मैं रोज़ चाय पीया हूँ।", "मैं रोज़ चाय पिया।"]]
  ]
},
{
  id: "hi-p-lenadena", unit: "hi-u3", title: "लेना pulls in, देना pushes out",
  rule: "Verb stem + लेना = for yourself, or done and dusted. Verb stem + देना = for someone else, or outward.",
  trick: "लेना pulls toward you (खा लिया, I ate it all up). देना pushes away (बता दो, tell it to me). मैं कर लूँगा = I'll handle it myself; मैं कर दूँगा = I'll do it for you.",
  examples: [["खा लिया?", "kha liya?", "Have you eaten?"], ["बता दो।", "bata do.", "Just tell me."], ["मैं कर दूँगा।", "main kar doonga.", "I'll do it for you."]],
  drills: [
    ["Ask them to just tell you", "बताओ।", "बता दो।", "bata do.", "Just tell me.", ["बता लो।", "बताते दो।"]],
    ["Show it's done (I ate)", "मैंने खाया।", "मैंने खा लिया।", "maine kha liya.", "I've eaten.", ["मैंने खा दिया।", "मैंने खाया लिया।"]],
    ["Say you'll handle it yourself", "मैं करूँगा।", "मैं कर लूँगा।", "main kar loonga.", "I'll handle it.", ["मैं कर दूँगा।", "मैं करूँगा लूँगा।"]],
    ["Ask them to put it down", "रखो।", "रख दो।", "rakh do.", "Put it down.", ["रख लो।", "रखो दो।"]]
  ]
},
{
  id: "hi-p-compound2", unit: "hi-u4", title: "गया, बैठा, डाला, पड़ा: the feeling of the action",
  rule: "Stem + जाना = it changed or finished · + बैठना = done rashly · + डालना = done forcefully or all the way · + पड़ना = sudden, couldn't help it.",
  trick: "जाना, बैठना and पड़ना never take ने, even in the past: वो बोल बैठा, not उसने बोल बैठा. डालना, लेना and देना keep ने: उसने खा डाला.",
  examples: [["वो सो गया।", "vo so gaya.", "He fell asleep."], ["वो सब बोल बैठा।", "vo sab bol baitha.", "He blurted it all out."], ["सब हँस पड़े।", "sab hans pade.", "Everyone burst out laughing."]],
  drills: [
    ["Show it was sudden (burst out laughing)", "वो हँसा।", "वो हँस पड़ा।", "vo hans pada.", "He burst out laughing.", ["वो हँस गया।", "वो हँसा पड़ा।"]],
    ["Show it finished (fell asleep)", "बच्चा सोया।", "बच्चा सो गया।", "bachcha so gaya.", "The child fell asleep.", ["बच्चा सो पड़ा।", "बच्चा सोया गया।"]],
    ["Show he regretted blurting it", "उसने सब बोला।", "वो सब बोल बैठा।", "vo sab bol baitha.", "He blurted everything out.", ["उसने सब बोल बैठा।", "वो सब बोल डाला।"]]
  ]
},
{
  id: "hi-p-ne", unit: "hi-u5", title: "ने in the past",
  rule: "Past tense + a verb that takes an object (देखना, खाना, करना) → doer + ने, and the verb agrees with the OBJECT, not the doer.",
  trick: "ने takes over the verb: once ने appears, the verb stops listening to the doer and copies the object's gender. Motion verbs (जाना, आना) never take ने.",
  examples: [["मैंने फ़िल्म देखी।", "maine film dekhi.", "I watched a film. (फ़िल्म is feminine)"], ["मैंने गाना सुना।", "maine gaana suna.", "I listened to a song. (गाना is masculine)"], ["हम घर गए।", "hum ghar gaye.", "We went home. (no ने)"]],
  compare: {lang: "gu", text: "Gujarati does the same with -એ: મેં ફિલ્મ જોઈ (I watched a film). મેં = मैंने."},
  drills: [
    ["Make it past", "मैं फ़िल्म देखता हूँ।", "मैंने फ़िल्म देखी।", "maine film dekhi.", "I watched a film.", ["मैंने फ़िल्म देखा।", "मैं फ़िल्म देखी।"]],
    ["Make it past", "वो चाय पीती है।", "उसने चाय पी।", "usne chai pee.", "She drank tea.", ["वो चाय पी।", "उसने चाय पिया।"]],
    ["Make it past", "हम घर जाते हैं।", "हम घर गए।", "hum ghar gaye.", "We went home.", ["हमने घर गए।", "हमने घर गया।"]],
    ["Make it past", "राहुल खाना खाता है।", "राहुल ने खाना खाया।", "Rahul ne khaana khaaya.", "Rahul ate.", ["राहुल खाना खाया।", "राहुल ने खाना खाई।"]]
  ]
},
{
  id: "hi-p-oblique", title: "Words bend before को, में, से",
  rule: "Before a postposition (को, में, से, का, पर), masculine -आ nouns become -ए, and plurals take -ओं.",
  trick: "The postposition bends the word in front of it: लड़का → लड़के को, कमरा → कमरे में, दोस्त → दोस्तों से. मेरा bends too: मेरे घर में.",
  examples: [["कमरे में", "kamre mein", "in the room"], ["लड़कों को", "ladkon ko", "to the boys"], ["मेरे दोस्तों से", "mere doston se", "from my friends"]],
  compare: {lang: "gu", text: "Gujarati attaches the ending to the word itself: ઘરમાં (in the house), છોકરાને (to the boy)."},
  drills: [
    ["Add में (in the room)", "कमरा", "कमरे में", "kamre mein", "in the room", ["कमरा में", "कमरों में"]],
    ["Add को (to the boys)", "लड़के", "लड़कों को", "ladkon ko", "to the boys", ["लड़के को", "लड़कें को"]],
    ["Add से (from my friends)", "मेरे दोस्त", "मेरे दोस्तों से", "mere doston se", "from my friends", ["मेरा दोस्तों से", "मेरे दोस्त से"]]
  ]
},
{
  id: "hi-p-mujhe", unit: "hi-u6", title: "मुझे: things that happen to you",
  rule: "Needs, likes, feelings and 'have to' → मुझे / तुझे / आपको / उसे / हमें + thing + verb. The verb agrees with the thing.",
  trick: "If English says 'I need / I like / I feel / I have to', Hindi starts with मुझे, never मैं.",
  examples: [["मुझे पानी चाहिए।", "mujhe paani chahiye.", "I need water."], ["उसे ये गाना पसंद है।", "use ye gaana pasand hai.", "She likes this song."], ["हमें जाना है।", "hamein jaana hai.", "We have to go."]],
  compare: {lang: "gu", text: "Gujarati uses મને for likes and feelings (મને ભૂખ લાગી છે), but મારે for 'have to' (મારે જવું છે)."},
  drills: [
    ["Say: she needs water", "मुझे पानी चाहिए।", "उसे पानी चाहिए।", "use paani chahiye.", "She needs water.", ["वो पानी चाहिए।", "उसका पानी चाहिए।"]],
    ["Say: I like this song", "मुझे … पसंद है", "मुझे ये गाना पसंद है।", "mujhe ye gaana pasand hai.", "I like this song.", ["मैं ये गाना पसंद हूँ।", "मेरा ये गाना पसंद है।"]],
    ["Ask: do you (आप) have to go?", "मुझे जाना है।", "क्या आपको जाना है?", "kya aapko jaana hai?", "Do you have to go?", ["क्या आप जाना है?", "क्या आपका जाना है?"]],
    ["Say: we're hungry", "मुझे भूख लगी है।", "हमें भूख लगी है।", "hamein bhookh lagi hai.", "We're hungry.", ["हम भूख लगे हैं।", "हमको भूख लगा है।"]]
  ]
},
{
  id: "hi-p-hinglish", unit: "hi-u7", title: "English verb + करना / होना",
  rule: "English word + करना = you do it (submit करना). English word + होना = it happens or gets done (cancel हो गया). All the Hindi grammar still applies, ने included.",
  trick: "करना is the action, होना is the result. मैंने सबमिट किया (I submitted it) vs सबमिट हो गया (it got submitted).",
  examples: [["मैं मैनेज कर लूँगा।", "main manage kar loonga.", "I'll manage."], ["मैंने सबमिट किया।", "maine submit kiya.", "I submitted it."], ["प्लान कैंसल हो गया।", "plan cancel ho gaya.", "The plan got cancelled."]],
  drills: [
    ["Say it with 'manage'", "मैं संभाल लूँगा।", "मैं मैनेज कर लूँगा।", "main manage kar loonga.", "I'll manage.", ["मैं मैनेज लूँगा।", "मैं मैनेजूँगा।"]],
    ["Say it with 'submit' (I did it)", "मैंने जमा किया।", "मैंने सबमिट किया।", "maine submit kiya.", "I submitted it.", ["मैं सबमिट किया।", "मैंने सबमिटा।"]],
    ["Say it with 'cancel' (it got cancelled)", "प्लान रद्द हो गया।", "प्लान कैंसल हो गया।", "plan cancel ho gaya.", "The plan got cancelled.", ["प्लान कैंसल कर गया।", "प्लान कैंसल्ड हो गया।"]]
  ]
},
{
  id: "hi-p-subj", unit: "hi-u8", title: "'Shall we / should I': drop the गा",
  rule: "To ask 'shall we?' or 'should I?', use the subjunctive: stem + ऊँ (मैं), + एँ (हम), + ए (वो / तू).",
  trick: "Take the future and drop -गा / -गे: आऊँगा → आऊँ?, चलेंगे → चलें?, मँगाएँगे → मँगाएँ?",
  examples: [["चलें?", "chalein?", "Shall we go?"], ["मैं आऊँ?", "main aaoon?", "Should I come?"], ["क्या मैं बैठूँ?", "kya main baithoon?", "Should I sit?"]],
  drills: [
    ["Make it 'should I?'", "मैं आऊँगा।", "मैं आऊँ?", "main aaoon?", "Should I come?", ["मैं आता?", "मैं आया?"]],
    ["Make it 'shall we?'", "हम खाना मँगाएँगे।", "खाना मँगाएँ?", "khaana mangaayein?", "Shall we order food?", ["खाना मँगाया?", "खाना मँगाते?"]],
    ["Make it 'shall we?'", "हम चलेंगे।", "चलें?", "chalein?", "Shall we go?", ["चला?", "चलते?"]]
  ]
},
{
  id: "hi-p-q", title: "Questions keep normal word order",
  rule: "For a yes/no question, add क्या at the start. For other questions, put the question word (कब, कहाँ, क्यों, कैसे) just before the verb.",
  trick: "Never flip words around like English does: वो आ रहा है → क्या वो आ रहा है? → वो कब आ रहा है?",
  examples: [["क्या तुम आ रहे हो?", "kya tum aa rahe ho?", "Are you coming?"], ["वो कब आएगा?", "vo kab aayega?", "When will he come?"], ["तुम कहाँ रहते हो?", "tum kahaan rehte ho?", "Where do you live?"]],
  drills: [
    ["Make it a yes/no question", "तुम आ रहे हो।", "क्या तुम आ रहे हो?", "kya tum aa rahe ho?", "Are you coming?", ["आ रहे तुम हो?", "तुम आ क्या रहे हो?"]],
    ["Ask 'when?'", "वो कल आएगा।", "वो कब आएगा?", "vo kab aayega?", "When will he come?", ["कब वो आएगा कल?", "वो आएगा कब कल?"]],
    ["Ask 'where?'", "तुम दिल्ली में रहते हो।", "तुम कहाँ रहते हो?", "tum kahaan rehte ho?", "Where do you live?", ["कहाँ तुम रहते हो दिल्ली में?", "तुम रहते हो कहाँ में?"]]
  ]
},
{
  id: "hi-p-guess", unit: "hi-u9", title: "होगा = probably",
  rule: "To guess, swap है / हैं for होगा / होगी / होंगे. It works on any tense: सो रहा होगा, पहुँच गया होगा.",
  trick: "Turn है into होगा and you're guessing: राहुल घर पर है (he is home) → राहुल घर पर होगा (he must be home).",
  examples: [["वो घर पर होगा।", "vo ghar par hoga.", "He must be at home."], ["माँ सो रही होगी।", "maa so rahi hogi.", "Mom's probably sleeping."], ["वो पहुँच गए होंगे।", "vo pahunch gaye honge.", "They must have arrived."]],
  drills: [
    ["Make it a guess", "राहुल घर पर है।", "राहुल घर पर होगा।", "Rahul ghar par hoga.", "Rahul must be at home.", ["राहुल घर पर हुआ।", "राहुल घर पर होगी।"]],
    ["Make it a guess", "माँ सो रही है।", "माँ सो रही होगी।", "maa so rahi hogi.", "Mom's probably sleeping.", ["माँ सो रही होगा।", "माँ सो रहा होगी।"]],
    ["Make it a guess", "वो लोग पहुँच गए हैं।", "वो लोग पहुँच गए होंगे।", "vo log pahunch gaye honge.", "They must have arrived.", ["वो लोग पहुँच गए होगा।", "वो लोग पहुँचेंगे।"]]
  ]
},
{
  id: "hi-p-should", unit: "hi-u10", title: "Drop है for 'should have' and 'if only'",
  rule: "Stem + ता / ती / ते with no है = 'would have' or 'should have'. With अगर…तो it makes 'if X had happened, Y would have'.",
  trick: "Drop the है from 'he plays' (वो खेलता है) and it becomes a wish about the past: वो आराम से खेलता = he should have played calmly.",
  examples: [["आराम से खेलता।", "aaraam se khelta.", "He should have played calmly."], ["अगर वो रुकता तो हम जीतते।", "agar vo rukta to hum jeette.", "If he had stayed, we'd have won."], ["मैं पहले बताता।", "main pehle batata.", "I should have told you earlier."]],
  drills: [
    ["Turn it into 'should have'", "वो आराम से खेलता है।", "वो आराम से खेलता।", "vo aaraam se khelta.", "He should have played calmly.", ["वो आराम से खेला।", "वो आराम से खेलेगा।"]],
    ["Make it 'if he had stayed, we'd have won'", "वो रुकेगा तो हम जीतेंगे।", "अगर वो रुकता तो हम जीतते।", "agar vo rukta to hum jeette.", "If he had stayed, we'd have won.", ["अगर वो रुका तो हम जीते।", "अगर वो रुकेगा तो हम जीतेंगे।"]],
    ["Say: I should have told you earlier", "मैं पहले बताता हूँ।", "मैं पहले बताता।", "main pehle batata.", "I should have told you earlier.", ["मैं पहले बताया।", "मैंने पहले बताता।"]]
  ]
}
];

window.BH.gu.patterns = [
{
  id: "gu-p-you", unit: "gu-u1", title: "તમે ends in -ો, તું ends in -ે",
  rule: "With તમે (respect, or more than one person), verbs end in -ો: કેમ છો?, આવજો. With તું (friends), they end in -ે or -જે: કેમ છે?, આવજે.",
  trick: "-ો for respect. Same idea as Hindi आप vs तू, just with the ending.",
  examples: [["કેમ છો?", "kem cho?", "How are you? (તમે)"], ["કેમ છે?", "kem che?", "How are you? (તું)"], ["આવજે.", "āvje.", "Bye. (to a friend)"]],
  compare: {lang: "hi", text: "Hindi: आप कैसे हैं? / तू कैसा है?, and आइए / आ."},
  drills: [
    ["Make it respectful (તમે)", "કેમ છે?", "કેમ છો?", "kem cho?", "How are you?", ["કેમ છું?", "કેમ છીએ?"], "kem che?"],
    ["Say bye to a friend (તું)", "આવજો.", "આવજે.", "āvje.", "Bye.", ["આવજું.", "આવો."], "āvjo."],
    ["Make it respectful", "જમ્યો?", "જમ્યા?", "jamyā?", "Have you eaten?", ["જમ્યું?", "જમી?"], "jamyo?"]
  ]
},
{
  id: "gu-p-gender", title: "Three genders: -ો, -ી, -ું",
  rule: "Gujarati has masculine -ો, feminine -ી and neuter -ું. Adjectives and 'my / your' follow the noun: સારો છોકરો, સારી છોકરી, સારું ઘર.",
  trick: "Hindi -आ becomes Gujarati -ો (अच्छा → સારો). Then add a third box: -ું for neuter things like ઘર, પાણી, ગીત.",
  examples: [["મારો ભાઈ", "māro bhāī", "my brother"], ["મારી બેન", "mārī ben", "my sister"], ["મારું ઘર", "māru ghar", "my house"]],
  compare: {lang: "hi", text: "Hindi has two genders: मेरा भाई, मेरी बहन, मेरा घर."},
  drills: [
    ["Make it about a girl", "સારો છોકરો", "સારી છોકરી", "sārī chhokrī", "a good girl", ["સારો છોકરી", "સારું છોકરી"], "sāro chhokro"],
    ["Make it neuter (house)", "મોટો રૂમ", "મોટું ઘર", "moṭu ghar", "a big house", ["મોટો ઘર", "મોટી ઘર"], "moṭo rūm"],
    ["Say 'my book' (ચોપડી is feminine)", "મારો ભાઈ", "મારી ચોપડી", "mārī chopḍī", "my book", ["મારો ચોપડી", "મારું ચોપડી"], "māro bhāī"]
  ]
},
{
  id: "gu-p-be", unit: "gu-u2", title: "છે and નથી",
  rule: "To be: હું છું · તું છે · તે છે · અમે / આપણે છીએ · તમે છો · તેઓ છે. Not = નથી, for every person.",
  trick: "નથી swallows both 'not' and 'is', so never put છે after it: હું ઘરે નથી, not હું ઘરે નથી છું.",
  examples: [["હું રસ્તામાં છું.", "hu rastāmā̃ chu.", "I'm on the way."], ["ઘરે કોઈ નથી.", "ghare koī nathī.", "Nobody's home."], ["અમે મજામાં છીએ.", "ame majāmā̃ chīe.", "We're fine."]],
  compare: {lang: "hi", text: "Hindi needs two words: नहीं है. Gujarati needs one: નથી."},
  drills: [
    ["Make it negative", "હું ઘરે છું.", "હું ઘરે નથી.", "hu ghare nathī.", "I'm not home.", ["હું ઘરે નથી છું.", "હું ઘરે ના છું."], "hu ghare chu."],
    ["Use 'we' (અમે)", "હું રસ્તામાં છું.", "અમે રસ્તામાં છીએ.", "ame rastāmā̃ chīe.", "We're on the way.", ["અમે રસ્તામાં છે.", "અમે રસ્તામાં છો."], "hu rastāmā̃ chu."],
    ["Use the respectful 'you'", "તું ક્યાં છે?", "તમે ક્યાં છો?", "tame kyā̃ cho?", "Where are you?", ["તમે ક્યાં છે?", "તમે ક્યાં છીએ?"], "tu kyā̃ che?"]
  ]
},
{
  id: "gu-p-mane", unit: "gu-u3", title: "મને for feelings, મારે for 'have to'",
  rule: "Likes and feelings: મને / તને / તમને / અમને + thing + verb. Need or have to: મારે / તારે / તમારે + infinitive (-વું) + છે. For a fixed plan or obligation, people often say -વાનું: મારે જવાનું છે.",
  trick: "Hindi uses मुझे for both; Gujarati splits them. Feel it → મને. Must do it → મારે. And ભાવે is only for food: everything else is ગમે.",
  examples: [["મને ભૂખ લાગી છે.", "mane bhūkh lāgī che.", "I'm hungry."], ["મારે જવું છે.", "māre javu che.", "I have to go."], ["મને આ ગીત ગમે છે.", "mane ā gīt game che.", "I like this song."]],
  compare: {lang: "hi", text: "Hindi: मुझे भूख लगी है, and मुझे जाना है (same मुझे)."},
  drills: [
    ["Say: you (તું) have to go", "મારે જવું છે.", "તારે જવું છે.", "tāre javu che.", "You have to go.", ["તને જવું છે.", "તું જવું છે."], "māre javu che."],
    ["Say: I like this song", "મને … ગમે છે", "મને આ ગીત ગમે છે.", "mane ā gīt game che.", "I like this song.", ["મને આ ગીત ભાવે છે.", "હું આ ગીત ગમે છું."], "mane … game che"],
    ["Say: we're hungry", "મને ભૂખ લાગી છે.", "અમને ભૂખ લાગી છે.", "amne bhūkh lāgī che.", "We're hungry.", ["અમે ભૂખ લાગી છે.", "અમારે ભૂખ લાગી છે."], "mane bhūkh lāgī che."]
  ]
}
];
