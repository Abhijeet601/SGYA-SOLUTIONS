import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { navy:"#071525", eng:"#0069C7", gold:"#FFBF00", brand:"#16832C", accent:"#F97316", paper:"#F3F5F8", slate2:"#1E293B" },
    fontFamily: { head:["var(--font-head)","sans-serif"], body:["var(--font-body)","sans-serif"], mono:["var(--font-mono)","monospace"] },
  } },
  plugins: [],
} satisfies Config;
