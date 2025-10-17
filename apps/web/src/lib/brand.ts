export const BRAND = {
  name: process.env.NEXT_PUBLIC_AGENT_NAME || "Iris",
  tagline: process.env.NEXT_PUBLIC_AGENT_TAGLINE || "Your California tax advisor (AI)",
  disclaimer: process.env.NEXT_PUBLIC_AGENT_DISCLAIMER || "General information only. Not legal or tax advice."
};
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";