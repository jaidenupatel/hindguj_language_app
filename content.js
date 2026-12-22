// Rozana course content, Phase 1.
// Phrase rows: [script, romanization, English, register, note]
// Dialogue rows: [speaker, script, romanization, English]
// Registers: casual, friendly, polite, formal, commentary
// Every line here is meant to be checked by a native speaker on the Family review page.
window.BH = {
hi: {
units: [
{
  title: "Tu, tum, aap: the three yous",
  level: "A2",
  scene: "Evening at home. Rohan makes tea for Nani, his friend Kabir and, on the phone, his sister Priya.",
  dialogue: [
    ["Rohan", "नानी, आप चाय पिएँगी?", "Nani, aap chai piyengi?", "Nani, will you have some tea?"],
    ["Nani", "हाँ बेटा, थोड़ी सी बना दो।", "Haan beta, thodi si bana do.", "Yes dear, make me a little."],
    ["Rohan", "कबीर, तू भी लेगा?", "Kabir, tu bhi lega?", "Kabir, you want some too?"],
    ["Kabir", "हाँ यार, दे दे।", "Haan yaar, de de.", "Yeah man, go on."],
    ["Rohan", "प्रिया, तुम कब आ रही हो?", "Priya, tum kab aa rahi ho?", "Priya, when are you getting here?"],
    ["Priya", "बस दस मिनट में।", "Bas das minute mein.", "Ten minutes, tops."]
  ],
  notes: [
    ["Three levels of 'you'", "आप (aap) for elders, teachers, strangers. तुम (tum) for friends, siblings, people your age. तू (tu) for best friends and little kids. Using तू with a stranger is rude."],
    ["The verb follows the 'you'", "Same verb, three endings: दे (tu) → दो (tum) → दीजिए (aap). बैठ → बैठो → बैठिए."],
    ["How people really talk", "In everyday Delhi and Mumbai speech you'll hear आप with -ो endings: 'आप कैसे हो?', 'आप बैठो'. It's normal in casual speech, but use -िए with elders you don't know well."]
  ],
  phrases: [
    ["आप कैसे हैं?", "aap kaise hain?", "How are you?", "polite", "For elders, teachers, anyone you'd show respect to. To a woman: आप कैसी हैं?"],
    ["तुम कैसे हो?", "tum kaise ho?", "How are you?", "friendly", "Friends, cousins, people your age."],
    ["तू कैसा है?", "tu kaisa hai?", "How are you doing, man?", "casual", "Close friends only. With a stranger this is rude."],
    ["क्या हाल है?", "kya haal hai?", "How's it going?", "casual", "Very common greeting. Reply: बढ़िया! (badhiya, great) or बस, ठीक (bas, theek, all good)."],
    ["थोड़ी सी चाय बना दीजिए।", "thodi si chai bana dijiye.", "Could you please make a little tea?", "polite", "दीजिए is the aap form of दो, a polite request."],
    ["दे दे यार।", "de de yaar.", "Just give it, man.", "casual", "तू form + यार. Very informal."],
    ["आइए, बैठिए।", "aaiye, baithiye.", "Come in, have a seat.", "polite", "What you say when a guest or elder arrives."],
    ["बेटा", "beta", "dear (said by an elder to a younger person)", "friendly", "Used for any gender. Literally 'son', but Nani calls everyone बेटा."]
  ]
},
{
  title: "Toh, hi, bhi, na: the little words",
  level: "A2",
  scene: "Two friends, the night before an exam.",
  dialogue: [
    ["Aman", "चल ना, मूवी चलते हैं।", "Chal na, movie chalte hain.", "Come on, let's go see a movie."],
    ["Sara", "आज? कल तो एग्ज़ाम है!", "Aaj? Kal toh exam hai!", "Today? There's an exam tomorrow!"],
    ["Aman", "एग्ज़ाम तो होता ही रहता है।", "Exam toh hota hi rehta hai.", "There's always some exam."],
    ["Sara", "तू भी ना... अच्छा, ठीक है, पर जल्दी वापस।", "Tu bhi na... accha, theek hai, par jaldi wapas.", "You're impossible... okay fine, but we're back early."],
    ["Aman", "हाँ हाँ, पक्का।", "Haan haan, pakka.", "Yes, yes, promise."]
  ],
  notes: [
    ["तो (toh)", "Puts weight on the word before it: 'as for…', 'but…', 'obviously…'. कल तो एग्ज़ाम है = but there's an exam TOMORROW."],
    ["ही (hi)", "'Only / exactly / obviously'. It fuses with words: यह + ही = यही (this exact one), अब + ही = अभी (right now), वह + ही = वही (that very one)."],
    ["भी (bhi)", "'Also, too, even'. मैं भी = me too."],
    ["ना (na)", "At the end of a request it softens or pleads (चल ना). At the end of a statement it means 'right?' (तू आएगा ना? You're coming, right?)."]
  ],
  phrases: [
    ["चल ना!", "chal na!", "Oh come on, let's go!", "casual", "ना turns an order into a plea."],
    ["कल तो एग्ज़ाम है!", "kal toh exam hai!", "But there's an exam tomorrow!", "casual", "तो stresses कल."],
    ["मैं तो जा रहा हूँ।", "main toh ja raha hoon.", "Well, I'm going (whatever you do).", "casual", "मैं तो = as for me."],
    ["यही तो!", "yahi toh!", "Exactly! That's what I'm saying!", "casual", "Super common reaction in conversation."],
    ["मैं भी।", "main bhi.", "Me too.", "friendly", ""],
    ["तू भी ना!", "tu bhi na!", "You're too much!", "casual", "Affectionate exasperation. Tone does the work."],
    ["पक्का?", "pakka?", "For sure? Promise?", "casual", "Answer: पक्का! (promise!)"],
    ["वो तो आएगा ही।", "vo toh aayega hi.", "He'll come, obviously.", "friendly", "तो + ही together = 'of course'."]
  ]
},
{
  title: "Compound verbs I: lena and dena",
  level: "B1",
  scene: "Morning rush. Mummy and Aarav before school.",
  dialogue: [
    ["Mummy", "खाना खा लिया?", "Khaana kha liya?", "Did you eat?"],
    ["Aarav", "हाँ, खा लिया। बस पानी पी लेता हूँ।", "Haan, kha liya. Bas paani pee leta hoon.", "Yes, I ate. Let me just drink some water."],
    ["Mummy", "और ये बैग मुझे दे दो, मैं रख देती हूँ।", "Aur ye bag mujhe de do, main rakh deti hoon.", "And give me this bag, I'll put it away."],
    ["Aarav", "रुको, पहले फ़ोन निकाल लेता हूँ।", "Ruko, pehle phone nikaal leta hoon.", "Wait, let me take my phone out first."],
    ["Mummy", "जल्दी कर लो, लेट हो जाओगे।", "Jaldi kar lo, late ho jaoge.", "Hurry up, you'll be late."]
  ],
  notes: [
    ["Stem + लेना", "The action ends with or benefits the doer: खा लिया (ate it all up), समझ लिया (got it), कर लूँगा (I'll take care of it)."],
    ["Stem + देना", "The action goes out to someone else: बता दो (tell me), रख दो (put it down), भेज दो (send it)."],
    ["Why bother?", "खाया? is correct, but खा लिया? sounds like real speech: 'have you eaten yet, is it done?' Native speakers use compound verbs constantly; leaving them out sounds like a textbook."],
    ["-ना = later", "भेज देना (bhej dena) is a soft 'send it (later)'. Polite and friendly."]
  ],
  phrases: [
    ["खा लिया?", "kha liya?", "Have you eaten?", "friendly", "The everyday way to ask. Plain खाया? sounds stiffer."],
    ["मैं कर लूँगा।", "main kar loonga.", "I'll handle it.", "friendly", "Female speaker: मैं कर लूँगी।"],
    ["बता दो।", "bata do.", "Just tell me.", "friendly", "aap form: बता दीजिए।"],
    ["रख दो।", "rakh do.", "Put it down / put it away.", "friendly", ""],
    ["सोच लो।", "soch lo.", "Think it over.", "friendly", "Also a warning: 'think twice!'"],
    ["छोड़ दो।", "chhod do.", "Let it go / forget it.", "friendly", "छोड़ यार = drop it, man."],
    ["समझ लिया।", "samajh liya.", "Got it.", "friendly", "Or just समझ गया/गई."],
    ["मुझे भेज देना।", "mujhe bhej dena.", "Send it to me (when you can).", "friendly", "-ना imperative = a relaxed 'later' request."]
  ]
},
{
  title: "Compound verbs II: jaana, baithna, daalna, padna",
  level: "B1",
  scene: "Roommates. Vikram left his phone on the bus.",
  dialogue: [
    ["Neel", "क्या हुआ? इतना परेशान क्यों है?", "Kya hua? Itna pareshaan kyun hai?", "What happened? Why so stressed?"],
    ["Vikram", "यार, मैं फ़ोन बस में भूल गया।", "Yaar, main phone bus mein bhool gaya.", "Man, I left my phone on the bus."],
    ["Neel", "अरे! फिर?", "Arre! Phir?", "Oh no! Then what?"],
    ["Vikram", "ड्राइवर को कॉल किया, उसने बोला मिल गया।", "Driver ko call kiya, usne bola mil gaya.", "I called the driver, he said he found it."],
    ["Neel", "चल, बच गया तू।", "Chal, bach gaya tu.", "Well, you got lucky."],
    ["Vikram", "हाँ, वरना मैं तो रो पड़ता।", "Haan, warna main toh ro padta.", "Yeah, otherwise I'd have burst into tears."]
  ],
  notes: [
    ["Stem + जाना", "Completion or change of state: भूल गया (totally forgot), सो गया (fell asleep), हो गया (it's done)."],
    ["Stem + बैठना", "Doing something rash you regret: बोल बैठा (blurted it out)."],
    ["Stem + डालना", "Doing something forcefully or all the way: कर डाला (went and did it), खा डाला (ate the whole thing)."],
    ["Stem + पड़ना", "Something sudden and involuntary: हँस पड़ा (burst out laughing), रो पड़ी (burst into tears)."]
  ],
  phrases: [
    ["मैं भूल गया।", "main bhool gaya.", "I forgot.", "friendly", "Female: मैं भूल गई।"],
    ["मिल गया!", "mil gaya!", "Found it!", "friendly", "For feminine things: मिल गई! (e.g. चाबी, the key)"],
    ["बच गया।", "bach gaya.", "Got lucky / had a narrow escape.", "casual", ""],
    ["वो सो गया।", "vo so gaya.", "He fell asleep.", "friendly", ""],
    ["वो सब बोल बैठा।", "vo sab bol baitha.", "He blurted everything out.", "friendly", "बैठना = rash, regrettable."],
    ["उसने पूरा केक खा डाला।", "usne poora cake kha daala.", "He went and ate the whole cake.", "friendly", ""],
    ["सब हँस पड़े।", "sab hans pade.", "Everyone burst out laughing.", "friendly", ""],
    ["हो गया?", "ho gaya?", "Done? / Finished?", "casual", "Answer: हो गया! (done!)"]
  ]
},
{
  title: "The past with ने",
  level: "B1",
  scene: "Two cousins catching up.",
  dialogue: [
    ["Riya", "कल तूने क्या किया?", "Kal tune kya kiya?", "What did you do yesterday?"],
    ["Dev", "कुछ ख़ास नहीं। मैंने एक फ़िल्म देखी।", "Kuch khaas nahin. Maine ek film dekhi.", "Nothing special. I watched a film."],
    ["Riya", "कौनसी?", "Kaunsi?", "Which one?"],
    ["Dev", "नाम याद नहीं, पर गाने अच्छे थे।", "Naam yaad nahin, par gaane acche the.", "Can't remember the name, but the songs were good."],
    ["Riya", "मम्मी ने बताया तुम लोग बाहर गए थे।", "Mummy ne bataya tum log bahar gaye the.", "Mom said you guys went out."],
    ["Dev", "हाँ, हम शाम को मार्केट गए।", "Haan, hum shaam ko market gaye.", "Yeah, we went to the market in the evening."]
  ],
  notes: [
    ["ने with transitive verbs", "In the past tense, verbs that take an object (देखना, करना, खाना, बताना) put ने after the doer: मैंने, तूने, उसने, आपने, मम्मी ने."],
    ["The verb agrees with the object", "मैंने फ़िल्म देखी (फ़िल्म is feminine), मैंने गाना सुना (गाना is masculine). Who did it doesn't change the verb."],
    ["No ने with motion", "जाना, आना and other intransitive verbs skip ने: हम गए, वो आई."]
  ],
  phrases: [
    ["मैंने देखा।", "maine dekha.", "I saw it.", "friendly", ""],
    ["मैंने एक फ़िल्म देखी।", "maine ek film dekhi.", "I watched a film.", "friendly", "देखी agrees with फ़िल्म (feminine)."],
    ["तूने क्या किया?", "tune kya kiya?", "What did you do?", "casual", "Can sound accusing: 'what have you done?!'"],
    ["आपने खाना खाया?", "aapne khaana khaya?", "Have you eaten?", "polite", "Polite check-in with elders."],
    ["उसने बताया।", "usne bataya.", "He/she told me.", "friendly", ""],
    ["किसने कहा?", "kisne kaha?", "Who said that?", "friendly", ""],
    ["हम घर गए।", "hum ghar gaye.", "We went home.", "friendly", "No ने: जाना doesn't take an object."],
    ["मुझे याद नहीं।", "mujhe yaad nahin.", "I don't remember.", "friendly", ""]
  ]
},
{
  title: "Mujhe: needs, likes and feelings",
  level: "B1",
  scene: "Shopping for a charger.",
  dialogue: [
    ["Kabir", "तुझे क्या चाहिए?", "Tujhe kya chahiye?", "What do you need?"],
    ["Rohan", "मुझे एक चार्जर चाहिए। मेरा ख़राब हो गया।", "Mujhe ek charger chahiye. Mera kharaab ho gaya.", "I need a charger. Mine died."],
    ["Kabir", "मुझे लगता है ये वाला सही रहेगा।", "Mujhe lagta hai ye wala sahi rahega.", "I think this one will work."],
    ["Rohan", "पता नहीं, मुझे ये कलर पसंद नहीं।", "Pata nahin, mujhe ye colour pasand nahin.", "Dunno, I don't like this colour."],
    ["Kabir", "तुझे भूख लगी है क्या? चल, पहले कुछ खा लेते हैं।", "Tujhe bhookh lagi hai kya? Chal, pehle kuch kha lete hain.", "Are you hungry? Come on, let's eat something first."]
  ],
  notes: [
    ["'To me…'", "Hindi says needs, likes, feelings and duties happen TO you: मुझे चाहिए (to me is needed), मुझे पसंद है (to me is pleasing), मुझे भूख लगी है (hunger has struck me)."],
    ["The forms", "मुझे (me), तुझे (tu), तुम्हें (tum), आपको (aap), उसे / उसको (him/her), हमें (us)."],
    ["Duty", "मुझे जाना है = I have to go. मुझे जाना पड़ेगा = I'll be forced to go."]
  ],
  phrases: [
    ["मुझे चाहिए।", "mujhe chahiye.", "I need (it).", "friendly", "मुझे पानी चाहिए = I need water."],
    ["मुझे लगता है…", "mujhe lagta hai…", "I think… / I feel…", "friendly", "The everyday 'I think'. मेरे ख़याल से is more formal."],
    ["पता नहीं।", "pata nahin.", "Dunno.", "casual", "Full form: मुझे पता नहीं।"],
    ["मुझे पसंद है।", "mujhe pasand hai.", "I like it.", "friendly", ""],
    ["मुझे भूख लगी है।", "mujhe bhookh lagi hai.", "I'm hungry.", "friendly", "प्यास (pyaas) = thirst."],
    ["मुझे बुरा लगा।", "mujhe bura laga.", "That hurt my feelings.", "friendly", "मुझे अच्छा लगा = I liked that / that felt nice."],
    ["मुझे जाना है।", "mujhe jaana hai.", "I have to go.", "friendly", ""],
    ["ये वाला", "ye wala", "this one", "casual", "वो वाला = that one. Endlessly useful in shops."]
  ]
},
{
  title: "Hinglish: English inside Hindi",
  level: "B1",
  scene: "Two classmates, deadline tomorrow.",
  dialogue: [
    ["Ishaan", "ब्रो, कल का प्लान क्या है?", "Bro, kal ka plan kya hai?", "Bro, what's the plan for tomorrow?"],
    ["Meera", "पहले प्रोजेक्ट सबमिट करना है, फिर फ़्री हूँ।", "Pehle project submit karna hai, phir free hoon.", "I have to submit the project first, then I'm free."],
    ["Ishaan", "अच्छा, डेडलाइन कब है?", "Accha, deadline kab hai?", "Oh, when's the deadline?"],
    ["Meera", "कल सुबह। अभी तक आधा भी नहीं हुआ, फ़ुल टेंशन है।", "Kal subah. Abhi tak aadha bhi nahin hua, full tension hai.", "Tomorrow morning. It's not even half done, I'm so stressed."],
    ["Ishaan", "चिल कर, मैं हेल्प कर देता हूँ।", "Chill kar, main help kar deta hoon.", "Chill, I'll help you out."]
  ],
  notes: [
    ["English word + करना", "Almost any English verb becomes Hindi with करना: submit करना, manage करना, call करना, adjust करना."],
    ["Hindi grammar stays in charge", "Word order, postpositions and endings stay Hindi: मैं हेल्प कर देता हूँ, not 'I will help'."],
    ["When to dial it down", "With grandparents in traditional homes, or in writing, people use more pure Hindi: मदद (help), चिंता (worry), योजना (plan)."]
  ],
  phrases: [
    ["टेंशन मत ले।", "tension mat le.", "Don't stress.", "casual", "To tum: टेंशन मत लो।"],
    ["मैं मैनेज कर लूँगा।", "main manage kar loonga.", "I'll manage.", "casual", ""],
    ["सबमिट करना है।", "submit karna hai.", "I have to submit it.", "casual", ""],
    ["फ़ुल मज़ा आया।", "full maza aaya.", "It was so much fun.", "casual", "मज़ा आया = I enjoyed it."],
    ["क्या सीन है?", "kya scene hai?", "What's up? / What's the situation?", "casual", "Also: 'what's the plan?'"],
    ["कोई सीन नहीं है।", "koi scene nahin hai.", "No problem, nothing to worry about.", "casual", ""],
    ["मुझे कॉल करना।", "mujhe call karna.", "Call me (later).", "casual", "-ना = later request."],
    ["एडजस्ट कर लो।", "adjust kar lo.", "Just make do.", "casual", "Said about everything: seats, plans, food."]
  ]
},
{
  title: "Requests and 'shall we?'",
  level: "B1",
  scene: "At a roadside dhaba.",
  dialogue: [
    ["Rohan", "भैया, दो चाय मिलेगी?", "Bhaiya, do chai milegi?", "Bhaiya, can we get two teas?"],
    ["Waiter", "हाँ जी, और कुछ?", "Haan ji, aur kuch?", "Sure, anything else?"],
    ["Rohan", "ज़रा मेन्यू दिखा दीजिए।", "Zara menu dikha dijiye.", "Could you show us the menu?"],
    ["Priya", "समोसे ले लें?", "Samose le lein?", "Shall we get samosas?"],
    ["Rohan", "हाँ, चलो दो प्लेट ले लेते हैं।", "Haan, chalo do plate le lete hain.", "Yeah, let's get two plates."],
    ["Waiter", "बस पाँच मिनट, बैठिए।", "Bas paanch minute, baithiye.", "Just five minutes, have a seat."]
  ],
  notes: [
    ["मिलेगा? instead of 'can I have'", "The natural way to order: दो चाय मिलेगी? (will two teas be available?). मिलेगा/मिलेगी agrees with the thing."],
    ["'Shall we / should I'", "Subjunctive endings: चलें? (shall we go?), ले लें? (shall we get it?), मैं आऊँ? (should I come?)."],
    ["Softeners", "ज़रा (just, a bit) and the -िए form make requests polite without sounding stiff. 'Please' is fine too, people use it."],
    ["भैया and दीदी", "भैया (brother) for shopkeepers, drivers, waiters. दीदी (sister) for women. Friendly and respectful."]
  ],
  phrases: [
    ["दो चाय मिलेगी?", "do chai milegi?", "Can I get two teas?", "friendly", "चाय is feminine, so मिलेगी."],
    ["ज़रा दिखा दीजिए।", "zara dikha dijiye.", "Could you show me?", "polite", ""],
    ["चलें?", "chalein?", "Shall we go?", "friendly", "Also how you end a visit politely."],
    ["मैं आऊँ?", "main aaoon?", "Should I come?", "friendly", "मैं आऊँ क्या? is very common."],
    ["ले लें?", "le lein?", "Shall we get it?", "friendly", ""],
    ["भैया, कितने का है?", "bhaiya, kitne ka hai?", "Bhaiya, how much is it?", "friendly", ""],
    ["हाँ जी।", "haan ji.", "Yes (politely).", "polite", "जी makes anything polite: जी नहीं, ठीक है जी."],
    ["क्या मैं अंदर आ सकता हूँ?", "kya main andar aa sakta hoon?", "May I come in?", "formal", "The classic school phrase. Female: सकती हूँ."]
  ]
},
{
  title: "Guessing: hoga, shayad, ho sakta hai",
  level: "B1",
  scene: "Waiting for a friend who's late.",
  dialogue: [
    ["Aman", "राहुल अभी तक नहीं आया।", "Rahul abhi tak nahin aaya.", "Rahul's still not here."],
    ["Sara", "ट्रैफ़िक में फँसा होगा।", "Traffic mein phansa hoga.", "He's probably stuck in traffic."],
    ["Aman", "या फिर सो रहा होगा, तू उसको जानता है ना।", "Ya phir so raha hoga, tu usko jaanta hai na.", "Or he's probably asleep. You know him."],
    ["Sara", "हो सकता है। कॉल करके देख।", "Ho sakta hai. Call karke dekh.", "Could be. Try calling him."],
    ["Aman", "फ़ोन भी नहीं उठा रहा। शायद बैटरी ख़त्म हो गई हो।", "Phone bhi nahin utha raha. Shayad battery khatam ho gayi ho.", "He's not picking up either. Maybe his battery died."]
  ],
  notes: [
    ["Verb + होगा = 'probably'", "फँसा होगा (he must be stuck), सो रहा होगा (he's probably sleeping), पहुँच गया होगा (he must have arrived). Agrees: होगी for feminine, होंगे for plural or respect."],
    ["शायद + subjunctive", "शायद वो आए (maybe he'll come), शायद ख़त्म हो गई हो (maybe it ran out)."],
    ["करके देखना = try", "कॉल करके देख (try calling), खा के देखो (try it)."]
  ],
  phrases: [
    ["फँसा होगा।", "phansa hoga.", "He's probably stuck.", "friendly", ""],
    ["सो रहा होगा।", "so raha hoga.", "He's probably sleeping.", "friendly", ""],
    ["हो सकता है।", "ho sakta hai.", "Could be.", "friendly", ""],
    ["शायद", "shayad", "maybe, perhaps", "friendly", ""],
    ["पहुँच गया होगा।", "pahunch gaya hoga.", "He must have arrived by now.", "friendly", ""],
    ["करके देख।", "karke dekh.", "Try it (and see).", "casual", "tum: करके देखो।"],
    ["मुझे नहीं लगता।", "mujhe nahin lagta.", "I don't think so.", "friendly", ""],
    ["कोई बात नहीं।", "koi baat nahin.", "No problem / it's fine.", "friendly", "The universal reply to 'sorry'."]
  ]
},
{
  title: "Cricket talk",
  level: "B1",
  scene: "Watching the last overs of a match.",
  dialogue: [
    ["Kabir", "क्या शॉट मारा! सीधा छक्का!", "Kya shot maara! Seedha chhakka!", "What a shot! Straight for six!"],
    ["Rohan", "अरे, अगली बॉल पे आउट हो गया।", "Arre, agli ball pe out ho gaya.", "Oh no, he got out the next ball."],
    ["Kabir", "यार, इतनी जल्दी क्या थी? आराम से खेलता।", "Yaar, itni jaldi kya thi? Aaraam se khelta.", "Man, what was the hurry? He should've played it calm."],
    ["Rohan", "अब कितने रन चाहिए?", "Ab kitne run chahiye?", "How many runs do they need now?"],
    ["Kabir", "बीस बॉल में तीस रन। मुश्किल है, पर हो सकता है।", "Bees ball mein tees run. Mushkil hai, par ho sakta hai.", "Thirty off twenty balls. Tough, but doable."],
    ["Rohan", "बस अब विकेट मत गिराओ।", "Bas ab wicket mat girao.", "Just don't lose any more wickets now."]
  ],
  notes: [
    ["Two vocabularies", "Fans talk Hinglish: बॉल, विकेट, आउट, शॉट. TV commentary uses Hindi words: गेंद (ball), बल्लेबाज़ (batter), गेंदबाज़ (bowler), चौका (four), छक्का (six)."],
    ["खेलता = 'should have played'", "आराम से खेलता: the habitual form with no helper verb means 'if only he had…'."],
    ["Listen to commentary", "Hindi commentary is fast, natural and full of idioms. It's some of the best listening practice there is."]
  ],
  phrases: [
    ["क्या शॉट मारा!", "kya shot maara!", "What a shot!", "casual", ""],
    ["छक्का / चौका", "chhakka / chauka", "a six / a four", "friendly", ""],
    ["आउट हो गया।", "out ho gaya.", "He's out.", "casual", ""],
    ["कितने रन चाहिए?", "kitne run chahiye?", "How many runs are needed?", "friendly", ""],
    ["आराम से खेल।", "aaraam se khel.", "Play it calm.", "casual", "आराम से = easy does it, for anything."],
    ["मैच फँस गया है।", "match phans gaya hai.", "The match is on a knife-edge.", "casual", ""],
    ["कैच छोड़ दिया!", "catch chhod diya!", "Dropped the catch!", "casual", ""],
    ["बल्लेबाज़ / गेंदबाज़", "ballebaaz / gendbaaz", "batter / bowler", "commentary", "Commentary Hindi. Fans just say batsman, bowler."]
  ]
}
],
// Writing drills: [word, romanization, English, what it trains]
writing: [
  ["परीक्षा", "pareeksha", "exam", "क्ष conjunct"],
  ["मित्र", "mitra", "friend", "त्र conjunct"],
  ["ज्ञान", "gyaan", "knowledge", "ज्ञ conjunct"],
  ["श्री", "shree", "Mr. / honorific", "श्र conjunct"],
  ["प्यार", "pyaar", "love", "half प (प्य)"],
  ["क्रिकेट", "cricket", "cricket", "क्र (r below)"],
  ["ट्रेन", "train", "train", "ट्र (r under ट)"],
  ["नमस्ते", "namaste", "hello", "स्त conjunct"],
  ["रास्ता", "raasta", "road, way", "स्त conjunct"],
  ["बच्चा", "bachcha", "child", "च्च double"],
  ["पक्का", "pakka", "for sure", "क्क double"],
  ["दिल्ली", "Dilli", "Delhi", "ल्ल double"],
  ["अच्छा", "accha", "good, okay", "च्छ conjunct"],
  ["कर्म", "karm", "deed, karma", "reph: र् on top"],
  ["खर्चा", "kharcha", "expense", "reph: र् on top"],
  ["विद्या", "vidya", "learning", "द्य conjunct"],
  ["शुद्ध", "shuddh", "pure", "द्ध conjunct"],
  ["ज़रा", "zara", "a little", "nukta: ज़"],
  ["फ़ोन", "phone", "phone", "nukta: फ़"],
  ["ख़ास", "khaas", "special", "nukta: ख़"],
  ["पड़ा", "pada", "fell, lay", "ड़ (flapped)"],
  ["पढ़ना", "padhna", "to read, to study", "ढ़ (flapped)"],
  ["किताब", "kitaab", "book", "ि is written before the letter"],
  ["कृपया", "kripya", "please (formal)", "ृ vowel sign"],
  ["हिंदी", "Hindi", "Hindi", "anusvara ं"],
  ["हाँ", "haan", "yes", "chandrabindu ँ"],
  ["कॉल", "call", "call", "ॉ (the English 'o')"],
  ["मुश्किल", "mushkil", "difficult", "half श (श्क)"],
  ["ख़त्म", "khatam", "finished", "nukta + half त"],
  ["बल्लेबाज़", "ballebaaz", "batter", "ल्ल + nukta"]
],
// Placement: each item has a question, options, the right answer index and an optional unit it proves.
placement: [
  {q: "आप कहाँ रहते हैं?", opts: ["Where do you live?", "Where are you going?", "When did you come?", "What do you do?"], a: 0},
  {q: "मुझे भूख लगी है।", opts: ["I'm tired.", "I'm hungry.", "I'm late.", "I'm cold."], a: 1, unit: "hi-u6"},
  {q: "Which is the right way to ask your teacher how they are?", opts: ["तू कैसा है?", "क्या हाल है यार?", "आप कैसे हैं?", "तुम कैसे हो?"], a: 2, unit: "hi-u1", script: false},
  {q: "खाना खा लिया?", opts: ["Will you cook?", "Have you eaten?", "Is the food cold?", "Who ate the food?"], a: 1, unit: "hi-u3"},
  {q: "कल तो एग्ज़ाम है!", opts: ["The exam was yesterday.", "Is the exam tomorrow?", "But there's an exam tomorrow!", "There's no exam tomorrow."], a: 2, unit: "hi-u2"},
  {q: "वो सब बोल बैठा।", opts: ["He sat down and spoke.", "He blurted everything out.", "He talks to everyone.", "He didn't say anything."], a: 1, unit: "hi-u4"},
  {q: "Pick the correct sentence: 'I watched a film.'", opts: ["मैं फ़िल्म देखी।", "मैंने फ़िल्म देखा।", "मैंने फ़िल्म देखी।", "मुझे फ़िल्म देखी।"], a: 2, unit: "hi-u5"},
  {q: "टेंशन मत ले।", opts: ["Don't stress.", "Take your time.", "Don't take it.", "Call me later."], a: 0, unit: "hi-u7"},
  {q: "समोसे ले लें?", opts: ["Did you take the samosas?", "Shall we get samosas?", "Samosas are finished.", "Take the samosas."], a: 1, unit: "hi-u8"},
  {q: "वो पहुँच गया होगा।", opts: ["He will arrive.", "He has not arrived.", "He must have arrived by now.", "He arrives every day."], a: 2, unit: "hi-u9"},
  {q: "आख़िरी ओवर में चौका लगा।", opts: ["There was a four in the last over.", "The last over was a maiden.", "He got out in the last over.", "Four wickets fell."], a: 0, unit: "hi-u10"},
  {q: "अगर तुम आते तो मज़ा आता।", opts: ["When you come it will be fun.", "If you had come, it would have been fun.", "You came and it was fun.", "Come, it will be fun."], a: 1},
  {q: "मैंने बाल कटवाए।", opts: ["I cut my own hair.", "I got a haircut.", "I'll get a haircut.", "My hair is long."], a: 1},
  {q: "बात हाथ से निकल गई।", opts: ["He took my hand.", "Things got out of hand.", "I forgot what to say.", "The talk went well."], a: 1}
]
},

gu: {
// Gujarati script, taught through Devanagari. Letter rows: [Gujarati, Devanagari, sound, example, romanization, meaning]
script: [
  {title: "Familiar shapes 1", note: "These look like their Devanagari twins without the top line (shirorekha). Gujarati never uses the top line.", letters: [
    ["ક", "क", "ka", "કામ", "kām", "work"],
    ["ખ", "ख", "kha", "ખબર", "khabar", "news, knowing"],
    ["ગ", "ग", "ga", "ગામ", "gām", "village"],
    ["ઘ", "घ", "gha", "ઘર", "ghar", "home"],
    ["ચ", "च", "cha", "ચા", "chā", "tea"],
    ["છ", "छ", "chha", "છોકરો", "chhokro", "boy"]
  ]},
  {title: "Familiar shapes 2", note: "Same sounds as Hindi. Watch ધ and દ: they're close, so look at the loop.", letters: [
    ["ટ", "ट", "ṭa", "ટામેટું", "ṭāmeṭu", "tomato"],
    ["ઠ", "ठ", "ṭha", "ઠંડું", "ṭhanḍu", "cold"],
    ["ડ", "ड", "ḍa", "ડર", "ḍar", "fear"],
    ["ઢ", "ढ", "ḍha", "ઢોકળાં", "ḍhokḷā̃", "dhokla"],
    ["દ", "द", "da", "દાદા", "dādā", "grandpa"],
    ["ધ", "ध", "dha", "ધીમે", "dhīme", "slowly"]
  ]},
  {title: "Familiar shapes 3", note: "ફ is usually said 'fa', as in ફોન (phone).", letters: [
    ["પ", "प", "pa", "પાણી", "pāṇī", "water"],
    ["ફ", "फ", "pha / fa", "ફોન", "phon", "phone"],
    ["બ", "ब", "ba", "બા", "bā", "grandma (Ba)"],
    ["ભ", "भ", "bha", "ભાઈ", "bhāī", "brother"],
    ["મ", "म", "ma", "મમ્મી", "mammī", "mom"]
  ]},
  {title: "Familiar shapes 4", note: "ળ (ḷa) is used a lot more in Gujarati than in Hindi.", letters: [
    ["ય", "य", "ya", "યાદ", "yād", "memory"],
    ["વ", "व", "va", "વાત", "vāt", "talk, matter"],
    ["સ", "स", "sa", "સારું", "sāru", "good, okay"],
    ["હ", "ह", "ha", "હા", "hā", "yes"],
    ["ળ", "ळ", "ḷa", "દાળ", "dāḷ", "dal"]
  ]},
  {title: "New shapes 1", note: "These change shape the most. Spend extra time tracing them.", letters: [
    ["જ", "ज", "ja", "જમવું", "jamvu", "to eat a meal"],
    ["ઝ", "झ", "jha", "ઝાડ", "jhāḍ", "tree"],
    ["ત", "त", "ta", "તમે", "tame", "you (respectful)"],
    ["થ", "थ", "tha", "થોડું", "thoḍu", "a little"],
    ["ન", "न", "na", "નામ", "nām", "name"]
  ]},
  {title: "New shapes 2", note: "આપણે (we, including you) has no exact Hindi twin. It's very common in Gujarati.", letters: [
    ["ર", "र", "ra", "રસ્તો", "rasto", "road"],
    ["લ", "ल", "la", "લીલું", "līlu", "green"],
    ["શ", "श", "sha", "શું", "shu", "what"],
    ["ષ", "ष", "ṣa", "ભાષા", "bhāṣā", "language"],
    ["ણ", "ण", "ṇa", "આપણે", "āpaṇe", "we (you and I)"]
  ]},
  {title: "Vowels", note: "Independent vowels start a word. Most are built from અ, which looks quite different from अ.", letters: [
    ["અ", "अ", "a", "અમે", "ame", "we (not you)"],
    ["આ", "आ", "ā", "આવજો", "āvjo", "bye"],
    ["ઇ", "इ", "i", "ઇચ્છા", "ichchhā", "wish"],
    ["ઈ", "ई", "ī", "ઈંડું", "ī̃ḍu", "egg"],
    ["ઉ", "उ", "u", "ઉપર", "upar", "up, above"],
    ["ઊ", "ऊ", "ū", "ઊંઘ", "ū̃gh", "sleep"],
    ["એ", "ए", "e", "એક", "ek", "one"],
    ["ઓ", "ओ", "o", "ઓફિસ", "ophis", "office"]
  ]},
  {title: "Vowel signs", note: "The vowel signs (matras) work exactly like Hindi ones. A word ending in ું (-u) is usually neuter: સારું, થોડું, મારું.", letters: [
    ["કા", "का", "kā (ા)", "કાકા", "kākā", "uncle (father's brother)"],
    ["કિ", "कि", "ki (િ)", "દિવસ", "divas", "day"],
    ["કી", "की", "kī (ી)", "પીવું", "pīvu", "to drink"],
    ["કુ", "कु", "ku (ુ)", "ગુજરાતી", "gujarātī", "Gujarati"],
    ["કૂ", "कू", "kū (ૂ)", "ફૂલ", "phūl", "flower"],
    ["કે", "के", "ke (ે)", "કેમ", "kem", "how, why"],
    ["કૈ", "कै", "kai (ૈ)", "પૈસા", "paisā", "money"],
    ["કો", "को", "ko (ો)", "કોણ", "koṇ", "who"],
    ["કં", "कं", "kaṃ (ં)", "ઠંડું", "ṭhanḍu", "cold"]
  ]},
  {title: "Joined letters", note: "Conjuncts join the same way as in Devanagari. A half letter usually loses its stem.", letters: [
    ["ક્ષ", "क्ष", "kṣa", "પરીક્ષા", "parīkṣā", "exam"],
    ["જ્ઞ", "ज्ञ", "gna", "જ્ઞાન", "gnān", "knowledge"],
    ["શ્ર", "श्र", "shra", "શ્રી", "shrī", "honorific"],
    ["ત્ર", "त्र", "tra", "મિત્ર", "mitra", "friend"],
    ["પ્ર", "प्र", "pra", "પ્રેમ", "prem", "love"],
    ["સ્ત", "स्त", "sta", "નમસ્તે", "namaste", "hello"],
    ["ક્ક", "क्क", "kka", "ચોક્કસ", "chokkas", "definitely"]
  ]}
],
units: [
{
  title: "Kem cho? Everyday greetings",
  level: "A1",
  scene: "Rohan visits his Masi (mother's sister).",
  dialogue: [
    ["Masi", "આવ બેટા, કેમ છે?", "āv beṭā, kem che?", "Come in, dear. How are you?"],
    ["Rohan", "મજામાં, માસી. તમે કેમ છો?", "majāmā̃, māsī. tame kem cho?", "Good, Masi. How are you?"],
    ["Masi", "બસ, મજામાં. જમ્યો કે નહીં?", "bas, majāmā̃. jamyo ke nahī̃?", "All good. Have you eaten or not?"],
    ["Rohan", "હા, જમીને આવ્યો.", "hā, jamīne āvyo.", "Yes, I ate before coming."],
    ["Masi", "સારું, તો ચા તો પીશે ને?", "sāru, to chā to pīshe ne?", "Okay, then you'll at least have tea, right?"],
    ["Rohan", "હા, ચોક્કસ!", "hā, chokkas!", "Yes, definitely!"]
  ],
  notes: [
    ["કેમ છો vs કેમ છે", "કેમ છો? goes with તમે (respectful or plural): elders, aunties, people you don't know. કેમ છે? goes with તું: friends, younger cousins. Like आप vs तू."],
    ["Same toh, same ne", "Gujarati uses તો (to) and ને (ne, 'right?') the way Hindi uses तो and ना: ચા તો પીશે ને? = you'll have tea at least, right?"],
    ["Eaten yet?", "જમ્યા? / જમ્યો? (have you eaten?) is as much a greeting as a question in Gujarati homes."]
  ],
  phrases: [
    ["કેમ છો?", "kem cho?", "How are you?", "polite", "With તમે: elders, or more than one person."],
    ["કેમ છે?", "kem che?", "How are you?", "friendly", "With તું: friends, younger people."],
    ["મજામાં.", "majāmā̃.", "I'm good.", "friendly", "The standard reply. Literally 'in fun'."],
    ["શું ચાલે છે?", "shu chāle che?", "What's up?", "casual", "Hindi: क्या चल रहा है?"],
    ["આવજો.", "āvjo.", "Bye.", "friendly", "Literally 'please come again'. To a friend: આવજે."],
    ["જમ્યા?", "jamyā?", "Have you eaten?", "polite", "To a friend (male): જમ્યો? (female): જમી?"],
    ["સારું.", "sāru.", "Okay. / Good.", "friendly", "Works like Hindi अच्छा and ठीक है."],
    ["જય શ્રી કૃષ્ણ.", "jay shrī krishṇa.", "Jai Shri Krishna (greeting).", "polite", "A common hello and goodbye in many Gujarati families."]
  ]
},
{
  title: "Chhe and nathi: is, am, isn't",
  level: "A1",
  scene: "Mummy calls Rohan, who is on his way home.",
  dialogue: [
    ["Mummy", "ક્યાં છે તું?", "kyā̃ che tu?", "Where are you?"],
    ["Rohan", "હું રસ્તામાં છું, દસ મિનિટમાં આવું છું.", "hu rastāmā̃ chu, das minitmā̃ āvu chu.", "I'm on the way, I'll be there in ten minutes."],
    ["Mummy", "ઘરે કોઈ નથી. ચાવી લીધી છે ને?", "ghare koī nathī. chāvī līdhī che ne?", "Nobody's home. You took the key, right?"],
    ["Rohan", "હા, મારી પાસે છે.", "hā, mārī pāse che.", "Yes, I have it."],
    ["Mummy", "સારું, ધ્યાન રાખજે.", "sāru, dhyān rākhje.", "Okay, take care."]
  ],
  notes: [
    ["To be", "હું છું (I am) · તું છે (you are) · તે છે (he/she is) · અમે / આપણે છીએ (we are) · તમે છો (you are, respectful)."],
    ["Not", "નથી (nathī) replaces both नहीं and है: ઘરે કોઈ નથી = घर पे कोई नहीं है."],
    ["Present tense", "Verb + છું / છે / છો: હું આવું છું (I'm coming), તે જમે છે (he's eating)."]
  ],
  phrases: [
    ["હું રસ્તામાં છું.", "hu rastāmā̃ chu.", "I'm on my way.", "friendly", "Hindi: मैं रास्ते में हूँ।"],
    ["તું ક્યાં છે?", "tu kyā̃ che?", "Where are you?", "friendly", "Polite: તમે ક્યાં છો?"],
    ["નથી.", "nathī.", "There isn't / it's not.", "friendly", ""],
    ["મારી પાસે છે.", "mārī pāse che.", "I have it.", "friendly", "Hindi: मेरे पास है।"],
    ["હું આવું છું.", "hu āvu chu.", "I'm coming.", "friendly", ""],
    ["ઘરે", "ghare", "at home", "friendly", ""],
    ["ધ્યાન રાખજે.", "dhyān rākhje.", "Take care.", "friendly", "To તમે: ધ્યાન રાખજો."],
    ["ખબર નથી.", "khabar nathī.", "Don't know.", "casual", "Full: મને ખબર નથી."]
  ]
},
{
  title: "Mane: likes, hunger and having to",
  level: "A1",
  scene: "Dinner at Ba's. She keeps serving.",
  dialogue: [
    ["Ba", "તને શું ભાવે છે, બેટા?", "tane shu bhāve che, beṭā?", "What food do you like, dear?"],
    ["Rohan", "મને ઢોકળાં બહુ ભાવે છે!", "mane ḍhokḷā̃ bahu bhāve che!", "I love dhokla!"],
    ["Ba", "લે, હજી લે. ભૂખ લાગી છે ને?", "le, hajī le. bhūkh lāgī che ne?", "Here, have more. You're hungry, right?"],
    ["Rohan", "બસ બા, પેટ ભરાઈ ગયું.", "bas bā, peṭ bharāī gayu.", "Enough, Ba, I'm full."],
    ["Ba", "થોડું તો લે, કંઈ નહીં થાય.", "thoḍu to le, kaī nahī̃ thāy.", "At least take a little. Nothing will happen to you."]
  ],
  notes: [
    ["મને = मुझे", "Same 'to me' pattern as Hindi: મને ભૂખ લાગી છે = मुझे भूख लगी है. તને = तुझे, તમને = आपको/तुम्हें."],
    ["ભાવે vs ગમે", "ભાવવું is only for food you enjoy (મને ઢોકળાં ભાવે છે). For anything else use ગમવું (મને આ ગીત ગમે છે, I like this song)."],
    ["Having to", "મારે + verb + છે: મારે જવું છે (I have to go). Hindi uses मुझे; Gujarati uses મારે."]
  ],
  phrases: [
    ["મને ભાવે છે.", "mane bhāve che.", "I like it (food).", "friendly", "Only for food."],
    ["મને ગમે છે.", "mane game che.", "I like it.", "friendly", "For songs, places, people, anything."],
    ["મને ભૂખ લાગી છે.", "mane bhūkh lāgī che.", "I'm hungry.", "friendly", ""],
    ["મારે જવું છે.", "māre javu che.", "I have to go.", "friendly", ""],
    ["પેટ ભરાઈ ગયું.", "peṭ bharāī gayu.", "I'm full.", "friendly", "Your best defence against Ba."],
    ["બહુ સરસ!", "bahu saras!", "Very nice!", "friendly", ""],
    ["મને ખબર છે.", "mane khabar che.", "I know.", "friendly", ""],
    ["હજી", "hajī", "still, more", "friendly", "હજી લે = have some more."]
  ]
}
],
placement: [
  {q: "ઘર", opts: ["home", "water", "tea", "name"], a: 0, reading: true},
  {q: "પાણી", opts: ["food", "water", "money", "brother"], a: 1, reading: true},
  {q: "Which Devanagari letter is this? જ", opts: ["ज", "झ", "ग", "त"], a: 0, reading: true},
  {q: "કેમ છો?", opts: ["Where are you?", "Who are you?", "How are you?", "What is this?"], a: 2, reading: true},
  {q: "મને ખબર નથી.", opts: ["I'm not hungry.", "I don't know.", "I'm not home.", "There's no news."], a: 1, reading: true},
  {q: "આવજો.", opts: ["Come here.", "Hello.", "Bye.", "Thank you."], a: 2, reading: true},
  {listen: "તમે ક્યાં જાઓ છો?", q: "Listen. What did they ask?", opts: ["Where are you going?", "When are you coming?", "What are you eating?", "Who is coming?"], a: 0}
]
}
};
