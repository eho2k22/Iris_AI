import { API_BASE } from "./brand";
export async function chatIris(message: string, sessionId: string) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message })
  });
  if (!res.ok) throw new Error("Chat failed");
  return res.json() as Promise<{ reply: string; citations?: any[]; confidence?: number }>;
}