import { Nunito, Emilys_Candy, Courgette } from "next/font/google";
import "./globals.css";

// const greatVibes = Great_Vibes({
//   weight: "400",
//   subsets: ["latin"],
//   variable: "--font-great-vibes",
// });

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const emilysCandy = Emilys_Candy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-emilys-candy",
});

const courgette = Courgette({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-courgette",
});

export const metadata = {
  title: "Will You Be My Valentine? 💝",
  description: "A special question for a special person.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="inline" data-lt-installed="true" suppressHydrationWarning>
      <body
        className={`${emilysCandy.className} ${courgette.className} ${nunito.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
