const STORAGE_KEY = "englishPwaProgress";
const GRID_STORAGE_KEY = "englishPwaGridVisible";
const THEME_STORAGE_KEY = "englishPwaTheme";
const AMBIENT_VOLUME_STORAGE_KEY = "englishPwaAmbientVolume";
const COSMOS_MOTION_STORAGE_KEY = "englishPwaCosmosMotionOn";
const GRAMMAR_PATH_STORAGE_KEY = "englishPwaGrammarPath";
const DAILY_PRACTICE_STORAGE_KEY = "englishPwaDailyPractice";
const KISSES_CARRY_STORAGE_KEY = "englishPwaKissesCarry";
const ANSWER_STATS_STORAGE_KEY = "englishPwaAnswerStats";
const ANSWER_STAT_CATEGORIES = new Set(["vocabulary", "grammar"]);
const DAILY_PRACTICE_TARGET_MINUTES = 15;
const GRAMMAR_LESSON_CANDIDATE_URLS = [
    "./data/matteo_english_drills_24_chapters.json",
    "./data/grammar-lessons.json"
];
const VOCAB_LESSON_CANDIDATE_URLS = [
    "./data/updated_vocabulary_sets_safe.json",
    "./data/vocabulary_sets.json",
    "./data/vocabulary-drills.json"
];
const VOCAB_EXTRA_CATEGORY_URLS = [
    "./data/restaurant_menu_exercises_final.json"
];
const VOCAB_TITLES_IT_BY_EN = {
    ingredients: "Ingredienti",
    "restaurant objects": "Oggetti di ristorante",
    "useful expressions": "Modi di dire",
    "idiomatic expressions": "Modi di dire",
    politeness: "Gentilezza",
    "restaurant menu": "Menu ristorante"
};
const VOCAB_TITLES_EN_BY_IT = {
    ingredienti: "Ingredients",
    "oggetti di ristorante": "Restaurant Objects",
    "modi di dire": "Useful Expressions",
    gentilezza: "Politeness",
    "menu ristorante": "Restaurant Menu"
};
const VOCAB_DRILLS_PER_ROUND = 5;
const AMBIENT_VOLUME_MIN = 0;
const AMBIENT_VOLUME_MAX = 2;
const AMBIENT_VOLUME_DEFAULT = 1;
const AMBIENT_AUDIO_SRC = "./audio/Cosmic40Hz_optimized.m4a";
const DAILY_POINTS = {
    conversation: 3,
    vocabulary: 1,
    grammar: 1
};
const CORRECT_ANSWER_BONUS = {
    vocabulary: 2,
    grammar: 2
};
const CONVERSATION_VOICE_NAME_PRIORITY = [
    "Microsoft Aria Online (Natural)",
    "Microsoft Jenny Online (Natural)",
    "Microsoft Guy Online (Natural)",
    "Microsoft Libby Online (Natural)",
    "Microsoft Sonia Online (Natural)",
    "Google US English",
    "Google UK English Female",
    "Google UK English Male",
    "Samantha",
    "Karen",
    "Moira",
    "Tessa",
    "Daniel",
    "Alex"
];
const NATURAL_VOICE_HINTS = [
    "neural",
    "enhanced",
    "premium",
    "natural",
    "online",
    "multilingual",
    "siri",
    "eloquence",
    "wavenet",
    "studio",
    "journey",
    "aria",
    "jenny",
    "guy",
    "libby",
    "sonia"
];
const UNNATURAL_VOICE_HINTS = ["compact", "legacy", "old", "robot", "espeak", "mono"];
const OLLAMA_API_BASE_URL = "http://localhost:11434/api";
const OLLAMA_CHAT_URL = `${OLLAMA_API_BASE_URL}/chat`;
const OLLAMA_GENERATE_URL = `${OLLAMA_API_BASE_URL}/generate`;
const OLLAMA_TAGS_URL = `${OLLAMA_API_BASE_URL}/tags`;
const OLLAMA_MODEL = "llama3.1:8b";
const OLLAMA_MODEL_FALLBACKS = [
    "llama3.1:8b",
    "llama3.2:3b",
    "qwen2.5:7b",
    "mistral:7b",
    "phi3:mini"
];
const OLLAMA_REQUEST_TIMEOUT_MS = 20000;
const OLLAMA_EASY_SUPPORT_TIMEOUT_MS = 10000;
const CONVERSATION_PROXY_URL =
    (typeof window !== "undefined" &&
        typeof window.ENGLISH_PWA_CONVERSATION_API_URL === "string" &&
        window.ENGLISH_PWA_CONVERSATION_API_URL.trim()) ||
    "/.netlify/functions/conversation";
const CONVERSATION_REQUEST_TIMEOUT_MS = 45000;
const CONVERSATION_SUPPORT_TIMEOUT_MS = 20000;

const badges = [
    { threshold: 30, name: "A0", description: "Primi passi: frasi base e routine essenziali." },
    { threshold: 90, name: "A1", description: "Interazioni semplici con clienti in contesti noti." },
    { threshold: 180, name: "A2", description: "Gestisci richieste frequenti con autonomia di base." },
    { threshold: 340, name: "B1", description: "Conduci conversazioni di servizio con buona fluidità." },
    { threshold: 560, name: "B2", description: "Comunicazione professionale con clienti diversi." },
    { threshold: 860, name: "C1", description: "Controllo avanzato: precisione, tono e naturalezza." },
    { threshold: 1250, name: "C2", description: "Padronanza quasi completa in contesto hospitality." }
];

const conversationScenarios = {
    welcome: {
        titleIt: "Accoglienza cliente",
        titleEn: "Table Welcome"
    },
    order: {
        titleIt: "Presa ordinazione",
        titleEn: "Taking The Order"
    },
    tourist: {
        titleIt: "Interazione con turista",
        titleEn: "Tourist Assistance"
    }
};

let vocabularySets = [
    {
        label: "1. Ingredienti",
        titleEn: "Ingredients",
        drills: [
            {
                question: "Come si traduce 'farina'?",
                options: ["flour", "flower", "flavor"],
                answer: "flour",
                difficulty: "easy"
            },
            {
                question: "Come si traduce 'olio d'oliva'?",
                options: ["olive oil", "oil olive", "olives juice"],
                answer: "olive oil",
                difficulty: "medium"
            },
            {
                question: "Come si traduce 'formaggio grattugiato'?",
                options: ["grated cheese", "ground cheese", "cream cheese"],
                answer: "grated cheese",
                difficulty: "medium"
            },
            {
                question: "Come si traduce 'rosmarino'?",
                options: ["rosemary", "sage", "thyme"],
                answer: "rosemary",
                difficulty: "easy"
            },
            {
                question: "Completa: 'A pinch of ___' (un pizzico di sale).",
                options: ["salt", "sugar", "pepper"],
                answer: "salt",
                difficulty: "hard"
            }
        ]
    },
    {
        label: "2. Oggetti di ristorante",
        titleEn: "Restaurant Objects",
        drills: [
            {
                question: "Come si traduce 'tovagliolo'?",
                options: ["napkin", "tablecloth", "tray"],
                answer: "napkin",
                difficulty: "easy"
            },
            {
                question: "Come si traduce 'vassoio'?",
                options: ["tray", "plate", "spoon"],
                answer: "tray",
                difficulty: "easy"
            },
            {
                question: "Come si traduce 'scontrino'?",
                options: ["receipt", "recipe", "billboard"],
                answer: "receipt",
                difficulty: "medium"
            },
            {
                question: "Come si traduce 'posate'?",
                options: ["cutlery", "crockery", "napkins"],
                answer: "cutlery",
                difficulty: "medium"
            },
            {
                question: "Quale parola indica il 'vassoio del conto'?",
                options: ["bill tray", "bill plate", "cash dish"],
                answer: "bill tray",
                difficulty: "hard"
            }
        ]
    },
    {
        label: "3. Modi di dire",
        titleEn: "Useful Expressions",
        drills: [
            {
                question: "Come si traduce 'Posso prendere il suo ordine?'",
                options: [
                    "Can I take your order?",
                    "Can I pay your order?",
                    "Could you order me?"
                ],
                answer: "Can I take your order?",
                difficulty: "easy"
            },
            {
                question: "Come si traduce 'Buon appetito'?",
                options: ["Enjoy your meal", "Good hunger", "Happy dinner"],
                answer: "Enjoy your meal",
                difficulty: "easy"
            },
            {
                question: "Come si traduce 'conto separato'?",
                options: ["shared bill", "separate bill", "simple bill"],
                answer: "separate bill",
                difficulty: "medium"
            },
            {
                question: "Come si traduce 'Un attimo e arrivo subito'?",
                options: ["One moment, I'll be right with you.", "Wait and I come now.", "One minute and I arrive here."],
                answer: "One moment, I'll be right with you.",
                difficulty: "medium"
            },
            {
                question: "Come si traduce 'Le porto subito il menù'?",
                options: ["I'll bring you the menu right away.", "I carry now your menu.", "I bring menu in a while maybe."],
                answer: "I'll bring you the menu right away.",
                difficulty: "hard"
            }
        ]
    },
    {
        label: "4. Gentilezza",
        titleEn: "Politeness",
        drills: [
            {
                question: "Completa: ___ you like some water?",
                options: ["Would", "Do", "Are"],
                answer: "Would",
                difficulty: "easy"
            },
            {
                question: "Quale frase e piu gentile?",
                options: ["Wait here.", "Could you wait here, please?", "You wait here now."],
                answer: "Could you wait here, please?",
                difficulty: "medium"
            },
            {
                question: "Completa: Thank you very ___",
                options: ["many", "much", "lot"],
                answer: "much",
                difficulty: "easy"
            },
            {
                question: "Quale formula è più professionale?",
                options: ["No problem.", "My pleasure.", "Yeah, sure."],
                answer: "My pleasure.",
                difficulty: "hard"
            },
            {
                question: "Completa: If you need anything, please let me ___.",
                options: ["know", "to know", "knowing"],
                answer: "know",
                difficulty: "medium"
            }
        ]
    }
];

let grammarLessons = [
    {
        id: 1,
        title: "Subject Personal Pronouns",
        focus: "In inglese il soggetto va sempre espresso: I, you, he, she, it, we, you, they. A differenza dell'italiano, dove il soggetto è facoltativo, in inglese è sempre necessario per rendere chiaro chi sta compiendo l'azione."
        ,
        deepDive: [
            "I è sempre maiuscolo, anche in mezzo alla frase.",
            "He e she si usano per persone; it per cose, animali o idee, salvo quando l'animale viene trattato come persona.",
            "You vale sia singolare sia plurale: il numero si capisce dal contesto.",
            "Errore tipico da evitare: omettere il soggetto (es. 'Works in Rome'). In inglese standard non va bene."
        ],
        examples: [
            "I work in a cafe.",
            "She studies every evening.",
            "It is cold today.",
            "They live near the station."
        ],
        drills: [
            
            { question: "Completa: ___ am tired.", options: ["I", "She", "They"], answer: "I" },
            
            { question: "Completa: ___ works in a restaurant.", options: ["I", "He", "They"], answer: "He" },
            
            { question: "Completa: ___ are friends.", options: ["We", "He", "She"], answer: "We" },
            
            { question: "Quale frase è corretta?", options: ["Works in Rome.", "He works in Rome.", "He work in Rome."], answer: "He works in Rome." },
            
            { question: "Quale frase è corretta?", options: ["They works here.", "They work here.", "They working here."], answer: "They work here." },
            
            { question: "Quale frase è sbagliata?", options: ["She works here.", "They work here.", "He work here."], answer: "He work here." },
            
            { question: "Traduci: Io lavoro.", options: ["I work", "Me work", "I working"], answer: "I work" },
            
            { question: "Traduci: Lui lavora.", options: ["He work", "He works", "Him works"], answer: "He works" },
            
            { question: "Completa: ___ work in the morning.", options: ["They", "She", "He"], answer: "They" },
            
            { question: "Completa: ___ is my friend.", options: ["He", "Them", "They"], answer: "He" }
            
        ]
    },
    {
        id: 2,
        title: "Possessive Adjectives and Pronouns",
        focus: "Gli aggettivi possessivi (my, your, his, her, its, our, their) sono seguiti dal nome. I pronomi possessivi (mine, yours, his, hers, ours, theirs) sostituiscono il nome.",
        deepDive: [
            "Aggettivo possessivo: va sempre con un sostantivo (my book, our class).",
            "Pronome possessivo: sostituisce il sostantivo gia noto (This book is mine).",
            "In inglese queste forme non concordano con il nome posseduto ma con il possessore.",
            "His e its restano uguali come aggettivo/pronome, mentre her -> hers, our -> ours."
        ],
        examples: [
            "This is my pen.",
            "These are our friends.",
            "That bag is hers.",
            "The problem is theirs."
        ],
        drills: [
            { question: "Scegli la forma corretta:", options: ["This is mine car.", "This is my car.", "This is me car."], answer: "This is my car." },
            { question: "Completa: This laptop is ___.", options: ["my", "mine", "me"], answer: "mine" }
        ]
    },
    {
        id: 3,
        title: "Definite Article: THE",
        focus: "The è l'articolo determinativo unico inglese: non cambia per genere o numero e indica qualcosa di specifico o gia noto nel contesto.",
        deepDive: [
            "Si usa quando interlocutore e parlante possono identificare chiaramente ciò di cui si parla.",
            "Di norma non si usa con nomi propri di nazione (France), lingue (English) o pasti in senso generale (dinner).",
            "Pronuncia: /thi/ davanti a suono vocalico e /the/ davanti a suono consonantico.",
            "Con nomi gia menzionati, the aiuta a distinguere 'uno qualsiasi' da 'quello preciso'."
        ],
        examples: [
            "The boy is my cousin.",
            "The girls are in the garden.",
            "I like dogs. (generico, senza the)",
            "Dinner is ready. (pasto generico)"
        ],
        drills: [
            { question: "Quale frase è corretta?", options: ["The France is beautiful.", "France is beautiful.", "The french is difficult."], answer: "France is beautiful." },
            { question: "Completa: ___ apple on the table is red.", options: ["The", "A", "An"], answer: "The" }
        ]
    },
    {
        id: 4,
        title: "Interrogative Pronouns",
        focus: "I pronomi/interrogativi introducono domande mirate: persona, cosa, scelta, luogo, tempo, modo e possesso.",
        deepDive: [
            "Who chiede informazioni su persone; where su luogo; when su tempo.",
            "What è domanda aperta (risposte molteplici), which è scelta tra opzioni delimitate.",
            "Whose chiede a chi appartiene qualcosa (possesso).",
            "How introduce domande su modo, condizione, quantita (how much/how many)."
        ],
        examples: [
            "Who is your teacher?",
            "What are you doing?",
            "Which jacket do you prefer?",
            "Whose phone is this?"
        ],
        drills: [
            { question: "Scegli il pronome giusto: ___ car is this?", options: ["Whose", "Who", "How"], answer: "Whose" },
            { question: "Scelta tra 3 pizze: ___ one do you want?", options: ["What", "Which", "Where"], answer: "Which" }
        ]
    },
    {
        id: 5,
        title: "Noun Plurals",
        focus: "Il plurale inglese segue una regola base (-s), ma include trasformazioni ortografiche frequenti e una lista di irregolari da memorizzare.",
        deepDive: [
            "Regola base: book -> books; con suoni sibilanti aggiungi -es (box -> boxes).",
            "Con consonante + y: y -> ies (baby -> babies); con vocale + y resta -s (boy -> boys).",
            "Alcuni nomi in -f/-fe fanno -ves (knife -> knives), ma non tutti.",
            "Irregolari comuni: man -> men, woman -> women, child -> children."
        ],
        examples: [
            "One book, two books.",
            "One class, three classes.",
            "One baby, two babies.",
            "One woman, two women."
        ],
        drills: [
            { question: "Plurale corretto di 'city':", options: ["citys", "cities", "citis"], answer: "cities" },
            { question: "Plurale corretto di 'child':", options: ["childs", "children", "childes"], answer: "children" }
        ]
    },
    {
        id: 6,
        title: "Demonstratives",
        focus: "I dimostrativi indicano distanza e numero: this/these per vicino, that/those per lontano.",
        deepDive: [
            "This e that sono singolari; these e those plurali.",
            "Possono accompagnare un nome (this book) o sostituirlo (I like this).",
            "One/ones evita ripetizioni: this one, those ones.",
            "Si usano anche in senso figurato per vicinanza/lontananza psicologica o discorsiva."
        ],
        examples: [
            "This is my seat.",
            "Those shoes are expensive.",
            "I like this one.",
            "These books are mine."
        ],
        drills: [
            { question: "Plurale di 'that book':", options: ["those books", "these books", "that books"], answer: "those books" },
            { question: "Quale indica vicino singolare?", options: ["this", "those", "these"], answer: "this" }
        ]
    },
    {
        id: 7,
        title: "To be - Simple Present",
        focus: "Il verbo to be al presente si coniuga con am/is/are. È fondamentale per descrivere identita, stato, professione, luogo e caratteristiche.",
        deepDive: [
            "Forme base: I am, you are, he/she/it is, we/they are.",
            "Interrogativa con inversione: Are you ready? Is she at home?",
            "Negativa con not: is not/isn't, are not/aren't.",
            "Errore tipico: usare do/does con to be (es. 'Do you are...?')."
        ],
        examples: [
            "I am late.",
            "She is very kind.",
            "Are they at home?",
            "We are not ready."
        ],
        drills: [
            { question: "Frase corretta:", options: ["She are happy.", "She is happy.", "She am happy."], answer: "She is happy." },
            { question: "Domanda corretta:", options: ["You are ready?", "Are you ready?", "Do you are ready?"], answer: "Are you ready?" }
        ]
    },
    {
        id: 8,
        title: "There is / There are",
        focus: "There is / there are serve a dire che qualcosa esiste o si trova in un luogo: si sceglie in base al numero del nome che segue.",
        deepDive: [
            "Singolare: there is + nome singolare; plurale: there are + nome plurale.",
            "Negativa: there isn't / there aren't.",
            "Interrogativa: Is there...? Are there...?",
            "Con quantificatori: Is there any...? Are there any...?"
        ],
        examples: [
            "There is a pen on the desk.",
            "There are two windows.",
            "Is there any milk?",
            "There aren't students here."
        ],
        drills: [
            { question: "Completa: ___ a restaurant nearby.", options: ["There is", "There are", "Is there"], answer: "There is" },
            { question: "Frase corretta:", options: ["There is three books.", "There are three books.", "There are a book."], answer: "There are three books." }
        ]
    },
    {
        id: 9,
        title: "Verb Tenses Overview",
        focus: "In inglese il tempo verbale si sceglie per valore e contesto, non con traduzione parola per parola dall'italiano.",
        deepDive: [
            "Lo stesso presente italiano puo diventare Simple Present o Present Continuous.",
            "Chiediti sempre: è un'abitudine, un'azione in corso, un'esperienza o un fatto concluso?",
            "Gli indicatori temporali (now, every day, last year, already) aiutano a scegliere.",
            "Obiettivo: capire il significato comunicativo, non fare calchi dall'italiano."
        ],
        examples: [
            "What are you doing? (adesso)",
            "What do you do? (professione/abitudine)",
            "I've read that book. (esperienza)",
            "I read that book last summer. (passato chiuso)"
        ],
        drills: [
            { question: "Azione in corso ora:", options: ["What do you do?", "What are you doing?", "What did you do?"], answer: "What are you doing?" },
            { question: "Abitudine lavorativa:", options: ["I am working in a bank.", "I work in a bank.", "I worked in a bank now."], answer: "I work in a bank." }
        ]
    },
    {
        id: 10,
        title: "Simple Present",
        focus: "Il Simple Present esprime abitudini, routine, fatti generali e verita stabili; non descrive di norma azioni in svolgimento adesso.",
        deepDive: [
            "Alla terza persona singolare aggiungi -s/-es: he works, she watches.",
            "Negativa/interrogativa con do/does: Do you work? He doesn't work.",
            "Avverbi di frequenza tipici: always, usually, often, sometimes, never.",
            "Con verbi di stato (know, like, need) si preferisce spesso il Simple Present."
        ],
        examples: [
            "I live in Italy.",
            "He works on Mondays.",
            "Do you like coffee?",
            "She doesn't drive."
        ],
        drills: [
            { question: "Quale è corretta?", options: ["He work every day.", "He works every day.", "He is work every day."], answer: "He works every day." },
            { question: "Negativa corretta:", options: ["She don't like tea.", "She doesn't likes tea.", "She doesn't like tea."], answer: "She doesn't like tea." }
        ]
    },
    {
        id: 11,
        title: "To like (+ -ing / + to infinitive)",
        focus: "Con like puoi usare sia -ing sia to + infinito: spesso il significato è vicino, ma -ing suona piu generale e to-infinitive puo suonare piu situazionale.",
        deepDive: [
            "Like + -ing: preferenza abituale o gusto generale (I like reading).",
            "Like + to + verbo: tendenza o scelta in una situazione tipo (I like to read before bed).",
            "La coniugazione resta quella del Simple Present: I like / she likes.",
            "Errore tipico: usare forma continua non necessaria (I am liking) in contesti standard."
        ],
        examples: [
            "I like dancing.",
            "She likes to run in the morning.",
            "Do you like cooking?",
            "He doesn't like to drive at night."
        ],
        drills: [
            { question: "Gusto generale:", options: ["I like to dance now.", "I like dancing.", "I am liking dance."], answer: "I like dancing." },
            { question: "3a persona corretta:", options: ["She like music.", "She likes music.", "She liking music."], answer: "She likes music." }
        ]
    },
    {
        id: 12,
        title: "Present Continuous (Basic Use)",
        focus: "Il Present Continuous (to be + verbo in -ing) descrive azioni in corso ora, situazioni temporanee e programmi gia organizzati nel futuro vicino.",
        deepDive: [
            "Struttura: soggetto + am/is/are + verbo-ing.",
            "Negativa: am/is/are + not + verbo-ing.",
            "Interrogativa con inversione di to be: Are you working?",
            "Marker tipici: now, at the moment, today, this week (se temporaneo)."
        ],
        examples: [
            "I am writing an email.",
            "They are studying now.",
            "Is he sleeping?",
            "She isn't listening."
        ],
        drills: [
            { question: "Forma corretta:", options: ["She is work now.", "She is working now.", "She works nowing."], answer: "She is working now." },
            { question: "Domanda corretta:", options: ["Are you coming?", "Do you coming?", "You are coming?"], answer: "Are you coming?" }
        ]
    },
    {
        id: 13,
        title: "Do/Make and Say/Tell",
        focus: "Do e make non sono intercambiabili: do riguarda attivita/compiti, make produzione o risultato. Say e tell distinguono contenuto e destinatario.",
        deepDive: [
            "Do: azioni generiche, routine o compiti (do homework, do the dishes).",
            "Make: creare/produrre/causare un risultato (make a cake, make a decision).",
            "Say introduce cio che viene detto; tell richiede spesso una persona (tell me the truth).",
            "Collocazioni fisse vanno imparate come blocchi lessicali."
        ],
        examples: [
            "I do my homework every day.",
            "She made a cake.",
            "He said he was tired.",
            "Tell me the truth."
        ],
        drills: [
            { question: "Scelta corretta:", options: ["make homework", "do homework", "say homework"], answer: "do homework" },
            { question: "Scelta corretta:", options: ["say me the truth", "tell me the truth", "make me the truth"], answer: "tell me the truth" }
        ]
    },
    {
        id: 14,
        title: "To be - Simple Past",
        focus: "Nel Simple Past, to be diventa was/were e serve per stati, identita, posizione e descrizioni riferite a un momento passato.",
        deepDive: [
            "Was: I/he/she/it. Were: you/we/they.",
            "Negativa: was not (wasn't), were not (weren't).",
            "Interrogativa: Was he...? Were they...?",
            "Con to be al passato non si usa did nelle domande/negative."
        ],
        examples: [
            "I was at home.",
            "They were late.",
            "Was she your teacher?",
            "We weren't ready."
        ],
        drills: [
            { question: "Completa: They ___ happy yesterday.", options: ["was", "were", "are"], answer: "were" },
            { question: "Frase corretta:", options: ["I were tired.", "I was tired.", "I am tired yesterday."], answer: "I was tired." }
        ]
    },
    {
        id: 15,
        title: "Simple Past",
        focus: "Il Simple Past indica azioni concluse in un tempo passato chiuso o concluso (yesterday, last week, in 2020).",
        deepDive: [
            "Affermativa: verbo al passato (regolare o irregolare).",
            "Regolari: +ed; irregolari da memorizzare (go -> went, see -> saw).",
            "Negativa/interrogativa con did/didn't + base form (Did you go?).",
            "Errore tipico: usare il passato anche dopo did (Did you went?)."
        ],
        examples: [
            "I watched a film last night.",
            "She went to Milan last week.",
            "Did you call him?",
            "We didn't finish the task."
        ],
        drills: [
            { question: "Forma corretta:", options: ["Did you went?", "Did you go?", "You did went?"], answer: "Did you go?" },
            { question: "Negativa corretta:", options: ["I didn't saw it.", "I didn't see it.", "I no saw it."], answer: "I didn't see it." }
        ]
    },
    {
        id: 16,
        title: "Relative Pronouns",
        focus: "I pronomi relativi uniscono due frasi e aggiungono informazioni su persone o cose evitando ripetizioni.",
        deepDive: [
            "Who per persone, which per cose, that spesso nelle relative defining.",
            "Whose esprime possesso (the man whose bike...).",
            "Nelle non-defining si usano virgole e non si usa that.",
            "Nelle defining il relativo puo talvolta essere omesso se oggetto (the book I bought)."
        ],
        examples: [
            "The girl who lives next door is kind.",
            "The book that you gave me is great.",
            "The car which I bought is electric.",
            "The man whose bike was stolen called the police."
        ],
        drills: [
            { question: "Scegli il relativo corretto: The woman ___ called is my aunt.", options: ["which", "who", "whose"], answer: "who" },
            { question: "Possesso corretto:", options: ["the man which car is red", "the man whose car is red", "the man who car is red"], answer: "the man whose car is red" }
        ]
    },
    {
        id: 17,
        title: "Future with Will/Shall",
        focus: "Will esprime decisioni spontanee, promesse e previsioni; shall oggi è piu limitato e compare soprattutto in offerte/proposte (specie con I/we).",
        deepDive: [
            "Decisione sul momento: I'll answer the phone.",
            "Promessa/offerta/richiesta: I'll help; Will you open the window?",
            "Previsione neutra o opinione sul futuro: It will rain tomorrow.",
            "Shall I...? / Shall we...? per offerte e proposte collaborative."
        ],
        examples: [
            "I'll help you.",
            "The train will leave at 8:30.",
            "Will you open the window, please?",
            "Shall we start?"
        ],
        drills: [
            { question: "Decisione istantanea:", options: ["I'm going to help you tomorrow.", "I'll help you now.", "I help you now."], answer: "I'll help you now." },
            { question: "Offerta corretta:", options: ["Will I carry that for you?", "Shall I carry that for you?", "Do I carry that for you?"], answer: "Shall I carry that for you?" }
        ]
    },
    {
        id: 18,
        title: "Present Continuous for Future Arrangements",
        focus: "Il Present Continuous puo indicare futuro quando il programma è gia organizzato (appuntamento, prenotazione, piano concordato).",
        deepDive: [
            "Serve un piano concreto, non una semplice idea vaga.",
            "Di solito appare con riferimento temporale: tonight, tomorrow, next week.",
            "Forma: to be + -ing (I'm meeting, we're leaving).",
            "Differenza utile: programma fissato (present continuous) vs intenzione (going to)."
        ],
        examples: [
            "I'm meeting Anna tonight.",
            "We are leaving tomorrow morning.",
            "He isn't coming to the party.",
            "Are you taking the exam in June?"
        ],
        drills: [
            { question: "Programma gia fissato:", options: ["I meet Tom maybe.", "I'm meeting Tom at 8.", "I will meeting Tom."], answer: "I'm meeting Tom at 8." },
            { question: "Interrogativa corretta:", options: ["Are you traveling next week?", "Do you traveling next week?", "You are traveling next week?"], answer: "Are you traveling next week?" }
        ]
    },
    {
        id: 19,
        title: "Be Going To + Infinitive",
        focus: "Be going to + base form indica intenzione gia presente oppure previsione fondata su evidenze visibili nel momento in cui parli.",
        deepDive: [
            "Intenzione: decisione presa prima del momento in cui parli.",
            "Previsione con prova concreta: Look at the clouds. It's going to rain.",
            "Struttura: am/is/are + going to + verbo base.",
            "Negativa e interrogativa seguono il verbo to be (Are you going to...?)."
        ],
        examples: [
            "She's going to buy a new phone.",
            "We're not going to stay long.",
            "Are they going to move?",
            "It's going to be a great day."
        ],
        drills: [
            { question: "Previsione da evidenza:", options: ["It will maybe rain.", "It's going to rain.", "It raining now."], answer: "It's going to rain." },
            { question: "Negativa corretta:", options: ["I not going to leave.", "I'm not going to leave.", "I don't going to leave."], answer: "I'm not going to leave." }
        ]
    },
    {
        id: 20,
        title: "Can",
        focus: "Can esprime abilita, possibilita e permesso informale; è un verbo modale e richiede sempre il verbo successivo in forma base.",
        deepDive: [
            "Struttura: can + base verb (can swim, can drive), senza to.",
            "Negativa: cannot/can't; interrogativa con inversione (Can you...?).",
            "Per abilita passata generale usa could.",
            "Per richieste cortesi si usa spesso could al posto di can."
        ],
        examples: [
            "I can swim.",
            "Can I open the window?",
            "She can't come today.",
            "When I was 6, I could ride a bike."
        ],
        drills: [
            { question: "Frase corretta:", options: ["She can to drive.", "She can drive.", "She cans drive."], answer: "She can drive." },
            { question: "Permesso informale:", options: ["Can I sit here?", "Do I can sit here?", "I can sit here?"], answer: "Can I sit here?" }
        ]
    },
    {
        id: 21,
        title: "Prepositions of Place",
        focus: "Le preposizioni di luogo descrivono relazioni spaziali: posizione in un'area, in un punto, su una superficie o sopra/sotto qualcosa.",
        deepDive: [
            "In = dentro o in area delimitata (in the room, in Rome).",
            "At = punto preciso (at the bus stop, at home).",
            "On = su superficie con contatto (on the table).",
            "Above/over = sopra; over puo implicare movimento o copertura."
        ],
        examples: [
            "I live in Rome.",
            "She is at the bus stop.",
            "The keys are on the table.",
            "The cat is under the chair."
        ],
        drills: [
            { question: "Completa: The picture is ___ the wall.", options: ["on", "in", "at"], answer: "on" },
            { question: "Completa: We are ___ home now.", options: ["at", "on", "under"], answer: "at" }
        ]
    },
    {
        id: 22,
        title: "Prepositions of Time",
        focus: "Le preposizioni di tempo principali sono at, on, in: la scelta dipende dal livello di precisione temporale.",
        deepDive: [
            "At per orari e punti temporali precisi (at 7, at noon, at night).",
            "On per giorni e date (on Monday, on 3rd April).",
            "In per mesi, anni, stagioni e periodi lunghi (in July, in 2026, in winter).",
            "Espressioni fisse possono fare eccezione (at the weekend in British English)."
        ],
        examples: [
            "We meet on Tuesday.",
            "The lesson starts at 9.",
            "I was born in 1990.",
            "They travel in summer."
        ],
        drills: [
            { question: "Completa: I wake up ___ 6:30.", options: ["on", "at", "in"], answer: "at" },
            { question: "Completa: My birthday is ___ May.", options: ["at", "in", "on"], answer: "in" }
        ]
    },
    {
        id: 23,
        title: "Modal Verbs",
        focus: "I modal verbs esprimono l'atteggiamento del parlante: possibilita, obbligo, permesso, capacita, consiglio o previsione.",
        deepDive: [
            "Sono ausiliari: formano domande e negative senza do/does/did.",
            "Di norma sono seguiti da verbo base (can go, must study); eccezione tipica: ought to.",
            "Non prendono -s alla terza persona (he can, non he cans).",
            "Il valore cambia per contesto: must (obbligo), may (permesso/possibilita), should/ought to (consiglio)."
        ],
        examples: [
            "You must wear a helmet.",
            "May I come in?",
            "We ought to leave early.",
            "You shouldn't smoke here."
        ],
        drills: [
            { question: "Forma corretta:", options: ["You must to go.", "You must go.", "You must going."], answer: "You must go." },
            { question: "Eccezione con to:", options: ["can to", "must to", "ought to"], answer: "ought to" }
        ]
    },
    {
        id: 24,
        title: "Question Tags",
        focus: "Le question tags sono mini-domande in coda usate per cercare conferma, coinvolgere l'interlocutore o verificare un'informazione.",
        deepDive: [
            "Regola base: frase affermativa -> tag negativa; frase negativa -> tag affermativa.",
            "La tag usa lo stesso ausiliare/tempo della frase principale (isn't she? didn't they?).",
            "Se manca un ausiliare lessicale, usa do/does/did in base al tempo.",
            "Intonazione discendente = quasi certezza; intonazione ascendente = vera domanda."
        ],
        examples: [
            "You are tired, aren't you?",
            "She doesn't like coffee, does she?",
            "They worked hard, didn't they?",
            "He can swim, can't he?"
        ],
        drills: [
            { question: "Tag corretta: You like pizza, ___?", options: ["don't you", "do you", "aren't you"], answer: "don't you" },
            { question: "Tag corretta: She isn't here, ___?", options: ["isn't she", "is she", "does she"], answer: "is she" }
        ]
    }
];

const grammarLessonTitlesIt = {
    1: "Pronomi personali soggetto",
    2: "Aggettivi e pronomi possessivi",
    3: "Articolo determinativo THE",
    4: "Pronomi interrogativi",
    5: "Plurale dei sostantivi",
    6: "Dimostrativi",
    7: "To be - Simple Present",
    8: "There is / There are",
    9: "Premessa sui tempi verbali",
    10: "Simple Present",
    11: "To like (+ -ing / + to infinitive)",
    12: "Present Continuous (uso base)",
    13: "Do/Make e Say/Tell",
    14: "To be - Simple Past",
    15: "Simple Past",
    16: "Pronomi relativi",
    17: "Futuro con will/shall",
    18: "Present Continuous con valore futuro",
    19: "Be going to + infinito",
    20: "Can",
    21: "Preposizioni di luogo",
    22: "Preposizioni di tempo",
    23: "Modal verbs",
    24: "Question tags"
};

let currentVocabCategory = 0;
let currentVocabDifficulty = "medium";
let currentVocabRound = 0;
let currentGrammarLesson = 0;
const conversationState = {
    scenarioKey: "welcome",
    difficulty: "medium",
    flowStage: "opening",
    lastWaiterIntent: "unknown",
    loading: false,
    liveActive: false,
    liveBusy: false,
    listening: false,
    liveHistory: [],
    liveLog: [],
    coachTip: "",
    customerContextEn: "",
    recognitionSupported: false,
    voiceGuest: null,
    speechToken: 0,
    speechDelayTimerId: null
};
const grammarPath = {
    mode: "ordered",
    startDate: getTodayKey(),
    completedLessonIds: new Set()
};

const lessonTokenPools = {
    1: ["I", "you", "he", "she", "it", "we", "they"],
    2: ["my", "your", "his", "her", "our", "their", "mine", "yours", "hers", "ours", "theirs"],
    3: ["the", "a", "an"],
    4: ["who", "what", "which", "whose", "where", "when", "how"],
    5: ["books", "boxes", "babies", "children", "men", "women"],
    6: ["this", "that", "these", "those"],
    7: ["am", "is", "are", "isn't", "aren't"],
    8: ["There is", "There are", "Is there", "Are there"],
    9: ["do", "are doing", "have read", "read"],
    10: ["do", "does", "don't", "doesn't", "works"],
    11: ["like", "likes", "like dancing", "like to dance"],
    12: ["am working", "are studying", "is sleeping", "isn't listening"],
    13: ["do", "make", "say", "tell"],
    14: ["was", "were", "wasn't", "weren't"],
    15: ["did", "didn't", "went", "saw"],
    16: ["who", "which", "that", "whose"],
    17: ["will", "shall", "won't"],
    18: ["am meeting", "are leaving", "is coming"],
    19: ["going to", "am going to", "is going to", "are going to"],
    20: ["can", "can't", "could"],
    21: ["in", "at", "on", "under", "over", "above"],
    22: ["on", "at", "in"],
    23: ["must", "may", "can", "ought to", "will", "shall"],
    24: ["didn't you", "isn't she", "does she", "can't he"]
};
const ambientAudio = {
    initialized: false,
    audioEl: null,
    context: null,
    sourceNode: null,
    volumeGain: AMBIENT_VOLUME_DEFAULT,
    analyser: null,
    analyserData: null
};

const defaultTheme = {
    a: "#6a5dff",
    b: "#00c2ff",
    c: "#ff4f95",
    blob: "#9a6bff"
};

const cosmosVisual = {
    canvas: null,
    ctx: null,
    stars: [],
    phase: Math.random() * Math.PI * 2,
    audioEnergy: 0,
    rafId: null,
    lastTime: performance.now(),
    lastGradientUpdate: 0,
    running: true
};
const practiceTracker = {
    intervalId: null,
    lastTickMs: Date.now()
};
let statusMessageClearTimeoutId = null;

function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
}

function setAppStatusMessage(message, clearAfterMs = 30000) {
    const status = document.getElementById("status-message");
    if (!status) {
        return;
    }
    status.textContent = String(message || "");
    if (statusMessageClearTimeoutId !== null) {
        clearTimeout(statusMessageClearTimeoutId);
        statusMessageClearTimeoutId = null;
    }
    if (status.textContent && Number.isFinite(clearAfterMs) && clearAfterMs > 0) {
        statusMessageClearTimeoutId = window.setTimeout(() => {
            status.textContent = "";
            statusMessageClearTimeoutId = null;
        }, clearAfterMs);
    }
}

function loadDailyPracticeStore() {
    const raw = localStorage.getItem(DAILY_PRACTICE_STORAGE_KEY);
    if (!raw) {
        return {};
    }
    try {
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        return {};
    }
}

function saveDailyPracticeStore(store) {
    localStorage.setItem(DAILY_PRACTICE_STORAGE_KEY, JSON.stringify(store));
}

function getTodayPracticeSeconds() {
    const store = loadDailyPracticeStore();
    const today = getTodayKey();
    const value = Number(store[today]);
    return Number.isFinite(value) && value >= 0 ? value : 0;
}

function addTodayPracticeSeconds(deltaSeconds) {
    if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
        return;
    }
    const store = loadDailyPracticeStore();
    const today = getTodayKey();
    const previous = Number(store[today]);
    const current = Number.isFinite(previous) && previous >= 0 ? previous : 0;
    store[today] = current + deltaSeconds;
    saveDailyPracticeStore(store);
}

function loadAnswerStatsStore() {
    const raw = localStorage.getItem(ANSWER_STATS_STORAGE_KEY);
    if (!raw) {
        return {};
    }
    try {
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        return {};
    }
}

function saveAnswerStatsStore(store) {
    localStorage.setItem(ANSWER_STATS_STORAGE_KEY, JSON.stringify(store));
}

function getSafeAnswerTotals(source) {
    if (!source || typeof source !== "object") {
        return { correct: 0, total: 0 };
    }
    const sourceCorrect = Number(source.correct);
    const sourceTotal = Number(source.total);
    return {
        correct: Number.isFinite(sourceCorrect) && sourceCorrect > 0 ? sourceCorrect : 0,
        total: Number.isFinite(sourceTotal) && sourceTotal > 0 ? sourceTotal : 0
    };
}

function getAnswerCategory(category) {
    return ANSWER_STAT_CATEGORIES.has(category) ? category : null;
}

function recordAnswerStats(correctCount, totalCount, category = null) {
    const safeCorrect = Number.isFinite(correctCount) ? Math.max(0, Math.floor(correctCount)) : 0;
    const safeTotal = Number.isFinite(totalCount) ? Math.max(0, Math.floor(totalCount)) : 0;
    if (safeTotal <= 0) {
        return;
    }
    const safeCategory = getAnswerCategory(category);
    const store = loadAnswerStatsStore();
    const today = getTodayKey();
    const todayData = store[today] && typeof store[today] === "object" ? store[today] : { correct: 0, total: 0, categories: {} };
    const categories = todayData.categories && typeof todayData.categories === "object" ? todayData.categories : {};
    const prevCorrect = Number(todayData.correct);
    const prevTotal = Number(todayData.total);
    const nextDayData = {
        correct: (Number.isFinite(prevCorrect) ? prevCorrect : 0) + safeCorrect,
        total: (Number.isFinite(prevTotal) ? prevTotal : 0) + safeTotal,
        categories: { ...categories }
    };
    if (safeCategory) {
        const prevCategoryTotals = getSafeAnswerTotals(categories[safeCategory]);
        nextDayData.categories[safeCategory] = {
            correct: prevCategoryTotals.correct + safeCorrect,
            total: prevCategoryTotals.total + safeTotal
        };
    }
    store[today] = nextDayData;
    saveAnswerStatsStore(store);
}

function getDayKeyDaysAgo(daysAgo) {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - daysAgo);
    return date.toISOString().slice(0, 10);
}

function hasAnyActivityOnDay(progress, dayKey) {
    const dayData = progress?.daily?.[dayKey];
    if (!dayData || typeof dayData !== "object") {
        return false;
    }
    return ["conversation", "vocabulary", "grammar"].some((key) => Boolean(dayData[key]));
}

function getActivityStreakDays(progress) {
    let streak = 0;
    for (let i = 0; i < 3650; i += 1) {
        const key = getDayKeyDaysAgo(i);
        if (!hasAnyActivityOnDay(progress, key)) {
            break;
        }
        streak += 1;
    }
    return streak;
}

function getBestActivityStreakDays(progress) {
    const daily = progress?.daily && typeof progress.daily === "object" ? progress.daily : {};
    const activeKeys = Object.keys(daily)
        .filter((dayKey) => hasAnyActivityOnDay(progress, dayKey))
        .sort();
    if (activeKeys.length === 0) {
        return 0;
    }
    let best = 1;
    let run = 1;
    for (let i = 1; i < activeKeys.length; i += 1) {
        const prev = new Date(`${activeKeys[i - 1]}T00:00:00Z`);
        const curr = new Date(`${activeKeys[i]}T00:00:00Z`);
        const daysDiff = Math.round((curr.getTime() - prev.getTime()) / 86400000);
        if (daysDiff === 1) {
            run += 1;
            if (run > best) {
                best = run;
            }
        } else {
            run = 1;
        }
    }
    return best;
}

function getActiveDaysLast7(progress) {
    let activeDays = 0;
    for (let i = 0; i < 7; i += 1) {
        const key = getDayKeyDaysAgo(i);
        if (hasAnyActivityOnDay(progress, key)) {
            activeDays += 1;
        }
    }
    return activeDays;
}

function getAnswerAccuracyLast7(category = null) {
    const safeCategory = getAnswerCategory(category);
    const store = loadAnswerStatsStore();
    let correct = 0;
    let total = 0;
    for (let i = 0; i < 7; i += 1) {
        const key = getDayKeyDaysAgo(i);
        const day = store[key] && typeof store[key] === "object" ? store[key] : null;
        if (!day) {
            continue;
        }
        const daySource = safeCategory ? day.categories?.[safeCategory] : day;
        const dayTotals = getSafeAnswerTotals(daySource);
        correct += dayTotals.correct;
        total += dayTotals.total;
    }
    if (total <= 0) {
        return 0;
    }
    return Math.round((correct / total) * 100);
}

function getLearningKpis(progress) {
    const store = loadDailyPracticeStore();
    const secondsValues = Object.values(store)
        .map((value) => Number(value))
        .filter((value) => Number.isFinite(value) && value > 0);
    const totalSeconds = secondsValues.reduce((sum, value) => sum + value, 0);
    const totalMinutes = Math.floor(totalSeconds / 60);

    const streakDays = getActivityStreakDays(progress);
    const bestStreak = getBestActivityStreakDays(progress);
    const activeDays7 = getActiveDaysLast7(progress);
    const accuracy = getAnswerAccuracyLast7();
    const vocabularyAccuracy = getAnswerAccuracyLast7("vocabulary");
    const grammarAccuracy = getAnswerAccuracyLast7("grammar");
    const completedActivities = Object.values(progress?.daily || {}).reduce((sum, dayData) => {
        if (!dayData || typeof dayData !== "object") {
            return sum;
        }
        const dailyCount = ["conversation", "vocabulary", "grammar"].reduce(
            (dailySum, key) => dailySum + (dayData[key] ? 1 : 0),
            0
        );
        return sum + dailyCount;
    }, 0);
    const kissesFromMinutes = Math.floor(totalSeconds / (15 * 60)) * 20;
    const kissesFromExercises = completedActivities * 15;
    const kissesCarry = Number(localStorage.getItem(KISSES_CARRY_STORAGE_KEY) || "0");
    const safeKissesCarry = Number.isFinite(kissesCarry) && kissesCarry > 0 ? kissesCarry : 0;
    const kisses = safeKissesCarry + kissesFromMinutes + kissesFromExercises;

    return {
        totalMinutes,
        kisses,
        completedActivities,
        streakDays,
        bestStreak,
        activeDays7,
        accuracy,
        vocabularyAccuracy,
        grammarAccuracy
    };
}

function updateDailyPracticeRing() {
    const ring = document.getElementById("daily-practice-ring");
    const timeEl = document.getElementById("daily-practice-time");
    if (!ring || !timeEl) {
        return;
    }
    const seconds = getTodayPracticeSeconds();
    const minutes = Math.floor(seconds / 60);
    const progress = Math.min(1, seconds / (DAILY_PRACTICE_TARGET_MINUTES * 60));
    const degrees = Math.round(progress * 360);
    ring.style.setProperty("--progress", `${degrees}deg`);
    timeEl.textContent = `${minutes}m`;
}

function startDailyPracticeTracker() {
    practiceTracker.lastTickMs = Date.now();
    if (practiceTracker.intervalId) {
        clearInterval(practiceTracker.intervalId);
    }
    practiceTracker.intervalId = window.setInterval(() => {
        const now = Date.now();
        const elapsedSeconds = Math.max(0, (now - practiceTracker.lastTickMs) / 1000);
        practiceTracker.lastTickMs = now;
        if (document.visibilityState !== "visible") {
            return;
        }
        addTodayPracticeSeconds(elapsedSeconds);
        updateDailyPracticeRing();
    }, 15000);
}

function normalizeGrammarLessons(payload) {
    const source = Array.isArray(payload) ? payload : payload?.lessons;
    if (!Array.isArray(source) || source.length === 0) {
        return null;
    }
    const normalized = source
        .map((lesson, index) => {
            const id = Number.isInteger(lesson?.id) ? lesson.id : index + 1;
            const title = typeof lesson?.title === "string" ? lesson.title.trim() : "";
            const focus = typeof lesson?.focus === "string" ? lesson.focus.trim() : "";
            const deepDive = Array.isArray(lesson?.deepDive)
                ? lesson.deepDive.filter((item) => typeof item === "string" && item.trim().length > 0)
                : [];
            const examples = Array.isArray(lesson?.examples)
                ? lesson.examples.filter((item) => typeof item === "string" && item.trim().length > 0)
                : [];
            const drills = Array.isArray(lesson?.drills)
                ? lesson.drills
                    .map((drill) => {
                        const question = typeof drill?.question === "string" ? drill.question.trim() : "";
                        const options = Array.isArray(drill?.options)
                            ? drill.options.filter((option) => typeof option === "string" && option.trim().length > 0)
                            : [];
                        const answer = typeof drill?.answer === "string" ? drill.answer.trim() : "";
                        if (!question || options.length < 2 || !answer) {
                            return null;
                        }
                        return { question, options, answer };
                    })
                    .filter(Boolean)
                : [];
            if (!title || !focus || drills.length === 0) {
                return null;
            }
            return { id, title, focus, deepDive, examples, drills };
        })
        .filter(Boolean);
    return normalized.length > 0 ? normalized : null;
}

function normalizeDrillsOnlyChapters(payload) {
    const source = Array.isArray(payload) ? payload : payload?.chapters;
    if (!Array.isArray(source) || source.length === 0) {
        return null;
    }
    const normalized = source
        .map((chapter, index) => {
            const id = Number.isInteger(chapter?.id) ? chapter.id : index + 1;
            const title = typeof chapter?.title === "string" ? chapter.title.trim() : "";
            const drills = Array.isArray(chapter?.drills)
                ? chapter.drills
                    .map((drill) => {
                        const question = typeof drill?.question === "string" ? drill.question.trim() : "";
                        const options = Array.isArray(drill?.options)
                            ? drill.options.filter((option) => typeof option === "string" && option.trim().length > 0)
                            : [];
                        const answer = typeof drill?.answer === "string" ? drill.answer.trim() : "";
                        if (!question || options.length < 2 || !answer) {
                            return null;
                        }
                        return { question, options, answer };
                    })
                    .filter(Boolean)
                : [];
            if (drills.length === 0) {
                return null;
            }
            return { id, title, drills };
        })
        .filter(Boolean);
    return normalized.length > 0 ? normalized : null;
}

function mergeDrillsIntoLessons(drillsChapters, baseLessons) {
    const byId = new Map();
    const byTitle = new Map();
    drillsChapters.forEach((chapter) => {
        byId.set(chapter.id, chapter);
        if (chapter.title) {
            byTitle.set(chapter.title.toLowerCase(), chapter);
        }
    });

    return baseLessons.map((lesson) => {
        const matchById = byId.get(lesson.id);
        const matchByTitle = byTitle.get(String(lesson.title || "").toLowerCase());
        const chapter = matchById || matchByTitle;
        if (!chapter) {
            return lesson;
        }
        return {
            ...lesson,
            drills: chapter.drills
        };
    });
}

async function loadGrammarLessonsFromJson() {
    for (const url of GRAMMAR_LESSON_CANDIDATE_URLS) {
        try {
            const response = await fetch(url, { cache: "no-cache" });
            if (!response.ok) {
                continue;
            }
            const data = await response.json();
            const fullLessons = normalizeGrammarLessons(data);
            if (fullLessons) {
                grammarLessons = fullLessons;
                return true;
            }

            const drillsOnly = normalizeDrillsOnlyChapters(data);
            if (drillsOnly) {
                grammarLessons = mergeDrillsIntoLessons(drillsOnly, grammarLessons);
                return true;
            }
        } catch {
            // Continue with next candidate source.
        }
    }
    return false;
}

function loadProgress() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return { points: 0, daily: {}, badges: [] };
    }
    try {
        return JSON.parse(raw);
    } catch {
        return { points: 0, daily: {}, badges: [] };
    }
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getDailyState(progress) {
    const today = getTodayKey();
    if (!progress.daily[today]) {
        progress.daily[today] = {
            conversation: false,
            vocabulary: false,
            grammar: false
        };
    }
    if (typeof progress.daily[today].grammar !== "boolean") {
        progress.daily[today].grammar = Boolean(progress.daily[today].music);
    }
    return progress.daily[today];
}

function unlockBadges(progress) {
    badges.forEach((badge) => {
        if (progress.points >= badge.threshold && !progress.badges.includes(badge.name)) {
            progress.badges.push(badge.name);
        }
    });
}

function setStatFillByValue(statValueElId, ratio) {
    const valueEl = document.getElementById(statValueElId);
    const card = valueEl?.closest(".stat");
    if (!card) {
        return;
    }
    const safeRatio = Math.min(1, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
    card.style.setProperty("--fill", `${(safeRatio * 100).toFixed(1)}%`);
}

function setKpiValue(elId, value, singularUnit, pluralUnit) {
    const el = document.getElementById(elId);
    if (!el) {
        return;
    }
    const numeric = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
    const numberEl = el.querySelector(".kpi-number");
    const unitEl = el.querySelector(".kpi-unit");
    const unit = numeric === 1 ? singularUnit : pluralUnit;
    if (numberEl) {
        numberEl.textContent = String(numeric);
    } else {
        el.textContent = String(numeric);
    }
    if (unitEl) {
        unitEl.textContent = unit;
    } else if (!numberEl) {
        el.textContent = `${numeric} ${unit}`;
    }
}

function setKpiText(elId, text) {
    const el = document.getElementById(elId);
    if (!el) {
        return;
    }
    const badgeNameEl = el.querySelector(".kpi-badge-name");
    if (badgeNameEl) {
        badgeNameEl.textContent = text;
    } else {
        el.textContent = text;
    }
}

function updateUI(progress) {
    const dailyState = getDailyState(progress);
    const myspacePoints = document.getElementById("myspace-points");
    if (myspacePoints) {
        myspacePoints.textContent = String(progress.points);
    }
    updateDailyPracticeRing();
    
    const nextBadge = badges.find((badge) => progress.points < badge.threshold);
    const nextBadgeName = nextBadge ? nextBadge.name : "C2";
    const nextBadgeEl = document.getElementById("myspace-next-badge");
    if (nextBadgeEl) {
        nextBadgeEl.textContent = nextBadgeName;
    }
    
    const note = document.getElementById("myspace-note");
    const dailyDone = ["conversation", "vocabulary", "grammar"].filter((key) => Boolean(dailyState[key])).length;
    if (dailyDone === 3) {
        note.textContent = "Giornata completata. Ottimo lavoro.";
    } else {
        note.textContent = `Mancano ${3 - dailyDone} attività per chiudere la giornata.`;
    }

    const pointsProgress = nextBadge ? progress.points / nextBadge.threshold : 1;
    const previousThreshold = badges
        .filter((badge) => progress.points >= badge.threshold)
        .reduce((max, badge) => Math.max(max, badge.threshold), 0);
    const targetThreshold = nextBadge ? nextBadge.threshold : Math.max(1, previousThreshold);
    const segmentSize = Math.max(1, targetThreshold - previousThreshold);
    const inSegment = Math.min(segmentSize, Math.max(0, progress.points - previousThreshold));
    const nextBadgeProgress = nextBadge ? inSegment / segmentSize : 1;
    const kpis = getLearningKpis(progress);

    setStatFillByValue("myspace-points", pointsProgress);
    setStatFillByValue("myspace-next-badge", nextBadgeProgress);
    setStatFillByValue("myspace-accuracy", kpis.accuracy / 100);
    setStatFillByValue("myspace-accuracy-vocab", kpis.vocabularyAccuracy / 100);
    setStatFillByValue("myspace-accuracy-grammar", kpis.grammarAccuracy / 100);
    setStatFillByValue("myspace-active-days", kpis.activeDays7 / 7);
    setStatFillByValue("myspace-best-streak", Math.min(1, kpis.bestStreak / 30));

    const accuracyEl = document.getElementById("myspace-accuracy");
    const vocabAccuracyEl = document.getElementById("myspace-accuracy-vocab");
    const grammarAccuracyEl = document.getElementById("myspace-accuracy-grammar");
    const activeDaysEl = document.getElementById("myspace-active-days");
    const bestStreakEl = document.getElementById("myspace-best-streak");
    if (accuracyEl) {
        accuracyEl.textContent = `${kpis.accuracy}%`;
    }
    if (vocabAccuracyEl) {
        vocabAccuracyEl.textContent = `${kpis.vocabularyAccuracy}%`;
    }
    if (grammarAccuracyEl) {
        grammarAccuracyEl.textContent = `${kpis.grammarAccuracy}%`;
    }
    if (activeDaysEl) {
        activeDaysEl.textContent = `${kpis.activeDays7}/7`;
    }
    if (bestStreakEl) {
        bestStreakEl.textContent = String(kpis.bestStreak);
    }

    const totalMinutesEl = document.getElementById("myspace-total-minutes");
    const totalActivitiesEl = document.getElementById("myspace-total-activities");
    const kissesEl = document.getElementById("myspace-kisses");
    const currentBadgeEl = document.getElementById("myspace-current-badge");
    const currentBadgeName = progress.badges.length > 0 ? progress.badges[progress.badges.length - 1] : "A0";
    if (totalMinutesEl) {
        setKpiValue("myspace-total-minutes", kpis.totalMinutes, "minute", "minutes");
    }
    if (totalActivitiesEl) {
        setKpiValue("myspace-total-activities", kpis.completedActivities, "activity", "activities");
    }
    if (kissesEl) {
        setKpiValue("myspace-kisses", kpis.kisses, "kiss", "kisses");
    }
    if (currentBadgeEl) {
        setKpiText("myspace-current-badge", currentBadgeName);
    }
}

function addPoints(activity) {
    const progress = loadProgress();
    const dailyState = getDailyState(progress);
    
    if (dailyState[activity]) {
        setAppStatusMessage("Attività già completata oggi. Ottimo ritmo.");
        updateUI(progress);
        return;
    }
    
    dailyState[activity] = true;
    progress.points += DAILY_POINTS[activity];
    unlockBadges(progress);
    saveProgress(progress);
    setAppStatusMessage(`+${DAILY_POINTS[activity]} punti per ${activity}.`);
    updateUI(progress);
}

function addCorrectAnswerBonus(activity, correctCount) {
    const perCorrect = Number(CORRECT_ANSWER_BONUS[activity]);
    const safeCorrect = Number.isFinite(correctCount) ? Math.max(0, Math.floor(correctCount)) : 0;
    if (!Number.isFinite(perCorrect) || perCorrect <= 0 || safeCorrect <= 0) {
        return;
    }
    const bonus = perCorrect * safeCorrect;
    const progress = loadProgress();
    progress.points += bonus;
    unlockBadges(progress);
    saveProgress(progress);
    setAppStatusMessage(`+${bonus} punti bonus (${safeCorrect} corrette in ${activity}).`);
    updateUI(progress);
}

function resetAllStatistics() {
    const confirmed = window.confirm("Vuoi davvero azzerare tutte le statistiche dell'app? Questa azione non si può annullare.");
    if (!confirmed) {
        return;
    }
    const emptyProgress = { points: 0, daily: {}, badges: [] };
    const currentProgress = loadProgress();
    const currentKpis = getLearningKpis(currentProgress);
    localStorage.setItem(KISSES_CARRY_STORAGE_KEY, String(Math.max(0, Math.floor(currentKpis.kisses || 0))));

    saveProgress(emptyProgress);
    localStorage.removeItem(DAILY_PRACTICE_STORAGE_KEY);
    localStorage.removeItem(GRAMMAR_PATH_STORAGE_KEY);
    localStorage.removeItem(ANSWER_STATS_STORAGE_KEY);

    grammarPath.mode = "ordered";
    grammarPath.startDate = getTodayKey();
    grammarPath.completedLessonIds = new Set();

    currentGrammarLesson = getOrderedUnlockedIndex();
    updateUI(emptyProgress);
    updateGrammarModeButtons();
    populateGrammarChapterMenu();
    renderGrammarPathNote();
    renderGrammarLesson();
    updateDailyPracticeRing();

    setAppStatusMessage("Statistiche azzerate.");
}

function showSection(targetId) {
    document.querySelectorAll(".activity").forEach((section) => {
        section.classList.add("hidden");
    });
    const target = document.getElementById(targetId);
    target.classList.remove("hidden");
}

function setActiveNavButton(targetId) {
    document.querySelectorAll(".bottom-nav button[data-target]").forEach((button) => {
        const isActive = button.dataset.target === targetId;
        button.classList.toggle("is-active", isActive);
    });
    const mySpaceButton = document.querySelector(".top-myspace-btn");
    if (mySpaceButton) {
        mySpaceButton.classList.toggle("is-active", targetId === "myspace-section");
    }
    moveNavGlass(targetId);
}

function moveNavGlass(targetId) {
    const navMain = document.querySelector(".bottom-nav-main");
    const glass = document.querySelector(".nav-active-glass");
    const activeButton = navMain?.querySelector(`button[data-target="${targetId}"]`);
    if (!navMain || !glass) {
        return;
    }
    
    if (!activeButton) {
        const navRect = navMain.getBoundingClientRect();
        const circleSize = 24;
        const x = (navRect.width - circleSize) / 2;
        glass.classList.add("is-idle");
        glass.style.left = "0px";
        glass.style.width = `${circleSize}px`;
        glass.style.transform = `translateX(${x}px)`;
        return;
    }
    
    const navRect = navMain.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    const x = buttonRect.left - navRect.left;
    glass.classList.remove("is-idle");
    glass.style.left = "0px";
    glass.style.width = `${buttonRect.width}px`;
    glass.style.transform = `translateX(${x}px)`;
}

function getActiveConversationScenario() {
    return conversationScenarios[conversationState.scenarioKey] || conversationScenarios.welcome;
}

function renderConversationLessonTitle() {
    const lessonTitleEl = document.getElementById("conversation-lesson-title");
    const select = document.getElementById("scenario");
    const scenario = getActiveConversationScenario();
    if (!lessonTitleEl) {
        return;
    }
    lessonTitleEl.innerHTML = "";
    const meta = document.createElement("span");
    meta.className = "grammar-lesson-meta-inline";
    const total = select instanceof HTMLSelectElement ? select.options.length : 3;
    const current = select instanceof HTMLSelectElement ? select.selectedIndex + 1 : 1;
    meta.textContent = `${Math.max(1, current)}/${Math.max(1, total)}. `;
    const title = document.createElement("span");
    title.className = "grammar-lesson-name-inline";
    title.textContent = String(scenario.titleEn || "Conversation").toUpperCase();
    lessonTitleEl.append(meta, title);
}

function resetConversationLiveState() {
    conversationState.liveActive = false;
    conversationState.liveBusy = false;
    conversationState.listening = false;
    conversationState.flowStage = "opening";
    conversationState.lastWaiterIntent = "unknown";
    conversationState.liveHistory = [];
    conversationState.liveLog = [];
    conversationState.coachTip = "";
    conversationState.customerContextEn = "";
}

function normalizeConversationDifficulty(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "easy" || normalized === "medium" || normalized === "hard") {
        return normalized;
    }
    return "medium";
}

function getConversationDifficultyLabel() {
    const difficulty = normalizeConversationDifficulty(conversationState.difficulty);
    if (difficulty === "easy") {
        return "Easy";
    }
    if (difficulty === "hard") {
        return "Hard";
    }
    return "Medium";
}

function parseLiveAssistantOutput(rawText, difficulty) {
    const safeDifficulty = normalizeConversationDifficulty(difficulty);
    const text = String(rawText || "").trim();
    const result = {
        spokenEn: text,
        customerIt: "",
        tipEn: "",
        tipIt: ""
    };
    if (!text || safeDifficulty === "hard") {
        return result;
    }
    const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    lines.forEach((line) => {
        const match = line.match(/^([A-Z_]+)\s*:\s*(.+)$/i);
        if (!match) {
            return;
        }
        const key = match[1].toUpperCase();
        const value = String(match[2] || "").trim();
        if (!value) {
            return;
        }
        if (key === "CUSTOMER_EN") {
            result.spokenEn = value;
        } else if (key === "CUSTOMER_IT") {
            result.customerIt = value;
        } else if (key === "MATTEO_TIP_EN") {
            result.tipEn = value;
        } else if (key === "MATTEO_TIP_IT") {
            result.tipIt = value;
        }
    });
    if (!result.spokenEn) {
        result.spokenEn = text;
    }
    if (safeDifficulty === "easy" && !result.tipIt && result.tipEn) {
        result.tipIt = result.tipEn;
    }
    return result;
}

function normalizeConversationLineForCompare(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getRecentAssistantLines(messages, maxItems = 4) {
    const lines = [];
    for (let index = (messages || []).length - 1; index >= 0; index -= 1) {
        const msg = messages[index];
        if (msg?.role !== "assistant" || typeof msg?.content !== "string" || !msg.content.trim()) {
            continue;
        }
        lines.push(msg.content.trim());
        if (lines.length >= maxItems) {
            break;
        }
    }
    return lines;
}

function isRepeatedCustomerReply(messages, candidateText) {
    const candidate = normalizeConversationLineForCompare(candidateText);
    if (!candidate) {
        return false;
    }
    const recentAssistantNormalized = getRecentAssistantLines(messages, 4)
        .map((line) => normalizeConversationLineForCompare(line))
        .filter(Boolean);
    return recentAssistantNormalized.includes(candidate);
}

function buildNoRepeatInstruction(messages) {
    const lastWaiterLine = [...(messages || [])]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());
    const waiterText = String(lastWaiterLine?.content || "").trim();
    const recentAssistantLines = getRecentAssistantLines(messages, 2);
    return [
        "Continuation correction:",
        "Do not repeat your previous customer sentence.",
        "Answer as the customer and move the conversation one step forward.",
        "React directly to Matteo's latest line with new information, preference, or question.",
        recentAssistantLines.length > 0
            ? `Avoid reusing these customer lines: ${recentAssistantLines.map((line) => `"${line}"`).join(" | ")}.`
            : "",
        waiterText ? `Matteo latest line: "${waiterText}"` : "",
        "Keep it natural spoken English, max 2 short sentences."
    ]
        .filter(Boolean)
        .join(" ");
}

function isTooGenericCustomerReply(text) {
    const line = normalizeConversationLineForCompare(text);
    if (!line) {
        return true;
    }
    const genericReplies = new Set([
        "thanks",
        "thank you",
        "ok",
        "okay",
        "yes",
        "no",
        "sure",
        "alright"
    ]);
    return genericReplies.has(line);
}

function isLikelyResetLine(text) {
    const line = normalizeConversationLineForCompare(text);
    if (!line) {
        return false;
    }
    const resetPatterns = [
        "do you have a table available for two",
        "a table for two would be great",
        "thank you what do you recommend for us today",
        "we have a reservation for two"
    ];
    return resetPatterns.some((pattern) => line.includes(pattern));
}

function hasAnyKeyword(text, keywords) {
    const line = normalizeConversationLineForCompare(text);
    return keywords.some((keyword) => line.includes(keyword));
}

function detectWaiterIntent(text) {
    const line = normalizeConversationLineForCompare(text);
    if (!line) {
        return "unknown";
    }
    if (hasAnyKeyword(line, ["reservation", "book", "booking", "name"])) {
        return "reservation";
    }
    if (hasAnyKeyword(line, ["table number", "number of the table"])) {
        return "table_number";
    }
    if (hasAnyKeyword(line, ["table", "seat", "follow me"])) {
        return "seating";
    }
    if (hasAnyKeyword(line, ["ready to order", "order"])) {
        return "order_start";
    }
    if (hasAnyKeyword(line, ["still", "sparkling", "water", "drink"])) {
        return "drinks";
    }
    if (hasAnyKeyword(line, ["fish", "meat", "vegetarian"])) {
        return "food_preference";
    }
    if (hasAnyKeyword(line, ["recommend", "local dish", "special"])) {
        return "recommendation";
    }
    if (hasAnyKeyword(line, ["dessert", "anything else"])) {
        return "dessert";
    }
    if (hasAnyKeyword(line, ["bill", "check", "pay", "receipt"])) {
        return "bill";
    }
    if (line.includes("?")) {
        return "question_generic";
    }
    return "unknown";
}

function getFlowStageFromIntent(intent, previousStage) {
    const stageByIntent = {
        reservation: "reservation_check",
        table_number: "seating",
        seating: "seating",
        order_start: "ordering",
        drinks: "drinks",
        food_preference: "ordering",
        recommendation: "ordering",
        dessert: "dessert",
        bill: "payment"
    };
    return stageByIntent[intent] || previousStage || "opening";
}

function getIntentReplyKeywords(intent) {
    if (intent === "reservation") {
        return ["reservation", "name", "rossi", "book"];
    }
    if (intent === "table_number" || intent === "seating") {
        return ["table", "seat", "follow", "sure", "thanks"];
    }
    if (intent === "order_start") {
        return ["ready", "order", "i will have", "we will have", "starter", "main"];
    }
    if (intent === "drinks") {
        return ["still", "sparkling", "water", "juice", "wine", "drink"];
    }
    if (intent === "food_preference") {
        return ["fish", "meat", "vegetarian", "prefer", "allerg"];
    }
    if (intent === "recommendation") {
        return ["recommend", "local", "dish", "prefer", "vegetarian"];
    }
    if (intent === "dessert") {
        return ["dessert", "no", "yes", "cake", "ice cream"];
    }
    if (intent === "bill") {
        return ["bill", "check", "receipt", "card", "cash"];
    }
    return [];
}

function getIntentInstruction(intent) {
    if (intent === "reservation") {
        return "Answer with reservation details (name or booking status).";
    }
    if (intent === "table_number" || intent === "seating") {
        return "Acknowledge seating/table info and move to next practical step.";
    }
    if (intent === "order_start") {
        return "Answer whether you are ready and provide one concrete order item.";
    }
    if (intent === "drinks") {
        return "Choose a specific drink option.";
    }
    if (intent === "food_preference") {
        return "State a clear food preference or dietary constraint.";
    }
    if (intent === "recommendation") {
        return "Ask or confirm a concrete dish recommendation.";
    }
    if (intent === "dessert") {
        return "Accept or decline dessert clearly.";
    }
    if (intent === "bill") {
        return "Ask for or confirm payment/check details.";
    }
    return "Reply concretely to Matteo's latest line.";
}

function updateConversationFlowFromWaiterLine(waiterText) {
    const intent = detectWaiterIntent(waiterText);
    conversationState.lastWaiterIntent = intent;
    conversationState.flowStage = getFlowStageFromIntent(intent, conversationState.flowStage);
}

function buildConversationFlowGuidance() {
    const intent = conversationState.lastWaiterIntent || "unknown";
    const stage = conversationState.flowStage || "opening";
    return [
        `Current flow stage: ${stage}.`,
        `Matteo latest intent: ${intent}.`,
        getIntentInstruction(intent)
    ].join(" ");
}

function initializeConversationFlowForScenario(scenarioKey) {
    conversationState.lastWaiterIntent = "unknown";
    if (scenarioKey === "order") {
        conversationState.flowStage = "ordering";
        return;
    }
    if (scenarioKey === "tourist") {
        conversationState.flowStage = "recommendation";
        return;
    }
    conversationState.flowStage = "opening";
}

function withLatestConversationSystemMessage(messages, scenarioKey) {
    const system = buildLiveConversationSystemPrompt(scenarioKey);
    const tail = (messages || []).filter((msg) => msg?.role !== "system");
    return [{ role: "system", content: system }, ...tail];
}

function isCustomerReplyCoherent(messages, candidateText) {
    const reply = String(candidateText || "").trim();
    if (!reply) {
        return false;
    }
    const lastWaiterLine = [...(messages || [])]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());
    const waiterText = String(lastWaiterLine?.content || "").trim();
    if (!waiterText) {
        return true;
    }
    const intent = detectWaiterIntent(waiterText);
    const waiter = normalizeConversationLineForCompare(waiterText);
    if (isLikelyResetLine(reply) && !hasAnyKeyword(waiter, ["table", "reservation", "name"])) {
        return false;
    }

    const expectedKeywords = getIntentReplyKeywords(intent);
    if (expectedKeywords.length > 0 && !hasAnyKeyword(reply, expectedKeywords)) {
        return false;
    }
    if (waiter.includes("?")) {
        return reply.split(/\s+/).length >= 3;
    }
    return true;
}

function buildCoherenceInstruction(messages) {
    const lastWaiterLine = [...(messages || [])]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());
    const waiterText = String(lastWaiterLine?.content || "").trim();
    const intent = detectWaiterIntent(waiterText);
    return [
        "Coherence correction:",
        "Your previous reply did not answer Matteo's latest line.",
        "Reply as the customer and answer Matteo directly before adding any extra detail.",
        getIntentInstruction(intent),
        waiterText ? `Matteo latest line: "${waiterText}"` : "",
        "Do not restart the scenario and do not ask generic reset questions.",
        "Use max 2 short spoken-English sentences."
    ]
        .filter(Boolean)
        .join(" ");
}

function buildSpecificityInstruction(messages, scenarioKey) {
    const lastWaiterLine = [...(messages || [])]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());
    const waiterText = String(lastWaiterLine?.content || "").trim();
    return [
        "Specificity correction:",
        "Your reply was too generic.",
        "Reply as the customer with one concrete detail connected to Matteo's latest line.",
        scenarioKey === "order"
            ? "Include a concrete order preference (for example drink, starter, or allergy)."
            : scenarioKey === "tourist"
              ? "Include a concrete preference (for example local dish, vegetarian, or budget)."
              : "Include concrete reservation/table information only if relevant.",
        waiterText ? `Matteo latest line: "${waiterText}"` : "",
        "Use 1-2 short spoken-English sentences."
    ]
        .filter(Boolean)
        .join(" ");
}

function getCustomerFallbackLine(scenarioKey, messages) {
    const lastWaiterLine = [...(messages || [])]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());
    const waiterText = String(lastWaiterLine?.content || "").toLowerCase();
    const waiterIntent = detectWaiterIntent(waiterText);
    const recentAssistantNormalized = new Set(
        getRecentAssistantLines(messages, 6)
            .map((line) => normalizeConversationLineForCompare(line))
            .filter(Boolean)
    );

    const candidates = [];
    if (waiterIntent === "reservation") {
        candidates.push("Yes, the reservation is under Rossi for two people.");
    }
    if (waiterIntent === "drinks") {
        candidates.push("Still water for both of us, please.");
    }
    if (waiterIntent === "food_preference") {
        candidates.push("I would prefer the vegetarian option, please.");
    }
    if (waiterIntent === "order_start") {
        candidates.push("Yes, we are ready. I will have the pasta, please.");
    }
    if (waiterIntent === "dessert") {
        candidates.push("No dessert for now, thank you.");
    }
    if (waiterIntent === "seating" || waiterIntent === "table_number") {
        candidates.push("Thank you. We are happy with this table.");
    }
    if (waiterIntent === "recommendation") {
        candidates.push("I would like a local dish recommendation, please.");
    }
    if (waiterIntent === "bill") {
        candidates.push("Could we have the bill, please?");
    }
    const hasConversationHistory = getRecentAssistantLines(messages, 1).length > 0;
    if (hasConversationHistory) {
        candidates.push("Thank you. Could you repeat the last question more slowly, please?");
    } else if (scenarioKey === "order") {
        candidates.push("We are ready to continue with the order.");
    } else if (scenarioKey === "tourist") {
        candidates.push("Could you suggest a typical local dish?");
    } else {
        candidates.push("Yes, we have a reservation for two.");
    }
    candidates.push("Thank you, we would like to continue.");

    const picked = candidates.find((line) => !recentAssistantNormalized.has(normalizeConversationLineForCompare(line)));
    return picked || candidates[candidates.length - 1];
}

function getCustomerContextForScenario(scenarioKey) {
    if (scenarioKey === "order") {
        return "Customer context: You are dining with one friend, have a fish allergy, and want to order soon.";
    }
    if (scenarioKey === "tourist") {
        return "Customer context: You are a tourist visiting the city for one day and want a local dish recommendation.";
    }
    return "Customer context: You are a walk-in guest with one friend and need a table for two.";
}

function isLikelyStaffUtterance(text) {
    const line = String(text || "").toLowerCase().trim();
    if (!line) {
        return false;
    }
    const strongSignals = [
        "welcome to",
        "may i take your order",
        "can i take your order",
        "could you repeat your order",
        "would you like to order",
        "are you ready to order",
        "what can i get you",
        "can i get you",
        "can i offer you",
        "would you like something to drink",
        "would you like a drink",
        "anything to drink",
        "please follow me",
        "your table is",
        "i'll be right back",
        "i will be right back",
        "i'll bring",
        "i will bring",
        "i'll get that for you",
        "i will get that for you",
        "i'll take you",
        "i will take you",
        "i recommend our",
        "would you like still or sparkling water",
        "i can seat you",
        "we have a table available",
        "enjoy your meal"
    ];
    if (strongSignals.some((signal) => line.includes(signal))) {
        return true;
    }
    const roleLeakRegexes = [
        /\b(i|we)\s+(can|will|ll)\s+(seat|serve|bring|take|show)\b/i,
        /\b(your|the)\s+(table|order|meal)\s+(is|will be)\b/i,
        /\bmay i\b.*\b(order|bring|recommend|start)\b/i,
        /\b(i|we)\s+(recommend|suggest)\s+our\b/i,
        /\bcan i get you\b/i,
        /\b(can|may|would)\s+i\s+(offer|get)\s+you\b/i,
        /\bwould you like\b.*\b(drink|water|soda|starter|dessert)\b/i
    ];
    return roleLeakRegexes.some((pattern) => pattern.test(line));
}

async function requestCustomerReplyWithGuard(messages, difficulty, scenarioKey) {
    const correctionInstruction = [
        "Role correction:",
        "You answered as waiter/staff.",
        "Answer again ONLY as the customer/guest speaking to waiter Matteo.",
        "Use first-person customer language (I/we as guest), not staff language.",
        "Keep the same customer identity and context from previous turns.",
        "Do not welcome guests, do not offer service, do not take orders.",
        "Forbidden patterns include: 'Can I get you...?', 'What can I get you?', 'Would you like...?', 'Are you ready to order?'."
    ].join(" ");

    const baseMessages = withLatestConversationSystemMessage(messages, scenarioKey);
    let attemptMessages = [...baseMessages];
    let parsed = { spokenEn: "", customerIt: "", tipEn: "", tipIt: "" };

    for (let attempt = 0; attempt < 4; attempt += 1) {
        const raw = await getLiveAssistantReply(attemptMessages);
        parsed = parseLiveAssistantOutput(raw, difficulty);
        const roleLeak = isLikelyStaffUtterance(parsed.spokenEn);
        const repeatedReply = isRepeatedCustomerReply(messages, parsed.spokenEn);
        const genericReply = isTooGenericCustomerReply(parsed.spokenEn);
        const coherentReply = isCustomerReplyCoherent(messages, parsed.spokenEn);
        if (parsed.spokenEn && !roleLeak && !repeatedReply && !genericReply && coherentReply) {
            return parsed;
        }
        const followUpInstruction = roleLeak
            ? correctionInstruction
            : repeatedReply
              ? buildNoRepeatInstruction(messages)
              : genericReply
                ? buildSpecificityInstruction(messages, scenarioKey)
                : buildCoherenceInstruction(messages);
        attemptMessages = [...baseMessages, { role: "user", content: followUpInstruction }];
    }

    parsed.spokenEn = getCustomerFallbackLine(scenarioKey, messages);
    parsed.customerIt = "";
    parsed.tipEn = "";
    parsed.tipIt = "";
    return parsed;
}

function getEasyFallbackTipEn(scenarioKey) {
    if (scenarioKey === "order") {
        return "Are you ready to order, or would you like a few more minutes?";
    }
    if (scenarioKey === "tourist") {
        return "Would you like a recommendation for a local dish?";
    }
    return "Welcome. May I have your reservation name, please?";
}

function getEasyFallbackTipIt(scenarioKey) {
    if (scenarioKey === "order") {
        return "Siete pronti per ordinare o preferite ancora qualche minuto?";
    }
    if (scenarioKey === "tourist") {
        return "Vuole un consiglio su un piatto locale?";
    }
    return "Benvenuti. Posso avere il nome della prenotazione, per favore?";
}

function extractEasySupportFromText(content) {
    const text = String(content || "").trim();
    if (!text) {
        return { customerIt: "", tipEn: "", tipIt: "" };
    }
    const directLineParse = {
        customerIt: "",
        tipEn: "",
        tipIt: ""
    };
    text.split(/\r?\n/).forEach((line) => {
        const match = line.match(/^([A-Z_]+)\s*:\s*(.+)$/i);
        if (!match) {
            return;
        }
        const key = match[1].toUpperCase();
        const value = String(match[2] || "").trim();
        if (!value) {
            return;
        }
        if (key === "CUSTOMER_IT") {
            directLineParse.customerIt = value;
        } else if (key === "MATTEO_TIP_EN") {
            directLineParse.tipEn = value;
        } else if (key === "MATTEO_TIP_IT") {
            directLineParse.tipIt = value;
        }
    });
    if (directLineParse.customerIt || directLineParse.tipEn || directLineParse.tipIt) {
        return directLineParse;
    }

    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace < 0 || lastBrace <= firstBrace) {
        return { customerIt: "", tipEn: "", tipIt: "" };
    }
    try {
        const parsed = JSON.parse(text.slice(firstBrace, lastBrace + 1));
        return {
            customerIt: typeof parsed?.customerIt === "string" ? parsed.customerIt.trim() : "",
            tipEn: typeof parsed?.tipEn === "string" ? parsed.tipEn.trim() : "",
            tipIt: typeof parsed?.tipIt === "string" ? parsed.tipIt.trim() : ""
        };
    } catch {
        return { customerIt: "", tipEn: "", tipIt: "" };
    }
}

async function requestEasySupportFromAI(customerEn, scenarioKey) {
    const cleanCustomerEn = String(customerEn || "").trim();
    if (!cleanCustomerEn) {
        return { customerIt: "", tipEn: "", tipIt: "" };
    }
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), CONVERSATION_SUPPORT_TIMEOUT_MS);
    try {
        const systemPrompt = [
            "You are an English coach for restaurant roleplay.",
            "Return only 3 lines with no extra text:",
            "CUSTOMER_IT: <Italian translation of customer line>",
            "MATTEO_TIP_EN: <one short waiter sentence Matteo can say next>",
            "MATTEO_TIP_IT: <Italian translation of MATTEO_TIP_EN>"
        ].join(" ");
        const userPrompt = [
            `Scenario key: ${scenarioKey}`,
            `Customer line (EN): ${cleanCustomerEn}`
        ].join("\n");
        const supportMessages = [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
        ];
        let content = "";
        content = await requestConversationChat(supportMessages, controller.signal);
        return extractEasySupportFromText(content);
    } catch {
        return { customerIt: "", tipEn: "", tipIt: "" };
    } finally {
        clearTimeout(timeoutId);
    }
}

function getItalianFallbackFromEnglish(text) {
    const line = String(text || "").trim().toLowerCase();
    if (!line) {
        return "";
    }
    if (line.includes("reservation") && line.includes("rossi")) {
        return "Certo, la prenotazione è a nome Rossi.";
    }
    if (line.includes("table for two")) {
        return "Sì, un tavolo per due sarebbe perfetto, grazie.";
    }
    if (line.includes("ready to order")) {
        return "Sì, siamo pronti per ordinare.";
    }
    if (line.includes("local dish") || line.includes("recommend")) {
        return "Sì, vorrei un consiglio su un piatto locale.";
    }
    if (line.includes("still water")) {
        return "Acqua naturale per me, grazie.";
    }
    if (line.includes("italian")) {
        return "Sì, sono italiano.";
    }
    if (line.includes("what do you recommend")) {
        return "Cosa ci consiglia oggi?";
    }
    if (line.includes("thank you")) {
        return "Grazie.";
    }
    return "";
}

function looksLikeItalian(text) {
    const line = String(text || "").trim().toLowerCase();
    if (!line) {
        return false;
    }
    const strongItalianSignals = [
        " il ",
        " lo ",
        " la ",
        " gli ",
        " le ",
        " di ",
        " che ",
        " grazie",
        " per favore",
        " vorrei",
        " posso",
        " prenotazione",
        " tavolo",
        " consiglia"
    ];
    if (strongItalianSignals.some((token) => line.includes(token))) {
        return true;
    }
    const englishSignals = [" the ", " would ", " could ", " please", " reservation", " table ", " recommend"];
    if (englishSignals.some((token) => line.includes(token))) {
        return false;
    }
    return /[àèéìòù]/.test(line);
}

function normalizeItalianTranslation(candidateText, sourceEnglishText) {
    const candidate = String(candidateText || "").trim();
    if (candidate && looksLikeItalian(candidate)) {
        return candidate;
    }
    return getItalianFallbackFromEnglish(sourceEnglishText);
}

function normalizeConversationReplyText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getConversationCustomerIntentFromText(text) {
    const line = normalizeConversationReplyText(text);
    if (!line) {
        return "generic";
    }
    if (line.includes("reservation") || line.includes("booking") || line.includes("table")) {
        return "reservation";
    }
    if (
        line.includes("friend") ||
        line.includes("another") ||
        line.includes("also") ||
        line.includes("too") ||
        line.includes("as well") ||
        line.includes("same for") ||
        line.includes("one more")
    ) {
        return "additional";
    }
    if (
        line.includes("wine") ||
        line.includes("drink") ||
        line.includes("water") ||
        line.includes("beer") ||
        line.includes("coffee") ||
        line.includes("tea") ||
        line.includes("juice")
    ) {
        return "drinks";
    }
    if (line.includes("recommend") || line.includes("suggest")) {
        return "recommendation";
    }
    if (line.includes("vegetarian") || line.includes("vegan") || line.includes("allerg") || line.includes("fish")) {
        return "dietary";
    }
    if (line.includes("starter") || line.includes("main") || line.includes("dessert") || line.includes("bill") || line.includes("check")) {
        return "service";
    }
    return "generic";
}

function getContextualFallbackTipEn(scenarioKey, customerReplyEn) {
    const line = normalizeConversationReplyText(customerReplyEn);
    const intent = getConversationCustomerIntentFromText(customerReplyEn);

    if (intent === "reservation" || line.includes("rossi")) {
        return "Perfect, thank you. Please follow me to your table.";
    }
    if (intent === "recommendation") {
        return "Of course. Would you prefer fish, meat, or a vegetarian option?";
    }
    if (intent === "dietary") {
        return "Certainly. Let me check the ingredients for you.";
    }
    if (intent === "service" && (line.includes("bill") || line.includes("check"))) {
        return "Certainly. I can bring the bill right away.";
    }
    if (intent === "service" && line.includes("dessert")) {
        return "Certainly. Would you like to see the dessert menu?";
    }
    if (intent === "service" && line.includes("starter")) {
        return "Certainly. I can bring the starter menu.";
    }
    if (intent === "drinks" && intent !== "additional") {
        return "Lovely. Would you like to start with still or sparkling water?";
    }
    if (intent === "additional") {
        if (line.includes("wine") || line.includes("drink") || line.includes("water") || line.includes("beer")) {
            return "Certainly. I can bring another glass for your friend too.";
        }
        return "Certainly. I can add one more for your friend.";
    }
    if (line.includes("ready to order") || line.includes("have a glass") || line.includes("i'll have")) {
        return "Great. What would you like to order next?";
    }
    if (scenarioKey === "order") {
        return "Are you ready to order, or would you like a few more minutes?";
    }
    if (scenarioKey === "tourist") {
        return "Would you like a recommendation for a local dish?";
    }
    return "Welcome. May I have your reservation name, please?";
}

function getContextualFallbackTipIt(scenarioKey, customerReplyEn) {
    const tipEn = getContextualFallbackTipEn(scenarioKey, customerReplyEn);
    const normalized = tipEn.toLowerCase();
    if (normalized.includes("please follow me")) {
        return "Perfetto, grazie. Mi segua al suo tavolo, per favore.";
    }
    if (normalized.includes("fish, meat, or a vegetarian")) {
        return "Certamente. Preferite pesce, carne o un'opzione vegetariana?";
    }
    if (normalized.includes("still or sparkling water")) {
        return "Perfetto. Preferite acqua naturale o frizzante?";
    }
    if (normalized.includes("starter")) {
        return "Ottimo. Cosa desiderate come antipasto?";
    }
    if (normalized.includes("bill")) {
        return "Certamente. Posso portare il conto subito.";
    }
    if (normalized.includes("dessert menu")) {
        return "Certamente. Vuole vedere il menu dei dessert?";
    }
    if (normalized.includes("few more minutes")) {
        return "Siete pronti per ordinare o preferite ancora qualche minuto?";
    }
    if (normalized.includes("local dish")) {
        return "Vuole un consiglio su un piatto locale?";
    }
    if (normalized.includes("another glass")) {
        return "Certamente. Posso portare un altro bicchiere anche per il suo amico.";
    }
    return "Benvenuti. Posso avere il nome della prenotazione, per favore?";
}

function isGenericMatteoTip(text) {
    const line = normalizeConversationReplyText(text);
    if (!line) {
        return true;
    }
    const genericPatterns = [
        "welcome",
        "may i have your reservation name",
        "can i have your reservation name",
        "are you ready to order",
        "would you like a few more minutes",
        "please follow me",
        "what would you like to order next",
        "would you like to start with still or sparkling water"
    ];
    return genericPatterns.some((pattern) => line.includes(pattern));
}

async function requestMediumSupportFromAI(customerEn, scenarioKey) {
    const clean = String(customerEn || "").trim();
    if (!clean) {
        return "";
    }
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), CONVERSATION_SUPPORT_TIMEOUT_MS);
    try {
        const content = await requestConversationChat(
            [
                {
                    role: "system",
                    content: [
                        "You are an English coach for restaurant roleplay.",
                        "Return only one short sentence.",
                        "The sentence must be Matteo speaking as the waiter in first person.",
                        "Do not use greetings unless the customer line is an opening greeting.",
                        "Make it concrete and directly related to the customer's latest line."
                    ].join(" ")
                },
                {
                    role: "user",
                    content: [
                        `Scenario key: ${scenarioKey}`,
                        `Customer line (EN): ${clean}`
                    ].join("\n")
                }
            ],
            controller.signal
        );
        return String(content || "").trim();
    } catch {
        return "";
    } finally {
        clearTimeout(timeoutId);
    }
}

async function requestCustomerTranslationFromAI(customerEn) {
    const clean = String(customerEn || "").trim();
    if (!clean) {
        return "";
    }
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), CONVERSATION_SUPPORT_TIMEOUT_MS);
    try {
        const content = await requestConversationChat(
            [
                {
                    role: "system",
                    content: "Translate the customer sentence into natural Italian for a restaurant context. Return only one Italian sentence."
                },
                {
                    role: "user",
                    content: `Customer sentence (EN): ${clean}`
                }
            ],
            controller.signal
        );
        return String(content || "").trim();
    } catch {
        return "";
    } finally {
        clearTimeout(timeoutId);
    }
}

async function ensureConversationSupportFields(parsedReply, scenarioKey) {
    const difficulty = normalizeConversationDifficulty(conversationState.difficulty);
    if (difficulty !== "easy" && difficulty !== "medium") {
        return parsedReply;
    }
    if (difficulty === "medium") {
        const directTip = parsedReply.tipEn && !isGenericMatteoTip(parsedReply.tipEn) ? parsedReply.tipEn : "";
        const aiTip = directTip || (await requestMediumSupportFromAI(parsedReply.spokenEn, scenarioKey));
        return {
            ...parsedReply,
            tipEn: aiTip || getContextualFallbackTipEn(scenarioKey, parsedReply.spokenEn)
        };
    }
    if (
        difficulty === "easy" &&
        parsedReply.customerIt &&
        parsedReply.tipEn &&
        parsedReply.tipIt
    ) {
        return parsedReply;
    }
    if (difficulty === "easy" && parsedReply.customerIt) {
        return {
            ...parsedReply,
            tipEn: parsedReply.tipEn || getEasyFallbackTipEn(scenarioKey),
            tipIt: parsedReply.tipIt || getEasyFallbackTipIt(scenarioKey)
        };
    }
    const support = await requestEasySupportFromAI(parsedReply.spokenEn, scenarioKey);
    const translationCandidate =
        parsedReply.customerIt ||
        support.customerIt ||
        (await requestCustomerTranslationFromAI(parsedReply.spokenEn)) ||
        getItalianFallbackFromEnglish(parsedReply.spokenEn);
    const translationOnly = normalizeItalianTranslation(translationCandidate, parsedReply.spokenEn);
    return {
        ...parsedReply,
        customerIt: translationOnly || "Traduzione non disponibile.",
        tipEn: parsedReply.tipEn || support.tipEn || getContextualFallbackTipEn(scenarioKey, parsedReply.spokenEn),
        tipIt: parsedReply.tipIt || support.tipIt || getContextualFallbackTipIt(scenarioKey, parsedReply.spokenEn)
    };
}

function addConversationSupportLines(parsedReply, difficulty) {
    const safeDifficulty = normalizeConversationDifficulty(difficulty);
    if (safeDifficulty === "easy") {
        const tipEn = parsedReply.tipEn || parsedReply.tipIt || "";
        const tipIt = parsedReply.tipIt || parsedReply.tipEn || "";
        if (parsedReply.customerIt) {
            addConversationLiveLog("Traduzione IT", parsedReply.customerIt, { role: "customer", kind: "translation" });
        }
        if (tipEn) {
            addConversationLiveLog("Matteo Tip EN", tipEn, { role: "matteo", kind: "tip" });
        }
        if (tipIt) {
            addConversationLiveLog("Suggerimento Matteo IT", tipIt, { role: "matteo", kind: "tip" });
        }
        return tipEn || tipIt;
    }
    if (safeDifficulty === "medium") {
        if (parsedReply.tipEn) {
            addConversationLiveLog("Matteo Tip", parsedReply.tipEn, { role: "matteo", kind: "tip" });
        }
        return parsedReply.tipEn || "";
    }
    return "";
}

function addConversationLiveLog(speakerLabel, text, options = {}) {
    const cleanText = String(text || "").trim();
    if (!cleanText) {
        return;
    }
    const label = String(speakerLabel || "").trim() || "Info";
    const normalized = label.toLowerCase();
    let role = options.role || "meta";
    const kind = options.kind || "default";
    if (normalized === "matteo") {
        role = "matteo";
    } else if (normalized === "customer" || normalized === "guest" || normalized === "client") {
        role = "customer";
    }
    conversationState.liveLog.push({
        label,
        text: cleanText,
        role,
        kind
    });
    if (conversationState.liveLog.length > 10) {
        conversationState.liveLog = conversationState.liveLog.slice(-10);
    }
}

function renderConversationLiveLog() {
    const logEl = document.getElementById("conversation-live-log");
    if (!logEl) {
        return;
    }
    if (conversationState.liveLog.length === 0) {
        logEl.innerHTML = "";
        return;
    }
    logEl.innerHTML = "";
    conversationState.liveLog.forEach((entry) => {
        const row = document.createElement("div");
        row.className = `conversation-chat-row conversation-chat-row--${entry.role}`;

        const bubble = document.createElement("div");
        bubble.className = `conversation-chat-bubble conversation-chat-bubble--${entry.role}`;
        if (entry.kind === "translation") {
            bubble.classList.add("conversation-chat-bubble--translation");
        } else if (entry.kind === "tip") {
            bubble.classList.add("conversation-chat-bubble--tip");
        }

        const label = document.createElement("span");
        label.className = "conversation-chat-label";
        label.textContent = entry.label;

        const message = document.createElement("p");
        message.className = "conversation-chat-text";
        message.textContent = entry.text;

        bubble.append(label, message);
        row.appendChild(bubble);
        logEl.appendChild(row);
    });
    logEl.scrollTop = logEl.scrollHeight;
}

function setConversationFeedback(message) {
    const text = String(message || "").trim();
    if (!text) {
        return;
    }
    const output = document.getElementById("speech-output");
    if (output) {
        output.textContent = text;
        return;
    }
    const status = document.getElementById("status-message");
    if (status) {
        status.textContent = text;
    }
}

function pickAvailableOllamaModel(models) {
    if (!Array.isArray(models) || models.length === 0) {
        return "";
    }
    const lowerMap = new Map(models.map((name) => [String(name).toLowerCase(), String(name)]));
    for (const candidate of OLLAMA_MODEL_FALLBACKS) {
        const found = lowerMap.get(candidate.toLowerCase());
        if (found) {
            return found;
        }
    }
    return String(models[0] || "");
}

async function resolveOllamaModel(signal) {
    const response = await fetch(OLLAMA_TAGS_URL, { signal });
    if (!response.ok) {
        throw new Error(`Tags HTTP ${response.status}`);
    }
    const payload = await response.json();
    const models = Array.isArray(payload?.models)
        ? payload.models
            .map((model) => (typeof model?.name === "string" ? model.name.trim() : ""))
            .filter(Boolean)
        : [];
    if (models.length === 0) {
        throw new Error("Nessun modello installato in Ollama");
    }
    return pickAvailableOllamaModel(models);
}

async function requestOllamaChat(model, messages, signal) {
    const response = await fetch(OLLAMA_CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
        body: JSON.stringify({
            model,
            stream: false,
            messages
        })
    });
    if (!response.ok) {
        throw new Error(`Chat HTTP ${response.status}`);
    }
    const payload = await response.json();
    const content = payload?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
        throw new Error("Risposta chat vuota");
    }
    return content;
}

async function requestOllamaGenerate(model, systemPrompt, userPrompt, signal) {
    const response = await fetch(OLLAMA_GENERATE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
        body: JSON.stringify({
            model,
            stream: false,
            system: systemPrompt,
            prompt: userPrompt
        })
    });
    if (!response.ok) {
        throw new Error(`Generate HTTP ${response.status}`);
    }
    const payload = await response.json();
    const content = payload?.response;
    if (typeof content !== "string" || !content.trim()) {
        throw new Error("Risposta generate vuota");
    }
    return content;
}

async function requestConversationChat(messages, signal) {
    try {
        return await requestLocalOllamaReply(messages, signal);
    } catch (localError) {
        const localMessage = localError instanceof Error ? localError.message : "";
        if (localError?.name === "AbortError" || /timeout/i.test(localMessage)) {
            throw localError;
        }
    }

    let response;
    try {
        response = await fetch(CONVERSATION_PROXY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            signal,
            body: JSON.stringify({
                messages
            })
        });
    } catch (error) {
        if (error?.name === "AbortError" || (error instanceof Error && /aborted/i.test(error.message))) {
            throw new Error("Timeout chiamata AI: il server ha impiegato troppo tempo. Riprova.");
        }
        throw error;
    }
    if (!response.ok) {
        let reason = "";
        try {
            const payload = await response.json();
            reason = payload?.error || payload?.message || payload?.error?.message || "";
        } catch {
            try {
                reason = (await response.text()).trim();
            } catch {
                reason = "";
            }
        }
        throw new Error(`Proxy conversazione HTTP ${response.status}${reason ? ` - ${reason}` : ""}`);
    }
    const payload = await response.json();
    const content = String(payload?.reply || "").trim();
    if (!content) {
        throw new Error("Risposta proxy conversazione vuota");
    }
    return content;
}

function buildLiveConversationSystemPrompt(scenarioKey) {
    const scenario = conversationScenarios[scenarioKey] || conversationScenarios.welcome;
    const customerContext = conversationState.customerContextEn || getCustomerContextForScenario(scenarioKey);
    const flowGuidance = buildConversationFlowGuidance();
    const difficulty = normalizeConversationDifficulty(conversationState.difficulty);
    const base = [
        "You are a restaurant customer roleplaying with a waiter named Matteo.",
        `Scenario: ${scenario.titleEn}.`,
        customerContext,
        flowGuidance,
        "Keep continuity with previous turns and remain the same customer for the full session.",
        "Keep replies in natural spoken English, max 2 short sentences.",
        "Stay in-role, be realistic, and keep the conversation flowing.",
        "Always answer Matteo's latest line directly before adding a follow-up question.",
        "Never restart the scenario from the beginning mid-conversation.",
        "Avoid repeating semantically equivalent lines used in recent turns.",
        "Identity lock: you are ALWAYS the customer/guest.",
        "You are NEVER the waiter/staff.",
        "Write only what the customer says to Matteo.",
        "Never welcome guests, never seat tables, never offer service, and never take orders."
    ];
    if (difficulty === "easy") {
        return [
            ...base,
            "Reply using exactly these lines:",
            "CUSTOMER_EN: <customer sentence in English>",
            "CUSTOMER_IT: <Italian translation of CUSTOMER_EN>",
            "MATTEO_TIP_EN: <one concrete English sentence Matteo can say as the waiter, in first person>",
            "MATTEO_TIP_IT: <Italian translation of MATTEO_TIP_EN>",
            "No extra lines and no JSON."
        ].join(" ");
    }
    if (difficulty === "medium") {
        return [
            ...base,
            "Reply using exactly these lines:",
            "CUSTOMER_EN: <customer sentence in English>",
            "MATTEO_TIP_EN: <one concrete English sentence Matteo can say as the waiter, in first person>",
            "No extra lines and no JSON."
        ].join(" ");
    }
    return [...base, "Do not output JSON. Return only the customer line."].join(" ");
}

function buildGeneratePromptFromMessages(messages) {
    const rows = messages
        .map((msg) => `${String(msg.role || "user").toUpperCase()}: ${String(msg.content || "").trim()}`)
        .join("\n");
    return `${rows}\nASSISTANT:`;
}

function getSystemPromptFromMessages(messages) {
    const systemMessage = Array.isArray(messages)
        ? messages.find(
              (msg) => msg?.role === "system" && typeof msg?.content === "string" && msg.content.trim()
          )
        : null;
    return String(systemMessage?.content || "").trim();
}

async function requestLocalOllamaReply(messages, signal) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), OLLAMA_REQUEST_TIMEOUT_MS);
    const abortFromOuterSignal = () => controller.abort();
    if (signal) {
        if (signal.aborted) {
            controller.abort();
        } else {
            signal.addEventListener("abort", abortFromOuterSignal, { once: true });
        }
    }
    try {
        const modelName = await resolveOllamaModel(controller.signal);
        try {
            return await requestOllamaChat(modelName, messages, controller.signal);
        } catch (chatError) {
            const chatMessage = chatError instanceof Error ? chatError.message : "";
            if (!/HTTP 404/.test(chatMessage)) {
                throw chatError;
            }
            const systemPrompt = getSystemPromptFromMessages(messages);
            const prompt = buildGeneratePromptFromMessages(messages);
            return await requestOllamaGenerate(modelName, systemPrompt, prompt, controller.signal);
        }
    } finally {
        if (signal) {
            signal.removeEventListener("abort", abortFromOuterSignal);
        }
        clearTimeout(timeoutId);
    }
}

async function requestOllamaLiveAssistantReply(messages) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), OLLAMA_REQUEST_TIMEOUT_MS);
    try {
        const modelName = await resolveOllamaModel(controller.signal);
        try {
            return await requestOllamaChat(modelName, messages, controller.signal);
        } catch (chatError) {
            const chatMessage = chatError instanceof Error ? chatError.message : "";
            if (!/HTTP 404/.test(chatMessage)) {
                throw chatError;
            }
            const systemPrompt = buildLiveConversationSystemPrompt(conversationState.scenarioKey);
            const prompt = buildGeneratePromptFromMessages(messages);
            return await requestOllamaGenerate(modelName, systemPrompt, prompt, controller.signal);
        }
    } finally {
        clearTimeout(timeoutId);
    }
}

async function requestConversationLiveAssistantReply(messages) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), CONVERSATION_REQUEST_TIMEOUT_MS);
    try {
        return await requestConversationChat(messages, controller.signal);
    } finally {
        clearTimeout(timeoutId);
    }
}

async function getLiveAssistantReply(messages) {
    const response = await requestConversationLiveAssistantReply(messages);
    return String(response || "").trim();
}

async function transcribeUserSpeechOnce({ onListeningStart, onListeningEnd } = {}) {
    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
        throw new Error("Speech recognition non supportato su questo browser");
    }
    return await new Promise((resolve, reject) => {
        const recognition = new SpeechRecognitionCtor();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;
        let resolved = false;
        let listeningNotified = false;
        const notifyListeningStart = () => {
            if (listeningNotified) {
                return;
            }
            listeningNotified = true;
            if (typeof onListeningStart === "function") {
                onListeningStart();
            }
        };
        const notifyListeningEnd = () => {
            if (!listeningNotified) {
                return;
            }
            listeningNotified = false;
            if (typeof onListeningEnd === "function") {
                onListeningEnd();
            }
        };
        recognition.onstart = () => {
            notifyListeningStart();
        };
        recognition.onresult = (event) => {
            const transcript = event.results?.[0]?.[0]?.transcript;
            if (typeof transcript === "string" && transcript.trim()) {
                resolved = true;
                notifyListeningEnd();
                resolve(transcript.trim());
                return;
            }
            resolved = true;
            notifyListeningEnd();
            reject(new Error("Nessuna frase riconosciuta"));
        };
        recognition.onerror = (event) => {
            if (resolved) {
                return;
            }
            resolved = true;
            notifyListeningEnd();
            reject(new Error(event?.error ? `Speech error: ${event.error}` : "Errore speech recognition"));
        };
        recognition.onend = () => {
            notifyListeningEnd();
            if (!resolved) {
                reject(new Error("Ascolto terminato senza trascrizione"));
            }
        };
        try {
            recognition.start();
            notifyListeningStart();
        } catch (error) {
            notifyListeningEnd();
            const reason = error instanceof Error && error.message ? error.message : "Errore avvio microfono";
            reject(new Error(reason));
        }
    });
}

async function startConversationLiveSession() {
    resetConversationLiveState();
    conversationState.customerContextEn = getCustomerContextForScenario(conversationState.scenarioKey);
    initializeConversationFlowForScenario(conversationState.scenarioKey);
    conversationState.loading = true;
    conversationState.liveBusy = true;
    updateConversationButtons();
    setConversationFeedback("Avvio chat live...");
    try {
        const system = buildLiveConversationSystemPrompt(conversationState.scenarioKey);
        const startInstruction = "Start the roleplay now with the first customer sentence.";
        conversationState.liveHistory = [{ role: "system", content: system }];
        const startMessages = [
            ...conversationState.liveHistory,
            { role: "user", content: startInstruction }
        ];
        let firstReply = await requestCustomerReplyWithGuard(
            startMessages,
            conversationState.difficulty,
            conversationState.scenarioKey
        );
        firstReply = await ensureConversationSupportFields(firstReply, conversationState.scenarioKey);
        if (!firstReply.spokenEn) {
            throw new Error("Risposta iniziale vuota");
        }
        conversationState.liveHistory.push({ role: "assistant", content: firstReply.spokenEn });
        addConversationLiveLog("Customer", firstReply.spokenEn);
        conversationState.coachTip = addConversationSupportLines(firstReply, conversationState.difficulty);
        speakConversationText(firstReply.spokenEn);
        conversationState.liveActive = true;
        setConversationFeedback("Chat live attiva. Premi \"Parla ora\".");
    } catch (error) {
        const reason = error instanceof Error && error.message ? error.message : "errore sconosciuto";
        setConversationFeedback(`Impossibile avviare chat live (${reason}).`);
    } finally {
        conversationState.loading = false;
        conversationState.liveBusy = false;
        renderConversationLiveLog();
        renderConversationTurn();
    }
}

async function handleConversationLiveTalk() {
    if (!conversationState.liveActive || conversationState.liveBusy) {
        return;
    }
    conversationState.liveBusy = true;
    conversationState.listening = true;
    updateConversationButtons();
    setConversationFeedback("Microfono attivo: parla ora.");
    try {
        const userText = await transcribeUserSpeechOnce({
            onListeningStart: () => {
                conversationState.listening = true;
                updateConversationButtons();
            },
            onListeningEnd: () => {
                conversationState.listening = false;
                updateConversationButtons();
            }
        });
        if (looksLikeItalian(userText)) {
            addConversationLiveLog("Sistema", "Per questa modalità parla in inglese: riformula la frase e riprova.", {
                role: "meta",
                kind: "tip"
            });
            renderConversationLiveLog();
            setConversationFeedback("Ho rilevato italiano. In chat live parla in inglese per ottenere risposte coerenti.");
            return;
        }
        updateConversationFlowFromWaiterLine(userText);
        conversationState.liveHistory.push({ role: "user", content: userText });
        addConversationLiveLog("Matteo", userText);
        renderConversationLiveLog();
        setConversationFeedback("Genero risposta del cliente...");
        let assistantReply = await requestCustomerReplyWithGuard(
            conversationState.liveHistory,
            conversationState.difficulty,
            conversationState.scenarioKey
        );
        assistantReply = await ensureConversationSupportFields(assistantReply, conversationState.scenarioKey);
        if (!assistantReply.spokenEn) {
            throw new Error("Risposta AI vuota");
        }
        conversationState.liveHistory.push({ role: "assistant", content: assistantReply.spokenEn });
        addConversationLiveLog("Customer", assistantReply.spokenEn);
        conversationState.coachTip = addConversationSupportLines(assistantReply, conversationState.difficulty);
        renderConversationLiveLog();
        speakConversationText(assistantReply.spokenEn);
        setConversationFeedback("Risposta ricevuta. Premi \"Parla ora\" per continuare.");
    } catch (error) {
        const reason = error instanceof Error && error.message ? error.message : "errore sconosciuto";
        setConversationFeedback(`Live chat interrotta (${reason}).`);
    } finally {
        conversationState.listening = false;
        conversationState.liveBusy = false;
        updateConversationButtons();
    }
}

function stopConversationLiveSession() {
    resetConversationLiveState();
    cancelConversationSpeech();
    renderConversationLiveLog();
    renderConversationTurn();
    setConversationFeedback("Chat live chiusa.");
}

function refreshConversationRecognitionSupport() {
    conversationState.recognitionSupported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function updateConversationButtons() {
    const liveStartBtn = document.getElementById("conversation-live-start");
    const liveTalkBtn = document.getElementById("conversation-live-talk");
    const liveStopBtn = document.getElementById("conversation-live-stop");
    const easyBtn = document.getElementById("conversation-difficulty-easy");
    const mediumBtn = document.getElementById("conversation-difficulty-medium");
    const hardBtn = document.getElementById("conversation-difficulty-hard");

    if (liveStartBtn) {
        liveStartBtn.disabled = conversationState.loading || conversationState.liveBusy || conversationState.liveActive;
    }
    if (liveTalkBtn) {
        liveTalkBtn.disabled = !conversationState.liveActive || conversationState.liveBusy || !conversationState.recognitionSupported;
        liveTalkBtn.textContent = conversationState.listening
            ? "Sto ascoltando..."
            : conversationState.liveBusy
              ? "Attendi..."
              : "Parla ora";
    }
    if (liveStopBtn) {
        liveStopBtn.disabled = !conversationState.liveActive && !conversationState.liveBusy;
    }
    const currentDifficulty = normalizeConversationDifficulty(conversationState.difficulty);
    [
        [easyBtn, "easy"],
        [mediumBtn, "medium"],
        [hardBtn, "hard"]
    ].forEach(([button, level]) => {
        if (!(button instanceof HTMLButtonElement)) {
            return;
        }
        button.classList.toggle("is-active", currentDifficulty === level);
        button.disabled = conversationState.liveBusy;
    });
    const indicatorEl = document.getElementById("conversation-live-indicator");
    const indicatorTextEl = document.querySelector("#conversation-live-indicator .conversation-live-indicator-text");
    const isListening = conversationState.listening && conversationState.liveBusy;
    if (indicatorEl) {
        indicatorEl.classList.toggle("is-active", isListening);
    }
    if (indicatorTextEl) {
        indicatorTextEl.textContent = isListening ? "Microfono attivo: sto ascoltando" : "Microfono in attesa";
    }
}

function setConversationDifficulty(level) {
    const normalized = normalizeConversationDifficulty(level);
    if (conversationState.difficulty === normalized) {
        return;
    }
    conversationState.difficulty = normalized;
    resetConversationLiveState();
    cancelConversationSpeech();
    setConversationFeedback(`Difficoltà ${getConversationDifficultyLabel()} impostata.`);
    renderConversationTurn();
}

function setScenarioPrompt() {
    const select = document.getElementById("scenario");
    if (!(select instanceof HTMLSelectElement)) {
        return;
    }
    const scenarioKey = select.value in conversationScenarios ? select.value : "welcome";
    conversationState.scenarioKey = scenarioKey;
    conversationState.loading = false;
    resetConversationLiveState();
    initializeConversationFlowForScenario(scenarioKey);
    cancelConversationSpeech();
    setConversationFeedback(`Chat Live AI pronta (${getConversationDifficultyLabel()}).`);
    renderConversationLiveLog();
    renderConversationLessonTitle();
    renderConversationTurn();
}

function renderConversationTurn() {
    const scenario = getActiveConversationScenario();
    const difficulty = normalizeConversationDifficulty(conversationState.difficulty);
    const targetEl = document.getElementById("conversation-target");
    const hintEl = document.getElementById("conversation-hint");
    renderConversationLessonTitle();

    if (!targetEl || !hintEl) {
        return;
    }

    if (!conversationState.liveActive) {
        targetEl.textContent = `${scenario.titleIt}: premi "Avvia chat live" per far partire il cliente AI (${getConversationDifficultyLabel()}).`;
    } else if (conversationState.liveBusy) {
        targetEl.textContent = conversationState.listening ? "Microfono attivo: sto ascoltando..." : "Elaborazione in corso...";
    } else {
        targetEl.textContent = "Premi \"Parla ora\" per rispondere e continuare la conversazione.";
    }
    if (!conversationState.recognitionSupported) {
        hintEl.textContent = "Speech recognition non supportata: usa Chrome desktop per la chat vocale live.";
    } else if (difficulty === "easy") {
        const waiterLine = conversationState.coachTip || "Good evening, welcome. May I show you to your table?";
        hintEl.textContent = `Suggerimento: "${waiterLine}"`;
    } else if (difficulty === "medium") {
        const tipLine = conversationState.coachTip ? ` Tip: ${conversationState.coachTip}` : "";
        hintEl.textContent = `Medium: vedi solo suggerimento in inglese nel log.${tipLine}`;
    } else {
        hintEl.textContent = "Hard: nessun aiuto, solo conversazione naturale AI.";
    }
    renderConversationLiveLog();
    updateConversationButtons();
}

function isEnglishVoice(voice) {
    return typeof voice?.lang === "string" && /^en/i.test(voice.lang);
}

function getVoicePriorityScore(voiceName) {
    const name = String(voiceName || "").toLowerCase();
    const directIndex = CONVERSATION_VOICE_NAME_PRIORITY.findIndex((candidate) => name === candidate.toLowerCase());
    if (directIndex >= 0) {
        return 100 - directIndex;
    }
    const partialIndex = CONVERSATION_VOICE_NAME_PRIORITY.findIndex((candidate) => name.includes(candidate.toLowerCase()));
    if (partialIndex >= 0) {
        return 80 - partialIndex;
    }
    return 0;
}

function getVoiceNaturalnessScore(voice) {
    const name = String(voice?.name || "").toLowerCase();
    let score = 0;
    NATURAL_VOICE_HINTS.forEach((hint, index) => {
        if (name.includes(hint)) {
            score += 30 - index;
        }
    });
    UNNATURAL_VOICE_HINTS.forEach((hint, index) => {
        if (name.includes(hint)) {
            score -= 14 - index;
        }
    });
    if (/en-US/i.test(String(voice?.lang || ""))) {
        score += 4;
    }
    if (/en-GB/i.test(String(voice?.lang || ""))) {
        score += 2;
    }
    if (/google|microsoft|apple|siri|amazon/i.test(name)) {
        score += 2;
    }
    return score;
}

function refreshConversationVoices() {
    if (!window.speechSynthesis) {
        return;
    }
    const allVoices = window.speechSynthesis.getVoices();
    if (!allVoices.length) {
        return;
    }
    const englishVoices = allVoices.filter(isEnglishVoice);
    if (!englishVoices.length) {
        conversationState.voiceGuest = null;
        return;
    }

    const sorted = [...englishVoices].sort((a, b) => {
        const naturalnessDiff = getVoiceNaturalnessScore(b) - getVoiceNaturalnessScore(a);
        if (naturalnessDiff !== 0) {
            return naturalnessDiff;
        }
        const priorityDiff = getVoicePriorityScore(b.name) - getVoicePriorityScore(a.name);
        if (priorityDiff !== 0) {
            return priorityDiff;
        }
        const localDiff = Number(Boolean(b.localService)) - Number(Boolean(a.localService));
        if (localDiff !== 0) {
            return localDiff;
        }
        const enUsDiff = Number(/^en-US$/i.test(b.lang)) - Number(/^en-US$/i.test(a.lang));
        if (enUsDiff !== 0) {
            return enUsDiff;
        }
        return a.name.localeCompare(b.name);
    });
    conversationState.voiceGuest = sorted[0] || null;
}

function prepareTextForSpeech(text) {
    return String(text || "")
        .replace(/\s+/g, " ")
        .replace(/\s+([,.;!?])/g, "$1")
        .replace(/([,.;!?])([A-Za-z])/g, "$1 $2")
        .replace(/-/g, " ")
        .trim();
}

function splitForNaturalSpeech(text) {
    const input = prepareTextForSpeech(text);
    if (!input) {
        return [];
    }
    const sentenceLike = [];
    let sentenceBuffer = "";
    input.split(/\s+/).forEach((token) => {
        sentenceBuffer = sentenceBuffer ? `${sentenceBuffer} ${token}` : token;
        if (/[.!?]["')\]]?$/.test(token)) {
            sentenceLike.push(sentenceBuffer.trim());
            sentenceBuffer = "";
        }
    });
    if (sentenceBuffer.trim()) {
        sentenceLike.push(sentenceBuffer.trim());
    }
    const chunks = [];
    sentenceLike.forEach((sentence) => {
        if (sentence.length <= 140) {
            chunks.push(sentence);
            return;
        }
        const clauses = [];
        let clauseBuffer = "";
        sentence.split(/\s+/).forEach((token) => {
            clauseBuffer = clauseBuffer ? `${clauseBuffer} ${token}` : token;
            const lower = token.toLowerCase().replace(/[^a-z]/g, "");
            if (/[,;:]["')\]]?$/.test(token) || ["and", "but", "because", "so", "then", "which", "that"].includes(lower)) {
                clauses.push(clauseBuffer.trim());
                clauseBuffer = "";
            }
        });
        if (clauseBuffer.trim()) {
            clauses.push(clauseBuffer.trim());
        }
        let current = "";
        clauses.forEach((clause) => {
            const candidate = current ? `${current} ${clause}` : clause;
            if (candidate.length > 140 && current) {
                chunks.push(current);
                current = clause;
            } else {
                current = candidate;
            }
        });
        if (current) {
            chunks.push(current);
        }
    });
    return chunks;
}

function cancelConversationSpeech() {
    conversationState.speechToken += 1;
    if (conversationState.speechDelayTimerId) {
        clearTimeout(conversationState.speechDelayTimerId);
        conversationState.speechDelayTimerId = null;
    }
    window.speechSynthesis?.cancel();
}

function getChunkRate(baseRate, chunk, index) {
    const words = String(chunk || "").trim().split(/\s+/).filter(Boolean).length;
    const shortAdjustment = words <= 4 ? -0.05 : 0;
    const longAdjustment = words >= 18 ? 0.02 : 0;
    const rhythmAdjustment = (index % 3) * 0.01;
    return Math.max(0.86, Math.min(1.08, baseRate + shortAdjustment + longAdjustment + rhythmAdjustment));
}

function getChunkPitch(basePitch, index) {
    const rhythmAdjustment = index % 2 === 0 ? 0.01 : -0.01;
    return Math.max(0.86, Math.min(1.2, basePitch + rhythmAdjustment));
}

function speakConversationText(lineEn) {
    if (!window.speechSynthesis) {
        return false;
    }
    const chunks = splitForNaturalSpeech(lineEn);
    if (!chunks.length) {
        return false;
    }
    const voice = conversationState.voiceGuest;
    const rate = 0.95;
    const pitch = 1.02;
    cancelConversationSpeech();

    chunks.forEach((chunk, index) => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = voice?.lang || "en-US";
        utterance.rate = getChunkRate(rate, chunk, index);
        utterance.pitch = getChunkPitch(pitch, index);
        utterance.volume = 0.98;
        if (voice) {
            utterance.voice = voice;
        }
        window.speechSynthesis.speak(utterance);
    });
    return true;
}


function normalizeVocabularySets(payload) {
    const source = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.categories)
            ? payload.categories
            : payload && typeof payload === "object" && Array.isArray(payload.drills)
                ? [payload]
                : null;
    if (!Array.isArray(source) || source.length === 0) {
        return null;
    }
    const normalized = source
        .map((category, index) => {
            const rawLabel = typeof category?.label === "string" ? category.label.trim() : "";
            const rawTitleEn = typeof category?.titleEn === "string" ? category.titleEn.trim() : "";
            const labelWithoutNumber = rawLabel.replace(/^\s*\d+\s*[.)-]?\s*/, "").trim();
            const labelKey = labelWithoutNumber.toLowerCase();
            const titleEnKey = rawTitleEn.toLowerCase();
            const derivedTitleEn =
                rawTitleEn ||
                VOCAB_TITLES_EN_BY_IT[labelKey] ||
                labelWithoutNumber ||
                `Category ${index + 1}`;
            const derivedTitleIt =
                VOCAB_TITLES_IT_BY_EN[titleEnKey] ||
                VOCAB_TITLES_IT_BY_EN[derivedTitleEn.toLowerCase()] ||
                labelWithoutNumber ||
                "Categoria";
            const label = `${index + 1}. ${derivedTitleIt}`;
            const titleEn = derivedTitleEn;
            const rawDrills = Array.isArray(category?.drills)
                ? category.drills
                : Array.isArray(category?.items)
                    ? category.items
                    : [];
            const drills = rawDrills
                .map((drill) => {
                    const question = typeof drill?.question === "string" ? drill.question.trim() : "";
                    const options = Array.isArray(drill?.options)
                        ? drill.options.filter((option) => typeof option === "string" && option.trim().length > 0)
                        : [];
                    const answer = typeof drill?.answer === "string" ? drill.answer.trim() : "";
                    const rawDifficulty = typeof drill?.difficulty === "string" ? drill.difficulty.toLowerCase() : "medium";
                    const difficulty = ["easy", "medium", "hard"].includes(rawDifficulty) ? rawDifficulty : "medium";
                    if (!question || options.length < 2 || !answer) {
                        return null;
                    }
                    return { question, options, answer, difficulty };
                })
                .filter(Boolean);
            if (drills.length === 0) {
                return null;
            }
            return { label, titleEn, drills };
        })
        .filter(Boolean);
    return normalized.length > 0 ? normalized : null;
}

function mergeVocabularyCategories(baseCategories, extraCategories) {
    const merged = [...baseCategories];
    const existingKeys = new Set(
        baseCategories.map((category) => `${category.label.toLowerCase()}::${category.titleEn.toLowerCase()}`)
    );
    extraCategories.forEach((category) => {
        const key = `${category.label.toLowerCase()}::${category.titleEn.toLowerCase()}`;
        if (!existingKeys.has(key)) {
            merged.push(category);
            existingKeys.add(key);
        }
    });
    return merged;
}

async function loadVocabularySetsFromJson() {
    let loadedSets = null;
    for (const url of VOCAB_LESSON_CANDIDATE_URLS) {
        try {
            const response = await fetch(url, { cache: "no-cache" });
            if (!response.ok) {
                continue;
            }
            const data = await response.json();
            const normalized = normalizeVocabularySets(data);
            if (normalized) {
                loadedSets = normalized;
                break;
            }
        } catch {
            // Continue with next candidate source.
        }
    }

    if (!loadedSets) {
        return false;
    }

    for (const url of VOCAB_EXTRA_CATEGORY_URLS) {
        try {
            const response = await fetch(url, { cache: "no-cache" });
            if (!response.ok) {
                continue;
            }
            const data = await response.json();
            const extraCategories = normalizeVocabularySets(data);
            if (extraCategories) {
                loadedSets = mergeVocabularyCategories(loadedSets, extraCategories);
            }
        } catch {
            // Ignore optional extra vocabulary sources.
        }
    }

    vocabularySets = loadedSets;
    return true;
}

function getVocabularyDrills(category, difficulty, minimum = VOCAB_DRILLS_PER_ROUND) {
    const info = getVocabularyRoundInfo(category, difficulty, minimum);
    const combined = info.combined;
    if (combined.length === 0) {
        return [];
    }
    const pageSize = Math.max(1, minimum);
    const start = info.roundIndex * pageSize;
    const end = start + pageSize;
    return combined.slice(start, end).map((drill) => ({
        question: drill.question,
        options: [...drill.options],
        answer: drill.answer
    }));
}

function getVocabularyRoundInfo(category, difficulty, pageSize = VOCAB_DRILLS_PER_ROUND) {
    if (!category?.drills?.length) {
        return {
            combined: [],
            totalSets: 1,
            roundIndex: 0,
            currentSet: 1
        };
    }
    const preferred = category.drills.filter((drill) => drill.difficulty === difficulty);
    const combined = preferred.length > 0 ? preferred : category.drills;
    if (combined.length === 0) {
        return {
            combined: [],
            totalSets: 1,
            roundIndex: 0,
            currentSet: 1
        };
    }
    const safePageSize = Math.max(1, pageSize);
    const totalSets = Math.max(1, Math.ceil(combined.length / safePageSize));
    const roundIndex = ((currentVocabRound % totalSets) + totalSets) % totalSets;
    return {
        combined,
        totalSets,
        roundIndex,
        currentSet: roundIndex + 1
    };
}

function updateVocabSetButton(currentSet, totalSets) {
    const button = document.getElementById("next-word");
    if (!button) {
        return;
    }
    button.textContent = `Nuovo set ${currentSet}/${totalSets}`;
}

function updateVocabDifficultyButtons() {
    const easy = document.getElementById("vocab-difficulty-easy");
    const medium = document.getElementById("vocab-difficulty-medium");
    const hard = document.getElementById("vocab-difficulty-hard");
    const mapping = [
        ["easy", easy],
        ["medium", medium],
        ["hard", hard]
    ];
    mapping.forEach(([value, button]) => {
        if (!button) {
            return;
        }
        button.classList.toggle("is-active", currentVocabDifficulty === value);
    });
}

function renderVocabulary() {
    const category = vocabularySets[currentVocabCategory];
    if (!category || !Array.isArray(category.drills) || category.drills.length === 0) {
        return;
    }

    const lessonTitleEl = document.getElementById("vocab-lesson-title");
    if (lessonTitleEl) {
        lessonTitleEl.innerHTML = "";
        const meta = document.createElement("span");
        meta.className = "grammar-lesson-meta-inline";
        meta.textContent = `${currentVocabCategory + 1}/${vocabularySets.length}. `;
        const title = document.createElement("span");
        title.className = "grammar-lesson-name-inline";
        title.textContent = category.titleEn.toUpperCase();
        lessonTitleEl.append(meta, title);
    }
    updateVocabDifficultyButtons();

    const questionEl = document.getElementById("vocab-question");
    if (questionEl) {
        questionEl.textContent = "";
    }
    const feedback = document.getElementById("vocab-feedback");
    if (feedback) {
        feedback.textContent = "";
    }
    const resetVocabBtn = document.getElementById("reset-vocab-drills");
    if (resetVocabBtn instanceof HTMLButtonElement) {
        resetVocabBtn.hidden = true;
        resetVocabBtn.disabled = true;
        resetVocabBtn.title = "Completa tutte le domande per sbloccare il reset.";
    }
    const optionsWrap = document.getElementById("vocab-options");
    optionsWrap.innerHTML = "";

    const roundInfo = getVocabularyRoundInfo(category, currentVocabDifficulty);
    updateVocabSetButton(roundInfo.currentSet, roundInfo.totalSets);
    const drills = getVocabularyDrills(category, currentVocabDifficulty);
    const answersByIndex = new Map();
    const drillBlocks = [];
    const drillRows = [];
    let hasFinalReview = false;

    const evaluateAllDrills = () => {
        if (hasFinalReview || answersByIndex.size < drills.length) {
            return;
        }
        hasFinalReview = true;

        let correctCount = 0;
        drills.forEach((drill, index) => {
            const selected = answersByIndex.get(index);
            const isCorrect = selected === drill.answer;
            if (isCorrect) {
                correctCount += 1;
            }
            drillBlocks[index]?.classList.add(isCorrect ? "is-correct" : "is-wrong");
            drillRows[index]?.querySelectorAll("button").forEach((btn) => {
                const btnValue = (btn.textContent || "").trim().toLowerCase();
                const answerValue = String(drill.answer || "").trim().toLowerCase();
                if (!isCorrect && btnValue === answerValue) {
                    btn.classList.add("is-correct-answer");
                }
                btn.disabled = true;
            });
        });

        addPoints("vocabulary");
        addCorrectAnswerBonus("vocabulary", correctCount);
        recordAnswerStats(correctCount, drills.length, "vocabulary");
        if (feedback) {
            feedback.textContent = `Risultato finale: ${correctCount}/${drills.length} corrette (${currentVocabDifficulty}).`;
        }
        if (resetVocabBtn instanceof HTMLButtonElement) {
            resetVocabBtn.hidden = false;
            resetVocabBtn.disabled = false;
            resetVocabBtn.title = "";
        }
    };

    drills.forEach((drill, drillIndex) => {
        const block = document.createElement("article");
        block.className = "grammar-drill";
        drillBlocks.push(block);

        const question = document.createElement("p");
        question.className = "grammar-question";
        const questionNumber = `${drillIndex + 1}. `;
        question.textContent = `${questionNumber}${drill.question}`;
        block.appendChild(question);

        const row = document.createElement("div");
        row.className = "button-row";
        drillRows.push(row);
        drill.options.forEach((option) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = option;
            button.addEventListener("click", () => {
                if (hasFinalReview) {
                    return;
                }
                answersByIndex.set(drillIndex, option);
                block.classList.add("is-answered");
                row.querySelectorAll("button").forEach((btn) => {
                    btn.classList.toggle("is-selected", btn === button);
                });

                if (/_{3,}/.test(drill.question)) {
                    const blankMatch = drill.question.match(/_{3,}/);
                    if (blankMatch && typeof blankMatch.index === "number") {
                        const before = drill.question.slice(0, blankMatch.index);
                        const after = drill.question.slice(blankMatch.index + blankMatch[0].length);
                        question.textContent = "";
                        question.append(document.createTextNode(`${questionNumber}${before}`));
                        const filledWord = document.createElement("span");
                        filledWord.className = "grammar-filled-word";
                        filledWord.textContent = option;
                        question.appendChild(filledWord);
                        question.append(document.createTextNode(after));
                    }
                }

                if (feedback) {
                    feedback.textContent = `Risposte compilate: ${answersByIndex.size}/${drills.length}.`;
                }
                evaluateAllDrills();
            });
            row.appendChild(button);
        });
        block.appendChild(row);
        optionsWrap.appendChild(block);
    });
}

function populateVocabularyCategoryMenu() {
    const select = document.getElementById("vocab-category-select");
    if (!(select instanceof HTMLSelectElement)) {
        return;
    }
    select.innerHTML = "";
    vocabularySets.forEach((set, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        const cleanLabel = String(set.label || "Categoria").replace(/^\s*\d+\s*[.)-]?\s*/, "").trim();
        option.textContent = `${index + 1}. ${cleanLabel}`;
        select.appendChild(option);
    });
    select.value = String(currentVocabCategory);
}

function loadGrammarPathState() {
    const raw = localStorage.getItem(GRAMMAR_PATH_STORAGE_KEY);
    if (!raw) {
        return;
    }
    try {
        const parsed = JSON.parse(raw);
        grammarPath.mode = parsed.mode === "review" ? "review" : "ordered";
        grammarPath.startDate = typeof parsed.startDate === "string" ? parsed.startDate : getTodayKey();
        const completed = Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [];
        grammarPath.completedLessonIds = new Set(completed.filter((id) => Number.isInteger(id)));
    } catch {
        grammarPath.mode = "ordered";
        grammarPath.startDate = getTodayKey();
        grammarPath.completedLessonIds = new Set();
    }
}

function saveGrammarPathState() {
    localStorage.setItem(
        GRAMMAR_PATH_STORAGE_KEY,
        JSON.stringify({
            mode: grammarPath.mode,
            startDate: grammarPath.startDate,
            completedLessonIds: Array.from(grammarPath.completedLessonIds)
        })
    );
}

function daysBetween(fromDate, toDate) {
    const start = new Date(`${fromDate}T00:00:00`);
    const end = new Date(`${toDate}T00:00:00`);
    const diffMs = end.getTime() - start.getTime();
    return Math.max(0, Math.floor(diffMs / 86400000));
}

function getOrderedUnlockedIndex() {
    const dayOffset = daysBetween(grammarPath.startDate, getTodayKey());
    return Math.min(grammarLessons.length - 1, dayOffset);
}

function isLessonUnlocked(index) {
    if (grammarPath.mode === "review") {
        return true;
    }
    return index <= getOrderedUnlockedIndex();
}

function canOpenNextGrammarLesson() {
    if (grammarLessons.length === 0) {
        return false;
    }
    const nextIndex = (currentGrammarLesson + 1) % grammarLessons.length;
    return isLessonUnlocked(nextIndex);
}

function updateNextGrammarButtonState() {
    const nextBtn = document.getElementById("next-grammar");
    if (!(nextBtn instanceof HTMLButtonElement)) {
        return;
    }
    const canGoNext = canOpenNextGrammarLesson();
    nextBtn.disabled = !canGoNext;
    if (!canGoNext && grammarPath.mode === "ordered") {
        nextBtn.title = "Prossimo capitolo bloccato in modalità Graduale.";
    } else {
        nextBtn.title = "";
    }
}

function updateGrammarModeButtons() {
    const orderedBtn = document.getElementById("grammar-mode-ordered");
    const reviewBtn = document.getElementById("grammar-mode-review");
    if (!orderedBtn || !reviewBtn) {
        return;
    }
    const orderedActive = grammarPath.mode === "ordered";
    orderedBtn.classList.toggle("is-active", orderedActive);
    reviewBtn.classList.toggle("is-active", !orderedActive);
}

function populateGrammarChapterMenu() {
    const select = document.getElementById("grammar-chapter-select");
    if (!(select instanceof HTMLSelectElement)) {
        return;
    }
    select.innerHTML = "";
    const unlockedMax = getOrderedUnlockedIndex();
    grammarLessons.forEach((lesson, index) => {
        const option = document.createElement("option");
        const completedMark = grammarPath.completedLessonIds.has(lesson.id) ? "✓ " : "";
        const labelTitle = grammarLessonTitlesIt[lesson.id] || lesson.title;
        option.value = String(index);
        option.textContent = `${completedMark}${lesson.id}. ${labelTitle}`;
        option.disabled = grammarPath.mode === "ordered" && index > unlockedMax;
        select.appendChild(option);
    });
    if (!isLessonUnlocked(currentGrammarLesson)) {
        currentGrammarLesson = unlockedMax;
    }
    select.value = String(currentGrammarLesson);
}

function renderGrammarPathNote() {
    const note = document.getElementById("grammar-path-note");
    if (!note) {
        return;
    }
    if (grammarPath.mode === "review") {
        note.textContent = "Modalita ripasso: puoi aprire qualsiasi capitolo in qualsiasi ordine.";
        return;
    }
    const unlocked = getOrderedUnlockedIndex();
    note.textContent = `Percorso consigliato: progressivo.`;
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pickTokenForBlank(text, tokenPool, seed) {
    for (let i = 0; i < tokenPool.length; i += 1) {
        const token = tokenPool[(seed + i) % tokenPool.length];
        const tokenPattern = new RegExp(`\\b${escapeRegExp(token)}\\b`, "i");
        if (tokenPattern.test(text)) {
            return token;
        }
    }
    return null;
}

function buildDistractors(answer, tokenPool) {
    const cleanAnswer = String(answer || "").trim();
    const answerLower = cleanAnswer.toLowerCase();
    const pronouns = ["i", "you", "he", "she", "it", "we", "they"];
    const beForms = ["am", "is", "are", "was", "were"];
    const candidates = [];
    
    if (pronouns.includes(answerLower)) {
        candidates.push(...pronouns.filter((item) => item !== answerLower));
    }
    if (beForms.includes(answerLower)) {
        candidates.push(...beForms.filter((item) => item !== answerLower));
    }
    if (/^[a-z']+$/i.test(cleanAnswer) && cleanAnswer.length > 2) {
        candidates.push(`${cleanAnswer}s`, `${cleanAnswer}ing`, `${cleanAnswer}ed`);
        if (cleanAnswer.endsWith("s") && cleanAnswer.length > 3) {
            candidates.push(cleanAnswer.slice(0, -1));
        }
    }
    candidates.push(
        ...tokenPool.filter((token) => token.toLowerCase() !== answerLower)
    );
    
    const deduped = [];
    candidates.forEach((item) => {
        const normalized = String(item || "").trim().toLowerCase();
        if (!normalized || normalized === answerLower) {
            return;
        }
        if (!deduped.some((saved) => saved.toLowerCase() === normalized)) {
            deduped.push(item);
        }
    });
    return deduped.slice(0, 2);
}

function buildClozeFromText(text, tokenPool, seed, prefix, forcedAnswer = null) {
    const chosen = forcedAnswer || pickTokenForBlank(text, tokenPool, seed);
    const fallbackWords = text.match(/[A-Za-z']+/g) || [];
    const answer = chosen || fallbackWords.find((word) => word.length > 2) || fallbackWords[0] || "";
    if (!answer) {
        return null;
    }
    
    const answerPattern = new RegExp(`\\b${escapeRegExp(answer)}\\b`, "i");
    if (!answerPattern.test(text)) {
        return null;
    }
    const sentence = text.replace(answerPattern, "_____");
    if (!sentence.includes("_____")) {
        return null;
    }
    
    const cleanAnswer = answer;
    const distractors = buildDistractors(cleanAnswer, tokenPool);
    if (distractors.length < 2) {
        const fallbackDistractors = fallbackWords
        .filter((word) => word.toLowerCase() !== cleanAnswer.toLowerCase())
        .filter((word, idx, arr) => arr.findIndex((item) => item.toLowerCase() === word.toLowerCase()) === idx);
        fallbackDistractors.forEach((word) => {
            if (distractors.length < 2) {
                distractors.push(word);
            }
        });
    }
    while (distractors.length < 2) {
        distractors.push(`${cleanAnswer}${distractors.length + 1}`);
    }
    
    const options = [cleanAnswer, ...distractors];
    const rotation = seed % options.length;
    const rotated = options.slice(rotation).concat(options.slice(0, rotation));
    
    const pronounSet = new Set(["i", "you", "he", "she", "it", "we", "they"]);
    if (sentence.startsWith("_____") && pronounSet.has(cleanAnswer.toLowerCase())) {
        const afterBlank = sentence.replace(/^_____/, "").trim();
        const nextWord = (afterBlank.match(/^[A-Za-z']+/) || [""])[0].toLowerCase();
        const beAndAux = new Set(["am", "is", "are", "was", "were", "has", "does"]);
        const isLikelyAmbiguous = nextWord && !beAndAux.has(nextWord) && !nextWord.endsWith("s");
        if (isLikelyAmbiguous) {
            return null;
        }
    }
    
    return {
        question: `${prefix} ${sentence}`,
        options: rotated,
        answer: cleanAnswer
    };
}

function getClozeCandidates(text, tokenPool) {
    const candidates = [];
    tokenPool.forEach((token) => {
        const tokenPattern = new RegExp(`\\b${escapeRegExp(token)}\\b`, "i");
        if (tokenPattern.test(text)) {
            candidates.push(token);
        }
    });
    
    const stopWords = new Set(["the", "a", "an", "to", "in", "on", "at", "of", "and", "or", "is", "are"]);
    const fallbackWords = (text.match(/[A-Za-z']+/g) || [])
    .filter((word) => word.length >= 4)
    .filter((word) => !stopWords.has(word.toLowerCase()));
    fallbackWords.forEach((word) => candidates.push(word));
    
    const unique = [];
    candidates.forEach((item) => {
        if (!unique.some((saved) => saved.toLowerCase() === item.toLowerCase())) {
            unique.push(item);
        }
    });
    return unique;
}

function getLessonDrills(lessonIndex, minimum = 10) {
    const lesson = grammarLessons[lessonIndex];
    if (!lesson) {
        return [];
    }
    
    return lesson.drills.map((drill) => ({
        question: drill.question,
        options: [...drill.options],
        answer: drill.answer
    }));
}

function renderGrammarLesson() {
    const lesson = grammarLessons[currentGrammarLesson];
    if (!lesson) {
        updateNextGrammarButtonState();
        return;
    }
    updateNextGrammarButtonState();
    
    const lessonTitleEl = document.getElementById("grammar-lesson-title");
    if (lessonTitleEl) {
        lessonTitleEl.innerHTML = "";
        const meta = document.createElement("span");
        meta.className = "grammar-lesson-meta-inline";
        meta.textContent = `${lesson.id}/${grammarLessons.length}. `;
        const title = document.createElement("span");
        title.className = "grammar-lesson-name-inline";
        title.textContent = lesson.title.toUpperCase();
        lessonTitleEl.append(meta, title);
    }
    document.getElementById("grammar-lesson-rule").textContent = lesson.focus;
    document.getElementById("grammar-feedback").textContent = "";
    const resetGrammarBtn = document.getElementById("reset-grammar-drills");
    if (resetGrammarBtn instanceof HTMLButtonElement) {
        resetGrammarBtn.hidden = true;
        resetGrammarBtn.disabled = true;
        resetGrammarBtn.title = "Completa tutte le domande per sbloccare il reset.";
    }
    
    const deepList = document.getElementById("grammar-deep-list");
    const exampleList = document.getElementById("grammar-example-list");
    const optionsWrap = document.getElementById("grammar-options");
    if (!deepList || !exampleList || !optionsWrap) {
        return;
    }
    
    deepList.innerHTML = "";
    lesson.deepDive.forEach((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        deepList.appendChild(li);
    });
    
    exampleList.innerHTML = "";
    lesson.examples.forEach((ex) => {
        const li = document.createElement("li");
        li.textContent = ex;
        exampleList.appendChild(li);
    });
    
    optionsWrap.innerHTML = "";
    const exercisesHeading = document.createElement("h3");
    exercisesHeading.textContent = "ESERCIZI:";
    optionsWrap.appendChild(exercisesHeading);
    
    const drills = getLessonDrills(currentGrammarLesson, 10);
    const answersByIndex = new Map();
    const drillBlocks = [];
    const drillRows = [];
    let hasFinalReview = false;
    
    const evaluateAllDrills = () => {
        if (hasFinalReview || answersByIndex.size < drills.length) {
            return;
        }
        hasFinalReview = true;
        
        let correctCount = 0;
        drills.forEach((drill, index) => {
            const selected = answersByIndex.get(index);
            const isCorrect = selected === drill.answer;
            if (isCorrect) {
                correctCount += 1;
            }
            drillBlocks[index]?.classList.add(isCorrect ? "is-correct" : "is-wrong");
            drillRows[index]?.querySelectorAll("button").forEach((btn) => {
                const btnValue = (btn.textContent || "").trim().toLowerCase();
                const answerValue = String(drill.answer || "").trim().toLowerCase();
                if (!isCorrect && btnValue === answerValue) {
                    btn.classList.add("is-correct-answer");
                }
                btn.disabled = true;
            });
        });
        
        addPoints("grammar");
        addCorrectAnswerBonus("grammar", correctCount);
        const feedback = document.getElementById("grammar-feedback");
        recordAnswerStats(correctCount, drills.length, "grammar");
        if (feedback) {
            feedback.textContent = `Risultato finale: ${correctCount}/${drills.length} corrette.`;
        }
        if (resetGrammarBtn instanceof HTMLButtonElement) {
            resetGrammarBtn.hidden = false;
            resetGrammarBtn.disabled = false;
            resetGrammarBtn.title = "";
        }
    };
    
    drills.forEach((drill, drillIndex) => {
        const block = document.createElement("article");
        block.className = "grammar-drill";
        drillBlocks.push(block);
        
        const question = document.createElement("p");
        question.className = "grammar-question";
        const questionNumber = `${drillIndex + 1}. `;
        question.textContent = `${questionNumber}${drill.question}`;
        block.appendChild(question);
        
        const row = document.createElement("div");
        row.className = "button-row";
        drillRows.push(row);
        drill.options.forEach((option) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = option;
            button.addEventListener("click", () => {
                if (hasFinalReview) {
                    return;
                }
                
                answersByIndex.set(drillIndex, option);
                block.classList.add("is-answered");
                row.querySelectorAll("button").forEach((btn) => {
                    btn.classList.toggle("is-selected", btn === button);
                });
                
                if (/_{3,}/.test(drill.question)) {
                    const blankMatch = drill.question.match(/_{3,}/);
                    if (blankMatch && typeof blankMatch.index === "number") {
                        const before = drill.question.slice(0, blankMatch.index);
                        const after = drill.question.slice(blankMatch.index + blankMatch[0].length);
                        question.textContent = "";
                        question.append(document.createTextNode(`${questionNumber}${before}`));
                        const filledWord = document.createElement("span");
                        filledWord.className = "grammar-filled-word";
                        filledWord.textContent = option;
                        question.appendChild(filledWord);
                        question.append(document.createTextNode(after));
                    }
                }
                
                const feedback = document.getElementById("grammar-feedback");
                if (feedback) {
                    feedback.textContent = `Risposte compilate: ${answersByIndex.size}/${drills.length}.`;
                }
                
                evaluateAllDrills();
            });
            row.appendChild(button);
        });
        
        block.appendChild(row);
        optionsWrap.appendChild(block);
    });
}

function setGrammarMode(mode) {
    grammarPath.mode = mode === "review" ? "review" : "ordered";
    if (grammarPath.mode === "ordered" && !isLessonUnlocked(currentGrammarLesson)) {
        currentGrammarLesson = getOrderedUnlockedIndex();
    }
    updateGrammarModeButtons();
    populateGrammarChapterMenu();
    renderGrammarPathNote();
    renderGrammarLesson();
    updateNextGrammarButtonState();
    saveGrammarPathState();
}

function setCurrentGrammarLesson(index) {
    const safeIndex = Number.isInteger(index)
    ? Math.max(0, Math.min(grammarLessons.length - 1, index))
    : 0;
    const feedback = document.getElementById("grammar-feedback");
    if (!isLessonUnlocked(safeIndex)) {
        currentGrammarLesson = getOrderedUnlockedIndex();
        if (feedback) {
            feedback.textContent = "Capitolo bloccato nel percorso giornaliero. Passa a Ripasso libero per aprirlo subito.";
        }
    } else {
        currentGrammarLesson = safeIndex;
        if (feedback) {
            feedback.textContent = "";
        }
    }
    const select = document.getElementById("grammar-chapter-select");
    if (select) {
        select.value = String(currentGrammarLesson);
    }
    renderGrammarLesson();
    updateNextGrammarButtonState();
}

function markCurrentLessonCompleted() {
    const lesson = grammarLessons[currentGrammarLesson];
    if (!lesson) {
        return;
    }
    grammarPath.completedLessonIds.add(lesson.id);
    populateGrammarChapterMenu();
    updateNextGrammarButtonState();
    saveGrammarPathState();
}

function applyGridVisibility(visible) {
    const grid = document.getElementById("layout-grid");
    const toggle = document.getElementById("grid-toggle");
    grid.classList.toggle("is-visible", visible);
    toggle.setAttribute("aria-pressed", String(visible));
    toggle.textContent = visible ? "Grid 6: ON" : "Grid 6: OFF";
}

function hexToRgba(hex, alpha) {
    const value = hex.replace("#", "");
    const normalized = value.length === 3
    ? value.split("").map((char) => char + char).join("")
    : value;
    const int = parseInt(normalized, 16);
    const r = (int >> 16) & 255;
    const g = (int >> 8) & 255;
    const b = int & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function loadTheme() {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) {
        return { ...defaultTheme };
    }
    try {
        return { ...defaultTheme, ...JSON.parse(raw) };
    } catch {
        return { ...defaultTheme };
    }
}

function applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty("--grad-a", hexToRgba(theme.a, 0.38));
    root.style.setProperty("--grad-b", hexToRgba(theme.b, 0.34));
    root.style.setProperty("--grad-c", hexToRgba(theme.c, 0.30));
    root.style.setProperty("--grad-blob", hexToRgba(theme.blob, 0.14));
}

function initThemeControls() {
    const theme = loadTheme();
    applyTheme(theme);
    
    const inputs = {
        a: document.getElementById("theme-color-a"),
        b: document.getElementById("theme-color-b"),
        c: document.getElementById("theme-color-c"),
        blob: document.getElementById("theme-color-blob")
    };
    const resetButton = document.getElementById("theme-reset-btn");
    const updateThemeControlBorders = () => {
        Object.values(inputs).forEach((input) => {
            const label = input?.closest("label");
            if (!label || !(input instanceof HTMLInputElement)) {
                return;
            }
            label.style.borderBottomColor = input.value;
            label.style.color = input.value;
        });
    };
    
    Object.entries(inputs).forEach(([key, input]) => {
        input.value = theme[key];
        input.addEventListener("input", () => {
            theme[key] = input.value;
            applyTheme(theme);
            updateThemeControlBorders();
            localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
        });
    });

    updateThemeControlBorders();
    
    resetButton.addEventListener("click", () => {
        Object.assign(theme, defaultTheme);
        Object.entries(inputs).forEach(([key, input]) => {
            input.value = theme[key];
        });
        applyTheme(theme);
        updateThemeControlBorders();
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
    });
}

function setupAmbientAudio() {
    if (ambientAudio.initialized) {
        return;
    }
    const audioEl = new Audio(AMBIENT_AUDIO_SRC);
    audioEl.loop = true;
    audioEl.preload = "metadata";
    audioEl.playsInline = true;
    audioEl.setAttribute("aria-hidden", "true");
    audioEl.volume = Math.min(1, Math.max(0, getAmbientGain() / AMBIENT_VOLUME_MAX));
    ambientAudio.audioEl = audioEl;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
        const context = new AudioCtx();
        const sourceNode = context.createMediaElementSource(audioEl);
        const analyser = context.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.86;

        sourceNode.connect(analyser);
        sourceNode.connect(context.destination);

        ambientAudio.context = context;
        ambientAudio.sourceNode = sourceNode;
        ambientAudio.analyser = analyser;
        ambientAudio.analyserData = new Float32Array(analyser.fftSize);
    }

    ambientAudio.initialized = true;
}

function readAmbientEnergy() {
    if (!ambientAudio.audioEl || ambientAudio.audioEl.paused) {
        return 0;
    }
    const normalizedVolume = Math.min(1, Math.max(0, getAmbientGain() / AMBIENT_VOLUME_MAX));
    if (!ambientAudio.analyser || !ambientAudio.analyserData || normalizedVolume <= 0.0001) {
        return normalizedVolume * 0.28;
    }
    ambientAudio.analyser.getFloatTimeDomainData(ambientAudio.analyserData);
    let acc = 0;
    for (let i = 0; i < ambientAudio.analyserData.length; i += 1) {
        const value = ambientAudio.analyserData[i];
        acc += value * value;
    }
    const rms = Math.sqrt(acc / ambientAudio.analyserData.length);
    return Math.min(1, rms * 8.5 * normalizedVolume);
}

function rebuildCosmosStars() {
    if (!cosmosVisual.canvas) {
        return;
    }
    const area = window.innerWidth * window.innerHeight;
    const count = Math.max(120, Math.min(380, Math.floor(area / 5800)));
    cosmosVisual.stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        depth: 0.45 + Math.random() * 1.25,
        size: 0.35 + Math.random() * 1.45,
        twinkle: Math.random() * Math.PI * 2
    }));
}

function resizeCosmosCanvas() {
    if (!cosmosVisual.canvas || !cosmosVisual.ctx) {
        return;
    }
    const ratio = window.devicePixelRatio || 1;
    cosmosVisual.canvas.width = Math.floor(window.innerWidth * ratio);
    cosmosVisual.canvas.height = Math.floor(window.innerHeight * ratio);
    cosmosVisual.canvas.style.width = `${window.innerWidth}px`;
    cosmosVisual.canvas.style.height = `${window.innerHeight}px`;
    cosmosVisual.ctx.setTransform(1, 0, 0, 1, 0, 0);
    cosmosVisual.ctx.scale(ratio, ratio);
    rebuildCosmosStars();
}

function updateCosmosGradientDrift(now, energy) {
    if (now - cosmosVisual.lastGradientUpdate < 80) {
        return;
    }
    cosmosVisual.lastGradientUpdate = now;

    const t = now * 0.001;
    const sway = 1 + (energy * 0.55);
    const gradAX = 14 + Math.sin(t * 0.09) * 6.4 * sway;
    const gradAY = 18 + Math.cos(t * 0.075) * 5.6 * sway;
    const gradBX = 84 + Math.cos(t * 0.082) * 5.8 * sway;
    const gradBY = 22 + Math.sin(t * 0.071) * 5.9 * sway;
    const gradCX = 58 + Math.sin(t * 0.067) * 7.2 * sway;
    const gradCY = 86 + Math.cos(t * 0.086) * 6.2 * sway;

    const root = document.documentElement;
    root.style.setProperty("--grad-a-x", `${gradAX.toFixed(2)}%`);
    root.style.setProperty("--grad-a-y", `${gradAY.toFixed(2)}%`);
    root.style.setProperty("--grad-b-x", `${gradBX.toFixed(2)}%`);
    root.style.setProperty("--grad-b-y", `${gradBY.toFixed(2)}%`);
    root.style.setProperty("--grad-c-x", `${gradCX.toFixed(2)}%`);
    root.style.setProperty("--grad-c-y", `${gradCY.toFixed(2)}%`);
}

function drawCosmosFrame(now) {
    if (!cosmosVisual.ctx) {
        return;
    }
    
    const dt = Math.min(0.05, (now - cosmosVisual.lastTime) / 1000 || 0.016);
    cosmosVisual.lastTime = now;
    const targetEnergy = readAmbientEnergy();
    cosmosVisual.audioEnergy += (targetEnergy - cosmosVisual.audioEnergy) * 0.06;
    const energy = cosmosVisual.audioEnergy;
    
    const width = window.innerWidth;
    const height = window.innerHeight;
    cosmosVisual.phase += dt * (0.058 + energy * 0.02);
    updateCosmosGradientDrift(now, energy);
    
    const ctx = cosmosVisual.ctx;
    const coreX = width * (0.5 + Math.sin(cosmosVisual.phase * 0.28) * 0.09);
    const coreY = height * (0.46 + Math.cos(cosmosVisual.phase * 0.24) * 0.08);
    const radius = Math.max(width, height) * 0.95;
    const gradient = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, radius);
    gradient.addColorStop(0, "rgba(19, 35, 70, 0.52)");
    gradient.addColorStop(0.5, "rgba(9, 19, 43, 0.30)");
    gradient.addColorStop(1, "rgba(2, 5, 12, 0)");
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    const driftX = (2 + energy * 2.4) * dt;
    const driftY = (0.2 + energy * 0.2) * dt;
    for (let i = 0; i < cosmosVisual.stars.length; i += 1) {
        const star = cosmosVisual.stars[i];
        star.x -= driftX * star.depth;
        star.y += driftY * (0.16 + star.depth * 0.15);
        
        if (star.x < -8) {
            star.x = width + 8 + Math.random() * 10;
            star.y = Math.random() * height;
        }
        if (star.y > height + 5) {
            star.y = -5;
        }
        
        const alpha = 0.16 + (Math.sin(cosmosVisual.phase * 2 + star.twinkle) + 1) * 0.19;
        ctx.fillStyle = `rgba(233, 241, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * (0.86 + energy * 0.18), 0, Math.PI * 2);
        ctx.fill();
    }
    
    const nebulaX = width * (0.58 + Math.sin(cosmosVisual.phase * 0.18) * 0.12);
    const nebulaY = height * (0.56 + Math.cos(cosmosVisual.phase * 0.16) * 0.1);
    const nebula = ctx.createRadialGradient(nebulaX, nebulaY, 0, nebulaX, nebulaY, Math.max(width, height) * 0.78);
    nebula.addColorStop(0, `rgba(129, 164, 255, ${0.05 + energy * 0.05})`);
    nebula.addColorStop(0.6, "rgba(82, 120, 216, 0.02)");
    nebula.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);
    
    if (cosmosVisual.running) {
        cosmosVisual.rafId = window.requestAnimationFrame(drawCosmosFrame);
    } else {
        cosmosVisual.rafId = null;
    }
}

function initCosmosBackground() {
    const canvas = document.getElementById("cosmos-bg");
    if (!(canvas instanceof HTMLCanvasElement)) {
        return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        return;
    }
    cosmosVisual.canvas = canvas;
    cosmosVisual.ctx = ctx;
    cosmosVisual.lastTime = performance.now();
    resizeCosmosCanvas();
    setCosmosMotionState(localStorage.getItem(COSMOS_MOTION_STORAGE_KEY) !== "false", false);
}

function updateCosmosMotionButton() {
    const button = document.getElementById("cosmos-motion-btn");
    if (!button) {
        return;
    }
    button.setAttribute("aria-pressed", String(cosmosVisual.running));
    button.classList.toggle("is-on", cosmosVisual.running);
}

function setCosmosMotionState(enabled, persist = true) {
    cosmosVisual.running = Boolean(enabled);
    updateCosmosMotionButton();
    if (persist) {
        localStorage.setItem(COSMOS_MOTION_STORAGE_KEY, String(cosmosVisual.running));
    }
    if (cosmosVisual.running) {
        cosmosVisual.lastTime = performance.now();
        cosmosVisual.lastGradientUpdate = 0;
        if (!cosmosVisual.rafId) {
            cosmosVisual.rafId = window.requestAnimationFrame(drawCosmosFrame);
        }
        return;
    }
    if (cosmosVisual.rafId) {
        window.cancelAnimationFrame(cosmosVisual.rafId);
        cosmosVisual.rafId = null;
    }
}

function getAmbientGain() {
    return ambientAudio.volumeGain;
}

function updateAmbientVolumeControl() {
    const range = document.getElementById("ambient-volume-range");
    const wrap = range instanceof HTMLInputElement ? range.closest(".myspace-volume-wrap") : null;
    if (!(range instanceof HTMLInputElement)) {
        return;
    }
    range.value = String(ambientAudio.volumeGain);
    wrap?.classList.toggle("is-off", ambientAudio.volumeGain <= 0.0001);
}

function normalizeAmbientVolume(rawValue) {
    const value = Number(rawValue);
    if (!Number.isFinite(value)) {
        return AMBIENT_VOLUME_DEFAULT;
    }
    // Backward-compatibility for previously stored discrete values 0/1/2.
    if (value >= 0 && value <= 2 && Number.isInteger(value)) {
        if (value === 0) {
            return AMBIENT_VOLUME_MIN;
        }
        if (value === 2) {
            return AMBIENT_VOLUME_MAX;
        }
        return AMBIENT_VOLUME_DEFAULT;
    }
    return Math.min(AMBIENT_VOLUME_MAX, Math.max(AMBIENT_VOLUME_MIN, value));
}

function setAmbientVolumeValue(value, persist = true) {
    ambientAudio.volumeGain = normalizeAmbientVolume(value);
    if (persist) {
        localStorage.setItem(AMBIENT_VOLUME_STORAGE_KEY, String(ambientAudio.volumeGain));
    }
    updateAmbientVolumeControl();
    applyAmbientFromVolume();
}

function applyAmbientFromVolume() {
    const enabled = getAmbientGain() > 0.0001;
    setupAmbientAudio();
    if (!ambientAudio.audioEl) {
        return;
    }
    ambientAudio.audioEl.volume = Math.min(1, Math.max(0, getAmbientGain() / AMBIENT_VOLUME_MAX));

    if (enabled) {
        const startPlayback = () => ambientAudio.audioEl.play().catch(() => {});
        if (ambientAudio.context && ambientAudio.context.state === "suspended") {
            ambientAudio.context.resume().then(startPlayback).catch(() => {});
        } else {
            startPlayback();
        }
    } else {
        ambientAudio.audioEl.pause();
    }
}

function initAmbientControl() {
    const volumeRange = document.getElementById("ambient-volume-range");
    const savedVolume = Number.parseFloat(localStorage.getItem(AMBIENT_VOLUME_STORAGE_KEY) || "");
    setAmbientVolumeValue(savedVolume, false);
    
    if (volumeRange instanceof HTMLInputElement) {
        volumeRange.addEventListener("input", () => {
            const next = Number.parseFloat(volumeRange.value);
            setAmbientVolumeValue(next);
        });
    }
}

function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
        let hasRefreshed = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
            if (hasRefreshed) {
                return;
            }
            hasRefreshed = true;
            window.location.reload();
        });
        
        navigator.serviceWorker.register("./sw.js").then((registration) => {
            if (registration.waiting) {
                registration.waiting.postMessage({ type: "SKIP_WAITING" });
            }
            
            registration.addEventListener("updatefound", () => {
                const newWorker = registration.installing;
                if (!newWorker) {
                    return;
                }
                newWorker.addEventListener("statechange", () => {
                    if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                        newWorker.postMessage({ type: "SKIP_WAITING" });
                    }
                });
            });
        }).catch(() => {});
    }
}

async function init() {
    await loadGrammarLessonsFromJson();
    await loadVocabularySetsFromJson();
    const progress = loadProgress();
    loadGrammarPathState();
    getDailyState(progress);
    saveProgress(progress);
    updateUI(progress);
    startDailyPracticeTracker();
    document.addEventListener("visibilitychange", () => {
        practiceTracker.lastTickMs = Date.now();
        updateDailyPracticeRing();
    });
    
    document.querySelectorAll("[data-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;
            showSection(targetId);
            setActiveNavButton(targetId);
        });
    });
    
    document.getElementById("scenario").addEventListener("change", setScenarioPrompt);
    document.getElementById("conversation-live-start")?.addEventListener("click", () => {
        startConversationLiveSession();
    });
    document.getElementById("conversation-live-talk")?.addEventListener("click", () => {
        handleConversationLiveTalk();
    });
    document.getElementById("conversation-live-stop")?.addEventListener("click", stopConversationLiveSession);
    document.getElementById("conversation-difficulty-easy")?.addEventListener("click", () => {
        setConversationDifficulty("easy");
    });
    document.getElementById("conversation-difficulty-medium")?.addEventListener("click", () => {
        setConversationDifficulty("medium");
    });
    document.getElementById("conversation-difficulty-hard")?.addEventListener("click", () => {
        setConversationDifficulty("hard");
    });
    if (window.speechSynthesis) {
        refreshConversationVoices();
        window.speechSynthesis.addEventListener("voiceschanged", refreshConversationVoices);
    }
    refreshConversationRecognitionSupport();
    
    document.getElementById("vocab-category-select")?.addEventListener("change", (event) => {
        const index = Number.parseInt(event.target.value, 10);
        currentVocabCategory = Number.isInteger(index)
            ? Math.max(0, Math.min(vocabularySets.length - 1, index))
            : 0;
        currentVocabRound = 0;
        renderVocabulary();
    });
    document.getElementById("vocab-difficulty-easy")?.addEventListener("click", () => {
        currentVocabDifficulty = "easy";
        currentVocabRound = 0;
        renderVocabulary();
    });
    document.getElementById("vocab-difficulty-medium")?.addEventListener("click", () => {
        currentVocabDifficulty = "medium";
        currentVocabRound = 0;
        renderVocabulary();
    });
    document.getElementById("vocab-difficulty-hard")?.addEventListener("click", () => {
        currentVocabDifficulty = "hard";
        currentVocabRound = 0;
        renderVocabulary();
    });
    document.getElementById("next-word").addEventListener("click", () => {
        const drills = vocabularySets[currentVocabCategory]?.drills || [];
        if (drills.length === 0) {
            return;
        }
        const roundInfo = getVocabularyRoundInfo(vocabularySets[currentVocabCategory], currentVocabDifficulty);
        currentVocabRound = (roundInfo.roundIndex + 1) % roundInfo.totalSets;
        renderVocabulary();
    });
    document.getElementById("reset-vocab-drills")?.addEventListener("click", () => {
        renderVocabulary();
        const feedback = document.getElementById("vocab-feedback");
        if (feedback) {
            feedback.textContent = "Esercizi resettati. Puoi rifare il set corrente.";
        }
    });
    
    document.getElementById("grammar-chapter-select")?.addEventListener("change", (event) => {
        const index = Number.parseInt(event.target.value, 10);
        setCurrentGrammarLesson(index);
    });
    document.getElementById("grammar-mode-ordered")?.addEventListener("click", () => {
        setGrammarMode("ordered");
    });
    document.getElementById("grammar-mode-review")?.addEventListener("click", () => {
        setGrammarMode("review");
    });
    document.getElementById("next-grammar").addEventListener("click", () => {
        if (!canOpenNextGrammarLesson()) {
            const feedback = document.getElementById("grammar-feedback");
            if (feedback) {
                feedback.textContent = "Prossimo capitolo non ancora sbloccato in modalità Graduale.";
            }
            updateNextGrammarButtonState();
            return;
        }
        const nextIndex = currentGrammarLesson + 1;
        setCurrentGrammarLesson(nextIndex >= grammarLessons.length ? 0 : nextIndex);
    });
    document.getElementById("complete-grammar").addEventListener("click", () => {
        markCurrentLessonCompleted();
        addPoints("grammar");
    });
    document.getElementById("reset-grammar-drills")?.addEventListener("click", () => {
        renderGrammarLesson();
        const feedback = document.getElementById("grammar-feedback");
        if (feedback) {
            feedback.textContent = "Esercizi resettati. Puoi rifare il capitolo corrente.";
        }
    });
    document.getElementById("reset-stats-btn")?.addEventListener("click", resetAllStatistics);
    
    const gridToggle = document.getElementById("grid-toggle");
    const gridVisible = localStorage.getItem(GRID_STORAGE_KEY) === "true";
    applyGridVisibility(gridVisible);
    gridToggle.addEventListener("click", () => {
        const isVisible = !document.getElementById("layout-grid").classList.contains("is-visible");
        applyGridVisibility(isVisible);
        localStorage.setItem(GRID_STORAGE_KEY, String(isVisible));
    });
    
    setScenarioPrompt();
    populateVocabularyCategoryMenu();
    renderVocabulary();
    currentGrammarLesson = grammarPath.mode === "ordered" ? getOrderedUnlockedIndex() : 0;
    updateGrammarModeButtons();
    populateGrammarChapterMenu();
    renderGrammarPathNote();
    renderGrammarLesson();
    showSection("conversation-section");
    setActiveNavButton("conversation-section");
    initCosmosBackground();
    initThemeControls();
    initAmbientControl();
    setCosmosMotionState(localStorage.getItem(COSMOS_MOTION_STORAGE_KEY) !== "false", false);
    document.getElementById("cosmos-motion-btn")?.addEventListener("click", () => {
        setCosmosMotionState(!cosmosVisual.running);
    });
    window.addEventListener("resize", () => {
        resizeCosmosCanvas();
        const activeButton = document.querySelector(".bottom-nav button.is-active");
        if (activeButton) {
            moveNavGlass(activeButton.dataset.target);
        }
    });
    registerServiceWorker();
}

document.addEventListener("DOMContentLoaded", init);
