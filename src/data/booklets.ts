export type CollectionKey = 'culture' | 'software_engineering';
export type VocabCategory = 'noun' | 'verb' | 'adjective' | 'connector';

export interface SeriesTopic {
  id: number;
  topic: string;
  label: string;
  germanLabel: string;
  collection: CollectionKey;
  family: string;
  familyLabel: string;
  starter: string;
  sentence: string;
  englishSentence: string;
  status: 'ready' | 'planned';
}

export interface VocabItem {
  id: string;
  german: string;
  displayWord: string;
  article?: 'der' | 'die' | 'das' | 'die (Pl.)';
  plural?: string;
  category: VocabCategory;
  english: string;
  pronunciation: string;
  note: string;
  sceneNumber: number;
  matchTokens: string[];
}

export interface StorySegment {
  text: string;
  kind: 'plain' | 'connector' | 'verb-end' | 'comma';
  vocabId?: string;
}

export interface StorySentence {
  german: string;
  english: string;
  segments: StorySegment[];
  hasGrammarHighlight?: boolean;
}

export interface StoryScene {
  sceneNumber: number;
  germanTitle: string;
  englishTitle: string;
  imagePath: string;
  imageAlt: string;
  timeOfDay: string;
  caption: string;
  sentences: StorySentence[];
  focusVocabIds: string[];
}

export interface ClauseBreakdown {
  id: string;
  label: string;
  sceneNumber: number;
  mainClause: string;
  connector: string;
  middleField: string;
  verbEnd: string;
  english: string;
  explanation: string;
}

export interface VerbPracticeItem {
  id: string;
  promptBefore: string;
  connector: string;
  middleWords: string[];
  targetVerb: string;
  english: string;
  correctSlotIndex: number; // index inside slots array (always last for Nebensatz Verb-Letzt)
  hint: string;
}

export const SERIES_STYLE_ANCHOR =
  "Warm editorial children's book illustration, gouache and ink texture, rich daylight and lantern shadows, expressive characters, no text overlays.";

export const SERIES_GRAMMAR_RULE = 'Nebensatz Verb-Letzt with comma separation';

export const COVER_IMAGE_PATH = '/src/assets/images/cocoa_cover_harvest_1798372962782.jpg';

export const SERIES_TOPICS: SeriesTopic[] = [
  {
    id: 1,
    topic: 'cocoa_farming',
    label: 'Cocoa Farming',
    germanLabel: 'Kakaoanbau',
    collection: 'culture',
    family: 'subordinating',
    familyLabel: 'Subordinating clause',
    starter: 'damit',
    sentence: 'Die Kakaobohnen werden getrocknet, damit sie ihr Aroma behalten.',
    englishSentence: 'The cocoa beans are dried so that they keep their aroma.',
    status: 'ready',
  },
  {
    id: 2,
    topic: 'compound_house',
    label: 'Compound House',
    germanLabel: 'Das Hofhaus',
    collection: 'culture',
    family: 'subordinating',
    familyLabel: 'Subordinating clause',
    starter: 'sobald',
    sentence: 'Im Hof wird es laut, sobald alle Nachbarn gleichzeitig kochen.',
    englishSentence: 'It gets loud in the courtyard as soon as all the neighbors cook at once.',
    status: 'planned',
  },
  {
    id: 3,
    topic: 'extended_family',
    label: 'Extended Family',
    germanLabel: 'Die Großfamilie',
    collection: 'culture',
    family: 'relative',
    familyLabel: 'Relative clause (Dative)',
    starter: 'der (Dat.)',
    sentence: 'Die Tante, der wir gestern geholfen haben, bringt Plantain mit.',
    englishSentence: 'The aunt whom we helped yesterday is bringing plantain.',
    status: 'planned',
  },
  {
    id: 4,
    topic: 'naming_ceremony',
    label: 'Naming Ceremony',
    germanLabel: 'Die Namensgebung',
    collection: 'culture',
    family: 'indirect_w',
    familyLabel: 'Indirect W-question',
    starter: 'wie',
    sentence: 'Alle warten gespannt, wie der Älteste das Kind nennt.',
    englishSentence: 'Everyone waits eagerly to hear what the elder names the child.',
    status: 'planned',
  },
  {
    id: 5,
    topic: 'kente_cloth',
    label: 'Kente Cloth',
    germanLabel: 'Der Kente-Stoff',
    collection: 'culture',
    family: 'relative_prep',
    familyLabel: 'Prepositional relative clause',
    starter: 'aus dem',
    sentence: 'Das Muster, aus dem der Weber die Geschichte liest, ist uralt.',
    englishSentence: 'The pattern from which the weaver reads the story is ancient.',
    status: 'planned',
  },
  {
    id: 6,
    topic: 'day_names',
    label: 'Day Names',
    germanLabel: 'Tagesnamen',
    collection: 'culture',
    family: 'subordinating',
    familyLabel: 'Subordinating clause',
    starter: 'wenn',
    sentence: 'Wenn ein Junge an einem Freitag geboren wird, heißt er Kofi.',
    englishSentence: 'When a boy is born on a Friday, he is called Kofi.',
    status: 'planned',
  },
  {
    id: 7,
    topic: 'birth_order_names',
    label: 'Birth Order Names',
    germanLabel: 'Geburtsfolgenamen',
    collection: 'culture',
    family: 'correlative',
    familyLabel: 'Correlative clause',
    starter: 'je ... desto',
    sentence: 'Je mehr Kinder zur Familie gehören, desto bunter werden die Spitznamen.',
    englishSentence: 'The more children belong to the family, the more colorful the nicknames become.',
    status: 'planned',
  },
  {
    id: 8,
    topic: 'standup',
    label: 'Daily Standup',
    germanLabel: 'Das Daily Standup',
    collection: 'software_engineering',
    family: 'subordinating',
    familyLabel: 'Subordinating clause',
    starter: 'weil',
    sentence: 'Wir verschieben das Ticket, weil die API noch fehlt.',
    englishSentence: 'We are moving the ticket because the API is still missing.',
    status: 'planned',
  },
  {
    id: 9,
    topic: 'pull_request',
    label: 'Pull Request',
    germanLabel: 'Der Pull Request',
    collection: 'software_engineering',
    family: 'relative',
    familyLabel: 'Relative clause (Accusative)',
    starter: 'den',
    sentence: 'Das ist der PR, den ich heute Morgen gereviewt habe.',
    englishSentence: 'That is the PR that I reviewed this morning.',
    status: 'planned',
  },
  {
    id: 10,
    topic: 'git_conflict',
    label: 'Git Conflict',
    germanLabel: 'Der Git-Konflikt',
    collection: 'software_engineering',
    family: 'indirect_w',
    familyLabel: 'Indirect W-question',
    starter: 'warum',
    sentence: 'Niemand weiß, warum die Konflikte in main aufgetaucht sind.',
    englishSentence: 'Nobody knows why the conflicts appeared in main.',
    status: 'planned',
  },
  {
    id: 11,
    topic: 'team_management',
    label: 'Team Management',
    germanLabel: 'Teamführung',
    collection: 'software_engineering',
    family: 'correlative',
    familyLabel: 'Correlative clause',
    starter: 'je ... desto',
    sentence: 'Je klarer die Ziele sind, desto ruhiger läuft der Sprint.',
    englishSentence: 'The clearer the goals are, the calmer the sprint runs.',
    status: 'planned',
  },
];

export const COCOA_VOCABULARY: VocabItem[] = [
  {
    id: 'kakaofrucht',
    german: 'Kakaofrucht',
    displayWord: 'die Kakaofrucht',
    article: 'die',
    plural: 'die Kakaofrüchte',
    category: 'noun',
    english: 'cocoa pod',
    pronunciation: 'kah-KOW-frookht',
    note: 'A ripe pod turns bright yellow or orange on the trunk of the tree.',
    sceneNumber: 1,
    matchTokens: ['Kakaofrucht', 'Kakaofrüchte', 'Kakaoschoten', 'Schoten'],
  },
  {
    id: 'kakaobohne',
    german: 'Kakaobohne',
    displayWord: 'die Kakaobohne',
    article: 'die',
    plural: 'die Kakaobohnen',
    category: 'noun',
    english: 'cocoa bean',
    pronunciation: 'kah-KOW-boh-neh',
    note: 'Always feminine (die). Used in the plural inside the anchor sentence.',
    sceneNumber: 1,
    matchTokens: ['Kakaobohne', 'Kakaobohnen', 'Bohnen'],
  },
  {
    id: 'matte',
    german: 'Matte',
    displayWord: 'die Matte',
    article: 'die',
    plural: 'die Matten',
    category: 'noun',
    english: 'woven mat',
    pronunciation: 'MAH-teh',
    note: 'Used for sorting pods on the ground and drying beans above the soil.',
    sceneNumber: 1,
    matchTokens: ['Matte', 'Matten'],
  },
  {
    id: 'reif',
    german: 'reif',
    displayWord: 'reif',
    category: 'adjective',
    english: 'ripe',
    pronunciation: 'ryf',
    note: 'Describes fruit ready to be harvested cleanly from the branch.',
    sceneNumber: 1,
    matchTokens: ['reife', 'reifen', 'reif'],
  },
  {
    id: 'holzkiste',
    german: 'Holzkiste',
    displayWord: 'die Holzkiste',
    article: 'die',
    plural: 'die Holzkisten',
    category: 'noun',
    english: 'wooden crate',
    pronunciation: 'HOLTS-kis-teh',
    note: 'Compound noun: das Holz (wood) + die Kiste (box/crate).',
    sceneNumber: 2,
    matchTokens: ['Holzkiste'],
  },
  {
    id: 'bananenblatt',
    german: 'Bananenblatt',
    displayWord: 'das Bananenblatt',
    article: 'das',
    plural: 'die Bananenblätter',
    category: 'noun',
    english: 'banana leaf',
    pronunciation: 'bah-NAH-nen-blaht',
    note: 'Compound noun: die Banane + das Blatt (takes the gender of Blatt).',
    sceneNumber: 2,
    matchTokens: ['Bananenblatt', 'Bananenblättern', 'Bananenblätter'],
  },
  {
    id: 'abdecken',
    german: 'abdecken',
    displayWord: 'abdecken',
    category: 'verb',
    english: 'to cover up',
    pronunciation: 'AHB-dek-en',
    note: 'Separable verb: deckt ... ab in a main clause, stays joined (abdecken) at the end of a damit clause.',
    sceneNumber: 2,
    matchTokens: ['abdecken', 'deckt', 'abgedeckt'],
  },
  {
    id: 'trocknen',
    german: 'trocknen',
    displayWord: 'trocknen',
    category: 'verb',
    english: 'to dry',
    pronunciation: 'TROK-nen',
    note: 'Appears in the passive anchor sentence: werden getrocknet.',
    sceneNumber: 3,
    matchTokens: ['trocknen', 'getrocknet', 'getrockneten'],
  },
  {
    id: 'bambustisch',
    german: 'Bambustisch',
    displayWord: 'der Bambustisch',
    article: 'der',
    plural: 'die Bambustische',
    category: 'noun',
    english: 'bamboo table',
    pronunciation: 'bahm-BOOS-tish',
    note: 'Raised drying tables let warm air move beneath every bean.',
    sceneNumber: 3,
    matchTokens: ['Bambustisch', 'Bambustischen', 'Bambustische'],
  },
  {
    id: 'aroma',
    german: 'Aroma',
    displayWord: 'das Aroma',
    article: 'das',
    plural: 'die Aromen',
    category: 'noun',
    english: 'aroma / flavor',
    pronunciation: 'ah-ROH-mah',
    note: 'Key noun from the anchor sentence: damit sie ihr Aroma behalten.',
    sceneNumber: 3,
    matchTokens: ['Aroma'],
  },
  {
    id: 'behalten',
    german: 'behalten',
    displayWord: 'behalten',
    category: 'verb',
    english: 'to keep / retain',
    pronunciation: 'beh-HAHL-ten',
    note: 'Core verb pushed to the very end of the damit clause.',
    sceneNumber: 3,
    matchTokens: ['behalten'],
  },
  {
    id: 'wenden',
    german: 'wenden',
    displayWord: 'wenden',
    category: 'verb',
    english: 'to turn over',
    pronunciation: 'VEN-den',
    note: 'Used when raking beans evenly in the open village sun.',
    sceneNumber: 3,
    matchTokens: ['wenden', 'wendet'],
  },
  {
    id: 'jutesack',
    german: 'Jutesack',
    displayWord: 'der Jutesack',
    article: 'der',
    plural: 'die Jutesäcke',
    category: 'noun',
    english: 'burlap sack',
    pronunciation: 'YOO-teh-zahk',
    note: 'Breathable woven sack used to store and transport dried cocoa beans.',
    sceneNumber: 4,
    matchTokens: ['Jutesack', 'Jutesäcke', 'Jutesäcken'],
  },
  {
    id: 'sortieren',
    german: 'sortieren',
    displayWord: 'sortieren',
    category: 'verb',
    english: 'to sort',
    pronunciation: 'zor-TEE-ren',
    note: 'A calm afternoon task under the shade tree.',
    sceneNumber: 4,
    matchTokens: ['sortieren', 'sortiert'],
  },
  {
    id: 'schatten',
    german: 'Schatten',
    displayWord: 'der Schatten',
    article: 'der',
    plural: 'die Schatten',
    category: 'noun',
    english: 'shade / shadow',
    pronunciation: 'SHAH-ten',
    note: 'Same singular and plural form: der Schatten, die Schatten.',
    sceneNumber: 4,
    matchTokens: ['Schatten'],
  },
  {
    id: 'laterne',
    german: 'Laterne',
    displayWord: 'die Laterne',
    article: 'die',
    plural: 'die Laternen',
    category: 'noun',
    english: 'lantern',
    pronunciation: 'lah-TER-neh',
    note: 'Lights the courtyard table as dusk falls over the farm.',
    sceneNumber: 5,
    matchTokens: ['Laterne'],
  },
  {
    id: 'duftend',
    german: 'duftend',
    displayWord: 'duftend',
    category: 'adjective',
    english: 'fragrant',
    pronunciation: 'DOOF-tend',
    note: 'From der Duft (scent) — describes the warm cocoa drink and dried beans.',
    sceneNumber: 5,
    matchTokens: ['duftende', 'duftenden', 'duftend'],
  },
  {
    id: 'kochbanane',
    german: 'Kochbanane',
    displayWord: 'die Kochbanane',
    article: 'die',
    plural: 'die Kochbananen',
    category: 'noun',
    english: 'plantain',
    pronunciation: 'KOKH-bah-nah-neh',
    note: 'Literally "cooking banana" — roasted warm for evening meals.',
    sceneNumber: 5,
    matchTokens: ['Kochbanane', 'Kochbananen'],
  },
  {
    id: 'damit',
    german: 'damit',
    displayWord: 'damit',
    category: 'connector',
    english: 'so that / in order that',
    pronunciation: 'dah-MIT',
    note: 'Subordinating conjunction. Always preceded by a comma and sends the conjugated verb to the end.',
    sceneNumber: 1,
    matchTokens: ['damit'],
  },
];

export const COCOA_SCENES: StoryScene[] = [
  {
    sceneNumber: 1,
    germanTitle: 'Die reifen Kakaofrüchte',
    englishTitle: 'The Ripe Cocoa Pods',
    imagePath: '/src/assets/images/cocoa_scene_pods_1798372962979.jpg',
    imageAlt: 'A smiling elder opening bright yellow cocoa pods on a woven palm mat while two children watch closely in sunlit woods.',
    timeOfDay: 'Morning in the grove',
    caption: 'Fig. 1 — Opening the freshly picked yellow pods on a woven palm mat.',
    focusVocabIds: ['kakaofrucht', 'kakaobohne', 'matte', 'reif', 'damit'],
    sentences: [
      {
        german: 'Am frühen Morgen sitzen die Kinder neben Großvater auf der geflochtenen Matte im Schatten der Kakaobäume.',
        english: 'In the early morning, the children sit beside Grandfather on the woven mat in the shade of the cocoa trees.',
        segments: [
          { text: 'Am frühen Morgen sitzen die Kinder neben Großvater auf der geflochtenen ', kind: 'plain' },
          { text: 'Matte', kind: 'plain', vocabId: 'matte' },
          { text: ' im ', kind: 'plain' },
          { text: 'Schatten', kind: 'plain', vocabId: 'schatten' },
          { text: ' der Kakaobäume.', kind: 'plain' },
        ],
      },
      {
        german: 'Er öffnet eine reife gelbe Kakaofrucht vorsichtig, damit keine Bohne verletzt wird.',
        english: 'He carefully opens a ripe yellow cocoa pod so that no bean is damaged.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Er öffnet eine ', kind: 'plain' },
          { text: 'reife', kind: 'plain', vocabId: 'reif' },
          { text: ' gelbe ', kind: 'plain' },
          { text: 'Kakaofrucht', kind: 'plain', vocabId: 'kakaofrucht' },
          { text: ' vorsichtig', kind: 'plain' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' keine Bohne verletzt ', kind: 'plain' },
          { text: 'wird', kind: 'verb-end' },
          { text: '.', kind: 'plain' },
        ],
      },
      {
        german: 'Die glänzenden weißen Kakaobohnen liegen dicht im süßen Fruchtfleisch und fallen leise in den Eimer.',
        english: 'The glistening white cocoa beans rest tightly inside the sweet pulp and fall softly into the bucket.',
        segments: [
          { text: 'Die glänzenden weißen ', kind: 'plain' },
          { text: 'Kakaobohnen', kind: 'plain', vocabId: 'kakaobohne' },
          { text: ' liegen dicht im süßen Fruchtfleisch und fallen leise in den Eimer.', kind: 'plain' },
        ],
      },
    ],
  },
  {
    sceneNumber: 2,
    germanTitle: 'Unter Bananenblättern',
    englishTitle: 'Under Banana Leaves',
    imagePath: '/src/assets/images/cocoa_scene_ferment_1798372963468.jpg',
    imageAlt: 'A farmer and young girl carefully folding broad green banana leaves over fresh cocoa beans inside a wooden crate.',
    timeOfDay: 'Early afternoon',
    caption: 'Fig. 2 — Wrapping the fresh beans in emerald banana leaves to ferment.',
    focusVocabIds: ['holzkiste', 'bananenblatt', 'abdecken', 'damit'],
    sentences: [
      {
        german: 'Später tragen sie die frischen Kakaobohnen zu einer großen Holzkiste unter dem Blätterdach.',
        english: 'Later they carry the fresh cocoa beans to a large wooden crate beneath the leafy canopy.',
        segments: [
          { text: 'Später tragen sie die frischen ', kind: 'plain' },
          { text: 'Kakaobohnen', kind: 'plain', vocabId: 'kakaobohne' },
          { text: ' zu einer großen ', kind: 'plain' },
          { text: 'Holzkiste', kind: 'plain', vocabId: 'holzkiste' },
          { text: ' unter dem Blätterdach.', kind: 'plain' },
        ],
      },
      {
        german: 'Die beiden decken die Kiste mit breiten Bananenblättern ab, damit die Bohnen schön warm bleiben.',
        english: 'The two cover the crate with wide banana leaves so that the beans stay nice and warm.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Die beiden ', kind: 'plain' },
          { text: 'decken', kind: 'plain', vocabId: 'abdecken' },
          { text: ' die Kiste mit breiten ', kind: 'plain' },
          { text: 'Bananenblättern', kind: 'plain', vocabId: 'bananenblatt' },
          { text: ' ab', kind: 'plain' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' die Bohnen schön warm ', kind: 'plain' },
          { text: 'bleiben', kind: 'verb-end' },
          { text: '.', kind: 'plain' },
        ],
      },
      {
        german: 'In den nächsten Tagen reifen die Bohnen im Dunkeln und entwickeln ihren ersten tiefen Duft.',
        english: 'Over the next few days, the beans mature in the dark and develop their first deep scent.',
        segments: [
          { text: 'In den nächsten Tagen reifen die Bohnen im Dunkeln und entwickeln ihren ersten tiefen Duft.', kind: 'plain' },
        ],
      },
    ],
  },
  {
    sceneNumber: 3,
    germanTitle: 'In der goldenen Sonne',
    englishTitle: 'In the Golden Sun',
    imagePath: '/src/assets/images/cocoa_scene_drying_1798372963523.jpg',
    imageAlt: 'A smiling grandmother and young boy turning reddish-brown cocoa beans on raised bamboo drying tables in bright village sunlight.',
    timeOfDay: 'Midday clearing',
    caption: 'Fig. 3 — Raking the beans gently on raised bamboo tables under the bright sun.',
    focusVocabIds: ['trocknen', 'bambustisch', 'aroma', 'behalten', 'wenden'],
    sentences: [
      {
        german: 'Auf dem sonnigen Dorfplatz breiten Großmutter und der Junge die Bohnen auf langen Bambustischen aus.',
        english: 'In the sunny village clearing, Grandmother and the boy spread the beans across long bamboo tables.',
        segments: [
          { text: 'Auf dem sonnigen Dorfplatz breiten Großmutter und der Junge die Bohnen auf langen ', kind: 'plain' },
          { text: 'Bambustischen', kind: 'plain', vocabId: 'bambustisch' },
          { text: ' aus.', kind: 'plain' },
        ],
      },
      {
        german: 'Die Kakaobohnen werden getrocknet, damit sie ihr Aroma behalten.',
        english: 'The cocoa beans are dried so that they keep their aroma.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Die ', kind: 'plain' },
          { text: 'Kakaobohnen', kind: 'plain', vocabId: 'kakaobohne' },
          { text: ' werden ', kind: 'plain' },
          { text: 'getrocknet', kind: 'plain', vocabId: 'trocknen' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' sie ihr ', kind: 'plain' },
          { text: 'Aroma', kind: 'plain', vocabId: 'aroma' },
          { text: ' ', kind: 'plain' },
          { text: 'behalten', kind: 'verb-end', vocabId: 'behalten' },
          { text: '.', kind: 'plain' },
        ],
      },
      {
        german: 'Mit Holzrechen wenden sie jede Reihe langsam, damit alle Seiten gleichmäßig trocknen.',
        english: 'With wooden rakes they turn each row slowly so that every side dries evenly.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Mit Holzrechen ', kind: 'plain' },
          { text: 'wenden', kind: 'plain', vocabId: 'wenden' },
          { text: ' sie jede Reihe langsam', kind: 'plain' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' alle Seiten gleichmäßig ', kind: 'plain' },
          { text: 'trocknen', kind: 'verb-end', vocabId: 'trocknen' },
          { text: '.', kind: 'plain' },
        ],
      },
    ],
  },
  {
    sceneNumber: 4,
    germanTitle: 'Unter dem großen Baum',
    englishTitle: 'Under the Great Tree',
    imagePath: '/src/assets/images/cocoa_scene_sorting_1798372964341.jpg',
    imageAlt: 'Smiling village women and an elder sorting dried cocoa beans on woven trays and filling burlap sacks under a spreading shade tree.',
    timeOfDay: 'Late afternoon',
    caption: 'Fig. 4 — Sorting the finest beans together before filling the burlap sacks.',
    focusVocabIds: ['jutesack', 'sortieren', 'schatten', 'damit'],
    sentences: [
      {
        german: 'Am späten Nachmittag sitzt die Familie lachend im kühlen Schatten des großen Baumes.',
        english: 'In the late afternoon, the family sits laughing in the cool shade of the great tree.',
        segments: [
          { text: 'Am späten Nachmittag sitzt die Familie lachend im kühlen ', kind: 'plain' },
          { text: 'Schatten', kind: 'plain', vocabId: 'schatten' },
          { text: ' des großen Baumes.', kind: 'plain' },
        ],
      },
      {
        german: 'Sie sortieren die besten braunen Bohnen per Hand, damit nur gute Ernte in den Sack gelangt.',
        english: 'They sort the finest brown beans by hand so that only good harvest enters the sack.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Sie ', kind: 'plain' },
          { text: 'sortieren', kind: 'plain', vocabId: 'sortieren' },
          { text: ' die besten braunen Bohnen per Hand', kind: 'plain' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' nur gute Ernte in den Sack ', kind: 'plain' },
          { text: 'gelangt', kind: 'verb-end' },
          { text: '.', kind: 'plain' },
        ],
      },
      {
        german: 'Danach schaufeln die Frauen die getrockneten Bohnen sorgfältig in feste Jutesäcke.',
        english: 'Afterwards, the women carefully scoop the dried beans into sturdy burlap sacks.',
        segments: [
          { text: 'Danach schaufeln die Frauen die ', kind: 'plain' },
          { text: 'getrockneten', kind: 'plain', vocabId: 'trocknen' },
          { text: ' Bohnen sorgfältig in feste ', kind: 'plain' },
          { text: 'Jutesäcke', kind: 'plain', vocabId: 'jutesack' },
          { text: '.', kind: 'plain' },
        ],
      },
    ],
  },
  {
    sceneNumber: 5,
    germanTitle: 'Abendlicht im Hof',
    englishTitle: 'Evening Light in the Courtyard',
    imagePath: '/src/assets/images/cocoa_scene_lantern_1798372964359.jpg',
    imageAlt: 'A family sharing steaming mugs of cocoa and roasted plantain around a glowing brass lantern beside tied burlap sacks at twilight.',
    timeOfDay: 'Twilight by lantern',
    caption: 'Fig. 5 — Sharing warm cocoa and roasted plantain beside the lantern at dusk.',
    focusVocabIds: ['laterne', 'duftend', 'kochbanane', 'damit'],
    sentences: [
      {
        german: 'Wenn die Sterne erscheinen, stellt die Familie eine warme Laterne mitten auf den Holztisch.',
        english: 'When the stars appear, the family places a warm lantern in the middle of the wooden table.',
        segments: [
          { text: 'Wenn die Sterne erscheinen, stellt die Familie eine warme ', kind: 'plain' },
          { text: 'Laterne', kind: 'plain', vocabId: 'laterne' },
          { text: ' mitten auf den Holztisch.', kind: 'plain' },
        ],
      },
      {
        german: 'Die Jutesäcke werden fest zugebunden, damit die Bohnen bis zur Reise trocken bleiben.',
        english: 'The burlap sacks are tied shut tightly so that the beans stay dry until the journey.',
        hasGrammarHighlight: true,
        segments: [
          { text: 'Die ', kind: 'plain' },
          { text: 'Jutesäcke', kind: 'plain', vocabId: 'jutesack' },
          { text: ' werden fest zugebunden', kind: 'plain' },
          { text: ',', kind: 'comma' },
          { text: ' ', kind: 'plain' },
          { text: 'damit', kind: 'connector', vocabId: 'damit' },
          { text: ' die Bohnen bis zur Reise trocken ', kind: 'plain' },
          { text: 'bleiben', kind: 'verb-end' },
          { text: '.', kind: 'plain' },
        ],
      },
      {
        german: 'Alle genießen geröstete Kochbanane und duftenden Kakao, während die Laterne goldene Schatten wirft.',
        english: 'Everyone enjoys roasted plantain and fragrant cocoa while the lantern casts golden shadows.',
        segments: [
          { text: 'Alle genießen geröstete ', kind: 'plain' },
          { text: 'Kochbanane', kind: 'plain', vocabId: 'kochbanane' },
          { text: ' und ', kind: 'plain' },
          { text: 'duftenden', kind: 'plain', vocabId: 'duftend' },
          { text: ' Kakao, während die ', kind: 'plain' },
          { text: 'Laterne', kind: 'plain', vocabId: 'laterne' },
          { text: ' goldene ', kind: 'plain' },
          { text: 'Schatten', kind: 'plain', vocabId: 'schatten' },
          { text: ' wirft.', kind: 'plain' },
        ],
      },
    ],
  },
];

export const CLAUSE_BREAKDOWNS: ClauseBreakdown[] = [
  {
    id: 'anchor',
    label: 'Anchor Sentence',
    sceneNumber: 3,
    mainClause: 'Die Kakaobohnen werden getrocknet',
    connector: 'damit',
    middleField: 'sie ihr Aroma',
    verbEnd: 'behalten',
    english: 'The cocoa beans are dried so that they keep their aroma.',
    explanation: 'The comma closes the main clause. Once "damit" opens the subordinate clause, the conjugated verb "behalten" moves straight to the very end.',
  },
  {
    id: 'scene1',
    label: 'Scene 1 · Pods',
    sceneNumber: 1,
    mainClause: 'Er öffnet eine reife gelbe Kakaofrucht vorsichtig',
    connector: 'damit',
    middleField: 'keine Bohne verletzt',
    verbEnd: 'wird',
    english: 'He carefully opens a ripe yellow cocoa pod so that no bean is damaged.',
    explanation: 'Even in a passive subordinate clause ("verletzt wird"), the conjugated auxiliary verb "wird" sits in the final slot after the participle.',
  },
  {
    id: 'scene2',
    label: 'Scene 2 · Leaves',
    sceneNumber: 2,
    mainClause: 'Die beiden decken die Kiste mit breiten Bananenblättern ab',
    connector: 'damit',
    middleField: 'die Bohnen schön warm',
    verbEnd: 'bleiben',
    english: 'The two cover the crate with wide banana leaves so that the beans stay nice and warm.',
    explanation: 'In the main clause, the separable verb splits ("decken ... ab"). After "damit", the verb "bleiben" goes right to the period.',
  },
  {
    id: 'scene4',
    label: 'Scene 4 · Sorting',
    sceneNumber: 4,
    mainClause: 'Sie sortieren die besten braunen Bohnen per Hand',
    connector: 'damit',
    middleField: 'nur gute Ernte in den Sack',
    verbEnd: 'gelangt',
    english: 'They sort the finest brown beans by hand so that only good harvest enters the sack.',
    explanation: 'Notice how long the middle field can stretch ("nur gute Ernte in den Sack") — the listener still waits for the final verb "gelangt".',
  },
];

export const VERB_PRACTICE_ITEMS: VerbPracticeItem[] = [
  {
    id: 'p1',
    promptBefore: 'Die Kakaobohnen werden getrocknet,',
    connector: 'damit',
    middleWords: ['sie', 'ihr', 'Aroma'],
    targetVerb: 'behalten',
    english: 'The cocoa beans are dried so that they keep their aroma.',
    correctSlotIndex: 3,
    hint: 'In a German "damit" clause, the conjugated verb always takes the last position before the period.',
  },
  {
    id: 'p2',
    promptBefore: 'Sie legen Bananenblätter auf die Kiste,',
    connector: 'damit',
    middleWords: ['die', 'Bohnen', 'warm'],
    targetVerb: 'bleiben',
    english: 'They lay banana leaves on the crate so that the beans stay warm.',
    correctSlotIndex: 3,
    hint: 'Keep "die Bohnen warm" together and place "bleiben" at the very end.',
  },
  {
    id: 'p3',
    promptBefore: 'Großmutter wendet die Bohnen mit dem Rechen,',
    connector: 'damit',
    middleWords: ['alle', 'Seiten', 'gleichmäßig'],
    targetVerb: 'trocknen',
    english: 'Grandmother turns the beans with the rake so that all sides dry evenly.',
    correctSlotIndex: 3,
    hint: 'Adverbs like "gleichmäßig" stay before the final verb.',
  },
];
