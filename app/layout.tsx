import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Melhore sua aparência — sem cirurgia",
  description:
    "Receba sua análise facial personalizada e plano de transformação com base em mais de 2000 estudos acadêmicos.",
  icons: {
    icon: "/kaizen-removebg-preview.png",
    shortcut: "/kaizen-removebg-preview.png",
    apple: "/kaizen-removebg-preview.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
