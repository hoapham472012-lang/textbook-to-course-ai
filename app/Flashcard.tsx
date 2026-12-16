"use client";

import { useEffect, useRef, useState } from "react";
import type { CardData } from "./learning-data";
import { data } from "./unit03-data";
import { cards } from "./enrichment";

// Giữ tương thích với Unit03.tsx cũ.
const originalCards: CardData[] = data.words.map(([word, meaning], i) => ({
  word,
  meaning,
  ipa: cards[i][0],
  example: cards[i][1],
  translation: cards[i][2],
}));

interface Props {
  items?: CardData[];
  known: number[];
  onKnown: (index: number, value: boolean) => void;
}

type SpeechStatus = "idle" | "starting" | "speaking";

function isEnglish(voice: SpeechSynthesisVoice) {
  return /^en(?:[-_]|$)/i.test(voice.lang);
}

// Ưu tiên giọng tiếng Anh trên thiết bị, sau đó thử giọng trực tuyến.
// Nếu không có Anh-Anh, tự chọn Anh-Mỹ hoặc giọng tiếng Anh khác.
function chooseVoice(
  voices: SpeechSynthesisVoice[],
  preferred: string
): SpeechSynthesisVoice | undefined {
  const english = voices.filter(isEnglish);
  const selected = english.find((voice) => voice.voiceURI === preferred);
  if (selected) return selected;

  const rank = (voice: SpeechSynthesisVoice) => {
    const lang = voice.lang.toLowerCase().replace(/_/g, "-");
    return (
      (voice.localService ? 100 : 0) +
      (lang === "en-gb" ? 30 : lang === "en-us" ? 20 : 10) +
      (voice.default ? 1 : 0)
    );
  };

  return english.sort((a, b) => rank(b) - rank(a))[0];
}

function speechErrorMessage(error: string) {
  const messages: Record<string, string> = {
    "audio-busy": "Thiết bị âm thanh đang bận. Hãy kiểm tra loa.",
    "audio-hardware": "Không tìm được thiết bị phát âm thanh.",
    "language-unavailable": "Không có giọng tiếng Anh phù hợp. Hãy chọn giọng khác hoặc cài giọng tiếng Anh.",
    "voice-unavailable": "Giọng đọc này không khả dụng. Hãy chọn giọng khác.",
    "synthesis-unavailable": "Trình duyệt hoặc hệ điều hành chưa có bộ tổng hợp giọng nói.",
    "synthesis-failed": "Bộ tổng hợp giọng nói gặp lỗi. Hãy thử giọng khác.",
    network: "Giọng đọc cần mạng nhưng kết nối thất bại. Hãy thử giọng đọc trên thiết bị.",
    "not-allowed": "Trình duyệt chưa cho phép phát âm. Hãy nhấn lại nút Phát âm.",
    canceled: "Phát âm đã bị hủy.",
    interrupted: "Phát âm đã bị gián đoạn.",
  };

  return (messages[error] || "Không thể phát âm.") + ` (Mã lỗi: ${error})`;
}

export default function Flashcard({
  items = originalCards,
  known,
  onKnown,
}: Props) {
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(false);
  const [notice, setNotice] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [preferredVoice, setPreferredVoice] = useState("");
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>("idle");

  // Giữ đối tượng đang phát âm cho đến khi kết thúc.
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timerRef = useRef<number | null>(null);

  // Tải danh sách giọng đọc, kể cả khi trình duyệt tải giọng bất đồng bộ.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const synth = window.speechSynthesis;
    const updateVoices = () => setVoices(synth.getVoices().filter(isEnglish));

    updateVoices();
    synth.addEventListener("voiceschanged", updateVoices);

    return () => {
      synth.removeEventListener("voiceschanged", updateVoices);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      // Hủy chỉ khi component này có lời đọc đang hoạt động.
      if (utteranceRef.current) {
        utteranceRef.current = null;
        synth.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (utteranceRef.current) {
      // Vô hiệu hóa callback cũ trước khi hủy.
      utteranceRef.current = null;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    setSpeechStatus("idle");
    setNotice("");
  };

  const count = items.length;
  if (!count) return <p>Chưa có thẻ từ vựng.</p>;

  const card = items[idx % count];
  const mastered = new Set(
    known.filter((n) => Number.isInteger(n) && n >= 0 && n < count)
  ).size;

  const move = (n: number) => {
    stopSpeech();
    setFlip(false);
    setIdx(((n % count) + count) % count);
  };

  const mark = (value: boolean) => {
    onKnown(idx % count, value);
    move(idx + 1);
  };

  const speak = () => {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setNotice("Trình duyệt không hỗ trợ Web Speech API. Hãy thử Chrome hoặc Edge.");
      return;
    }

    // Nhấn lần nữa để dừng. Tránh hủy rồi phát lại ngay trong cùng lần nhấn.
    if (utteranceRef.current) {
      stopSpeech();
      return;
    }

    const synth = window.speechSynthesis;
    const available = synth.getVoices();
    setVoices(available.filter(isEnglish));

    const voice = chooseVoice(available, preferredVoice);
    const utterance = new SpeechSynthesisUtterance(card.word.trim());

    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || "en-US";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;

    utteranceRef.current = utterance;
    setNotice("");
    setSpeechStatus("starting");

    const finish = (error?: string) => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      setSpeechStatus("idle");
      setNotice(error || "");
    };

    utterance.onstart = () => {
      if (utteranceRef.current !== utterance) return;

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      setSpeechStatus("speaking");
    };

    utterance.onend = () => finish();
    utterance.onerror = (event) => finish(speechErrorMessage(event.error));

    // Phát hiện trường hợp trình duyệt không bắt đầu đọc hoặc không phản hồi.
    timerRef.current = window.setTimeout(() => {
      if (utteranceRef.current !== utterance) return;

      finish(
        "Trình duyệt chưa bắt đầu phát âm. Hãy mở Giọng đọc, chọn giọng tiếng Anh khác và thử lại."
      );
      synth.cancel();
    }, 8000);

    try {
      // Phát ngay trong sự kiện nhấn nút của người dùng.
      if (synth.paused) synth.resume();
      synth.speak(utterance);
    } catch (error) {
      finish("Không thể phát âm: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  return (
    <div className="fc-studio">
      <div className="fc-top">
        <b>FLASHCARDS</b>
        <span>{idx % count + 1}/{count}</span>
      </div>

      <progress max={count} value={mastered} aria-label="Số từ đã thuộc" />

      <button
        key={idx}
        type="button"
        className="fc-scene"
        aria-pressed={flip}
        aria-label={flip ? "Quay lại mặt trước" : "Lật thẻ xem nghĩa"}
        onClick={() => setFlip((value) => !value)}
      >
        <span className={"fc-inner" + (flip ? " fc-turned" : "")}>
          <span className="fc-face fc-front" aria-hidden={flip}>
            <small>ENGLISH VOCABULARY</small>
            <strong>{card.word}</strong>
            <span className="fc-ipa">/{card.ipa.replace(/^\/|\/$/g, "")}/</span>
            <span className="fc-hint">↻ Nhấn để lật thẻ</span>
          </span>

          <span className="fc-face fc-back" aria-hidden={!flip}>
            <small>VIETNAMESE MEANING</small>
            <strong>{card.meaning}</strong>
            <span className="fc-divider" />
            <span>{card.example}</span>
            <i>{card.translation}</i>
            <span className="fc-hint">↻ Nhấn để quay lại</span>
          </span>
        </span>
      </button>

      <div className="fc-nav">
        <button type="button" onClick={() => move(idx - 1)} aria-label="Từ trước">
          ← Từ trước
        </button>

        <button type="button" onClick={speak}>
          {speechStatus === "idle" ? "🔊 Phát âm" : "⏹ Dừng"}
        </button>

        <button type="button" onClick={() => move(idx + 1)} aria-label="Từ tiếp">
          Từ tiếp →
        </button>
      </div>

      {speechStatus !== "idle" && (
        <p role="status" style={{ fontSize: 13 }}>
          {speechStatus === "starting" ? "Đang chuẩn bị giọng đọc…" : "Đang phát âm: " + card.word}
        </p>
      )}

      {notice && <p role="alert" style={{ fontSize: 13 }}>{notice}</p>}

      <details style={{ margin: "8px 0", textAlign: "left", fontSize: 13 }}>
        <summary style={{ cursor: "pointer" }}>Giọng đọc / Voice</summary>
        <label style={{ display: "block", marginTop: 8 }}>
          <span>Giọng tiếng Anh:</span>
          <select
            value={voices.some((voice) => voice.voiceURI === preferredVoice) ? preferredVoice : ""}
            onChange={(event) => {
              stopSpeech();
              setPreferredVoice(event.target.value);
            }}
            style={{ display: "block", width: "100%", maxWidth: "100%", marginTop: 5 }}
          >
            <option value="">Tự động (ưu tiên giọng trên thiết bị)</option>
            {voices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.name} ({voice.lang}){voice.localService ? "" : " · Online"}
              </option>
            ))}
          </select>
        </label>
        {voices.length === 0 && (
          <p>Chưa nhận được danh sách giọng tiếng Anh; hệ thống sẽ thử giọng mặc định.</p>
        )}
      </details>

      <div className="fc-actions">
        <button type="button" onClick={() => mark(false)}>Chưa thuộc</button>
        <button type="button" onClick={() => mark(true)}>Đã thuộc</button>
      </div>

      <p>Đã thuộc {mastered}/{count} từ</p>
    </div>
  );
}
