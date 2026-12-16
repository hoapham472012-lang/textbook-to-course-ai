import type { CardData, Lesson, LessonSection, Question } from '../learning-data';

// Cấu trúc dữ liệu ngắn gọn: mỗi dòng dùng dấu | để tách trường.
// Chỉ dấu | là dấu phân cách, không được dùng trong nội dung của một trường.
export function rows(text: string, width: number): string[][] {
  return text.trim().split(/\r?\n/).filter(line => line.trim()).map(line => {
    const cells = line.split('|').map(cell => cell.trim());
    if (cells.length !== width || cells.some(cell => !cell)) {
      throw new Error('Invalid lesson row: ' + line);
    }
    return cells;
  });
}
export const question = (prompt: string, options: string[], answer: string, explanation: string): Question =>
  ({ prompt, options, answer, explanation });

// Dịch chuyển vị trí đáp án đúng theo chỉ số, không dùng Math.random
// để thứ tự ổn định khi reload.
function choice(prompt: string, answer: string, wrong: string[], explanation: string, index: number): Question {
  const distractors = Array.from(new Set(wrong.filter(w => w !== answer))).slice(0, 3);
  const options = [...distractors];
  options.splice(index % (options.length + 1), 0, answer);
  return question(prompt, options, answer, explanation);
}
export function mcq(text: string): Question[] {
  return rows(text, 5).map(([prompt, answer, wrong1, wrong2, explanation], i) =>
    choice(prompt, answer, [wrong1, wrong2], explanation, i)
  );
}
export type SkillPack = {
  title: string;
  english: string;
  vietnamese: string;
  readingQuestions: Question[];
  writingPrompt: string;
  writingModel: string;
  speakingPrompt: string;
  speakingTranslation: string;
  speakingModel: string;
  part2Prompt: string;
  part2Translation: string;
  part2Model: string;
};
function skillSections(s: SkillPack, start: number): LessonSection[] {
  return [
    {
      id: String(start), title: 'Reading — ' + s.title,
      theory: ['Read for the main idea, then find evidence for each answer. — Đọc lấy ý chính, sau đó tìm bằng chứng.'],
      reading: { english: s.english, vietnamese: s.vietnamese }, questions: s.readingQuestions
    },
    {
      id: String(start + 1), title: 'Writing — Vận dụng',
      theory: ['Make a plan → write → check grammar and vocabulary. — Lập dàn ý, viết, rồi kiểm tra ngữ pháp và từ vựng.'],
      writing: { prompt: s.writingPrompt, guidance: 'Viết 60–100 từ. Dùng ít nhất 3 cấu trúc hoặc từ vựng trọng tâm của Unit. Đây là bài luyện trình độ B1.', model: s.writingModel, min: 60, max: 100 }
    },
    {
      id: String(start + 2), title: 'Speaking — Luyện nói',
      theory: ['Part 1: trả lời trực tiếp, thêm lý do và ví dụ. Part 2: chuẩn bị ý chính, luyện nói 1–2 phút. Bài mẫu là gợi ý để phát triển câu trả lời.'],
      speaking: [
        {key:'part1',prompt:s.speakingPrompt,translation:s.speakingTranslation,guidance:'Part 1: Answer + Reason + Example.',model:s.speakingModel},
        {key:'part2',prompt:s.part2Prompt,translation:s.part2Translation,guidance:'Part 2: trả lời what/who, when/where, details, why/how.',model:s.part2Model}
      ]
    }
  ];
}
export type GrammarBlock = { title: string; theory: string[]; quiz: string };
export function grammarLesson(objectives: string[], blocks: GrammarBlock[], skills: SkillPack): Lesson {
  const sections = blocks.map((b,i) => ({
    id: String(i), title: b.title, theory: b.theory, questions: mcq(b.quiz)
  }));
  return { minutes: 75, objectives, sections: [...sections, ...skillSections(skills, sections.length)] };
}
export interface VocabularyPack {
  topic: string;
  words: string;       // word | IPA | nghĩa | example | bản dịch
  phrasal: string;    // phrase | nghĩa | ví dụ (có ___)
  prepositions: string;
  formation: string;  // base | derived form | nghĩa | sentence (có ___)
  patterns: string;   // pattern | nghĩa | sentence (có ___) | answer
  skills: SkillPack;
}
function phraseSection(id: string, title: string, text: string, theory: string[]): LessonSection {
  const entries = rows(text,3);
  return {
    id,title,theory,table:entries.map(([phrase,meaning,example])=>[phrase,meaning+' · '+example.replace('___',phrase)]),
    questions:entries.map(([phrase,meaning,example],i)=>choice(example+' (Nghĩa cần dùng: '+meaning+')',phrase,
      entries.slice(i+1).concat(entries.slice(0,i)).map(e=>e[0]),
      phrase+' = '+meaning+'.',i))
  };
}
export function vocabularyLesson(p: VocabularyPack): Lesson {
  const cards: CardData[] = rows(p.words,5).map(([word,ipa,meaning,example,translation])=>({word,ipa,meaning,example,translation}));
  const wordQuestions = Array.from({length:12},(_,i)=>{
    const idx=Math.floor(i*cards.length/12);
    const c=cards[idx];
    return choice('Chọn nghĩa của '+c.word+' trong câu: '+c.example,c.meaning,
      cards.slice(idx+1).concat(cards.slice(0,idx)).map(x=>x.meaning),
      c.word+' = '+c.meaning+'. '+c.translation,i);
  });
  const formation = rows(p.formation,4);
  const patterns = rows(p.patterns,4);
  const sections: LessonSection[] = [
    {id:'0',title:'Topic Vocabulary — '+p.topic,theory:['Học phát âm (IPA), nghĩa và câu ví dụ. Lật từng thẻ, sau đó tự đặt câu.'],cards,questions:wordQuestions},
    phraseSection('1','Phrasal Verbs — Cụm động từ',p.phrasal,['Học động từ cùng tiểu từ như một đơn vị nghĩa. Lưu ý vị trí tân ngữ và dạng động từ.']),
    phraseSection('2','Prepositional Phrases — Cụm giới từ',p.prepositions,['Học cả cụm cố định, không dịch từng giới từ một cách máy móc.']),
    {id:'3',title:'Word Formation — Cấu tạo từ',theory:['Đọc câu và xác định từ loại cần điền. Chú ý danh từ sau mạo từ, tính từ trước danh từ, trạng từ bổ nghĩa cho động từ.'],table:formation.map(([base,form,meaning])=>[base+' → '+form,meaning]),
      questions:formation.map(([base,form,meaning,sentence])=>question(sentence+' ('+base.toUpperCase()+')',[],form,form+' = '+meaning+'. Đây là dạng từ phù hợp với vị trí trong câu.'))},
    {id:'4',title:'Word Patterns — Cấu trúc cố định',theory:['Ghi nhớ từ đi với giới từ hay dạng động từ phù hợp. Sau nhiều giới từ dùng danh từ hoặc V-ing.'],
      table:patterns.map(([pattern,meaning])=>[pattern,meaning]),
      questions:patterns.slice(0,10).map(([pattern,meaning,sentence,answer],i)=>choice(sentence,answer,['at','on','in','of','to','with','for','from','about','by','into','between'].filter(x=>x!==answer).slice(i%4,i%4+3),pattern+' = '+meaning+'.',i))}
  ];
  return {
    minutes: 120,
    objectives:['Recognise and use 30 topic words — Nhận diện và dùng 30 từ chủ đề.',
      'Practise phrasal verbs, prepositional phrases, word formation and word patterns.',
      'Apply vocabulary in Reading, Writing and Speaking.'],
    sections:[...sections,...skillSections(p.skills,sections.length)]
  };
}
export function tfng(text: string): Question[] {
  return rows(text,3).map(([prompt,answer,explanation])=>question(prompt,['True','False','Not Given'],answer,explanation));
}
