'use client';
import { useState, useEffect, useCallback } from 'react';
import { BookOpen, LayoutDashboard, Library, Layers, ClipboardCheck, RefreshCw, ScanLine, ArrowRight, Menu } from 'lucide-react';
import CourseLibrary from './CourseLibrary';
import LessonPlayer from './LessonPlayer';
import { catalog, type Progress, readProgress, emptyProgress, getStats } from './learning-data';
import { lessons } from './lesson-content';

const nav = [['Dashboard',LayoutDashboard],['My Library',Library],['Flashcards',Layers],
  ['Practice',ClipboardCheck],['Review',RefreshCw],['Scan Textbook',ScanLine]] as const;

export default function Home() {
  const [page,setPage] = useState('Dashboard');
  const [id,setId] = useState('unit-03');
  const [initialSection,setInitialSection] = useState<string|undefined>();
  const [menu,setMenu] = useState(false);
  const [progress,setProgress] = useState<Record<string,Progress>>({});
  const refresh = useCallback(()=>{
    setProgress(Object.fromEntries(Object.keys(lessons).map(key=>[key,readProgress(key)])));
  },[]);
  useEffect(()=>{
    try { const last = localStorage.getItem('textbookai.lastLesson'); if (last && lessons[last]) setId(last); } catch {}
  },[]);
  useEffect(()=>{
    refresh();
    const onStorage=()=>refresh();
    window.addEventListener('storage',onStorage);
    const onFocus=()=>refresh();
    window.addEventListener('focus',onFocus);
    return ()=>{window.removeEventListener('storage',onStorage);window.removeEventListener('focus',onFocus)};
  },[refresh,page,id]);
  const go=(p:string)=>{refresh(); setPage(p); setMenu(false); window.scrollTo(0,0)};
  const open=(lessonId:string, section?:string)=>{
    if(!lessons[lessonId]) return;
    try { localStorage.setItem('textbookai.lastLesson',lessonId); } catch {}
    setId(lessonId); setInitialSection(section); go('Lesson');
  };
  const navigate=(name:string)=>{
    if(name==='Flashcards') open('unit-03','0');
    else if(name==='Practice') open('unit-03','1');
    else if(name==='Review') open('unit-03','summary');
    else go(name);
  };
  const meta=catalog.find(m=>m.id===id)!;
  const current=lessons[id];
  const active=catalog.filter(m=>lessons[m.id]);
  const completed=active.filter(m=>getStats(lessons[m.id],progress[m.id]||emptyProgress()).percent===100).length;
  const totals=active.map(m=>getStats(lessons[m.id],progress[m.id]||emptyProgress()));
  const score=totals.reduce((sum,s)=>sum+s.score,0);
  const total=totals.reduce((sum,s)=>sum+s.total,0);
  const known=progress['unit-03']?.known.length||0;
  const wordProgress=Math.round(known/30*100);
  return <div className="shell">
    <aside className={menu?'open':''}>
      <div className="brand"><BookOpen/> TextbookAI</div>
      <small>LEARNING WORKSPACE</small>
      {nav.map(([name,Icon])=><button key={name} className={'nav '+(page===name||(page==='Lesson'&&name==='My Library')?'active':'')} onClick={()=>navigate(name)}><Icon size={20}/>{name}</button>)}
      <div className="profile">H &nbsp; Hoa Pham</div>
    </aside>
    <main>
      <header><button className="mobile" aria-label="Menu" onClick={()=>setMenu(!menu)}><Menu/></button><b>{page==='Lesson'?meta.label:page}</b><span className="avatar">H</span></header>
      <div className="content">
        {page==='Dashboard'?<>
          <small>YOUR LEARNING SPACE</small><h1>Welcome back, Hoa!</h1><p>Small steps every day lead to big results.</p>
          <div className="heroGrid">
            <section className="hero"><small>CONTINUE LEARNING</small><h2>{meta.title}</h2><p>Destination B1 · {meta.label}</p>
              <button onClick={()=>open(id)}>Continue learning <ArrowRight size={16}/></button>
            </section>
            <section className="panel"><h3>Vocabulary goal — Unit 03</h3>
              <div className="ring" style={{background:'conic-gradient(#0f766e '+wordProgress+'%, #e2e8f0 0)'}}><b>{known}/30</b></div>
              <p>{wordProgress}% từ đã thuộc</p>
            </section>
          </div>
          <div className="stats">{[[58,'Bài trong lộ trình'],[active.length,'Bài sẵn sàng'],[completed,'Bài đã chấm hết'],[score+'/'+total,'Điểm bài hiện có']].map(([value,label])=><section className="panel" key={label}><h2>{value}</h2><p>{label}</p></section>)}</div>
          <section className="panel">
            <h3>My courses</h3><div className="course"><div className="book">Destination<br/><strong>B1</strong></div><div><h3>Grammar & Vocabulary</h3><p>42 Units · 14 Reviews · 2 Tests</p><button className="primary" onClick={()=>go('My Library')}>Open library</button></div></div>
          </section>
          <section className="panel"><h3>Tiến độ từng bài đã có</h3>
            {active.map(m=>{const s=getStats(lessons[m.id],progress[m.id]||emptyProgress());return <div key={m.id} className="lp-dashboard-row"><div><b>{m.label}</b><p>{m.title}</p></div><progress aria-label={m.label+' tiến độ'} max={100} value={s.percent}/><span>{s.percent}%</span><button className="primary" onClick={()=>open(m.id)}>Học</button></div>})}
          </section>
        </>:page==='My Library'?<CourseLibrary progress={progress} onOpen={open}/>:page==='Lesson'&&current?
          <LessonPlayer key={id+'-'+(initialSection||'start')} meta={meta} lesson={current} initialSection={initialSection} onBack={()=>go('My Library')}/>:
          <section className="panel"><h1>Scan Textbook</h1><p>OCR và sinh bài học bằng AI sẽ được phát triển sau. Hiện tại nội dung được đọc từ dữ liệu TypeScript.</p><button className="primary" onClick={()=>go('My Library')}>Mở thư viện</button></section>}
      </div>
    </main>
  </div>;
}
