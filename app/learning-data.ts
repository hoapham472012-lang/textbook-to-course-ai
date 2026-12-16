export type LessonType = 'grammar' | 'vocabulary' | 'review' | 'test';

export interface LessonMeta {
  id: string;
  label: string;
  type: LessonType;
  title: string;
  titleVi: string;
  page: number;
  module: number;
  covers?: number[];
}

export interface Question {
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}
export interface CardData {
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  translation: string;
}
export interface LessonSection {
  id: string;
  title: string;
  theory: string[];
  table?: string[][];
  questions?: Question[];
  cards?: CardData[];
  reading?: { english: string; vietnamese: string };
  translations?: { prompt: string; model: string }[];
  writing?: { prompt: string; guidance: string; model: string; min: number; max: number };
  speaking?: { key: string; prompt: string; translation: string; guidance: string; model: string }[];
}
export interface Lesson {
  objectives: string[];
  minutes: number;
  sections: LessonSection[];
}

// Mục lục đối chiếu với trang in 4–5 của Destination B1.
const units: [string, string, number][] = [
  ['Present simple, present continuous, stative verbs','Hiện tại đơn, hiện tại tiếp diễn, động từ trạng thái',6],
  ['Past simple, past continuous, used to','Quá khứ đơn, quá khứ tiếp diễn, used to',9],
  ['Fun and games','Vui chơi và trò chơi',12],
  ['Present perfect simple, present perfect continuous','Hiện tại hoàn thành và hiện tại hoàn thành tiếp diễn',18],
  ['Past perfect simple, past perfect continuous','Quá khứ hoàn thành và quá khứ hoàn thành tiếp diễn',21],
  ['Learning and doing','Học tập và thực hành',24],
  ['Future time','Các cấu trúc diễn đạt tương lai',30],
  ['Prepositions of time and place','Giới từ thời gian và nơi chốn',33],
  ['Coming and going','Đi lại và di chuyển',36],
  ['The passive 1','Câu bị động 1',42],
  ['The passive 2','Câu bị động 2',45],
  ['Friends and relations','Bạn bè và các mối quan hệ',48],
  ['Countable and uncountable nouns','Danh từ đếm được và không đếm được',54],
  ['Articles','Mạo từ',57],
  ['Buying and selling','Mua và bán',60],
  ['Pronouns and possessive determiners','Đại từ và từ hạn định sở hữu',66],
  ['Relative clauses','Mệnh đề quan hệ',69],
  ['Inventions and discoveries','Phát minh và khám phá',72],
  ['Modals 1: ability, permission, advice','Động từ khuyết thiếu: khả năng, cho phép, lời khuyên',78],
  ['Modals 2: obligation, probability, possibility','Động từ khuyết thiếu: nghĩa vụ và khả năng xảy ra',81],
  ['Sending and receiving','Gửi và nhận',84],
  ['Modals 3: the modal perfect','Động từ khuyết thiếu dạng hoàn thành',94],
  ['Questions, question tags, indirect questions','Câu hỏi, câu hỏi đuôi và câu hỏi gián tiếp',97],
  ['People and daily life','Con người và đời sống hằng ngày',100],
  ['So and such, too and enough','Cấu trúc so, such, too, enough',106],
  ['Comparatives and superlatives','So sánh hơn và so sánh nhất',109],
  ['Working and earning','Làm việc và kiếm tiền',112],
  ['Conditionals 1: zero, first, second','Câu điều kiện loại 0, 1, 2',118],
  ['Conditionals 2: third','Câu điều kiện loại 3',121],
  ['Body and lifestyle','Cơ thể và lối sống',124],
  ['Reported speech','Câu tường thuật',130],
  ['Reported questions, orders, requests','Tường thuật câu hỏi, mệnh lệnh và yêu cầu',133],
  ['Creating and building','Sáng tạo và xây dựng',136],
  ['Direct and indirect objects','Tân ngữ trực tiếp và gián tiếp',142],
  ['Wish','Câu ước với wish',145],
  ['Nature and the universe','Thiên nhiên và vũ trụ',148],
  ['-ing and infinitive','Dạng -ing và động từ nguyên mẫu',154],
  ['Both, either, neither, so, nor','Cấu trúc both, either, neither, so, nor',157],
  ['Laughing and crying','Cảm xúc, tiếng cười và nước mắt',160],
  ['Connectives','Từ nối',166],
  ['The causative','Cấu trúc sai khiến',169],
  ['Problems and solutions','Vấn đề và giải pháp',172],
];

export const pad = (n: number) => String(n).padStart(2, '0');
export const unitId = (n: number) => 'unit-' + pad(n);
export const lessonTypes: Record<LessonType, string> = {
  grammar: 'Grammar', vocabulary: 'Vocabulary', review: 'Review', test: 'Progress Test'
};

export const catalog: LessonMeta[] = units.flatMap(([title, titleVi, page], index) => {
  const n = index + 1;
  const module = Math.ceil(n / 3);
  const result: LessonMeta[] = [{
    id: unitId(n), label: 'Unit ' + pad(n),
    type: n % 3 === 0 ? 'vocabulary' : 'grammar', title, titleVi, page, module
  }];
  if (n % 3 === 0) {
    result.push({
      id: 'review-' + pad(module), label: 'Review ' + pad(module),
      type: 'review', title: 'Units ' + (n - 2) + '–' + n,
      titleVi: 'Ôn tập Unit ' + (n - 2) + '–' + n, page: page + 4,
      module, covers: [n - 2, n - 1, n]
    });
  }
  if (n === 21 || n === 42) {
    const start = n - 20;
    result.push({
      id: n === 21 ? 'test-01' : 'test-02',
      label: n === 21 ? 'Progress Test 01' : 'Progress Test 02',
      type: 'test', title: 'Units ' + start + '–' + n,
      titleVi: 'Kiểm tra Unit ' + start + '–' + n, page: page + 6, module,
      covers: Array.from({ length: 21 }, (_, i) => start + i)
    });
  }
  return result;
});

export interface Progress {
  answers: Record<string, string>;
  scores: Record<string, number>;
  known: number[];
  review: number[];
  mistakes: Record<string, string>;
}
export const emptyProgress = (): Progress => ({
  answers: {}, scores: {}, known: [], review: [], mistakes: {}
});
// Giữ nguyên khóa Unit 03 để đọc được tiến độ v0.3.3.
export const storageKey = (id: string) =>
  id === 'unit-03' ? 'unit03-v2' : 'textbookai.lesson.' + id;

export function readProgress(id: string): Progress {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey(id)) || '{}');
    const record = (v: unknown) => v !== null && typeof v === 'object' && !Array.isArray(v);
    return {
      answers: record(raw.answers) ? raw.answers : {},
      scores: record(raw.scores) ? raw.scores : {},
      known: Array.isArray(raw.known) ? raw.known : [],
      review: Array.isArray(raw.review) ? raw.review : [],
      mistakes: record(raw.mistakes) ? raw.mistakes : {}
    };
  } catch { return emptyProgress(); }
}
export function getStats(lesson: Lesson, progress: Progress) {
  const quizzes = lesson.sections.filter(s => s.questions?.length);
  const total = quizzes.reduce((sum, s) => sum + (s.questions?.length || 0), 0);
  const graded = quizzes.filter(s => typeof progress.scores[s.id] === 'number').length;
  const score = quizzes.reduce((sum, s) => sum + Math.max(0, Math.min(s.questions!.length, Number(progress.scores[s.id]) || 0)), 0);
  const percent = quizzes.length ? Math.round(graded / quizzes.length * 100) : 0;
  return { total, graded, groups: quizzes.length, score, percent };
}
