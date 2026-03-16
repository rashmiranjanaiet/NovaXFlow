import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaXFlow",
  description:
    "Your AI assistant for scheduling, reminders, and organizing. Powered by Amazon Nova. Sync reminders to Apple Calendar and your iPhone.",
  keywords: ["personal assistant", "scheduling", "reminders", "calendar", "Amazon Nova", "AI"],
  authors: [{ name: "NovaXFlow" }],
  openGraph: {
    title: "NovaXFlow",
    description:
      "Your AI assistant for scheduling, reminders, and organizing. Powered by Amazon Nova.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaXFlow",
    description: "Your AI assistant for scheduling, reminders, and organizing. Powered by Amazon Nova.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
