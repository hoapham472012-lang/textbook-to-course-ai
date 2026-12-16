import { catalog, unitId } from '../learning-data';
import type { Lesson, Question } from '../learning-data';
import { grammarLessons } from './grammar-lessons';
import { vocabularyLessons } from './vocabulary-lessons';

// Take questions from every available question group, in a fixed order.
// Lấy câu hỏi xen kẽ giữa các nhóm, giữ thứ tự ổn định khi tải lại.
function sampleQuestions(lesson: Lesson, count: number, includeReading: boolean): Question[] {
  const groups = lesson.sections
    .filter(section => includeReading || !section.reading)
    .map(section => section.questions ?? [])
    .filter(group => group.length > 0);
  const result: Question[] = [];
  const max = Math.max(0, ...groups.map(group => group.length));
  for (let i = 0; i < max && result.length < count; i++) {
    for (const group of groups) {
      if (group[i] && result.length < count) result.push(group[i]);
    }
  }
  return result;
}

export function buildRemainingLessons(base: Record<string, Lesson>): Record<string, Lesson> {
  const additional: Record<string, Lesson> = { ...grammarLessons, ...vocabularyLessons };
  const source = { ...base, ...additional };

  for (const meta of catalog) {
    if ((meta.type !== 'review' && meta.type !== 'test') || source[meta.id]) continue;
    const unitNumbers = meta.covers ?? [];
    const covered = unitNumbers.map(n => ({ n, lesson: source[unitId(n)] }));
    if (!covered.length || covered.some(item => !item.lesson)) continue;

    if (meta.type === 'review') {
      additional[meta.id] = {
        minutes: 40,
        objectives: ['Ôn tập kiến thức từ ' + meta.title + '.', 'Sửa lỗi sai trước khi chuyển sang Module tiếp theo.'],
        sections: covered.map(({ n, lesson }, index) => ({
          id: String(index),
          title: 'Review — Unit ' + String(n).padStart(2, '0'),
          theory: lesson.objectives,
          questions: sampleQuestions(lesson, n % 3 === 0 ? 8 : 6, false)
        }))
      };
    } else {
      additional[meta.id] = {
        minutes: 60,
        objectives: ['Kiểm tra tổng hợp ' + meta.title + '.', 'Tự làm trước khi xem lời giải.'],
        sections: [{
          id: '0',
          title: 'Mixed Practice — Progress Test',
          theory: ['Bài luyện tổng hợp: 2 câu từ mỗi Unit. Hoàn thành toàn bộ trước khi chấm bài.'],
          questions: covered.flatMap(({ n, lesson }) =>
            sampleQuestions(lesson, 2, false).map(q => ({
              ...q,
              prompt: 'Unit ' + String(n).padStart(2, '0') + ' — ' + q.prompt
            }))
          )
        }]
      };
    }
  }

  return additional;
}
