import type { Metadata, Viewport } from "next";
import { Caveat, Kalam, Lora } from "next/font/google";
import "./globals.css";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DIL VICH KITCHEN — Garam Garam, Fresh Fresh! | Hand-Drawn Street-Food Storybook",
  description:
    "An interactive hand-drawn illustrated storybook of Dil Vich Kitchen — an Indian roadside food thela under a giant tree with the owner, his white dog, sizzling eggs, and steaming Maggi.",
  openGraph: {
    title: "DIL VICH KITCHEN — Garam Garam, Fresh Fresh!",
    description:
      "Step into an interactive hand-drawn Indian street-food storybook under the giant tree. Order fresh tawa eggs, Masala Maggi, and combos via WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: "Dil Vich Kitchen",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIL VICH KITCHEN — Garam Garam, Fresh Fresh!",
    description:
      "Interactive hand-drawn Indian street-food storybook & WhatsApp ordering.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF6EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${kalam.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF6EB] text-[#2B241E] selection:bg-[#D89A2B]/30">
        {children}
      </body>
    </html>
  );
}
