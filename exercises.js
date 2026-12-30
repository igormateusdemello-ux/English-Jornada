// CEFR grammar and usage challenge bank. Each round draws 15 random questions from the selected level.
const exercises = [
{"level": "A1", "question": "What is the correct answer to “How are you?”", "options": ["I'm fine, thanks.", "I'm 20 years.", "I have fine.", "Yes, I am."], "answer": "I'm fine, thanks.", "explanation": "“How are you?” asks about how someone feels. “I'm fine, thanks” is a natural reply."},
{"level": "A1", "question": "Choose the correct sentence.", "options": ["She go to work every day.", "She goes to work every day.", "She going to work every day.", "She does goes to work every day."], "answer": "She goes to work every day.", "explanation": "With he/she/it in the present simple, add -s or -es to the main verb."},
{"level": "A1", "question": "There ___ two chairs in the kitchen.", "options": ["is", "are", "be", "am"], "answer": "are", "explanation": "Use “there are” with plural nouns: two chairs."},
{"level": "A1", "question": "I ___ watching a movie right now.", "options": ["am", "is", "are", "be"], "answer": "am", "explanation": "Present continuous: subject + am/is/are + verb-ing."},
{"level": "A1", "question": "We usually ___ dinner at 7 p.m.", "options": ["has", "having", "have", "are have"], "answer": "have", "explanation": "Use the base verb with “we” in the present simple."},
{"level": "A1", "question": "This is ___ orange, not an apple.", "options": ["a", "an", "the", "—"], "answer": "an", "explanation": "Use “an” before a vowel sound: an orange."},
{"level": "A1", "question": "My brother is ___ than me.", "options": ["tall", "taller", "tallest", "more tall"], "answer": "taller", "explanation": "Use the comparative adjective “taller” with “than.”"},
{"level": "A1", "question": "I went to the store ___ buy some milk.", "options": ["for", "to", "at", "by"], "answer": "to", "explanation": "Use “to + base verb” to express purpose: to buy."},
{"level": "A1", "question": "Choose the correct past form: “Yesterday, I ___ my friend.”", "options": ["see", "seen", "saw", "seeing"], "answer": "saw", "explanation": "“See” is irregular: see → saw → seen. “Yesterday” calls for simple past."},
{"level": "A1", "question": "How ___ apples do we need?", "options": ["much", "many", "any", "a little"], "answer": "many", "explanation": "Use “many” with countable plural nouns such as apples."},
  {
    "level": "A2",
    "question": "I ___ here for two years, and I still like this neighborhood.",
    "options": [
      "live",
      "am living",
      "have lived",
      "lived"
    ],
    "answer": "have lived",
    "explanation": "Present perfect connects a past starting point with the present: “for two years.”"
  },
  {
    "level": "A2",
    "question": "Could you ___ me your phone for a minute? I need to make a call.",
    "options": [
      "borrow",
      "lend",
      "owe",
      "rent"
    ],
    "answer": "lend",
    "explanation": "“Lend” = give temporarily. “Borrow” = receive temporarily. The subject is giving the phone."
  },
  {
    "level": "A2",
    "question": "I ___ to call you, but my phone battery died.",
    "options": [
      "was going",
      "am going",
      "have gone",
      "go"
    ],
    "answer": "was going",
    "explanation": "“Was going to” describes an intention that existed in the past, often one that did not happen."
  },
  {
    "level": "A2",
    "question": "There isn't ___ milk left. We should buy some.",
    "options": [
      "many",
      "a few",
      "much",
      "several"
    ],
    "answer": "much",
    "explanation": "“Milk” is uncountable, so use “much” in negative sentences."
  },
  {
    "level": "A2",
    "question": "If it ___ tomorrow, we'll stay home.",
    "options": [
      "will rain",
      "rains",
      "rained",
      "is rain"
    ],
    "answer": "rains",
    "explanation": "In a real future condition, use present simple after “if”; don't use “will” in that clause."
  },
  {
    "level": "A2",
    "question": "I'm looking forward ___ you this weekend.",
    "options": [
      "to see",
      "to seeing",
      "see",
      "for seeing"
    ],
    "answer": "to seeing",
    "explanation": "In “look forward to”, “to” is a preposition, so it is followed by a noun or gerund (-ing)."
  },
  {
    "level": "A2",
    "question": "I used to ___ coffee, but now I drink tea.",
    "options": [
      "drinking",
      "drank",
      "drink",
      "drinks"
    ],
    "answer": "drink",
    "explanation": "“Used to” for past habits is followed by the base form of the verb."
  },
  {
    "level": "A2",
    "question": "The movie was ___ than I expected.",
    "options": [
      "more interesting",
      "interestinger",
      "most interesting",
      "more interest"
    ],
    "answer": "more interesting",
    "explanation": "For longer adjectives, use “more + adjective + than.”"
  },
  {
    "level": "A2",
    "question": "We arrived ___ the airport just before 8.",
    "options": [
      "to",
      "at",
      "in",
      "on"
    ],
    "answer": "at",
    "explanation": "Use “arrive at” for a specific place such as an airport or station; “arrive in” for cities/countries."
  },
  {
    "level": "A2",
    "question": "I don't have ___ money to buy that laptop.",
    "options": [
      "enough",
      "too",
      "many",
      "few"
    ],
    "answer": "enough",
    "explanation": "“Enough” comes before a noun: enough money, enough time."
  },
  {
    "level": "B1",
    "question": "By the time we got to the theater, the movie ___.",
    "options": [
      "already started",
      "has already started",
      "had already started",
      "was already start"
    ],
    "answer": "had already started",
    "explanation": "Past perfect marks the earlier of two past events."
  },
  {
    "level": "B1",
    "question": "If I ___ you, I'd talk to the manager first.",
    "options": [
      "am",
      "was",
      "were",
      "would be"
    ],
    "answer": "were",
    "explanation": "The second conditional commonly uses “If I were you” for hypothetical advice."
  },
  {
    "level": "B1",
    "question": "She denied ___ the confidential file.",
    "options": [
      "to open",
      "open",
      "opening",
      "opened"
    ],
    "answer": "opening",
    "explanation": "“Deny” is followed by a gerund (-ing), not an infinitive."
  },
  {
    "level": "B1",
    "question": "I wish I ___ more time to travel.",
    "options": [
      "have",
      "had",
      "would have",
      "will have"
    ],
    "answer": "had",
    "explanation": "“Wish + past simple” expresses a present situation you want to be different."
  },
  {
    "level": "B1",
    "question": "The meeting was called ___ because the director was sick.",
    "options": [
      "off",
      "out",
      "away",
      "over"
    ],
    "answer": "off",
    "explanation": "“Call off” means cancel. The particle goes after the verb in this passive construction."
  },
  {
    "level": "B1",
    "question": "He's responsible ___ training the new employees.",
    "options": [
      "to",
      "of",
      "for",
      "with"
    ],
    "answer": "for",
    "explanation": "The fixed collocation is “responsible for” + noun or gerund."
  },
  {
    "level": "B1",
    "question": "Neither the manager nor the assistants ___ available right now.",
    "options": [
      "is",
      "are",
      "be",
      "was"
    ],
    "answer": "are",
    "explanation": "With “neither...nor”, the verb often agrees with the nearer subject; “assistants” is plural."
  },
  {
    "level": "B1",
    "question": "I haven't finished the report ___.",
    "options": [
      "already",
      "yet",
      "still",
      "ever"
    ],
    "answer": "yet",
    "explanation": "“Yet” is common at the end of negative present-perfect sentences."
  },
  {
    "level": "B1",
    "question": "The new policy will take ___ next month.",
    "options": [
      "place",
      "part",
      "effect",
      "care"
    ],
    "answer": "effect",
    "explanation": "“Take effect” means become active or start operating."
  },
  {
    "level": "B1",
    "question": "Despite ___ tired, she stayed to help us.",
    "options": [
      "she was",
      "being",
      "be",
      "of being"
    ],
    "answer": "being",
    "explanation": "“Despite” is a preposition and is followed by a noun or gerund, not a full clause."
  },
  {
    "level": "B2",
    "question": "Had I known about the delay, I ___ an earlier train.",
    "options": [
      "would take",
      "would have taken",
      "will have taken",
      "had taken"
    ],
    "answer": "would have taken",
    "explanation": "This is an inverted third conditional: “Had I known” = “If I had known.”"
  },
  {
    "level": "B2",
    "question": "Not only ___ the deadline, but he also forgot to attach the file.",
    "options": [
      "he missed",
      "did he miss",
      "he did miss",
      "missed he"
    ],
    "answer": "did he miss",
    "explanation": "“Not only” at the beginning triggers subject-auxiliary inversion."
  },
  {
    "level": "B2",
    "question": "The proposal, ___ carefully, could save the company money.",
    "options": [
      "if implementing",
      "if implemented",
      "if it implementing",
      "if was implemented"
    ],
    "answer": "if implemented",
    "explanation": "Reduced passive conditional: “if it is implemented” becomes “if implemented.”"
  },
  {
    "level": "B2",
    "question": "I would rather you ___ me before making that decision.",
    "options": [
      "tell",
      "told",
      "will tell",
      "have told"
    ],
    "answer": "told",
    "explanation": "“Would rather + subject + past simple” expresses a preference about someone else's action."
  },
  {
    "level": "B2",
    "question": "Scarcely ___ down when the phone rang.",
    "options": [
      "I had sat",
      "had I sat",
      "I sat",
      "did I sit"
    ],
    "answer": "had I sat",
    "explanation": "“Scarcely” at the beginning requires inversion; the structure is “Scarcely had + subject + past participle.”"
  },
  {
    "level": "B2",
    "question": "The report is believed ___ by an external consultant.",
    "options": [
      "to prepare",
      "to have prepared",
      "to have been prepared",
      "being prepared"
    ],
    "answer": "to have been prepared",
    "explanation": "This is a passive reporting structure referring to a completed action: “is believed to have been prepared.”"
  },
  {
    "level": "B2",
    "question": "Were the company ___ its prices, it might lose customers.",
    "options": [
      "raise",
      "to raise",
      "raised",
      "raising"
    ],
    "answer": "to raise",
    "explanation": "Formal conditional inversion: “Were the company to raise...” = “If the company raised...”"
  },
  {
    "level": "B2",
    "question": "His explanation was so ___ that nobody could tell what he meant.",
    "options": [
      "ambiguous",
      "ambitious",
      "accurate",
      "straightforward"
    ],
    "answer": "ambiguous",
    "explanation": "“Ambiguous” means open to more than one interpretation; it fits the context."
  },
  {
    "level": "B2",
    "question": "The new rules apply to all staff, ___ of their job title.",
    "options": [
      "regardless",
      "although",
      "whereas",
      "despite"
    ],
    "answer": "regardless",
    "explanation": "The fixed expression is “regardless of” + noun phrase."
  },
  {
    "level": "B2",
    "question": "Little ___ that the seemingly minor error would cause such a problem.",
    "options": [
      "we knew",
      "did we know",
      "we had known",
      "knew we"
    ],
    "answer": "did we know",
    "explanation": "Negative adverb “Little” at the beginning triggers inversion: “Little did we know.”"
  },
  {
    "level": "A2",
    "question": "Which sentence is correct?",
    "options": [
      "She doesn't likes spicy food.",
      "She don't like spicy food.",
      "She doesn't like spicy food.",
      "She not likes spicy food."
    ],
    "answer": "She doesn't like spicy food.",
    "explanation": "After “doesn't”, use the base verb: “like”, not “likes.”"
  },
  {
    "level": "A2",
    "question": "I need to ___ a decision before Friday.",
    "options": [
      "do",
      "make",
      "take",
      "have"
    ],
    "answer": "make",
    "explanation": "The natural collocation is “make a decision.”"
  },
  {
    "level": "A2",
    "question": "There are ___ people in the room than before.",
    "options": [
      "less",
      "fewer",
      "little",
      "few"
    ],
    "answer": "fewer",
    "explanation": "Use “fewer” with countable plural nouns such as people."
  },
  {
    "level": "A2",
    "question": "Can you tell me where ___?",
    "options": [
      "is the station",
      "the station is",
      "does the station",
      "the station"
    ],
    "answer": "the station is",
    "explanation": "Embedded questions use statement word order: “where the station is.”"
  },
  {
    "level": "A2",
    "question": "I was ___ when I heard the news.",
    "options": [
      "surprise",
      "surprising",
      "surprised",
      "surprises"
    ],
    "answer": "surprised",
    "explanation": "Use “surprised” for how a person feels; “surprising” describes the thing causing the feeling."
  },
  {
    "level": "B1",
    "question": "She suggested ___ a taxi instead of walking.",
    "options": [
      "to take",
      "take",
      "taking",
      "that taking"
    ],
    "answer": "taking",
    "explanation": "“Suggest” is commonly followed by a gerund or a that-clause, not “to + infinitive.”"
  },
  {
    "level": "B1",
    "question": "No sooner ___ home than it started to rain.",
    "options": [
      "we had got",
      "had we got",
      "we got",
      "did we got"
    ],
    "answer": "had we got",
    "explanation": "“No sooner” at the beginning requires inversion and is commonly followed by “than.”"
  },
  {
    "level": "B1",
    "question": "I regret ___ you that your application was unsuccessful.",
    "options": [
      "informing",
      "to inform",
      "inform",
      "informed"
    ],
    "answer": "to inform",
    "explanation": "“Regret to inform” introduces bad news now; “regret doing” means feel sorry about a past action."
  },
  {
    "level": "B1",
    "question": "The equipment needs ___ before it can be used.",
    "options": [
      "to check",
      "checking",
      "check",
      "to checking"
    ],
    "answer": "checking",
    "explanation": "“Need + gerund” can have passive meaning: “needs checking” = needs to be checked."
  },
  {
    "level": "B1",
    "question": "I would have called you if I ___ your number.",
    "options": [
      "knew",
      "had known",
      "would know",
      "have known"
    ],
    "answer": "had known",
    "explanation": "Third conditional: if + past perfect, would have + past participle."
  },
  {
    "level": "B2",
    "question": "So complicated ___ that even the experts disagreed.",
    "options": [
      "the issue was",
      "was the issue",
      "did the issue",
      "the issue did"
    ],
    "answer": "was the issue",
    "explanation": "Fronted “so + adjective” causes inversion: “So complicated was the issue...”"
  },
  {
    "level": "B2",
    "question": "The board insisted that the proposal ___ revised before approval.",
    "options": [
      "is",
      "was",
      "be",
      "being"
    ],
    "answer": "be",
    "explanation": "In formal American English, “insist that” can take the mandative subjunctive: base form “be.”"
  },
  {
    "level": "B2",
    "question": "She has a tendency to ___ things out of proportion.",
    "options": [
      "blow",
      "make",
      "put",
      "take"
    ],
    "answer": "blow",
    "explanation": "The idiom “blow something out of proportion” means exaggerate its importance."
  },
  {
    "level": "B2",
    "question": "The findings call ___ question the reliability of the original data.",
    "options": [
      "for",
      "in",
      "into",
      "on"
    ],
    "answer": "into",
    "explanation": "The collocation is “call into question” = cause to doubt."
  },
  {
    "level": "B2",
    "question": "Much as I ___ your point, I can't agree with the conclusion.",
    "options": [
      "see",
      "am seeing",
      "saw",
      "have seen"
    ],
    "answer": "see",
    "explanation": "“Much as” means “although”; the present simple is natural for a current opinion."
  }
];

// Expanded question bank: additional non-duplicate items for every CEFR level.
exercises.push(
  // A1 — Beginner
  {level:"A1",question:"Where ___ you from?",options:["is","are","am","be"],answer:"are",explanation:"Use “are” with “you”: Where are you from?"},
  {level:"A1",question:"My sister ___ a student.",options:["am","are","is","be"],answer:"is",explanation:"Use “is” with the third-person singular subject “my sister.”"},
  {level:"A1",question:"We ___ two dogs at home.",options:["has","have","having","are have"],answer:"have",explanation:"Use “have” with “we” to talk about possession."},
  {level:"A1",question:"The keys are ___ the table.",options:["in","on","at","to"],answer:"on",explanation:"Use “on” when something is resting on a surface."},
  {level:"A1",question:"I don't ___ spicy food.",options:["likes","liking","like","liked"],answer:"like",explanation:"After “don't,” use the base form of the verb."},
  {level:"A1",question:"What time ___ the movie start?",options:["do","does","is","are"],answer:"does",explanation:"Use “does” for a present-simple question with “the movie” (it)."},
  {level:"A1",question:"There ___ a supermarket near my house.",options:["are","am","is","be"],answer:"is",explanation:"Use “there is” with a singular noun: a supermarket."},
  {level:"A1",question:"She can ___ English and Portuguese.",options:["speaks","speaking","speak","to speak"],answer:"speak",explanation:"A modal verb such as “can” is followed by the base form."},
  {level:"A1",question:"This bag is not mine. It's ___.",options:["your","yours","you","yourself"],answer:"yours",explanation:"“Yours” is a possessive pronoun and replaces “your bag.”"},
  {level:"A1",question:"I ___ my homework last night.",options:["do","did","does","doing"],answer:"did",explanation:"Use the past form “did” with the finished-time expression “last night.”"},
  {level:"A1",question:"Would you like ___ water?",options:["some","any","many","a few"],answer:"some",explanation:"“Some” is common in offers and polite requests."},
  {level:"A1",question:"My birthday is ___ July.",options:["at","on","in","to"],answer:"in",explanation:"Use “in” with months: in July."},
  {level:"A1",question:"He is the ___ person in his family.",options:["young","younger","youngest","more young"],answer:"youngest",explanation:"Use the superlative “youngest” to compare one person with the whole group."},
  {level:"A1",question:"___ you speak more slowly, please?",options:["Are","Have","Can","Does"],answer:"Can",explanation:"“Can you…?” is a common way to make a polite request."},
  {level:"A1",question:"I usually get up ___ 6:30.",options:["in","on","at","by"],answer:"at",explanation:"Use “at” with a specific clock time."},

  // A2 — Elementary
  {level:"A2",question:"I haven't finished my assignment ___.",options:["already","yet","ever","still"],answer:"yet",explanation:"“Yet” commonly appears at the end of present-perfect negative sentences and questions."},
  {level:"A2",question:"We ___ dinner when the lights went out.",options:["had","were having","have had","are having"],answer:"were having",explanation:"Past continuous describes an activity in progress when another past event happened."},
  {level:"A2",question:"You ___ wear a seat belt. It's the law.",options:["might","must","could","would"],answer:"must",explanation:"“Must” expresses a strong obligation or rule."},
  {level:"A2",question:"This is the café ___ we first met.",options:["who","which","where","whose"],answer:"where",explanation:"Use “where” to refer to a place in a relative clause."},
  {level:"A2",question:"I'm not used to ___ up so early.",options:["get","got","getting","to get"],answer:"getting",explanation:"“Be used to” is followed by a noun or gerund, not an infinitive."},
  {level:"A2",question:"Could you tell me ___ the station is?",options:["where","where is","where does","where it does"],answer:"where",explanation:"In an indirect question, use statement word order: “where the station is.”"},
  {level:"A2",question:"There were ___ people at the event than we expected.",options:["less","few","fewer","little"],answer:"fewer",explanation:"Use “fewer” with countable plural nouns such as people."},
  {level:"A2",question:"I wish I ___ more free time.",options:["have","had","will have","am having"],answer:"had",explanation:"“Wish + past simple” expresses a present situation you would like to be different."},
  {level:"A2",question:"She asked me ___ I could help her.",options:["that","what","if","which"],answer:"if",explanation:"Use “if” or “whether” to report a yes/no question."},
  {level:"A2",question:"By the time we arrived, the shop ___.",options:["closes","has closed","had closed","was close"],answer:"had closed",explanation:"Past perfect shows that the shop closed before we arrived."},
  {level:"A2",question:"You should ___ a jacket. It's getting cold.",options:["wear","to wear","wearing","wore"],answer:"wear",explanation:"“Should” is followed by the base form of the verb."},
  {level:"A2",question:"I need to ___ my little brother from school.",options:["pick up","take off","look after","give up"],answer:"pick up",explanation:"“Pick someone up” means collect them from a place."},
  {level:"A2",question:"If I have enough money, I ___ a new laptop.",options:["bought","would buy","will buy","buying"],answer:"will buy",explanation:"The first conditional uses present simple in the if-clause and “will” in the result clause."},
  {level:"A2",question:"The train was delayed ___ the heavy rain.",options:["because","because of","although","despite of"],answer:"because of",explanation:"“Because of” is followed by a noun phrase: the heavy rain."},
  {level:"A2",question:"Have you ever ___ sushi?",options:["eat","eating","ate","eaten"],answer:"eaten",explanation:"Present perfect uses have/has + past participle: eat → eaten."},

  // B1 — Intermediate
  {level:"B1",question:"If I ___ about the traffic, I would have left earlier.",options:["knew","had known","would know","have known"],answer:"had known",explanation:"The third conditional uses “if + past perfect” for an unreal past condition."},
  {level:"B1",question:"She suggested ___ the meeting until Friday.",options:["to postpone","postpone","postponing","postponed"],answer:"postponing",explanation:"“Suggest” is normally followed by a gerund or a that-clause, not an infinitive."},
  {level:"B1",question:"The report needs ___ before we send it to the client.",options:["to check","checking","check","checked"],answer:"checking",explanation:"“Need + -ing” can have a passive meaning: the report needs checking."},
  {level:"B1",question:"I would rather you ___ me before making a decision.",options:["ask","asked","will ask","have asked"],answer:"asked",explanation:"“Would rather + subject + past simple” expresses a preference about another person's action."},
  {level:"B1",question:"Despite ___ tired, he stayed to help.",options:["he was","being","be","to be"],answer:"being",explanation:"“Despite” is a preposition and is followed by a noun or gerund."},
  {level:"B1",question:"The manager made us ___ the form again.",options:["to complete","completed","complete","completing"],answer:"complete",explanation:"In active voice, “make + object” is followed by the bare infinitive."},
  {level:"B1",question:"The new policy is expected ___ next month.",options:["introduce","introducing","to be introduced","to introduce"],answer:"to be introduced",explanation:"The subject receives the action, so use the passive infinitive: to be introduced."},
  {level:"B1",question:"I can't put ___ with this noise any longer.",options:["off","up","out","away"],answer:"up",explanation:"The phrasal verb “put up with” means tolerate."},
  {level:"B1",question:"He denied ___ the confidential document.",options:["to share","share","sharing","shared"],answer:"sharing",explanation:"“Deny” is followed by a gerund when referring to an action."},
  {level:"B1",question:"No sooner ___ home than it started to snow.",options:["we got","had we got","we had got","did we got"],answer:"had we got",explanation:"“No sooner” at the beginning triggers inversion: auxiliary + subject + past participle."},
  {level:"B1",question:"I wish I ___ so much money on things I didn't need.",options:["don't spend","haven't spent","hadn't spent","wouldn't spend"],answer:"hadn't spent",explanation:"“Wish + past perfect” expresses regret about a past action."},
  {level:"B1",question:"The proposal was rejected, ___ surprised everyone.",options:["that","what","which","who"],answer:"which",explanation:"“Which” can refer to the whole preceding clause, not just one noun."},
  {level:"B1",question:"You needn't ___ all the food; there will be plenty.",options:["to bring","bringing","bring","brought"],answer:"bring",explanation:"Modal “needn't” is followed by the bare infinitive."},
  {level:"B1",question:"Had I known you were coming, I ___ a cake.",options:["would bake","would have baked","baked","will bake"],answer:"would have baked",explanation:"This is an inverted third conditional: “Had I known” = “If I had known.”"},

  // B2 — Upper-intermediate
  {level:"B2",question:"Rarely ___ such a convincing argument.",options:["I have heard","have I heard","I heard have","did I have heard"],answer:"have I heard",explanation:"A negative or restrictive adverb at the start requires subject–auxiliary inversion."},
  {level:"B2",question:"The committee recommended that the proposal ___ revised.",options:["is","was","be","being"],answer:"be",explanation:"Formal mandative subjunctive uses the base form after verbs such as recommend."},
  {level:"B2",question:"Not until the end of the lecture ___ the main point.",options:["I understood","did I understand","I did understood","understood I"],answer:"did I understand",explanation:"“Not until” fronted for emphasis triggers inversion in the main clause."},
  {level:"B2",question:"The CEO is believed ___ abroad at the time.",options:["to be","to have been","being","having been"],answer:"to have been",explanation:"Use the perfect infinitive in a reporting passive to refer to an earlier situation."},
  {level:"B2",question:"Were the company ___ its prices, demand might increase.",options:["lower","lowering","to lower","lowered"],answer:"to lower",explanation:"“Were + subject + to-infinitive” is a formal alternative to “if the company lowered.”"},
  {level:"B2",question:"His explanation was so vague that it did little to ___ our concerns.",options:["allay","elude","evade","refrain"],answer:"allay",explanation:"“Allay concerns” means reduce or relieve worries."},
  {level:"B2",question:"The project was delayed, not least ___ a lack of funding.",options:["owing to","whereas","unless","albeit"],answer:"owing to",explanation:"“Owing to” is a formal expression meaning because of."},
  {level:"B2",question:"Little ___ that the decision would have such far-reaching effects.",options:["they realized","did they realize","they did realize","realized they"],answer:"did they realize",explanation:"“Little” at the beginning gives a negative meaning and requires inversion."},
  {level:"B2",question:"I'd sooner you ___ this matter with anyone else.",options:["don't discuss","didn't discuss","not discuss","won't discuss"],answer:"didn't discuss",explanation:"“I'd sooner + subject + past simple” expresses a preference about someone else's behavior."},
  {level:"B2",question:"The witness gave an account that was at odds ___ the available evidence.",options:["to","for","with","by"],answer:"with",explanation:"The fixed expression is “at odds with,” meaning in disagreement with."},
  {level:"B2",question:"Under no circumstances ___ confidential information to outsiders.",options:["you should disclose","should you disclose","you disclose","disclose you"],answer:"should you disclose",explanation:"A fronted negative phrase requires inversion: modal + subject + verb."},
  {level:"B2",question:"The findings are consistent ___ our initial hypothesis.",options:["to","for","with","about"],answer:"with",explanation:"The standard collocation is “consistent with.”"},
  {level:"B2",question:"The sooner we address the issue, ___ it will be to resolve.",options:["easier","the easier","the easiest","more easy"],answer:"the easier",explanation:"Use the correlative comparative structure “the sooner…, the easier…”."},
  {level:"B2",question:"Had it not been for your advice, I ___ the opportunity.",options:["would miss","would have missed","had missed","will have missed"],answer:"would have missed",explanation:"“Had it not been for” is a formal third-conditional structure referring to an unreal past."},
  {level:"B2",question:"The article, ___ claims have since been disputed, was widely shared.",options:["which","whose","that","who"],answer:"whose",explanation:"“Whose” expresses possession in a relative clause: the article's claims."}
);
