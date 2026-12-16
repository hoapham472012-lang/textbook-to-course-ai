'use client';
import { useState } from 'react';
import { type CardData } from './learning-data';
import { data } from './unit03-data';
import { cards } from './enrichment';

// Giá trị mặc định giữ tương thích với Unit03.tsx cũ.
const originalCards: CardData[] = data.words.map(([word, meaning], i) => ({
  word, meaning, ipa: cards[i][0], example: cards[i][1], translation: cards[i][2]
}));
interface Props {
  items?: CardData[];
  known: number[];
  onKnown: (index: number, value: boolean) => void;
}
export default function Flashcard({ items = originalCards, known, onKnown }: Props) {
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(false);
  const [notice, setNotice] = useState('');
  const count = items.length;
  if (!count) return <p>Chưa có thẻ từ vựng.</p>;
  const card = items[idx % count];
  const mastered = new Set(known.filter(n => Number.isInteger(n) && n >= 0 && n < count)).size;

  const move = (n: number) => { setFlip(false); setIdx((n + count) % count); };
  const mark = (value: boolean) => { onKnown(idx % count, value); move(idx + 1); };
  const speak = () => {
    if (!('speechSynthesis' in window)) { setNotice('Trình duyệt không hỗ trợ phát âm.'); return; }
    const utterance = new SpeechSynthesisUtterance(card.word);
    utterance.lang = 'en-GB';
    utterance.rate = 0.85;
    utterance.onerror = () => setNotice('Không thể phát âm. Hãy kiểm tra giọng đọc của trình duyệt.');
    setNotice('');
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };
  return (
    <div className="fc-studio">
      <div className="fc-top"><b>FLASHCARDS</b><span>{idx % count + 1}/{count}</span></div>
      <progress max={count} value={mastered} aria-label="Số từ đã thuộc"/>
      <button key={idx} type="button" className="fc-scene" aria-pressed={flip}
        aria-label={flip ? 'Quay lại mặt trước' : 'Lật thẻ xem nghĩa'} onClick={() => setFlip(v => !v)}>
        <span className={'fc-inner' + (flip ? ' fc-turned' : '')}>
          <span className="fc-face fc-front" aria-hidden={flip}>
            <small>ENGLISH VOCABULARY</small><strong>{card.word}</strong>
            <span className="fc-ipa">/{card.ipa.replace(/^\/|\/$/g, '')}/</span>
            <span className="fc-hint">↻ Nhấn để lật thẻ</span>
          </span>
          <span className="fc-face fc-back" aria-hidden={!flip}>
            <small>VIETNAMESE MEANING</small><strong>{card.meaning}</strong>
            <span className="fc-divider"/><span>{card.example}</span><i>{card.translation}</i>
            <span className="fc-hint">↻ Nhấn để quay lại</span>
          </span>
        </span>
      </button>
      <div className="fc-nav">
        <button type="button" onClick={() => move(idx - 1)} aria-label="Từ trước">← Từ trước</button>
        <button type="button" onClick={speak}>🔊 Phát âm</button>
        <button type="button" onClick={() => move(idx + 1)} aria-label="Từ tiếp">Từ tiếp →</button>
      </div>
      <div className="fc-actions">
        <button type="button" onClick={() => mark(false)}>Chưa thuộc</button>
        <button type="button" onClick={() => mark(true)}>Đã thuộc</button>
      </div>
      <p>Đã thuộc {mastered}/{count} từ</p>
      {notice && <p role="alert">{notice}</p>}
    </div>
  );
}
