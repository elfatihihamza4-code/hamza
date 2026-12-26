export type Word = { id: string; hanzi: string; pinyin: string; meaning: string; example: string; exampleMeaning: string; level: string; };
export const words: Word[] = [
  { id: "nihao", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "hello; hi", example: "你好！我叫安娜。", exampleMeaning: "Hello! My name is Anna.", level: "HSK 1" },
  { id: "xiexie", hanzi: "谢谢", pinyin: "xièxie", meaning: "thank you", example: "谢谢你的帮助。", exampleMeaning: "Thank you for your help.", level: "HSK 1" },
  { id: "xuexiao", hanzi: "学校", pinyin: "xuéxiào", meaning: "school", example: "我今天去学校。", exampleMeaning: "I am going to school today.", level: "HSK 1" },
  { id: "pengyou", hanzi: "朋友", pinyin: "péngyou", meaning: "friend", example: "他是我的朋友。", exampleMeaning: "He is my friend.", level: "HSK 1" },
  { id: "xuesheng", hanzi: "学生", pinyin: "xuésheng", meaning: "student", example: "我是大学生。", exampleMeaning: "I am a university student.", level: "HSK 1" },
  { id: "zaijian", hanzi: "再见", pinyin: "zàijiàn", meaning: "goodbye; see you again", example: "明天见，再见！", exampleMeaning: "See you tomorrow. Goodbye!", level: "HSK 1" }
];
export const lesson = {
  title: "First conversations",
  subtitle: "Say hello, introduce yourself, and be polite.",
  steps: [
    { hanzi: "你好", pinyin: "nǐ hǎo", meaning: "Hello", note: "A friendly, common greeting." },
    { hanzi: "我叫……", pinyin: "wǒ jiào…", meaning: "My name is…", note: "Put your name after 叫." },
    { hanzi: "谢谢", pinyin: "xièxie", meaning: "Thank you", note: "Use it to show appreciation." }
  ]
};
