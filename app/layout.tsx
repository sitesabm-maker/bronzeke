import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "KeBronze | Bronzeamento Artificial e Natural de Alto Padrão",
  description:
    "A KeBronze é referência em bronzeamento artificial e natural há mais de 10 anos. Técnica, exclusividade e resultado impecável em um ambiente premium.",
  keywords: [
    "bronzeamento",
    "bronzeamento artificial",
    "bronzeamento natural",
    "KeBronze",
    "clínica de bronzeamento",
    "bronze premium",
  ],
  openGraph: {
    title: "KeBronze | Bronzeamento Artificial e Natural de Alto Padrão",
    description:
      "Referência em bronzeamento artificial e natural há mais de 10 anos. Luxo, técnica e exclusividade em cada sessão.",
    siteName: "KeBronze",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-cream">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
