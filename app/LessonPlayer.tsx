'use client';
import { useEffect, useState } from 'react';
import Flashcard from './Flashcard';
import { type Lesson, type LessonMeta, type LessonSection, emptyProgress, readProgress, storageKey, getStats } from './learning-data';

const normalize = (s: string) => s.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
const reviewDays = [1, 2, 3, 7, 14, 30];
const reviewTasks = ['Hoàn thành bài học', 'Ôn lý thuyết và từ vựng', 'Làm lại câu sai', 'Tự kiểm tra kiến thức', 'Luyện vận dụng', 'Kiểm tra lại toàn bài'];

interface Props { meta: LessonMeta; lesson: Lesson; onBack: () => void; initialSection?: string; }
export default function LessonPlayer({ meta, lesson, onBack, initialSection }: Props) {
  const [state, setState] = useState(emptyProgress);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    setState(readProgress(meta.id));
    setReady(true);
  }, [meta.id]);
  useEffect(() => {
    if (ready && initialSection) document.getElementById('section-' + initialSection)?.scrollIntoView();
  }, [ready, initialSection]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storageKey(meta.id), JSON.stringify(state)); }
    catch { setNotice('Không thể lưu trên trình duyệt. Bài làm có thể mất khi tải lại.'); }
  }, [state, ready, meta.id]);

  const change = (key: string, value: string) => setState(old => ({
    ...old, answers: { ...old.answers, [key]: value }
  }));

  const grade = (section: LessonSection) => setState(old => {
    if (old.scores[section.id] !== undefined) return old;
    let score = 0;
    const mistakes = { ...old.mistakes };
    section.questions?.forEach((question, i) => {
      const key = section.id + '-' + i;
      const value = old.answers[key] || '';
      if (normalize(value) === normalize(question.answer)) {
        score++; delete mistakes[key];
      } else mistakes[key] = value || '(bỏ trống)';
    });
    return { ...old, mistakes, scores: { ...old.scores, [section.id]: score } };
  });

  const retry = (section: LessonSection) => setState(old => {
    const scores = { ...old.scores };
    delete scores[section.id];
    const answers = Object.fromEntries(Object.entries(old.answers).filter(([k]) => !k.startsWith(section.id + '-')));
    // Giữ lỗi cũ trong sổ đến lần nộp tiếp theo, để người học còn ôn.
    return { ...old, scores, answers };
  });

  const stats = getStats(lesson, state);

  function renderQuiz(section: LessonSection) {
    if (!section.questions?.length) return null;
    const graded = state.scores[section.id] !== undefined;
    const answered = section.questions.filter((_, i) => state.answers[section.id + '-' + i]?.trim()).length;
    return <div className="lp-quiz">
      <h3>Bài tập thực hành</h3>
      <p>{answered}/{section.questions.length} câu đã trả lời {graded && ' · Đã chấm ' + state.scores[section.id] + '/' + section.questions.length}</p>
      {section.questions.map((question, i) => {
        const key = section.id + '-' + i, value = state.answers[key] || '';
        const correct = normalize(value) === normalize(question.answer);
        return <div key={key} className="u-question">
          <b>{i + 1}. {question.prompt}</b>
          {question.options.length ? <div className="u-options">
            {question.options.map(option => <label key={option} className={'u-option' + (value === option ? ' chosen' : '')}>
              <input type="radio" name={meta.id + '-' + key} checked={value === option}
                disabled={graded} onChange={() => change(key, option)}/>{option}
            </label>)}
          </div> : <input className="u-input" aria-label={'Đáp án câu ' + (i+1)}
            placeholder="Nhập đáp án" value={value} disabled={graded} onChange={e => change(key, e.target.value)}/>}
          {graded && <>
            <p className={correct ? 'u-good' : 'u-bad'}>{correct ? '✓ Chính xác' : 'Đáp án đúng: ' + question.answer}</p>
            <p className="u-explain">{question.explanation}</p>
          </>}
        </div>;
      })}
      <div className="actions">
        <button className="primary" disabled={!ready || graded} onClick={() => grade(section)}>Nộp bài & xem giải thích</button>
        <button disabled={!ready || !graded} onClick={() => retry(section)}>Làm lại</button>
      </div>
    </div>;
  }
  if (!ready) return <section className="panel">Đang tải tiến độ…</section>;
  return <div className="lp">
    <button className="lp-back" onClick={onBack}>← Thư viện bài học</button>
    <div className="lp-layout">
      <nav className="lp-toc" aria-label="Mục lục">
        <small>NỘI DUNG</small>
        {lesson.sections.map(s => <a href={'#section-' + s.id} key={s.id}>
          {s.title}{state.scores[s.id] !== undefined && <span> ✓</span>}
        </a>)}
        <a href="#section-summary">Tổng kết & ôn tập</a>
      </nav>
      <article className="lp-main">
        <section className="hero">
          <small>DESTINATION B1 · {meta.label.toUpperCase()}</small>
          <h1>{meta.title}</h1><p>{meta.titleVi} · Trang {meta.page} · {lesson.minutes} phút</p>
        </section>
        <section className="panel"><h2>Mục tiêu bài học</h2><ul>{lesson.objectives.map(o=><li key={o}>{o}</li>)}</ul></section>
        {lesson.sections.map((section, index) => <section className="panel u-section" key={section.id} id={'section-' + section.id}>
          <small>PHẦN {index+1}</small><h2>{section.title}</h2>
          <div className="lp-theory"><h3>Lý thuyết & hướng dẫn</h3>{section.theory.map((line,i)=><p key={i}>{line}</p>)}</div>
          {section.table && <div className="lp-table"><table className="u-table"><tbody>{section.table.map(([a,b],i)=><tr key={i}><th>{a}</th><td>{b}</td></tr>)}</tbody></table></div>}
          {section.cards && <Flashcard key={meta.id + '-' + section.id} items={section.cards} known={state.known} onKnown={(i,value)=>setState(old=>({...old,known:value?Array.from(new Set([...old.known,i])):old.known.filter(x=>x!==i)}))}/>}
          {section.reading && <>
            <div className="u-reading">{section.reading.english.split('\n\n').map((p,i)=><p key={i}>{p}</p>)}</div>
            <details className="lp-details"><summary>Xem bản dịch tiếng Việt</summary>{section.reading.vietnamese.split('\n\n').map((p,i)=><p key={i}>{p}</p>)}</details>
          </>}
          {renderQuiz(section)}
          {section.translations && <>
            <h3>Dịch câu Việt – Anh</h3>
            {section.translations.map((t,i)=><div className="u-question" key={i}><b>{i+1}. {t.prompt}</b>
              <input className="u-input" aria-label={'Câu dịch ' + (i+1)} value={state.answers['translation-'+i]||''} onChange={e=>change('translation-'+i,e.target.value)}/>
              <details className="lp-details"><summary>Câu mẫu</summary><p>{t.model}</p></details></div>)}
          </>}
          {section.writing && <div className="lp-writing">
            <h3>Writing — {section.writing.prompt}</h3><p>{section.writing.guidance}</p>
            <textarea aria-label="Bài viết" placeholder="Viết bài của bạn…" value={state.answers.essay || ''} onChange={e=>change('essay',e.target.value)}/>
            <p>Số từ: {(state.answers.essay || '').trim().split(/\s+/).filter(Boolean).length}/{section.writing.min}–{section.writing.max} · Tự lưu bản nháp</p>
            <details className="lp-details"><summary>Xem bài mẫu</summary><p>{section.writing.model}</p></details>
          </div>}
          {section.speaking?.map(s=><div className="u-question" key={s.key}>
            <h3>{s.prompt}</h3><p>{s.translation}</p><p>{s.guidance}</p>
            <textarea aria-label={'Ghi chú: ' + s.prompt} placeholder="Ghi chú luyện nói…" value={state.answers[s.key]||''} onChange={e=>change(s.key,e.target.value)}/>
            <details className="lp-details"><summary>Xem câu trả lời mẫu</summary><p>{s.model}</p></details>
          </div>)}
        </section>)}
        <section className="panel u-section" id="section-summary">
          <small>KẾT QUẢ HỌC TẬP</small><h2>{stats.score}/{stats.total} điểm</h2>
          {lesson.sections.filter(s=>s.questions?.length).map(s=><div className="u-line" key={s.id}><span>{s.title}</span><b>{state.scores[s.id]===undefined?'Chưa chấm':state.scores[s.id]+'/'+s.questions!.length}</b></div>)}
          <p>{stats.graded<stats.groups?'Nộp tất cả nhóm câu hỏi để nhận đánh giá tổng thể.':stats.score>=stats.total*.8?'Bạn nắm khá vững kiến thức. Hãy tiếp tục ôn lỗi sai.':'Hãy ôn lại lý thuyết và thử lại những phần chưa vững.'}</p>
          <p>Writing và Speaking tự đánh giá qua bài mẫu, không tính điểm tự động và không quy đổi band IELTS.</p>
          <h3>Sổ tay lỗi sai</h3>
          {Object.keys(state.mistakes).length===0 && <p>Chưa có lỗi sai được ghi nhận.</p>}
          {Object.entries(state.mistakes).map(([key,value])=>{
            const [id,index] = key.split('-'); const question=lesson.sections.find(s=>s.id===id)?.questions?.[Number(index)];
            if (!question) return null;
            return <div className="u-question" key={key}><b>{question.prompt}</b><p>Bạn trả lời: {value} · Đáp án: {question.answer}</p><p className="u-explain">{question.explanation}</p></div>;
          })}
          <h3>Lịch ôn tập</h3>
          <p>Đánh dấu các mốc ôn tương đối kể từ ngày bắt đầu.</p>
          {reviewDays.map((day,i)=><label className="lp-review" key={day}><input type="checkbox" checked={state.review.includes(i)} onChange={e=>{const checked=e.target.checked;setState(old=>({...old,review:checked?Array.from(new Set([...old.review,i])):old.review.filter(x=>x!==i)}))}}/>Ngày {day}: {reviewTasks[i]}</label>)}
        </section>
      </article>
      <div className="panel lp-progress">
        <small>TIẾN ĐỘ BÀI CHẤM</small>
        <h2>{stats.percent}%</h2>
        <progress max={100} value={stats.percent}/>
        <p>{stats.graded}/{stats.groups} nhóm đã chấm</p>
        <h2>{stats.score}/{stats.total}</h2><p>Điểm khách quan</p>
        {lesson.sections.some(s=>s.cards?.length) && <p>{state.known.length} từ đã thuộc</p>}
        <p className="lp-save" role="status">{notice || '✓ Tự lưu trên thiết bị'}</p>
      </div>
    </div>
  </div>;
}
