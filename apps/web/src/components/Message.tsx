export default function Message({ role, text }: { role: "user" | "assistant", text: string }) {
  return (
    <div className={role === "user" ? "text-right" : "text-left"}>
      <div className={`inline-block px-3 py-2 rounded-lg ${role === "user" ? "bg-black text-white" : "bg-gray-100"}`}>
        {text}
      </div>
    </div>
  );
}