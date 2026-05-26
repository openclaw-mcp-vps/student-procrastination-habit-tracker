import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusFlow – Track Study Habits & Beat Procrastination",
  description: "Monitor study sessions, break patterns, and productivity to identify procrastination triggers and find your optimal study times."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="87e1ceaf-f49a-4fcd-937f-0d13b9901c89"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
