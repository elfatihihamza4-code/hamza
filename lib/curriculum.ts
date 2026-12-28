import hsk30Level1To4 from "@/data/hsk30-level1-4.json";

export type LearningBand = 1 | 2 | 3 | 4;
export type ExampleSentence = { hanzi: string; pinyin: string; english: string };
export type VocabularyWord = {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  arabic: string;
  partOfSpeech: string;
  band: LearningBand;
  topic: string;
  note: string;
  examples: ExampleSentence[];
  related?: string[];
};

const curatedVocabulary: VocabularyWord[] = [
  {id:"nihao",hanzi:"你好",pinyin:"nǐ hǎo",meaning:"hello; hi",arabic:"مرحباً",partOfSpeech:"greeting",band:1,topic:"Greetings",note:"A friendly everyday greeting.",examples:[{hanzi:"你好！我叫安娜。",pinyin:"Nǐ hǎo! Wǒ jiào Ānnà.",english:"Hello! My name is Anna."}],related:["再见","谢谢"]},
  {id:"zaijian",hanzi:"再见",pinyin:"zàijiàn",meaning:"goodbye; see you again",arabic:"إلى اللقاء",partOfSpeech:"greeting",band:1,topic:"Greetings",note:"A common way to say goodbye.",examples:[{hanzi:"明天见，再见！",pinyin:"Míngtiān jiàn, zàijiàn!",english:"See you tomorrow. Goodbye!"}]},
  {id:"xiexie",hanzi:"谢谢",pinyin:"xièxie",meaning:"thank you",arabic:"شكراً",partOfSpeech:"verb",band:1,topic:"Greetings",note:"Often followed by a person or reason.",examples:[{hanzi:"谢谢你的帮助。",pinyin:"Xièxie nǐ de bāngzhù.",english:"Thank you for your help."}]},
  {id:"duibuqi",hanzi:"对不起",pinyin:"duìbuqǐ",meaning:"sorry; excuse me",arabic:"آسف؛ عذراً",partOfSpeech:"phrase",band:1,topic:"Greetings",note:"Use it to apologize or get someone's attention politely.",examples:[{hanzi:"对不起，我来晚了。",pinyin:"Duìbuqǐ, wǒ lái wǎn le.",english:"Sorry, I arrived late."}]},
  {id:"wo",hanzi:"我",pinyin:"wǒ",meaning:"I; me",arabic:"أنا",partOfSpeech:"pronoun",band:1,topic:"People",note:"The first-person singular pronoun.",examples:[{hanzi:"我是学生。",pinyin:"Wǒ shì xuésheng.",english:"I am a student."}]},
  {id:"ni",hanzi:"你",pinyin:"nǐ",meaning:"you",arabic:"أنت",partOfSpeech:"pronoun",band:1,topic:"People",note:"Informal singular 'you'.",examples:[{hanzi:"你是老师吗？",pinyin:"Nǐ shì lǎoshī ma?",english:"Are you a teacher?"}]},
  {id:"ta",hanzi:"他",pinyin:"tā",meaning:"he; him",arabic:"هو",partOfSpeech:"pronoun",band:1,topic:"People",note:"Spoken tā is also used for 她; the written character distinguishes gender.",examples:[{hanzi:"他是我的朋友。",pinyin:"Tā shì wǒ de péngyou.",english:"He is my friend."}]},
  {id:"women",hanzi:"我们",pinyin:"wǒmen",meaning:"we; us",arabic:"نحن",partOfSpeech:"pronoun",band:1,topic:"People",note:"Add 们 to many people nouns and pronouns.",examples:[{hanzi:"我们一起学习。",pinyin:"Wǒmen yìqǐ xuéxí.",english:"We study together."}]},
  {id:"xuesheng",hanzi:"学生",pinyin:"xuésheng",meaning:"student",arabic:"طالب",partOfSpeech:"noun",band:1,topic:"University",note:"A learner at a school or university.",examples:[{hanzi:"我是大学生。",pinyin:"Wǒ shì dàxuéshēng.",english:"I am a university student."}]},
  {id:"laoshi",hanzi:"老师",pinyin:"lǎoshī",meaning:"teacher",arabic:"أستاذ؛ معلم",partOfSpeech:"noun",band:1,topic:"University",note:"A respectful everyday word for teacher.",examples:[{hanzi:"她是我的中文老师。",pinyin:"Tā shì wǒ de Zhōngwén lǎoshī.",english:"She is my Chinese teacher."}]},
  {id:"xuexiao",hanzi:"学校",pinyin:"xuéxiào",meaning:"school",arabic:"مدرسة",partOfSpeech:"noun",band:1,topic:"Places",note:"A school or educational institution.",examples:[{hanzi:"我今天去学校。",pinyin:"Wǒ jīntiān qù xuéxiào.",english:"I am going to school today."}]},
  {id:"zhongguo",hanzi:"中国",pinyin:"Zhōngguó",meaning:"China",arabic:"الصين",partOfSpeech:"proper noun",band:1,topic:"Places",note:"The country name.",examples:[{hanzi:"我住在中国。",pinyin:"Wǒ zhù zài Zhōngguó.",english:"I live in China."}]},
  {id:"pengyou",hanzi:"朋友",pinyin:"péngyou",meaning:"friend",arabic:"صديق",partOfSpeech:"noun",band:1,topic:"People",note:"A friend; commonly used with 我的.",examples:[{hanzi:"他是我的朋友。",pinyin:"Tā shì wǒ de péngyou.",english:"He is my friend."}]},
  {id:"shi",hanzi:"是",pinyin:"shì",meaning:"to be; am; is; are",arabic:"يكون",partOfSpeech:"verb",band:1,topic:"Core verbs",note:"Connects a subject to a noun or identity. It is not normally used before adjectives.",examples:[{hanzi:"我是摩洛哥人。",pinyin:"Wǒ shì Móluògē rén.",english:"I am Moroccan."}]},
  {id:"bu",hanzi:"不",pinyin:"bù",meaning:"not; no",arabic:"لا؛ ليس",partOfSpeech:"adverb",band:1,topic:"Core words",note:"Usually appears before the verb or adjective being negated. It is pronounced bú before a fourth tone.",examples:[{hanzi:"我不是老师。",pinyin:"Wǒ bú shì lǎoshī.",english:"I am not a teacher."}]},
  {id:"you",hanzi:"有",pinyin:"yǒu",meaning:"to have; there is",arabic:"لديه؛ يوجد",partOfSpeech:"verb",band:1,topic:"Core verbs",note:"Expresses possession or existence.",examples:[{hanzi:"我有一个中国朋友。",pinyin:"Wǒ yǒu yí ge Zhōngguó péngyou.",english:"I have a Chinese friend."}]},
  {id:"zai",hanzi:"在",pinyin:"zài",meaning:"at; in; to be located",arabic:"في؛ يوجد في",partOfSpeech:"preposition / verb",band:1,topic:"Places",note:"Often introduces a location.",examples:[{hanzi:"我在图书馆学习。",pinyin:"Wǒ zài túshūguǎn xuéxí.",english:"I study in the library."}]},
  {id:"jintian",hanzi:"今天",pinyin:"jīntiān",meaning:"today",arabic:"اليوم",partOfSpeech:"time word",band:1,topic:"Time",note:"Time words commonly appear before the verb.",examples:[{hanzi:"今天我很忙。",pinyin:"Jīntiān wǒ hěn máng.",english:"I am busy today."}]},
  {id:"mingtian",hanzi:"明天",pinyin:"míngtiān",meaning:"tomorrow",arabic:"غداً",partOfSpeech:"time word",band:1,topic:"Time",note:"Useful for making plans.",examples:[{hanzi:"我们明天见。",pinyin:"Wǒmen míngtiān jiàn.",english:"See you tomorrow."}]},
  {id:"shenme",hanzi:"什么",pinyin:"shénme",meaning:"what",arabic:"ماذا؛ ما",partOfSpeech:"question word",band:1,topic:"Questions",note:"Usually stays in the position where the answer would appear.",examples:[{hanzi:"你想吃什么？",pinyin:"Nǐ xiǎng chī shénme?",english:"What would you like to eat?"}]},
  {id:"shui",hanzi:"水",pinyin:"shuǐ",meaning:"water",arabic:"ماء",partOfSpeech:"noun",band:1,topic:"Food",note:"A basic drink word.",examples:[{hanzi:"我想喝水。",pinyin:"Wǒ xiǎng hē shuǐ.",english:"I want to drink water."}]},
  {id:"chi",hanzi:"吃",pinyin:"chī",meaning:"to eat",arabic:"يأكل",partOfSpeech:"verb",band:1,topic:"Food",note:"Often followed by the food being eaten.",examples:[{hanzi:"你想吃米饭吗？",pinyin:"Nǐ xiǎng chī mǐfàn ma?",english:"Would you like to eat rice?"}]},
  {id:"he",hanzi:"喝",pinyin:"hē",meaning:"to drink",arabic:"يشرب",partOfSpeech:"verb",band:1,topic:"Food",note:"Used with water, tea, coffee and other drinks.",examples:[{hanzi:"我喝茶。",pinyin:"Wǒ hē chá.",english:"I drink tea."}]},
  {id:"kan",hanzi:"看",pinyin:"kàn",meaning:"to look; to watch; to read",arabic:"ينظر؛ يشاهد؛ يقرأ",partOfSpeech:"verb",band:1,topic:"Daily life",note:"Meaning depends on the object: 看书 read a book; 看电影 watch a film.",examples:[{hanzi:"我晚上看书。",pinyin:"Wǒ wǎnshang kàn shū.",english:"I read in the evening."}]},
  {id:"qu",hanzi:"去",pinyin:"qù",meaning:"to go",arabic:"يذهب",partOfSpeech:"verb",band:1,topic:"Movement",note:"Movement away from the speaker's current position.",examples:[{hanzi:"我去超市。",pinyin:"Wǒ qù chāoshì.",english:"I am going to the supermarket."}]},
  {id:"lai",hanzi:"来",pinyin:"lái",meaning:"to come",arabic:"يأتي",partOfSpeech:"verb",band:1,topic:"Movement",note:"Movement toward the speaker or reference point.",examples:[{hanzi:"你明天来吗？",pinyin:"Nǐ míngtiān lái ma?",english:"Are you coming tomorrow?"}]},
  {id:"xuexi",hanzi:"学习",pinyin:"xuéxí",meaning:"to study; to learn",arabic:"يدرس؛ يتعلم",partOfSpeech:"verb",band:2,topic:"University",note:"Can describe learning a subject or studying in general.",examples:[{hanzi:"我每天学习中文。",pinyin:"Wǒ měitiān xuéxí Zhōngwén.",english:"I study Chinese every day."}]},
  {id:"gongzuo",hanzi:"工作",pinyin:"gōngzuò",meaning:"work; to work",arabic:"عمل؛ يعمل",partOfSpeech:"noun / verb",band:2,topic:"Work",note:"Can be a noun or a verb.",examples:[{hanzi:"我哥哥在北京工作。",pinyin:"Wǒ gēge zài Běijīng gōngzuò.",english:"My older brother works in Beijing."}]},
  {id:"yinqi",hanzi:"因为",pinyin:"yīnwèi",meaning:"because",arabic:"لأن",partOfSpeech:"conjunction",band:2,topic:"Connectors",note:"Often pairs with 所以 in a reason-result sentence.",examples:[{hanzi:"因为下雨，所以我坐车。",pinyin:"Yīnwèi xiàyǔ, suǒyǐ wǒ zuò chē.",english:"Because it is raining, I take a vehicle."}]},
  {id:"suoyi",hanzi:"所以",pinyin:"suǒyǐ",meaning:"so; therefore",arabic:"لذلك",partOfSpeech:"conjunction",band:2,topic:"Connectors",note:"Introduces a result or consequence.",examples:[{hanzi:"我很累，所以想休息。",pinyin:"Wǒ hěn lèi, suǒyǐ xiǎng xiūxi.",english:"I am tired, so I want to rest."}]},
  {id:"danshi",hanzi:"但是",pinyin:"dànshì",meaning:"but; however",arabic:"لكن",partOfSpeech:"conjunction",band:2,topic:"Connectors",note:"Connects contrasting ideas.",examples:[{hanzi:"我喜欢咖啡，但是今天想喝茶。",pinyin:"Wǒ xǐhuan kāfēi, dànshì jīntiān xiǎng hē chá.",english:"I like coffee, but today I want tea."}]},
  {id:"bangzhu",hanzi:"帮助",pinyin:"bāngzhù",meaning:"to help; help",arabic:"يساعد؛ مساعدة",partOfSpeech:"verb / noun",band:2,topic:"People",note:"Can be used as a verb or noun.",examples:[{hanzi:"谢谢你帮助我。",pinyin:"Xièxie nǐ bāngzhù wǒ.",english:"Thank you for helping me."}]},
  {id:"yiding",hanzi:"已经",pinyin:"yǐjīng",meaning:"already",arabic:"بالفعل؛ مسبقاً",partOfSpeech:"adverb",band:2,topic:"Time",note:"Often appears before the verb; 了 may follow the verb or phrase.",examples:[{hanzi:"我已经吃饭了。",pinyin:"Wǒ yǐjīng chīfàn le.",english:"I have already eaten."}]},
  {id:"yongyuan",hanzi:"比较",pinyin:"bǐjiào",meaning:"relatively; comparatively",arabic:"نسبياً؛ إلى حد ما",partOfSpeech:"adverb",band:2,topic:"Descriptions",note:"Softens or qualifies an adjective: 比较好 relatively good.",examples:[{hanzi:"这家店比较便宜。",pinyin:"Zhè jiā diàn bǐjiào piányi.",english:"This shop is relatively inexpensive."}]},
  {id:"jue",hanzi:"觉得",pinyin:"juéde",meaning:"to feel; to think; to find",arabic:"يعتقد؛ يشعر",partOfSpeech:"verb",band:2,topic:"Opinions",note:"Introduces a personal impression or opinion.",examples:[{hanzi:"我觉得中文很有意思。",pinyin:"Wǒ juéde Zhōngwén hěn yǒuyìsi.",english:"I think Chinese is interesting."}]},
  {id:"yizhi",hanzi:"一起",pinyin:"yìqǐ",meaning:"together",arabic:"معاً",partOfSpeech:"adverb",band:2,topic:"People",note:"Often appears before the verb.",examples:[{hanzi:"我们一起去吃饭吧。",pinyin:"Wǒmen yìqǐ qù chīfàn ba.",english:"Let's go eat together."}]},
  {id:"jiejue",hanzi:"解决",pinyin:"jiějué",meaning:"to solve; to resolve",arabic:"يحل؛ يعالج",partOfSpeech:"verb",band:3,topic:"Study & work",note:"Used for problems, questions and practical difficulties.",examples:[{hanzi:"我们需要解决这个问题。",pinyin:"Wǒmen xūyào jiějué zhège wèntí.",english:"We need to solve this problem."}]},
  {id:"xuyao",hanzi:"需要",pinyin:"xūyào",meaning:"to need; need",arabic:"يحتاج؛ حاجة",partOfSpeech:"verb / noun",band:3,topic:"Study & work",note:"Can be followed by a noun or an action.",examples:[{hanzi:"我需要一点时间。",pinyin:"Wǒ xūyào yìdiǎn shíjiān.",english:"I need a little time."}]},
  {id:"jihua",hanzi:"计划",pinyin:"jìhuà",meaning:"plan; to plan",arabic:"خطة؛ يخطط",partOfSpeech:"noun / verb",band:3,topic:"Study & work",note:"Useful for study schedules and future intentions.",examples:[{hanzi:"我计划明年参加考试。",pinyin:"Wǒ jìhuà míngnián cānjiā kǎoshì.",english:"I plan to take the exam next year."}]},
  {id:"jingyan",hanzi:"经验",pinyin:"jīngyàn",meaning:"experience",arabic:"خبرة؛ تجربة",partOfSpeech:"noun",band:3,topic:"Study & work",note:"Often used for practical or professional experience.",examples:[{hanzi:"她有很多教学经验。",pinyin:"Tā yǒu hěn duō jiàoxué jīngyàn.",english:"She has a lot of teaching experience."}]},
  {id:"yingxiang",hanzi:"影响",pinyin:"yǐngxiǎng",meaning:"to influence; influence; effect",arabic:"يؤثر؛ تأثير",partOfSpeech:"verb / noun",band:3,topic:"Abstract ideas",note:"Can describe an effect on people, plans or outcomes.",examples:[{hanzi:"睡眠会影响学习。",pinyin:"Shuìmián huì yǐngxiǎng xuéxí.",english:"Sleep can affect learning."}]},
  {id:"wenhua",hanzi:"文化",pinyin:"wénhuà",meaning:"culture",arabic:"ثقافة",partOfSpeech:"noun",band:3,topic:"Culture",note:"Used for traditions, arts and shared ways of life.",examples:[{hanzi:"我对中国文化很感兴趣。",pinyin:"Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.",english:"I am very interested in Chinese culture."}]},
  {id:"jihui",hanzi:"机会",pinyin:"jīhuì",meaning:"opportunity; chance",arabic:"فرصة",partOfSpeech:"noun",band:3,topic:"Abstract ideas",note:"Common phrases include 有机会 and 一个机会.",examples:[{hanzi:"这是一个很好的机会。",pinyin:"Zhè shì yí ge hěn hǎo de jīhuì.",english:"This is a very good opportunity."}]},
  {id:"tigao",hanzi:"提高",pinyin:"tígāo",meaning:"to improve; to raise",arabic:"يحسن؛ يرفع",partOfSpeech:"verb",band:4,topic:"Study & work",note:"Used with levels, ability, efficiency and quality.",examples:[{hanzi:"我想提高我的口语水平。",pinyin:"Wǒ xiǎng tígāo wǒ de kǒuyǔ shuǐpíng.",english:"I want to improve my speaking level."}]},
  {id:"shiying",hanzi:"适应",pinyin:"shìyìng",meaning:"to adapt; to adjust to",arabic:"يتأقلم؛ يتكيف",partOfSpeech:"verb",band:4,topic:"Daily life",note:"Often followed by a new environment, routine or situation.",examples:[{hanzi:"我正在适应新的生活。",pinyin:"Wǒ zhèngzài shìyìng xīn de shēnghuó.",english:"I am adapting to a new life."}]},
  {id:"jiaoliu",hanzi:"交流",pinyin:"jiāoliú",meaning:"to communicate; exchange",arabic:"يتواصل؛ تبادل",partOfSpeech:"verb / noun",band:4,topic:"Communication",note:"Used for exchanging ideas, information or feelings.",examples:[{hanzi:"我们用中文交流。",pinyin:"Wǒmen yòng Zhōngwén jiāoliú.",english:"We communicate in Chinese."}]},
  {id:"fuzhe",hanzi:"负责",pinyin:"fùzé",meaning:"to be responsible for",arabic:"مسؤول عن",partOfSpeech:"verb / adjective",band:4,topic:"Work",note:"Often followed by the task or area someone is responsible for.",examples:[{hanzi:"她负责这个项目。",pinyin:"Tā fùzé zhège xiàngmù.",english:"She is responsible for this project."}]},
  {id:"jixu",hanzi:"继续",pinyin:"jìxù",meaning:"to continue",arabic:"يواصل؛ يستمر",partOfSpeech:"verb",band:4,topic:"Study & work",note:"Usually followed by an action.",examples:[{hanzi:"休息以后，我们继续学习。",pinyin:"Xiūxi yǐhòu, wǒmen jìxù xuéxí.",english:"After resting, we continue studying."}]}
];

const curatedVocabularyByHanzi = new Map(curatedVocabulary.map((word) => [word.hanzi, word]));

export const vocabulary: VocabularyWord[] = hsk30Level1To4.map((entry) => {
  const curated = curatedVocabularyByHanzi.get(entry.hanzi);
  return {
    id: curated?.id ?? `hsk30-${entry.id}`,
    hanzi: entry.hanzi,
    pinyin: entry.pinyin,
    meaning: entry.meaning,
    arabic: curated?.arabic ?? "",
    partOfSpeech: entry.partOfSpeech || "word",
    band: entry.level as LearningBand,
    topic: curated?.topic ?? `HSK ${entry.level}`,
    note: curated?.note ?? "Listed in the November 2025 HSK 3.0 examination syllabus. English glosses are learner aids, not official translations.",
    examples: curated?.examples ?? [],
    ...(curated?.related ? { related: curated.related } : {})
  };
});

export type StorySentence = { hanzi: string; pinyin: string; english: string };
export type Story = { id: string; title: string; band: LearningBand; topic: string; summary: string; sentences: StorySentence[]; vocabularyIds: string[]; question: string; choices: string[]; answer: string; explanation: string };
export const stories: Story[] = [
  {id:"first-day",title:"A new student in Changsha",band:1,topic:"University life",summary:"Meet a new classmate and introduce yourself.",sentences:[
    {hanzi:"你好！我叫安娜。",pinyin:"Nǐ hǎo! Wǒ jiào Ānnà.",english:"Hello! My name is Anna."},
    {hanzi:"我是大学生，今天去学校。",pinyin:"Wǒ shì dàxuéshēng, jīntiān qù xuéxiào.",english:"I am a university student. Today I am going to school."},
    {hanzi:"我有一个中国朋友，他叫小明。",pinyin:"Wǒ yǒu yí ge Zhōngguó péngyou, tā jiào Xiǎomíng.",english:"I have a Chinese friend. His name is Xiaoming."},
    {hanzi:"我们一起学习中文。",pinyin:"Wǒmen yìqǐ xuéxí Zhōngwén.",english:"We study Chinese together."}
  ],vocabularyIds:["nihao","wo","xuesheng","xuexiao","zhongguo","pengyou","women","xuexi"],question:"Where does Anna go today?",choices:["To the supermarket","To school","To the airport"],answer:"To school",explanation:"She says 今天去学校 — today she is going to school."},
  {id:"tea-shop",title:"Ordering tea",band:1,topic:"Food & cafés",summary:"Order a drink and practise polite expressions.",sentences:[
    {hanzi:"服务员，你好！",pinyin:"Fúwùyuán, nǐ hǎo!",english:"Hello, server!"},
    {hanzi:"我想喝茶，也想要水。",pinyin:"Wǒ xiǎng hē chá, yě xiǎng yào shuǐ.",english:"I would like tea, and I would also like water."},
    {hanzi:"好的，请等一下。",pinyin:"Hǎo de, qǐng děng yíxià.",english:"All right. Please wait a moment."},
    {hanzi:"谢谢！",pinyin:"Xièxie!",english:"Thank you!"}
  ],vocabularyIds:["nihao","he","shui","xiexie"],question:"What two drinks does the customer ask for?",choices:["Coffee and milk","Tea and water","Juice and water"],answer:"Tea and water",explanation:"The sentence says 喝茶 and 要水 — drink tea and have water."},
  {id:"study-plan",title:"A study plan",band:2,topic:"Study habits",summary:"Explain a reason and make a simple plan.",sentences:[
    {hanzi:"我每天学习中文。",pinyin:"Wǒ měitiān xuéxí Zhōngwén.",english:"I study Chinese every day."},
    {hanzi:"因为我想和中国朋友交流，所以我练习口语。",pinyin:"Yīnwèi wǒ xiǎng hé Zhōngguó péngyou jiāoliú, suǒyǐ wǒ liànxí kǒuyǔ.",english:"Because I want to communicate with Chinese friends, I practise speaking."},
    {hanzi:"我计划每天学习一个小时。",pinyin:"Wǒ jìhuà měitiān xuéxí yí ge xiǎoshí.",english:"I plan to study for one hour every day."}
  ],vocabularyIds:["xuexi","zhongguo","pengyou","jihua","xuexiao"],question:"Why does the learner practise speaking?",choices:["To communicate with Chinese friends","To find a new school","To buy a book"],answer:"To communicate with Chinese friends",explanation:"Because the learner wants to communicate with Chinese friends."},
  {id:"problem-solving",title:"A problem at the library",band:3,topic:"Study & work",summary:"Explain a problem and ask for help.",sentences:[
    {hanzi:"我需要帮助，因为电脑不能用了。",pinyin:"Wǒ xūyào bāngzhù, yīnwèi diànnǎo bù néng yòng le.",english:"I need help because the computer no longer works."},
    {hanzi:"我们先检查一下，然后解决这个问题。",pinyin:"Wǒmen xiān jiǎnchá yíxià, ránhòu jiějué zhège wèntí.",english:"Let's check it first, then solve this problem."},
    {hanzi:"谢谢你，我会继续学习。",pinyin:"Xièxie nǐ, wǒ huì jìxù xuéxí.",english:"Thank you. I will continue studying."}
  ],vocabularyIds:["xuyao","bangzhu","jiejue","xuexi","xiexie"],question:"What is wrong?",choices:["The computer does not work","The library is closed","The learner lost a book"],answer:"The computer does not work",explanation:"电脑不能用了 means the computer cannot be used / no longer works."},
  {id:"first-job",title:"Talking about experience",band:4,topic:"Work",summary:"Describe skills and responsibilities in a work context.",sentences:[
    {hanzi:"我有一些教学经验。",pinyin:"Wǒ yǒu yìxiē jiàoxué jīngyàn.",english:"I have some teaching experience."},
    {hanzi:"我负责准备课程，也和学生交流。",pinyin:"Wǒ fùzé zhǔnbèi kèchéng, yě hé xuésheng jiāoliú.",english:"I am responsible for preparing lessons and communicating with students."},
    {hanzi:"我希望继续提高自己的中文水平。",pinyin:"Wǒ xīwàng jìxù tígāo zìjǐ de Zhōngwén shuǐpíng.",english:"I hope to continue improving my Chinese level."}
  ],vocabularyIds:["jingyan","fuzhe","jiaoliu","jixu","tigao","xuesheng"],question:"What is the speaker responsible for?",choices:["Preparing lessons and communicating with students","Managing a restaurant","Driving a bus"],answer:"Preparing lessons and communicating with students",explanation:"负责准备课程，也和学生交流 states the two responsibilities."}
,
  {id:"library-book",title:"The book under the table",band:1,topic:"Campus reading",summary:"Follow two classmates as they search for a missing book.",sentences:[
    {hanzi:"今天早上，小明去图书馆。",pinyin:"Jīntiān zǎoshang, Xiǎomíng qù túshūguǎn.",english:"This morning, Xiaoming goes to the library."},
    {hanzi:"他找不到自己的中文书。",pinyin:"Tā zhǎo bú dào zìjǐ de Zhōngwén shū.",english:"He cannot find his Chinese book."},
    {hanzi:"朋友问他：“你找什么？”",pinyin:"Péngyou wèn tā: “Nǐ zhǎo shénme?”",english:"His friend asks, “What are you looking for?”"},
    {hanzi:"他们一起找，最后发现书在桌子下面。",pinyin:"Tāmen yìqǐ zhǎo, zuìhòu fāxiàn shū zài zhuōzi xiàmiàn.",english:"They look together and finally find the book under the table."}
  ],vocabularyIds:["jintian","xuexiao","xuexi","pengyou","kan"],question:"Where was the Chinese book?",choices:["On the chair","Under the table","At home"],answer:"Under the table",explanation:"桌子下面 means under the table."},
  {id:"rainy-plan",title:"A change of plans",band:2,topic:"Weather & plans",summary:"Two friends change their plan when the weather changes.",sentences:[
    {hanzi:"星期六，我们想去公园。",pinyin:"Xīngqīliù, wǒmen xiǎng qù gōngyuán.",english:"On Saturday, we want to go to the park."},
    {hanzi:"早上开始下雨，但是下午天气好了。",pinyin:"Zǎoshang kāishǐ xià yǔ, dànshì xiàwǔ tiānqì hǎo le.",english:"It starts raining in the morning, but the weather improves in the afternoon."},
    {hanzi:"我们先在家喝茶，再去公园走走。",pinyin:"Wǒmen xiān zài jiā hē chá, zài qù gōngyuán zǒuzou.",english:"We first drink tea at home, then go for a walk in the park."},
    {hanzi:"今天玩得很开心。",pinyin:"Jīntiān wán de hěn kāixīn.",english:"We have a lovely time today."}
  ],vocabularyIds:["jintian","mingtian","he","cha","qu"],question:"When do the friends go to the park?",choices:["In the morning while it rains","In the afternoon","The next day"],answer:"In the afternoon",explanation:"The story says the weather improves in the afternoon and they go out after tea."},
  {id:"market-fruit",title:"Choosing fruit at the market",band:2,topic:"Shopping & food",summary:"Practise asking about price and choosing fruit.",sentences:[
    {hanzi:"小丽和朋友去市场买水果。",pinyin:"Xiǎolì hé péngyou qù shìchǎng mǎi shuǐguǒ.",english:"Xiaoli and her friend go to the market to buy fruit."},
    {hanzi:"她问：“苹果多少钱一斤？”",pinyin:"Tā wèn: “Píngguǒ duōshao qián yì jīn?”",english:"She asks, “How much are the apples per half-kilo?”"},
    {hanzi:"朋友觉得苹果太贵，所以他们买了香蕉。",pinyin:"Péngyou juéde píngguǒ tài guì, suǒyǐ tāmen mǎi le xiāngjiāo.",english:"Her friend thinks the apples are too expensive, so they buy bananas."},
    {hanzi:"回家以后，他们一起吃水果。",pinyin:"Huí jiā yǐhòu, tāmen yìqǐ chī shuǐguǒ.",english:"After going home, they eat the fruit together."}
  ],vocabularyIds:["pengyou","qu","chi","jintian"],question:"Why do they buy bananas?",choices:["The apples are too expensive","They do not like fruit","The market is closed"],answer:"The apples are too expensive",explanation:"太贵 means too expensive, so they choose bananas instead."}

];

export type GrammarLesson = { id: string; title: string; band: LearningBand; structure: string; explanation: string; example: string; pinyin: string; english: string; mistake: string; check: string; options: string[]; answer: string };
export const grammarLessons: GrammarLesson[] = [
  {id:"qu-place-activity",title:"去 + Place + Activity",band:1,structure:"Subject + 去 + place + verb + object",explanation:"Use 去 followed by a place and an activity to say where you are going and what you plan to do there.",example:"我去书店买书。",pinyin:"Wǒ qù shūdiàn mǎi shū.",english:"I am going to the bookshop to buy books.",mistake:"Keep the destination before the activity. Do not split 去 and its destination.",check:"Choose “I am going to the restaurant to eat.”",options:["我去饭馆吃饭。","我吃饭去饭馆。","我饭馆吃去饭。"],answer:"我去饭馆吃饭。"},
  {id:"shi",title:"是 — identity and classification",band:1,structure:"A + 是 + noun",explanation:"Use 是 to connect a person or thing with a noun or identity. Do not normally put 是 directly before an adjective.",example:"我是学生。",pinyin:"Wǒ shì xuésheng.",english:"I am a student.",mistake:"Avoid 我是很忙 for 'I am busy'; say 我很忙.",check:"Complete: 我___老师。",options:["是","在","有"],answer:"是"},
  {id:"bu",title:"不 — present and general negation",band:1,structure:"Subject + 不 + Verb / Adjective",explanation:"Place 不 before the verb or adjective you want to negate. Before a fourth-tone syllable, 不 is commonly pronounced bú.",example:"我不是老师。",pinyin:"Wǒ bú shì lǎoshī.",english:"I am not a teacher.",mistake:"不 is not the normal negation for a completed past action; 没 is often used there.",check:"Choose 'I do not drink coffee.'",options:["我不喝咖啡。","我喝不咖啡。","我没是咖啡。"],answer:"我不喝咖啡。"},
  {id:"ma",title:"吗 — yes/no questions",band:1,structure:"Statement + 吗？",explanation:"Add 吗 at the end of a statement to create a yes/no question. Keep the statement's word order.",example:"你是学生吗？",pinyin:"Nǐ shì xuésheng ma?",english:"Are you a student?",mistake:"Do not add English-style do/does auxiliaries.",check:"Which one asks 'Are you busy?'",options:["你忙吗？","吗你忙？","你什么忙？"],answer:"你忙吗？"},
  {id:"ba-suggestions",title:"吧 — friendly suggestions",band:2,structure:"Suggestion + 吧",explanation:"Put 吧 at the end to soften a suggestion or make a gentle guess. Keep it light and unstressed.",example:"我们明天一起去吧。",pinyin:"Wǒmen míngtiān yìqǐ qù ba.",english:"Let us go together tomorrow.",mistake:"吧 is not a question particle like 吗; it changes the tone of a suggestion.",check:"Choose a friendly suggestion.",options:["我们休息一下吧。","我们吧休息一下。","吧我们休息吗？"],answer:"我们休息一下吧。"},
  {id:"de",title:"的 — possession and description",band:2,structure:"A + 的 + B",explanation:"的 often links a possessor or description to a noun. In some close relationships, it can be omitted.",example:"这是我的书。",pinyin:"Zhè shì wǒ de shū.",english:"This is my book.",mistake:"Do not add 的 automatically after every pronoun in fixed family terms.",check:"Choose 'my friend'.",options:["我的朋友","我朋友的","朋友我"],answer:"我的朋友"},
  {id:"yinwei-suoyi",title:"因为…所以… and 但是 — reason, result and contrast",band:2,structure:"因为 + reason，所以 + result",explanation:"Use 因为 to introduce a reason and 所以 to introduce the result. Use 但是 to add a contrasting idea. In short sentences, one connector may sometimes be omitted.",example:"因为下雨，所以我坐车。",pinyin:"Yīnwèi xiàyǔ, suǒyǐ wǒ zuò chē.",english:"Because it is raining, I take a vehicle.",mistake:"Keep the reason before the result.",check:"Which pair means 'because...so...'? ",options:["因为…所以…","虽然…但是…","先…再…"],answer:"因为…所以…"},
  {id:"le",title:"了 — change or completed action",band:2,structure:"Verb + 了 / Situation + 了",explanation:"了 has several uses. It can mark a completed event or signal a new situation. Learn each pattern through context.",example:"我吃饭了。",pinyin:"Wǒ chīfàn le.",english:"I have eaten / I ate.",mistake:"了 is not simply a universal past-tense marker.",check:"Which sentence can mean 'It has started raining.'",options:["下雨了。","不下雨。","雨下吗？"],answer:"下雨了。"},
  {id:"bi",title:"比 — comparisons",band:3,structure:"A + 比 + B + adjective",explanation:"Use 比 to compare two things. The adjective follows the comparison phrase.",example:"今天比昨天冷。",pinyin:"Jīntiān bǐ zuótiān lěng.",english:"Today is colder than yesterday.",mistake:"Do not normally add 很 before the adjective in a simple 比 comparison.",check:"Choose 'Tea is cheaper than coffee.'",options:["茶比咖啡便宜。","茶很比咖啡便宜。","茶便宜比咖啡。"],answer:"茶比咖啡便宜。"},
  {id:"guo",title:"过 — past experience",band:3,structure:"Verb + 过",explanation:"过 can express that someone has had an experience at least once. It focuses on experience rather than a specific completed event.",example:"我去过北京。",pinyin:"Wǒ qù guo Běijīng.",english:"I have been to Beijing.",mistake:"Do not confuse the experience marker 过 with a simple time reference.",check:"Which means 'I have eaten hotpot before.'",options:["我吃过火锅。","我吃火锅吗。","我不吃火锅。"],answer:"我吃过火锅。"},
  {id:"zai-progressive",title:"正在 — action in progress",band:3,structure:"正在 + Verb (+ 呢)",explanation:"正在 marks an action that is happening now. It often appears before the verb.",example:"我正在学习。",pinyin:"Wǒ zhèngzài xuéxí.",english:"I am studying right now.",mistake:"Do not use 正在 for every English present-tense sentence; it emphasizes an action in progress.",check:"Choose 'She is reading now.'",options:["她正在看书。","她昨天看书。","她看书过。"],answer:"她正在看书。"},
  
  {"id":"hen-adjective","title":"很 + adjective","band":1,"structure":"Subject + 很 + adjective","explanation":"Mandarin adjectives can describe a subject directly. 很 often makes a simple description sound natural; it does not always mean “very” strongly.","example":"今天很热。","pinyin":"Jīntiān hěn rè.","english":"It is hot today.","mistake":"Do not insert 是 before an ordinary adjective: avoid 今天是很热。","check":"Choose “I am happy.”","options":["我很高兴。","我是很高兴。","我高兴是。"],"answer":"我很高兴。"},
  {"id":"question-words","title":"Question words stay in their place","band":1,"structure":"Statement pattern + 谁 / 什么 / 哪里","explanation":"Question words normally stay in the slot where the answer would appear. Do not move them to the beginning automatically.","example":"你在哪儿学习？","pinyin":"Nǐ zài nǎr xuéxí?","english":"Where do you study?","mistake":"Keep the verb and object order; replace only the missing information with a question word.","check":"Choose “What do you want to drink?”","options":["你想喝什么？","什么你喝想？","你什么想喝吗？"],"answer":"你想喝什么？"},
  {"id":"ne-ask-back","title":"呢 — ask back","band":1,"structure":"Statement, + person + 呢？","explanation":"呢 can ask “and you?” or “what about…?” when the topic is already known.","example":"我喝茶，你呢？","pinyin":"Wǒ hē chá, nǐ ne?","english":"I am drinking tea. What about you?","mistake":"呢 often follows the person or topic; it is not normally combined with 吗 in this use.","check":"You say “I am a student. And you?”","options":["我是学生，你呢？","我是学生，你吗？","你呢我是学生？"],"answer":"我是学生，你呢？"},
  {"id":"you-meiyou","title":"有 and 没有","band":1,"structure":"Subject + 有 / 没有 + noun","explanation":"Use 有 for possession or existence and 没有 to say that someone does not have something.","example":"我有一个哥哥。","pinyin":"Wǒ yǒu yí ge gēge.","english":"I have an older brother.","mistake":"For ordinary possession, negate 有 with 没有 rather than 不有.","check":"Choose “I do not have a car.”","options":["我没有车。","我不有车。","我不是车。"],"answer":"我没有车。"},
  {"id":"zai-location","title":"在 + place — location","band":1,"structure":"Subject + 在 + place","explanation":"在 tells where a person or thing is. When it tells where an action happens, the place usually comes before the verb.","example":"老师在学校。","pinyin":"Lǎoshī zài xuéxiào.","english":"The teacher is at school.","mistake":"Do not confuse 在 for location with 再 meaning again; they share a sound but not a meaning.","check":"Choose “My friend is at home.”","options":["我的朋友在家。","我的朋友家在。","在我的朋友家。"],"answer":"我的朋友在家。"},
  {"id":"time-place-order","title":"Who + when + where + action","band":2,"structure":"Subject + time + 在 + place + verb","explanation":"Mandarin commonly places time and location before the main verb. Time may appear before or after the subject.","example":"我晚上在图书馆看书。","pinyin":"Wǒ wǎnshang zài túshūguǎn kàn shū.","english":"I read at the library in the evening.","mistake":"Avoid putting the location after the action when 在 describes where the action happens.","check":"Choose “She studies at home today.”","options":["她今天在家学习。","她学习在家今天。","她在学习今天家。"],"answer":"她今天在家学习。"},
  {"id":"measure-words","title":"Measure words: 个、本、件","band":2,"structure":"Number + measure word + noun","explanation":"A number normally needs a measure word before the noun. 个 is a common general measure word; 本 counts books; 件 often counts clothes or matters.","example":"我买了两本书。","pinyin":"Wǒ mǎi le liǎng běn shū.","english":"I bought two books.","mistake":"Do not place a number directly before every noun without its measure word.","check":"Choose “three books.”","options":["三本书","三个书","三书本"],"answer":"三本书"},
  {"id":"xiang-yao","title":"想 and 要 — wants and plans","band":2,"structure":"Subject + 想 / 要 + verb","explanation":"想 often expresses a wish or something you would like to do. 要 can express a stronger intention, need or plan depending on context.","example":"我想学中文。","pinyin":"Wǒ xiǎng xué Zhōngwén.","english":"I would like to learn Chinese.","mistake":"Put 想 or 要 before the action, not after it.","check":"Choose “I want to drink water.”","options":["我想喝水。","我喝想水。","我水要喝吗？"],"answer":"我想喝水。"},
  {"id":"hui-neng-keyi","title":"会、能、可以 — three kinds of “can”","band":2,"structure":"Subject + 会 / 能 / 可以 + verb","explanation":"会 often means a learned skill, 能 focuses on ability or conditions, and 可以 commonly asks for or gives permission.","example":"我会说一点儿中文。","pinyin":"Wǒ huì shuō yìdiǎnr Zhōngwén.","english":"I can speak a little Chinese.","mistake":"Choose the modal by meaning: skill, ability/possibility or permission.","check":"Which word best asks permission to sit?","options":["可以","会","都"],"answer":"可以"},
  {"id":"ye-dou","title":"也 and 都 — also and all","band":2,"structure":"Subject + 也 / 都 + verb","explanation":"也 means also; 都 means all or both. They normally appear before the verb or adjective they modify.","example":"我们都喜欢中文。","pinyin":"Wǒmen dōu xǐhuan Zhōngwén.","english":"We all like Chinese.","mistake":"Put 也 and 都 before the main verb, not at the end of the sentence.","check":"Choose “I also study Chinese.”","options":["我也学习中文。","我学习也中文。","也我中文学习。"],"answer":"我也学习中文。"},
  {"id":"haishi-huozhe","title":"还是 and 或者 — two kinds of “or”","band":2,"structure":"Question + A 还是 B / Statement + A 或者 B","explanation":"还是 is common when asking someone to choose between alternatives. 或者 is used to give options in a statement.","example":"你喝茶还是咖啡？","pinyin":"Nǐ hē chá háishi kāfēi?","english":"Would you like tea or coffee?","mistake":"For a direct choice question, use 还是 rather than automatically using 或者.","check":"Choose the direct choice question.","options":["你坐公交车还是地铁？","我坐公交车或者地铁。","公交车还是我地铁。"],"answer":"你坐公交车还是地铁？"},
  {"id":"tai-youdian","title":"太…了、有点儿、一点儿","band":3,"structure":"太 + adjective + 了 / 有点儿 + adjective / adjective + 一点儿","explanation":"太…了 can mean too or extremely; 有点儿 means a bit (often with a negative feeling); 一点儿 means a little and can soften a comparison or request.","example":"这杯咖啡有点儿热。","pinyin":"Zhè bēi kāfēi yǒudiǎnr rè.","english":"This cup of coffee is a little hot.","mistake":"Notice where 一点儿 appears: it often follows the adjective in a comparison.","check":"Choose “This is too expensive!”","options":["这个太贵了！","这个贵太了！","这个有点贵太。"],"answer":"这个太贵了！"},
  {"id":"xian-zai","title":"先…再… — order of events","band":3,"structure":"先 + action 1，再 + action 2","explanation":"Use 先 and 再 to explain what happens first and what happens next.","example":"我先吃早饭，再去上课。","pinyin":"Wǒ xiān chī zǎofàn, zài qù shàngkè.","english":"First I eat breakfast, then I go to class.","mistake":"Keep the actions in the real order and use 再 for the next step.","check":"Choose “First I study, then I rest.”","options":["我先学习，再休息。","我再学习，先休息。","我学习休息再先。"],"answer":"我先学习，再休息。"}
];

export const listeningQuestions = [
  {id:"l1",prompt:"Listen: 你好，我叫小明。",audio:"你好，我叫小明。",question:"What is the speaker doing?",options:["Introducing himself","Ordering food","Saying goodbye"],answer:"Introducing himself",explanation:"我叫小明 means 'My name is Xiaoming.'"},
  {id:"l2",prompt:"Listen: 我想喝一杯茶。",audio:"我想喝一杯茶。",question:"What does the speaker want?",options:["A cup of tea","A book","A taxi"],answer:"A cup of tea",explanation:"喝一杯茶 means to drink a cup of tea."},
  {id:"l3",prompt:"Listen: 我明天去学校。",audio:"我明天去学校。",question:"When will the speaker go to school?",options:["Today","Tomorrow","Yesterday"],answer:"Tomorrow",explanation:"明天 means tomorrow."},
  {id:"l4",prompt:"Listen: 因为下雨，所以我坐车。",audio:"因为下雨，所以我坐车。",question:"Why does the speaker take a vehicle?",options:["Because it is raining","Because it is sunny","Because the school is closed"],answer:"Because it is raining",explanation:"因为下雨 gives the reason: because it is raining."},
  {id:"l5",prompt:"Listen: 今天星期一。",audio:"今天星期一。",question:"What day is it today?",options:["Monday","Wednesday","Friday"],answer:"Monday",explanation:"星期一 means Monday."},
  {id:"l6",prompt:"Listen: 她在医院工作。",audio:"她在医院工作。",question:"Where does she work?",options:["At a hospital","At a school","At a shop"],answer:"At a hospital",explanation:"医院 means hospital."},
  {id:"l7",prompt:"Listen: 桌子上有一本书。",audio:"桌子上有一本书。",question:"What is on the table?",options:["A book","A phone","An apple"],answer:"A book",explanation:"一本书 means one book."},
  {id:"l8",prompt:"Listen: 我有两个哥哥。",audio:"我有两个哥哥。",question:"How many older brothers does the speaker have?",options:["One","Two","Three"],answer:"Two",explanation:"两个 means two."},
  {id:"l9",prompt:"Listen: 我不喝咖啡，我喝水。",audio:"我不喝咖啡，我喝水。",question:"What does the speaker drink?",options:["Water","Coffee","Tea"],answer:"Water",explanation:"我喝水 means I drink water."},
  {id:"l10",prompt:"Listen: 妈妈今天很忙。",audio:"妈妈今天很忙。",question:"How is the mother today?",options:["Busy","Happy","Tired"],answer:"Busy",explanation:"忙 means busy."},
  {id:"l11",prompt:"Listen: 这个苹果多少钱？",audio:"这个苹果多少钱？",question:"What does the speaker want to know?",options:["The price of the apple","The colour of the apple","Who picked the apple"],answer:"The price of the apple",explanation:"多少钱 asks how much something costs."},
  {id:"l12",prompt:"Listen: 我们晚上看电影。",audio:"我们晚上看电影。",question:"When will they watch a movie?",options:["In the evening","In the morning","At noon"],answer:"In the evening",explanation:"晚上 means evening."},
  {id:"l13",prompt:"Listen: 小猫在椅子下面。",audio:"小猫在椅子下面。",question:"Where is the cat?",options:["Under the chair","On the table","In the house"],answer:"Under the chair",explanation:"下面 means underneath."},
  {id:"l14",prompt:"Listen: 我买了三本书。",audio:"我买了三本书。",question:"How many books did the speaker buy?",options:["Two","Three","Four"],answer:"Three",explanation:"三本书 means three books."},
  {id:"l15",prompt:"Listen: 明天是我的生日。",audio:"明天是我的生日。",question:"What is tomorrow?",options:["The speaker's birthday","An exam","A trip"],answer:"The speaker's birthday",explanation:"生日 means birthday."},
  {id:"l16",prompt:"Listen: 我家有四个人。",audio:"我家有四个人。",question:"How many people are in the speaker's family?",options:["Four","Five","Six"],answer:"Four",explanation:"四个人 means four people."},
  {id:"l17",prompt:"Listen: 今天很冷，我想喝热水。",audio:"今天很冷，我想喝热水。",question:"What is the weather like?",options:["Cold","Hot","Warm"],answer:"Cold",explanation:"冷 means cold."},
  {id:"l18",prompt:"Listen: 你喜欢吃米饭还是面条？",audio:"你喜欢吃米饭还是面条？",question:"Which two foods are mentioned?",options:["Rice and noodles","Bread and fruit","Fish and eggs"],answer:"Rice and noodles",explanation:"米饭 means cooked rice and 面条 means noodles."},
  {id:"l19",prompt:"Listen: 学校旁边有一个商店。",audio:"学校旁边有一个商店。",question:"What is next to the school?",options:["A shop","A hospital","A library"],answer:"A shop",explanation:"商店 means shop."},
  {id:"l20",prompt:"Listen: 他每天早上七点起床。",audio:"他每天早上七点起床。",question:"What time does he get up?",options:["At seven","At eight","At nine"],answer:"At seven",explanation:"七点 means seven o'clock."}
];

export const sentenceExercises = [
  {id:"s1",english:"I am a student.",tokens:["我是","学生。"],answer:"我是学生。",band:1 as LearningBand},
  {id:"s2",english:"I study Chinese every day.",tokens:["我","每天","学习","中文。"],answer:"我每天学习中文。",band:2 as LearningBand},
  {id:"s3",english:"Because I am tired, I want to rest.",tokens:["因为","我很累，","所以","我想休息。"],answer:"因为我很累，所以我想休息。",band:3 as LearningBand},
  {id:"s4",english:"I want to improve my speaking.",tokens:["我想","提高","我的","口语水平。"],answer:"我想提高我的口语水平。",band:4 as LearningBand},
  {id:"s5",english:"I read at the library in the evening.",tokens:["我","晚上","在图书馆","看书。"],answer:"我晚上在图书馆看书。",band:2 as LearningBand},
  {id:"s6",english:"Where do you study?",tokens:["你","在哪儿","学习？"],answer:"你在哪儿学习？",band:1 as LearningBand},
  {id:"s7",english:"I bought two books.",tokens:["我","买了","两本","书。"],answer:"我买了两本书。",band:2 as LearningBand},
  {id:"s8",english:"May I sit here?",tokens:["我","可以","坐在这里","吗？"],answer:"我可以坐在这里吗？",band:2 as LearningBand},
  {id:"s9",english:"Today is colder than yesterday.",tokens:["今天","比","昨天","冷。"],answer:"今天比昨天冷。",band:3 as LearningBand},
  {id:"s10",english:"First I eat, then I go to class.",tokens:["我","先吃饭，","再去上课。"],answer:"我先吃饭，再去上课。",band:3 as LearningBand},
  {id:"s11",english:"I have been to Beijing.",tokens:["我","去过","北京。"],answer:"我去过北京。",band:3 as LearningBand},
  {id:"s12",english:"Because it is raining, I take the bus.",tokens:["因为下雨，","所以","我坐公共汽车。"],answer:"因为下雨，所以我坐公共汽车。",band:3 as LearningBand}
];

export const learningPlans = [
  {id:"4-month",title:"Intensive",duration:"4 months",weeks:16,minutes:150,target:"2–3 hours/day",description:"A demanding route with daily speaking, listening and revision."},
  {id:"1-year",title:"Steady progress",duration:"1 year",weeks:52,minutes:75,target:"60–90 min/day",description:"A balanced route for a consistent daily routine."},
  {id:"2-year",title:"Balanced",duration:"2 years",weeks:104,minutes:60,target:"45–75 min/day",description:"More time for retention, reading and natural communication."},
  {id:"3-year",title:"Long journey",duration:"3 years",weeks:156,minutes:50,target:"45–60 min/day",description:"A gradual route toward independent study, work and everyday Chinese."}
];

export const curriculumTracks = [
  {id:"hsk3",title:"HSK 3.0 · 2025 exam syllabus",subtitle:"Levels 1–4 · 2,000 vocabulary entries",description:"The complete cumulative HSK 3.0 vocabulary list through Level 4: 300 + 200 + 500 + 1,000 entries. English glosses are learner aids, not official translations."}
];
