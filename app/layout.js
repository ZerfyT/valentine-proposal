import { Great_Vibes, Nunito } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata = {
  title: "Will You Be My Valentine? 💝",
  description: "A special question for a special person.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="inline">
      <body
        className={`${greatVibes.variable} ${nunito.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
