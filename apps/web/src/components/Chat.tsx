import { useEffect, useRef, useState } from "react";
import Message from "./Message";
import Disclaimer from "./Disclaimer";
import { BRAND } from "../lib/brand";
import { chatIris } from "../lib/api";

type Turn = { role: "user" | "assistant"; text: string };

export default function Chat() {
  const [sessionId, setSessionId] = useState<string>("");
  const [turns, setTurns] = useState<Turn[]>([
    { role: "assistant", text: `Hi, I’m ${BRAND.name}. Ask me a California or Federal tax question.` }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sid = localStorage.getItem("iris_session_id");
    if (sid) setSessionId(sid);
    else {
      const nsid = crypto.randomUUID();
      localStorage.setItem("iris_session_id", nsid);
      setSessionId(nsid);
    }
  }, []);

  useEffect(() => { trail.current?.scrollTo({ top: trail.current.scrollHeight, behavior: "smooth" }); }, [turns]);

  async function onSend() {
    if (!input.trim() || !sessionId || busy) return;
    const q = input.trim();
    setTurns(t => [...t, { role: "user", text: q }]);
    setInput("");
    setBusy(true);
    try {
      const { reply } = await chatIris(q, sessionId);
      setTurns(t => [...t, { role: "assistant", text: reply }]);
    } catch (e: any) {
      setTurns(t => [...t, { role: "assistant", text: "Sorry—something went wrong." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl p-6 space-y-4">
      <header className="flex items-center gap-3">
        <img src="/iris-logo.svg" width={32} height={32} alt="Iris" />
        <div>
          <h1 className="text-xl font-semibold">{BRAND.name}</h1>
          <div className="text-sm text-gray-600">{BRAND.tagline}</div>
        </div>
      </header>

      <div ref={trail} className="border rounded-lg p-4 h-[60vh] overflow-auto space-y-3 bg-white">
        {turns.map((t, i) => <Message key={i} role={t.role} text={t.text} />)}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="e.g., What changed for CA renter’s credit in 2025?"
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => (e.key === "Enter" ? onSend() : null)}
        />
        <button onClick={onSend} disabled={busy} className="px-4 py-2 bg-black text-white rounded disabled:opacity-50">
          {busy ? "Thinking…" : "Ask Iris"}
        </button>
      </div>

      <Disclaimer />
    </div>
  );
}