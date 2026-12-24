import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { ContactProvider } from "@/components/ContactContext";
import { ThemeProvider } from "@/components/ThemeContext";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "کیاشو | دفتر کار تیم شما در یک پنجره",
  description:
    "کیاشو، پلتفرم یکپارچه مدیریت تیم، پروژه‌ها و ارتباطات سازمانی؛ سریع، امن و شفاف.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-accent="gold" className={vazirmatn.variable}>
      <body className="font-sans antialiased bg-obsidian text-[#ECEEF2] selection:bg-gold-400/90 selection:text-black">
        <div className="noise-overlay pointer-events-none fixed inset-0 z-50" />
        <ThemeProvider>
          <ContactProvider>
            {children}
            <ThemeSwitcher />
          </ContactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
