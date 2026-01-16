import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/providers";

export const metadata: Metadata = {
  title: "Gareth Mollison | Psychiatry & Clinical Hypnotherapy",
  description:
    "Compassionate psychiatric care and clinical hypnotherapy. Expert treatment for anxiety, depression, and personal growth. Schedule your consultation today.",
  openGraph: {
    title: "Gareth Mollison | Psychiatry & Clinical Hypnotherapy",
    description:
      "Compassionate psychiatric care and clinical hypnotherapy to help you navigate life's challenges.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
