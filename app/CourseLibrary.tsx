'use client';
import { useState } from 'react';
import { BookOpen, Layers, ClipboardCheck, RefreshCw, Search, ArrowRight } from 'lucide-react';
import { catalog, lessonTypes, type LessonType, type Progress, emptyProgress, getStats } from './learning-data';
import { lessons } from './lesson-content';

const icons = { grammar: BookOpen, vocabulary: Layers, review: RefreshCw, test: ClipboardCheck };
interface Props { progress: Record<string, Progress>; onOpen: (id:string)=>void; }
export default function CourseLibrary({ progress, onOpen }: Props) {
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState<'all'|LessonType>('all');
  const [availableOnly,setAvailableOnly] = useState(false);
  const visible=catalog.filter(meta=>(filter==='all'||meta.type===filter) && (!availableOnly||!!lessons[meta.id]) &&
    (meta.label+' '+meta.title+' '+meta.titleVi).toLowerCase().includes(search.trim().toLowerCase()));
  const complete=catalog.filter(m=>lessons[m.id]&&getStats(lessons[m.id],progress[m.id]||emptyProgress()).percent===100).length;
  return <div className="cl">
    <section className="cl-banner">
      <div className="cl-book"><BookOpen size={32}/><strong>Destination</strong><b>B1</b><span>Grammar & Vocabulary</span></div>
      <div><small>MY LEARNING LIBRARY</small><h1>Destination B1</h1><p>Học ngữ pháp, từ vựng và vận dụng tiếng Anh theo từng Unit.</p>
        <div className="cl-counts"><span>42 Unit</span><span>14 Review</span><span>2 Progress Test</span></div>
        <p>{Object.keys(lessons).length}/58 bài sẵn sàng · {complete} bài đã chấm hết nhóm câu hỏi</p>
      </div>
    </section>
    <div className="cl-tools">
      <label className="cl-search"><Search size={18}/><input aria-label="Tìm bài học" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm Unit, chủ đề…"/></label>
      <div className="cl-filters" aria-label="Lọc bài học">
        {(['all','grammar','vocabulary','review','test'] as const).map(t=><button key={t} className={filter===t?'active':''} aria-pressed={filter===t} onClick={()=>setFilter(t)}>{t==='all'?'Tất cả':lessonTypes[t]}</button>)}
      </div>
      <label className="cl-ready"><input type="checkbox" checked={availableOnly} onChange={e=>setAvailableOnly(e.target.checked)}/>Chỉ bài đã có nội dung</label>
    </div>
    <p>{visible.length} kết quả</p>
    {Array.from({length:14},(_,i)=>i+1).map(module=>{
      const entries=visible.filter(m=>m.module===module);
      if (!entries.length) return null;
      return <section className="cl-module" key={module}>
        <div className="cl-module-title"><h2>Module {String(module).padStart(2,'0')}</h2><span>Unit {module*3-2}–{module*3}</span></div>
        <div className="cl-grid">
          {entries.map(meta=>{
            const lesson=lessons[meta.id], Icon=icons[meta.type];
            const stats=lesson?getStats(lesson,progress[meta.id]||emptyProgress()):null;
            return <article key={meta.id} className={'cl-lesson '+meta.type}>
              <div className="cl-lesson-head"><span className="cl-icon"><Icon size={21}/></span><span className="cl-kind">{lessonTypes[meta.type]}</span></div>
              <small>{meta.label} · Trang {meta.page}</small>
              <h3>{meta.title}</h3><p>{meta.titleVi}</p>
              <div className="cl-card-bottom">{stats?<><progress max={100} value={stats.percent} aria-label="Tiến độ bài chấm"/><div className="cl-status"><span>{stats.percent}% đã chấm</span><span>{stats.score}/{stats.total} điểm</span></div>
                <button className="cl-open" onClick={()=>onOpen(meta.id)}>{stats.percent===100?'Ôn lại':stats.percent>0?'Học tiếp':'Mở bài học'}<ArrowRight size={16}/></button>
              </>:<span className="cl-planned">Đang biên soạn</span>}</div>
            </article>;
          })}
        </div>
      </section>;
    })}
    {!visible.length&&<section className="panel"><h3>Không tìm thấy bài phù hợp</h3><button className="primary" onClick={()=>{setSearch('');setFilter('all');setAvailableOnly(false)}}>Xóa bộ lọc</button></section>}
  </div>;
}
